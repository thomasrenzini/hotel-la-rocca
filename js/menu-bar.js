/* ============================================================================
   js/menu-bar.js – Menu Interattivo Doda' Caffè (Hotel La Rocca San Marino)
   ============================================================================
   100% lato client · Zero dipendenze · Multilingua (IT / EN / DE / FR)
   Legge i dati centralizzati da window.DODA_MENU_DATA (js/menu-data.js).
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const DATA = window.DODA_MENU_DATA;
  const appEl = document.getElementById('menuBarApp');
  if (!DATA || !appEl) return;

  const SUPPORTED_LANGS = ['it', 'en', 'de', 'fr'];
  const rawLang = (document.documentElement.lang || 'it').toLowerCase().slice(0, 2);
  const LANG = SUPPORTED_LANGS.includes(rawLang) ? rawLang : 'it';
  const T = DATA.ui[LANG] || DATA.ui.it;

  /* -------- Indici rapidi su categorie e prodotti -------- */
  const categoryMap = new Map();
  const itemMap = new Map();
  DATA.categories.forEach((cat) => {
    categoryMap.set(cat.id, cat);
    cat.items.forEach((item) => {
      itemMap.set(item.id, { item, cat });
    });
  });

  const allergenMap = new Map();
  DATA.allergens.forEach((a) => allergenMap.set(a.n, a));

  /* -------- Helper di testo, prezzi e ricerca -------- */
  const loc = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[LANG] || obj.it || '';
  };

  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const formatPrice = (num) => {
    if (typeof num !== 'number' || Number.isNaN(num)) return '';
    return '€\u00A0' + num.toFixed(2).replace('.', ',');
  };

  const normalizeSearch = (str) => String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  /* -------- Persistenza localStorage ("Il mio tavolo") -------- */
  const STORAGE_KEY = DATA.storageKey || 'doda_table_v1';

  const makeEntryKey = (itemId, variantIdx, measure) => {
    if (measure) return `${itemId}::m:${measure}`;
    if (typeof variantIdx === 'number') return `${itemId}::v:${variantIdx}`;
    return itemId;
  };

  const resolveSelectionInfo = (entry) => {
    const rec = itemMap.get(entry.itemId);
    if (!rec) return null;
    const { item, cat } = rec;

    if (entry.measure === 'glass') {
      if (typeof item.glassPrice !== 'number') return null;
      return {
        key: entry.key,
        item,
        cat,
        unitPrice: item.glassPrice,
        subLabel: T.colGlass,
      };
    }

    if (entry.measure === 'bottle') {
      if (typeof item.bottlePrice !== 'number') return null;
      return {
        key: entry.key,
        item,
        cat,
        unitPrice: item.bottlePrice,
        subLabel: T.colBottle,
      };
    }

    if (typeof entry.variantIdx === 'number') {
      const v = item.variants && item.variants[entry.variantIdx];
      if (!v || typeof v.price !== 'number') return null;
      return {
        key: entry.key,
        item,
        cat,
        unitPrice: v.price,
        subLabel: loc(v.label),
      };
    }

    if (typeof item.price !== 'number') return null;
    return {
      key: entry.key,
      item,
      cat,
      unitPrice: item.price,
      subLabel: '',
    };
  };

  const loadSelection = () => {
    const map = new Map();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return map;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return map;
      parsed.forEach((row) => {
        if (!row || !row.itemId || !row.qty || row.qty < 1) return;
        const variantIdx = typeof row.variantIdx === 'number' ? row.variantIdx : null;
        const measure = row.measure === 'glass' || row.measure === 'bottle' ? row.measure : null;
        const key = makeEntryKey(row.itemId, variantIdx, measure);
        const candidate = { key, itemId: row.itemId, variantIdx, measure, qty: Math.min(99, parseInt(row.qty, 10) || 1) };
        if (resolveSelectionInfo(candidate)) {
          map.set(key, candidate);
        }
      });
    } catch (_) {
      // localStorage non disponibile o corrotto: riparte pulito
    }
    return map;
  };

  const saveSelection = () => {
    try {
      const list = Array.from(state.selection.values()).map((r) => ({
        itemId: r.itemId,
        variantIdx: r.variantIdx,
        measure: r.measure,
        qty: r.qty,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // ignora errori quota/private mode
    }
  };

  /* -------- Stato Applicazione -------- */
  const hashCat = (window.location.hash || '').replace(/^#/, '');
  const initialCatId = categoryMap.has(hashCat) ? hashCat : DATA.categories[0].id;

  const state = {
    activeCatId: initialCatId,
    searchQuery: '',
    selection: loadSelection(),
  };

  const getQty = (key) => {
    const row = state.selection.get(key);
    return row ? row.qty : 0;
  };

  const adjustSelection = (itemId, variantIdx, measure, delta) => {
    const key = makeEntryKey(itemId, variantIdx, measure);
    const current = state.selection.get(key);
    const nextQty = (current ? current.qty : 0) + delta;

    if (nextQty <= 0) {
      state.selection.delete(key);
    } else {
      const candidate = {
        key,
        itemId,
        variantIdx: typeof variantIdx === 'number' ? variantIdx : null,
        measure: measure || null,
        qty: Math.min(99, nextQty),
      };
      if (!resolveSelectionInfo(candidate)) return;
      state.selection.set(key, candidate);
    }

    saveSelection();
    syncQtyControls(key);
    renderTableBar();
    if (tableModalEl && tableModalEl.classList.contains('active')) {
      renderTableModalBody();
    }
  };

  const clearSelection = () => {
    const previousKeys = Array.from(state.selection.keys());
    state.selection.clear();
    saveSelection();
    previousKeys.forEach((k) => syncQtyControls(k));
    renderTableBar();
    renderTableModalBody();
  };

  const getTotals = () => {
    let totalQty = 0;
    let totalPrice = 0;
    let hasCoperto = false;
    const rows = [];

    state.selection.forEach((entry) => {
      const info = resolveSelectionInfo(entry);
      if (!info) return;
      const subtotal = info.unitPrice * entry.qty;
      totalQty += entry.qty;
      totalPrice += subtotal;
      if (info.cat.coperto) hasCoperto = true;
      rows.push({ ...info, qty: entry.qty, variantIdx: entry.variantIdx, measure: entry.measure, subtotal });
    });

    return { totalQty, totalPrice, hasCoperto, rows };
  };

  /* -------- Build Shell DOM -------- */
  appEl.innerHTML = `
    <div class="menu-controls-sticky" id="menuStickyBar">
      <div class="container menu-controls-inner">
        <div class="menu-toolbar-row">
          <div class="menu-search-box">
            <svg class="menu-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="menuSearchInput" class="menu-search-input" placeholder="${escapeHtml(T.searchPlaceholder)}" autocomplete="off" aria-label="${escapeHtml(T.searchPlaceholder)}">
            <button type="button" id="menuSearchClear" class="menu-search-clear" aria-label="${escapeHtml(T.searchClear)}" hidden>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <button type="button" id="menuAllergensTrigger" class="menu-allergens-btn" aria-label="${escapeHtml(T.allergensBtnAria)}">
            <span class="menu-info-dot" aria-hidden="true">i</span>
            <span>${escapeHtml(T.allergensBtn)}</span>
          </button>
        </div>
        <div class="menu-categories-wrap">
          <button type="button" class="menu-strip-arrow menu-strip-prev" id="menuCatPrev" aria-label="‹" hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div class="menu-categories-strip" id="menuCategoryTabs" role="tablist" aria-label="${escapeHtml(T.heroTitle)}"></div>
          <button type="button" class="menu-strip-arrow menu-strip-next" id="menuCatNext" aria-label="›" hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>

    <div class="menu-content-wrap">
      <div class="container menu-content-container" id="menuListContainer" aria-live="polite"></div>
    </div>

    <div class="menu-table-bar" id="menuTableBar" aria-hidden="true">
      <div class="container menu-table-bar-inner">
        <button type="button" class="menu-table-bar-trigger" id="menuTableBarBtn">
          <span class="menu-table-bar-left">
            <span class="menu-table-count-badge" id="menuTableCount">0</span>
            <span class="menu-table-bar-labels">
              <strong id="menuTableLabel">${escapeHtml(T.tableBarTitle)}</strong>
              <small id="menuTableSubCount"></small>
            </span>
          </span>
          <span class="menu-table-bar-right">
            <span class="menu-table-total-val" id="menuTableTotal">€ 0,00</span>
            <span class="menu-table-cta-pill">
              <span>${escapeHtml(T.tableBarCta)}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </span>
        </button>
      </div>
    </div>

    <div class="menu-modal-overlay" id="menuAllergenModal" aria-hidden="true">
      <div class="menu-modal menu-modal-allergens" role="dialog" aria-modal="true" aria-labelledby="menuAllergenModalTitle">
        <div class="menu-modal-header">
          <div>
            <span class="menu-modal-overline">${escapeHtml(T.heroOverline)}</span>
            <h2 class="menu-modal-title" id="menuAllergenModalTitle">${escapeHtml(T.allergenLegendTitle)}</h2>
          </div>
          <button type="button" class="menu-modal-close" data-close-modal="allergen" aria-label="${escapeHtml(T.closeBtn)}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="menu-modal-body" id="menuAllergenModalBody"></div>
      </div>
    </div>

    <div class="menu-modal-overlay" id="menuTableModal" aria-hidden="true">
      <div class="menu-modal menu-modal-table" role="dialog" aria-modal="true" aria-labelledby="menuTableModalTitle">
        <div class="menu-modal-header">
          <div>
            <span class="menu-modal-overline">${escapeHtml(T.tableModalOverline)}</span>
            <h2 class="menu-modal-title" id="menuTableModalTitle">${escapeHtml(T.tableModalTitle)}</h2>
            <p class="menu-modal-subtitle">${escapeHtml(T.tableModalSubtitle)}</p>
          </div>
          <button type="button" class="menu-modal-close" data-close-modal="table" aria-label="${escapeHtml(T.closeBtn)}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="menu-modal-body" id="menuTableModalBody"></div>
      </div>
    </div>
  `;

  const stickyBarEl = document.getElementById('menuStickyBar');
  const searchInputEl = document.getElementById('menuSearchInput');
  const searchClearEl = document.getElementById('menuSearchClear');
  const allergensTriggerEl = document.getElementById('menuAllergensTrigger');
  const tabsEl = document.getElementById('menuCategoryTabs');
  const catPrevBtn = document.getElementById('menuCatPrev');
  const catNextBtn = document.getElementById('menuCatNext');
  const listEl = document.getElementById('menuListContainer');
  const tableBarEl = document.getElementById('menuTableBar');
  const tableBarBtnEl = document.getElementById('menuTableBarBtn');
  const tableCountEl = document.getElementById('menuTableCount');
  const tableSubCountEl = document.getElementById('menuTableSubCount');
  const tableTotalEl = document.getElementById('menuTableTotal');
  const allergenModalEl = document.getElementById('menuAllergenModal');
  const allergenModalBodyEl = document.getElementById('menuAllergenModalBody');
  const tableModalEl = document.getElementById('menuTableModal');
  const tableModalBodyEl = document.getElementById('menuTableModalBody');

  /* -------- Sincronizza offset sticky con l'altezza reale della navbar -------- */
  const navbarEl = document.getElementById('navbar');
  const syncStickyTop = () => {
    if (!navbarEl || !stickyBarEl) return;
    window.requestAnimationFrame(() => {
      const h = Math.round(navbarEl.getBoundingClientRect().height);
      if (h > 30 && h < 140) {
        stickyBarEl.style.setProperty('--menu-sticky-top', `${h}px`);
      }
    });
  };
  syncStickyTop();
  window.addEventListener('resize', syncStickyTop, { passive: true });
  if (navbarEl) {
    navbarEl.addEventListener('transitionend', syncStickyTop);
    window.addEventListener('scroll', (() => {
      let scrolledState = null;
      return () => {
        const now = window.scrollY > 50;
        if (now !== scrolledState) {
          scrolledState = now;
          window.setTimeout(syncStickyTop, 80);
          window.setTimeout(syncStickyTop, 380);
        }
      };
    })(), { passive: true });
  }

  const syncCategoryArrows = () => {
    if (!catPrevBtn || !catNextBtn || !tabsEl) return;
    window.requestAnimationFrame(() => {
      const maxScroll = tabsEl.scrollWidth - tabsEl.clientWidth;
      const canScroll = maxScroll > 8;
      catPrevBtn.hidden = !canScroll || tabsEl.scrollLeft <= 4;
      catNextBtn.hidden = !canScroll || tabsEl.scrollLeft >= maxScroll - 4;
    });
  };

  if (catPrevBtn && catNextBtn && tabsEl) {
    catPrevBtn.addEventListener('click', () => {
      tabsEl.scrollBy({ left: -260, behavior: 'smooth' });
    });
    catNextBtn.addEventListener('click', () => {
      tabsEl.scrollBy({ left: 260, behavior: 'smooth' });
    });
    tabsEl.addEventListener('scroll', syncCategoryArrows, { passive: true });
    tabsEl.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && tabsEl.scrollWidth > tabsEl.clientWidth) {
        e.preventDefault();
        tabsEl.scrollLeft += e.deltaY;
      }
    }, { passive: false });
    window.addEventListener('resize', syncCategoryArrows, { passive: true });
  }

  /* -------- Rendering Pillole Categorie -------- */
  const renderCategoryTabs = () => {
    const isSearching = state.searchQuery.trim().length > 0;
    tabsEl.innerHTML = DATA.categories.map((cat) => {
      const active = !isSearching && cat.id === state.activeCatId;
      return `<button type="button" class="menu-cat-pill${active ? ' is-active' : ''}" role="tab" aria-selected="${active ? 'true' : 'false'}" data-cat-id="${cat.id}">${escapeHtml(loc(cat.name))}</button>`;
    }).join('');
    syncCategoryArrows();
  };

  const centerActivePill = () => {
    const activePill = tabsEl.querySelector('.menu-cat-pill.is-active');
    if (!activePill) return;
    window.requestAnimationFrame(() => {
      const stripRect = tabsEl.getBoundingClientRect();
      const pillRect = activePill.getBoundingClientRect();
      const targetLeft = tabsEl.scrollLeft + (pillRect.left - stripRect.left) - (stripRect.width / 2) + (pillRect.width / 2);
      tabsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    });
  };

  /* -------- Helper Markup Stepper + / - -------- */
  const renderStepperMarkup = (itemId, variantIdx, measure, itemName) => {
    const key = makeEntryKey(itemId, variantIdx, measure);
    const qty = getQty(key);
    const vAttr = typeof variantIdx === 'number' ? ` data-variant="${variantIdx}"` : '';
    const mAttr = measure ? ` data-measure="${measure}"` : '';
    const safeName = escapeHtml(itemName);

    return `
      <div class="menu-qty-control${qty > 0 ? ' is-selected' : ''}" data-entry-key="${escapeHtml(key)}">
        <button type="button" class="menu-qty-btn menu-qty-minus" data-action="dec" data-item-id="${itemId}"${vAttr}${mAttr} aria-label="${escapeHtml(T.removeAria)} ${safeName}">
          <span aria-hidden="true">−</span>
        </button>
        <span class="menu-qty-num" aria-live="polite">${qty}</span>
        <button type="button" class="menu-qty-btn menu-qty-plus" data-action="inc" data-item-id="${itemId}"${vAttr}${mAttr} aria-label="${escapeHtml(T.addAria)} ${safeName}">
          <span aria-hidden="true">+</span>
        </button>
      </div>
    `;
  };

  const syncQtyControls = (entryKey) => {
    const qty = getQty(entryKey);
    document.querySelectorAll(`.menu-qty-control[data-entry-key="${CSS.escape(entryKey)}"]`).forEach((ctrl) => {
      ctrl.classList.toggle('is-selected', qty > 0);
      const numEl = ctrl.querySelector('.menu-qty-num');
      if (numEl) numEl.textContent = String(qty);

      const card = ctrl.closest('.menu-item-card');
      if (card) {
        const hasAnySelected = !!card.querySelector('.menu-qty-control.is-selected');
        card.classList.toggle('has-selected', hasAnySelected);
      }
    });
  };

  /* -------- Helper Markup Singolo Prodotto -------- */
  const renderItemMeta = (item) => {
    const parts = [];
    if (item.badge === 'titano') {
      parts.push(`<span class="menu-badge menu-badge-titano">· ${escapeHtml(T.badgeTitano)}</span>`);
    } else if (item.badge === 'casa') {
      parts.push(`<span class="menu-badge menu-badge-casa">· ${escapeHtml(T.badgeCasa)}</span>`);
    }
    if (item.note) {
      parts.push(`<span class="menu-note-tag">${escapeHtml(loc(item.note))}</span>`);
    }
    return parts.length ? `<div class="menu-item-badges">${parts.join('')}</div>` : '';
  };

  const renderAllergenTrigger = (item) => {
    if (!item.allergens || !item.allergens.length) return '';
    const nums = item.allergens.join(', ');
    const safeName = escapeHtml(loc(item.name));
    return `
      <button type="button" class="menu-allergen-chip" data-allergen-item="${item.id}" aria-label="${escapeHtml(T.allergenItemAria)} ${safeName}: ${nums}">
        <span class="menu-allergen-nums">${nums}</span>
        <span class="menu-allergen-i" aria-hidden="true">i</span>
      </button>
    `;
  };

  const renderStandardItemCard = (item, cat, breadcrumbText) => {
    const name = loc(item.name);
    const desc = loc(item.desc);
    const frozenStar = item.frozen ? '<sup class="menu-frozen-star" title="*">*</sup>' : '';
    const hasBasePrice = typeof item.price === 'number';
    const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;

    let anySelected = false;
    if (hasBasePrice && getQty(makeEntryKey(item.id, null, null)) > 0) anySelected = true;
    if (hasVariants) {
      item.variants.forEach((_, idx) => {
        if (getQty(makeEntryKey(item.id, idx, null)) > 0) anySelected = true;
      });
    }

    let rightBlock = '';
    if (item.priceOnRequest) {
      rightBlock = `<div class="menu-item-right"><span class="menu-price menu-price-sq">${escapeHtml(T.priceOnRequest)}</span></div>`;
    } else if (hasBasePrice) {
      rightBlock = `
        <div class="menu-item-right">
          <span class="menu-price">${formatPrice(item.price)}</span>
          ${renderStepperMarkup(item.id, null, null, name)}
        </div>
      `;
    }

    let variantsBlock = '';
    if (hasVariants) {
      variantsBlock = `
        <div class="menu-variants-list">
          ${item.variants.map((v, idx) => {
            const vLabel = loc(v.label);
            return `
              <div class="menu-variant-row">
                <span class="menu-variant-label">${escapeHtml(vLabel)}</span>
                <div class="menu-item-right">
                  <span class="menu-price">${formatPrice(v.price)}</span>
                  ${renderStepperMarkup(item.id, idx, null, `${name} (${vLabel})`)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <article class="menu-item-card${anySelected ? ' has-selected' : ''}${hasVariants ? ' has-variants' : ''}">
        <div class="menu-item-main">
          <div class="menu-item-info">
            ${breadcrumbText ? `<span class="menu-item-breadcrumb">${escapeHtml(breadcrumbText)}</span>` : ''}
            <div class="menu-item-title-row">
              <h4 class="menu-item-name">${escapeHtml(name)}${frozenStar}</h4>
              ${renderAllergenTrigger(item)}
            </div>
            ${renderItemMeta(item)}
            ${desc ? `<p class="menu-item-desc">${escapeHtml(desc)}</p>` : ''}
          </div>
          ${rightBlock}
        </div>
        ${variantsBlock}
      </article>
    `;
  };

  const renderWineItemCard = (item, breadcrumbText) => {
    const name = loc(item.name);
    const desc = loc(item.desc);
    const hasGlass = typeof item.glassPrice === 'number';
    const hasBottle = typeof item.bottlePrice === 'number';
    const anySelected = (hasGlass && getQty(makeEntryKey(item.id, null, 'glass')) > 0)
      || (hasBottle && getQty(makeEntryKey(item.id, null, 'bottle')) > 0);

    return `
      <article class="menu-item-card menu-wine-card${anySelected ? ' has-selected' : ''}">
        <div class="menu-wine-top">
          <div class="menu-item-info">
            ${breadcrumbText ? `<span class="menu-item-breadcrumb">${escapeHtml(breadcrumbText)}</span>` : ''}
            <div class="menu-item-title-row">
              <h4 class="menu-item-name">${escapeHtml(name)}</h4>
            </div>
            ${renderItemMeta(item)}
            ${desc ? `<p class="menu-item-desc">${escapeHtml(desc)}</p>` : ''}
          </div>
          <div class="menu-wine-options">
            <div class="menu-wine-slot${hasGlass ? '' : ' is-empty'}">
              <span class="menu-wine-slot-label">${escapeHtml(T.colGlass)}</span>
              ${hasGlass ? `
                <div class="menu-wine-slot-action">
                  <span class="menu-price">${formatPrice(item.glassPrice)}</span>
                  ${renderStepperMarkup(item.id, null, 'glass', `${name} (${T.colGlass})`)}
                </div>
              ` : '<span class="menu-wine-dash">—</span>'}
            </div>
            <div class="menu-wine-slot${hasBottle ? '' : ' is-empty'}">
              <span class="menu-wine-slot-label">${escapeHtml(T.colBottle)}</span>
              ${hasBottle ? `
                <div class="menu-wine-slot-action">
                  <span class="menu-price">${formatPrice(item.bottlePrice)}</span>
                  ${renderStepperMarkup(item.id, null, 'bottle', `${name} (${T.colBottle})`)}
                </div>
              ` : '<span class="menu-wine-dash">—</span>'}
            </div>
          </div>
        </div>
      </article>
    `;
  };

  const renderFooterLegend = (cat) => {
    const compactAllergens = DATA.allergens
      .map((a) => `<span><strong>${a.n}</strong> ${escapeHtml(loc(a))}</span>`)
      .join(' · ');

    return `
      <aside class="menu-footer-legend" aria-label="${escapeHtml(T.allergenLegendTitle)}">
        ${cat && cat.coperto ? `<p class="menu-legend-coperto">${escapeHtml(T.copertoCategoryNote)}</p>` : ''}
        <p class="menu-legend-frozen"><strong>*</strong> ${escapeHtml(T.frozenLabel.replace(/^\*\s*/, ''))}</p>
        <p class="menu-legend-allergens">${compactAllergens}</p>
        <p class="menu-legend-note">${escapeHtml(T.allergenDisclaimer)}</p>
        <p class="menu-legend-validity">${escapeHtml(T.menuValidityNote)}</p>
      </aside>
    `;
  };

  /* -------- Rendering Contenuto Principale (Categoria o Ricerca) -------- */
  const renderMenuList = () => {
    const query = state.searchQuery.trim();
    const normQuery = normalizeSearch(query);

    if (normQuery) {
      const matches = [];
      DATA.categories.forEach((cat) => {
        const catNameNorm = normalizeSearch(loc(cat.name) + ' ' + cat.name.it);
        const subMap = new Map();
        (cat.subcategories || []).forEach((s) => subMap.set(s.key, loc(s.title)));

        cat.items.forEach((item) => {
          const subTitle = item.subcategory ? (subMap.get(item.subcategory) || item.subcategory) : '';
          const variantTexts = (item.variants || []).map((v) => loc(v.label) + ' ' + v.label.it).join(' ');
          const haystack = normalizeSearch([
            loc(item.name),
            item.name.it,
            loc(item.desc),
            item.desc ? item.desc.it : '',
            loc(item.note),
            variantTexts,
            subTitle,
            item.subcategory || '',
            catNameNorm,
          ].join(' '));

          if (haystack.includes(normQuery)) {
            const crumb = subTitle ? `${loc(cat.name)} · ${subTitle}` : loc(cat.name);
            matches.push({ item, cat, crumb });
          }
        });
      });

      const countStr = matches.length === 1
        ? T.itemsCountOne
        : T.itemsCountMany.replace('{n}', String(matches.length));

      if (!matches.length) {
        listEl.innerHTML = `
          <div class="menu-cat-header">
            <h2 class="menu-cat-title">${escapeHtml(T.resultsTitle)}</h2>
            <span class="menu-cat-count">${escapeHtml(countStr)}</span>
          </div>
          <div class="menu-empty-search">
            <p>${escapeHtml(T.resultsEmpty.replace('{query}', query))}</p>
          </div>
        `;
        return;
      }

      listEl.innerHTML = `
        <div class="menu-cat-header">
          <h2 class="menu-cat-title">${escapeHtml(T.resultsTitle)}</h2>
          <span class="menu-cat-count">${escapeHtml(countStr)}</span>
        </div>
        <div class="menu-items-list">
          ${matches.map(({ item, cat, crumb }) => (
            cat.layout === 'wine'
              ? renderWineItemCard(item, crumb)
              : renderStandardItemCard(item, cat, crumb)
          )).join('')}
        </div>
      `;
      return;
    }

    const cat = categoryMap.get(state.activeCatId) || DATA.categories[0];
    const countStr = cat.items.length === 1
      ? T.itemsCountOne
      : T.itemsCountMany.replace('{n}', String(cat.items.length));

    let bodyHtml = '';
    if (cat.subcategories && cat.subcategories.length) {
      bodyHtml = cat.subcategories.map((sub) => {
        const subItems = cat.items.filter((it) => it.subcategory === sub.key);
        if (!subItems.length) return '';
        return `
          <div class="menu-subcat-block">
            <div class="menu-subcat-header">
              <h3 class="menu-subcat-title">${escapeHtml(loc(sub.title))}</h3>
              ${sub.subtitle ? `<p class="menu-subcat-subtitle">${escapeHtml(loc(sub.subtitle))}</p>` : ''}
            </div>
            <div class="menu-items-list">
              ${subItems.map((it) => (
                cat.layout === 'wine'
                  ? renderWineItemCard(it, '')
                  : renderStandardItemCard(it, cat, '')
              )).join('')}
            </div>
          </div>
        `;
      }).join('');
    } else {
      bodyHtml = `
        <div class="menu-items-list">
          ${cat.items.map((it) => renderStandardItemCard(it, cat, '')).join('')}
        </div>
      `;
    }

    listEl.innerHTML = `
      <div class="menu-cat-header">
        <div>
          <h2 class="menu-cat-title">${escapeHtml(loc(cat.name))}</h2>
        </div>
        <span class="menu-cat-count">${escapeHtml(countStr)}</span>
      </div>
      ${cat.coperto ? `
        <div class="menu-coperto-banner" role="note">
          <span class="menu-info-dot" aria-hidden="true">i</span>
          <span>${escapeHtml(T.copertoCategoryNote)}</span>
        </div>
      ` : ''}
      ${bodyHtml}
      ${renderFooterLegend(cat)}
    `;
  };

  /* -------- Barra Inferiore "Il mio tavolo" -------- */
  const renderTableBar = () => {
    const { totalQty, totalPrice } = getTotals();
    const visible = totalQty > 0;
    tableBarEl.classList.toggle('is-visible', visible);
    tableBarEl.setAttribute('aria-hidden', visible ? 'false' : 'true');
    tableBarEl.inert = !visible;
    document.body.classList.toggle('has-menu-table-bar', visible);

    tableCountEl.textContent = String(totalQty);
    tableSubCountEl.textContent = totalQty === 1
      ? T.tableBarOne
      : T.tableBarMany.replace('{n}', String(totalQty));
    tableTotalEl.textContent = formatPrice(totalPrice);
  };

  /* -------- Modali (Allergeni & Riepilogo "Il mio tavolo") -------- */
  let lastFocusedEl = null;

  const openModal = (modalEl, triggerEl) => {
    lastFocusedEl = triggerEl || document.activeElement;
    modalEl.classList.add('active');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = modalEl.querySelector('.menu-modal-close');
    if (closeBtn) {
      window.requestAnimationFrame(() => closeBtn.focus());
    }
  };

  const closeModal = (modalEl) => {
    if (!modalEl || !modalEl.classList.contains('active')) return;
    modalEl.classList.remove('active');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    const canRestoreFocus = lastFocusedEl
      && document.body.contains(lastFocusedEl)
      && typeof lastFocusedEl.focus === 'function'
      && !lastFocusedEl.closest('[aria-hidden="true"]');

    if (canRestoreFocus) {
      lastFocusedEl.focus();
    } else {
      const fallbackEl = tabsEl.querySelector('.menu-cat-pill.is-active') || searchInputEl;
      if (fallbackEl && typeof fallbackEl.focus === 'function') {
        fallbackEl.focus();
      }
    }
  };

  const openAllergenModal = (itemId, triggerEl) => {
    const rec = itemId ? itemMap.get(itemId) : null;
    const activeNums = new Set(rec && rec.item.allergens ? rec.item.allergens : []);

    let highlightSection = '';
    if (rec && activeNums.size > 0) {
      const itemAllergensList = rec.item.allergens
        .map((n) => allergenMap.get(n))
        .filter(Boolean)
        .map((a) => `<li><span class="menu-alg-num">${a.n}</span><span>${escapeHtml(loc(a))}</span></li>`)
        .join('');

      highlightSection = `
        <div class="menu-alg-highlight-box">
          <p class="menu-alg-item-name">${escapeHtml(loc(rec.item.name))}${rec.item.frozen ? ' *' : ''}</p>
          <p class="menu-alg-section-label">${escapeHtml(T.allergenHighlightHeading)}</p>
          <ul class="menu-alg-highlight-list">${itemAllergensList}</ul>
          ${rec.item.frozen ? `<p class="menu-alg-frozen-tag">${escapeHtml(T.frozenLabel)}</p>` : ''}
        </div>
      `;
    }

    const fullGrid = DATA.allergens.map((a) => {
      const isMatch = activeNums.has(a.n);
      return `
        <div class="menu-alg-cell${isMatch ? ' is-highlighted' : ''}">
          <span class="menu-alg-num">${a.n}</span>
          <span class="menu-alg-label">${escapeHtml(loc(a))}</span>
        </div>
      `;
    }).join('');

    allergenModalBodyEl.innerHTML = `
      ${highlightSection}
      <p class="menu-alg-subtitle">${escapeHtml(rec ? T.allergenAllHeading : T.allergenLegendSubtitle)}</p>
      <div class="menu-alg-grid">${fullGrid}</div>
      <div class="menu-alg-footer-notes">
        <p><strong>*</strong> ${escapeHtml(T.frozenLabel.replace(/^\*\s*/, ''))}</p>
        <p>${escapeHtml(T.allergenDisclaimer)}</p>
      </div>
    `;

    openModal(allergenModalEl, triggerEl);
  };

  const renderTableModalBody = () => {
    const { totalQty, totalPrice, hasCoperto, rows } = getTotals();

    if (!rows.length) {
      tableModalBodyEl.innerHTML = `
        <div class="menu-table-empty">
          <h3>${escapeHtml(T.tableEmptyTitle)}</h3>
          <p>${escapeHtml(T.tableEmptyText)}</p>
          <button type="button" class="btn btn-primary menu-table-close-btn" data-close-modal="table">${escapeHtml(T.closeBtn)}</button>
        </div>
      `;
      return;
    }

    const rowsHtml = rows.map((row) => {
      const vAttr = typeof row.variantIdx === 'number' ? ` data-variant="${row.variantIdx}"` : '';
      const mAttr = row.measure ? ` data-measure="${row.measure}"` : '';
      const itemName = loc(row.item.name);
      return `
        <li class="menu-summary-row">
          <div class="menu-summary-item-info">
            <div class="menu-summary-title-line">
              <span class="menu-summary-qty-x">${row.qty}×</span>
              <span class="menu-summary-name">${escapeHtml(itemName)}</span>
            </div>
            ${row.subLabel ? `<span class="menu-summary-variant">${escapeHtml(row.subLabel)}</span>` : ''}
          </div>
          <div class="menu-summary-row-right">
            <div class="menu-summary-stepper">
              <button type="button" class="menu-summary-step-btn" data-action="dec" data-item-id="${row.item.id}"${vAttr}${mAttr} aria-label="${escapeHtml(T.removeAria)} ${escapeHtml(itemName)}">−</button>
              <span class="menu-summary-step-val">${row.qty}</span>
              <button type="button" class="menu-summary-step-btn" data-action="inc" data-item-id="${row.item.id}"${vAttr}${mAttr} aria-label="${escapeHtml(T.addAria)} ${escapeHtml(itemName)}">+</button>
            </div>
            <span class="menu-summary-subtotal">${formatPrice(row.subtotal)}</span>
          </div>
        </li>
      `;
    }).join('');

    tableModalBodyEl.innerHTML = `
      <ul class="menu-summary-list">${rowsHtml}</ul>
      <div class="menu-summary-total-box">
        <div class="menu-summary-total-line">
          <span>${escapeHtml(T.tableEstimatedTotal)} <small>(${totalQty === 1 ? escapeHtml(T.tableBarOne) : escapeHtml(T.tableBarMany.replace('{n}', String(totalQty)))})</small></span>
          <strong>${formatPrice(totalPrice)}</strong>
        </div>
        ${hasCoperto ? `<p class="menu-summary-coperto-note">${escapeHtml(T.copertoSummaryNote)}</p>` : ''}
      </div>
      <p class="menu-summary-disclaimer">${escapeHtml(T.tableDisclaimer)}</p>
      <div class="menu-summary-actions">
        <button type="button" class="menu-btn-clear" id="menuTableClearBtn">${escapeHtml(T.tableClearBtn)}</button>
        <button type="button" class="btn btn-primary menu-table-close-btn" data-close-modal="table">${escapeHtml(T.closeBtn)}</button>
      </div>
    `;
  };

  /* -------- Event Listeners -------- */
  tabsEl.addEventListener('click', (e) => {
    const pill = e.target.closest('.menu-cat-pill');
    if (!pill) return;
    const catId = pill.getAttribute('data-cat-id');
    if (!categoryMap.has(catId)) return;

    state.activeCatId = catId;
    if (state.searchQuery) {
      state.searchQuery = '';
      searchInputEl.value = '';
      searchClearEl.hidden = true;
    }

    renderCategoryTabs();
    renderMenuList();
    centerActivePill();

    // Riporta delicatamente all'inizio della lista se l'utente aveva scorso in basso
    const listTop = listEl.getBoundingClientRect().top + window.scrollY;
    const stickyHeight = stickyBarEl.getBoundingClientRect().height + (navbarEl ? navbarEl.getBoundingClientRect().height : 74);
    const targetY = Math.max(0, listTop - stickyHeight - 16);
    if (window.scrollY > targetY + 40) {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  });

  searchInputEl.addEventListener('input', () => {
    state.searchQuery = searchInputEl.value;
    searchClearEl.hidden = state.searchQuery.length === 0;
    renderCategoryTabs();
    renderMenuList();
  });

  searchClearEl.addEventListener('click', () => {
    state.searchQuery = '';
    searchInputEl.value = '';
    searchClearEl.hidden = true;
    renderCategoryTabs();
    renderMenuList();
    centerActivePill();
    searchInputEl.focus();
  });

  allergensTriggerEl.addEventListener('click', () => {
    openAllergenModal(null, allergensTriggerEl);
  });

  appEl.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-action="inc"], [data-action="dec"]');
    if (qtyBtn) {
      const action = qtyBtn.getAttribute('data-action');
      const itemId = qtyBtn.getAttribute('data-item-id');
      const vRaw = qtyBtn.getAttribute('data-variant');
      const variantIdx = vRaw !== null ? parseInt(vRaw, 10) : null;
      const measure = qtyBtn.getAttribute('data-measure') || null;
      adjustSelection(itemId, variantIdx, measure, action === 'inc' ? 1 : -1);
      return;
    }

    const algBtn = e.target.closest('[data-allergen-item]');
    if (algBtn) {
      openAllergenModal(algBtn.getAttribute('data-allergen-item'), algBtn);
      return;
    }

    const clearBtn = e.target.closest('#menuTableClearBtn');
    if (clearBtn) {
      clearSelection();
      closeModal(tableModalEl);
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const which = closeBtn.getAttribute('data-close-modal');
      closeModal(which === 'allergen' ? allergenModalEl : tableModalEl);
      return;
    }

    if (e.target === allergenModalEl) {
      closeModal(allergenModalEl);
    } else if (e.target === tableModalEl) {
      closeModal(tableModalEl);
    }
  });

  tableBarBtnEl.addEventListener('click', () => {
    renderTableModalBody();
    openModal(tableModalEl, tableBarBtnEl);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (allergenModalEl.classList.contains('active')) closeModal(allergenModalEl);
    if (tableModalEl.classList.contains('active')) closeModal(tableModalEl);
  });

  /* -------- Render Iniziale -------- */
  renderCategoryTabs();
  renderMenuList();
  renderTableBar();
  centerActivePill();
});
