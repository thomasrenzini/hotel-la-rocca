/* ============================================================
   main.js – Hotel la Rocca | Interazioni principali
   ============================================================ */

/* -------- Configurazione Passepartout Cloud (Booking Engine + Preventivi) -------- */
const PASSEPARTOUT_PORTAL_ID = '26361';
const PASSEPARTOUT_SUPPORTED_LANGS = ['it', 'en', 'de', 'fr'];

function getCurrentPageLang() {
  const htmlLang = (document.documentElement.lang || '').toLowerCase().slice(0, 2);
  if (PASSEPARTOUT_SUPPORTED_LANGS.includes(htmlLang)) return htmlLang;
  const pathMatch = window.location.pathname.match(/^\/(en|de|fr)(?:\/|$)/i);
  if (pathMatch) return pathMatch[1].toLowerCase();
  return 'it';
}

function getPassepartoutBookingUrl(lang = getCurrentPageLang()) {
  const safeLang = PASSEPARTOUT_SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  return `https://booking.passepartout.cloud/booking?oidPortale=${PASSEPARTOUT_PORTAL_ID}&lingua=${safeLang}`;
}

function getPassepartoutQuoteUrl(lang = getCurrentPageLang()) {
  const safeLang = PASSEPARTOUT_SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  return `https://booking.passepartout.cloud/booking/formv1?oidPortale=${PASSEPARTOUT_PORTAL_ID}&lingua=${safeLang}`;
}

const CRM_BOOKING_URL = getPassepartoutBookingUrl();

document.addEventListener('DOMContentLoaded', () => {

  /* -------- Navbar scroll effect (rAF-throttled, zero forced reflow) -------- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    let navTicking = false;
    let lastScrolled = null;

    const updateNavbarScroll = () => {
      navTicking = false;
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        navbar.classList.toggle('scrolled', isScrolled);
      }
    };

    const onScroll = () => {
      if (!navTicking) {
        navTicking = true;
        window.requestAnimationFrame(updateNavbarScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.requestAnimationFrame(updateNavbarScroll);
  }

  /* -------- Grand Header: Hamburger & Overlay Drawer -------- */
  const navMenuBtn = document.getElementById('navMenuBtn') || document.querySelector('.nav-menu-btn') || document.querySelector('.nav-toggle');
  const navOverlay = document.getElementById('navOverlay') || document.querySelector('.nav-overlay');
  const navOverlayClose = document.getElementById('navOverlayClose') || document.querySelector('.nav-overlay-close');
  const navOverlayBackdrop = document.getElementById('navOverlayBackdrop') || document.querySelector('.nav-overlay-backdrop');

  const openNavOverlay = () => {
    if (navOverlay) {
      navOverlay.classList.add('open');
      navOverlay.setAttribute('aria-hidden', 'false');
      if (navMenuBtn) navMenuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeNavOverlay = () => {
    if (navOverlay) {
      navOverlay.classList.remove('open');
      navOverlay.setAttribute('aria-hidden', 'true');
      if (navMenuBtn) navMenuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  if (navMenuBtn) {
    navMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (navOverlay && navOverlay.classList.contains('open')) {
        closeNavOverlay();
      } else {
        openNavOverlay();
      }
    });
  }

  if (navOverlayClose) {
    navOverlayClose.addEventListener('click', (e) => {
      e.preventDefault();
      closeNavOverlay();
    });
  }

  if (navOverlayBackdrop) {
    navOverlayBackdrop.addEventListener('click', closeNavOverlay);
  }

  // Close overlay on link click inside drawer
  if (navOverlay) {
    navOverlay.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeNavOverlay();
      });
    });
  }

  // Close overlay on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navOverlay && navOverlay.classList.contains('open')) {
      closeNavOverlay();
    }
  });

  /* -------- Active nav link (Primary list + Overlay drawer) -------- */
  function normalizeNavSlug(path) {
    if (!path) return 'index';
    let slug = path.split('/').pop().split('?')[0].split('#')[0].toLowerCase();
    slug = slug.replace(/\.html$/, '');
    if (!slug || slug === '.' || slug === 'en' || slug === 'de' || slug === 'fr') return 'index';
    return slug;
  }

  const currentSlug = normalizeNavSlug(window.location.pathname);
  const allNavLinks = document.querySelectorAll('.nav-primary-list a, .nav-overlay-links a, .nav-links a:not(.btn)');
  allNavLinks.forEach(link => {
    link.classList.remove('active');
    const rawHref = link.getAttribute('href') || '';
    const linkSlug = normalizeNavSlug(rawHref);
    
    if (linkSlug === currentSlug) {
      link.classList.add('active');
    }
  });

  /* -------- Shop Button Action -------- */
  document.querySelectorAll('.nav-shop-action').forEach(shopBtn => {
    shopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Mostra messaggio informativo elegante coordinato con la palette del brand
      const currentLang = document.documentElement.lang || 'it';
      const messages = {
        it: "Boutique & Gift Card: Il nostro shop online esclusivo sarà presto disponibile. Per informazioni o regali personalizzati, contattaci direttamente alla reception.",
        en: "Boutique & Gift Cards: Our exclusive online store will be available soon. For bespoke inquiries or gift vouchers, please contact reception directly.",
        de: "Boutique & Gutscheine: Unser exklusiver Online-Shop steht in Kürze zur Verfügung. Für Anfragen oder Geschenkgutscheine wenden Sie sich bitte direkt an die Rezeption.",
        fr: "Boutique & Cartes Cadeaux : Notre boutique en ligne exclusive sera bientôt disponible. Pour toute demande ou bon cadeau, contactez directement la réception."
      };
      alert(messages[currentLang] || messages.it);
    });
  });

  /* -------- Passepartout Booking Engine (<a>) & Modulo Preventivi formv1 (<button>) -------- */
  const initCrmBookingLinks = () => {
    const bookingButtons = document.querySelectorAll('[data-crm-booking], .btn-richiedi');
    if (!bookingButtons.length) return;

    const currentLang = getCurrentPageLang();
    const bookingUrl = getPassepartoutBookingUrl(currentLang);
    const quoteUrl = getPassepartoutQuoteUrl(currentLang);

    const modalCopyByLang = {
      it: {
        overline: 'Hotel La Rocca • San Marino',
        title: 'Richiedi un Preventivo',
        roomLabel: 'Camera selezionata:',
        bookOnline: 'Prenota subito online',
        closeLabel: 'Chiudi finestra preventivo',
        iframeTitle: 'Modulo richiesta preventivo Passepartout – Hotel La Rocca',
        loading: 'Caricamento modulo preventivo…'
      },
      en: {
        overline: 'Hotel La Rocca • San Marino',
        title: 'Request a Quote',
        roomLabel: 'Selected room:',
        bookOnline: 'Book online now',
        closeLabel: 'Close quote window',
        iframeTitle: 'Passepartout quote request form – Hotel La Rocca',
        loading: 'Loading quote form…'
      },
      de: {
        overline: 'Hotel La Rocca • San Marino',
        title: 'Unverbindliches Angebot',
        roomLabel: 'Gewähltes Zimmer:',
        bookOnline: 'Direkt online buchen',
        closeLabel: 'Angebotsfenster schließen',
        iframeTitle: 'Passepartout Angebotsformular – Hotel La Rocca',
        loading: 'Angebotsformular wird geladen…'
      },
      fr: {
        overline: 'Hôtel La Rocca • Saint-Marin',
        title: 'Demander un Devis',
        roomLabel: 'Chambre sélectionnée :',
        bookOnline: 'Réserver en ligne',
        closeLabel: 'Fermer la fenêtre de devis',
        iframeTitle: 'Formulaire de demande de devis Passepartout – Hôtel La Rocca',
        loading: 'Chargement du formulaire…'
      }
    };

    const genericRoomValues = new Set([
      '',
      'da definire',
      'to be defined',
      'noch festzulegen',
      'à définir'
    ]);

    const mobileQuoteMq = window.matchMedia('(max-width: 768px)');
    let quoteModalEl = null;
    let quoteIframeEl = null;
    let quoteLoaderEl = null;
    let quoteRoomBadgeEl = null;
    let quoteCloseBtnEl = null;
    let lastTriggerEl = null;

    const closeQuoteModal = () => {
      if (!quoteModalEl || !quoteModalEl.classList.contains('active')) return;
      quoteModalEl.classList.remove('active');
      quoteModalEl.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    };

    const ensureQuoteModal = () => {
      if (quoteModalEl) return quoteModalEl;
      const copy = modalCopyByLang[currentLang] || modalCopyByLang.it;

      const overlay = document.createElement('div');
      overlay.className = 'pp-quote-modal-overlay';
      overlay.id = 'ppQuoteModal';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `
        <div class="pp-quote-modal" role="dialog" aria-modal="true" aria-labelledby="ppQuoteModalTitle">
          <div class="pp-quote-modal-header">
            <div class="pp-quote-modal-heading">
              <span class="pp-quote-modal-overline">${copy.overline}</span>
              <h2 class="pp-quote-modal-title" id="ppQuoteModalTitle">${copy.title}</h2>
              <p class="pp-quote-modal-room" hidden></p>
            </div>
            <div class="pp-quote-modal-actions">
              <a href="${bookingUrl}" target="_blank" rel="noopener noreferrer" class="pp-quote-booking-link">
                <span>${copy.bookOnline}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
              <button type="button" class="pp-quote-modal-close" aria-label="${copy.closeLabel}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
          <div class="pp-quote-modal-body">
            <div class="pp-quote-loader" aria-live="polite">
              <span class="pp-quote-spinner" aria-hidden="true"></span>
              <span>${copy.loading}</span>
            </div>
            <iframe class="pp-quote-iframe" frameborder="0" width="100%" height="740" referrerpolicy="unsafe-url" title="${copy.iframeTitle}"></iframe>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);
      quoteModalEl = overlay;
      quoteIframeEl = overlay.querySelector('.pp-quote-iframe');
      quoteLoaderEl = overlay.querySelector('.pp-quote-loader');
      quoteRoomBadgeEl = overlay.querySelector('.pp-quote-modal-room');
      quoteCloseBtnEl = overlay.querySelector('.pp-quote-modal-close');

      quoteIframeEl.addEventListener('load', () => {
        if (quoteIframeEl.getAttribute('src')) {
          quoteLoaderEl.classList.add('is-hidden');
        }
      });

      quoteCloseBtnEl.addEventListener('click', closeQuoteModal);
      overlay.addEventListener('click', (evt) => {
        if (evt.target === overlay) closeQuoteModal();
      });
      document.addEventListener('keydown', (evt) => {
        if (evt.key === 'Escape' && quoteModalEl.classList.contains('active')) {
          closeQuoteModal();
        }
      });

      return overlay;
    };

    const openQuoteModal = (cameraName, triggerEl) => {
      const copy = modalCopyByLang[currentLang] || modalCopyByLang.it;
      lastTriggerEl = triggerEl || null;
      ensureQuoteModal();

      const cleanedRoom = (cameraName || '').trim();
      if (cleanedRoom && !genericRoomValues.has(cleanedRoom.toLowerCase())) {
        quoteRoomBadgeEl.textContent = `${copy.roomLabel} ${cleanedRoom}`;
        quoteRoomBadgeEl.hidden = false;
      } else {
        quoteRoomBadgeEl.textContent = '';
        quoteRoomBadgeEl.hidden = true;
      }

      if (quoteIframeEl.getAttribute('src') !== quoteUrl) {
        quoteLoaderEl.classList.remove('is-hidden');
        quoteIframeEl.setAttribute('src', quoteUrl);
      }

      quoteModalEl.classList.add('active');
      quoteModalEl.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      window.requestAnimationFrame(() => {
        if (quoteCloseBtnEl) quoteCloseBtnEl.focus();
      });
    };

    const openQuoteInNewTab = () => {
      const tempLink = document.createElement('a');
      tempLink.href = quoteUrl;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener';
      tempLink.setAttribute('referrerpolicy', 'unsafe-url');
      tempLink.style.display = 'none';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    };

    bookingButtons.forEach(btn => {
      if (btn.tagName === 'A') {
        btn.setAttribute('href', bookingUrl);
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');

        btn.addEventListener('click', () => {
          if (typeof closeNavOverlay === 'function') {
            closeNavOverlay();
          }
        });
        return;
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (typeof closeNavOverlay === 'function') {
          closeNavOverlay();
        }

        if (mobileQuoteMq.matches) {
          openQuoteInNewTab();
        } else {
          openQuoteModal(btn.getAttribute('data-camera'), btn);
        }
      });
    });
  };

  initCrmBookingLinks();

  /* -------- Reveal on Scroll (Intersection Observer) -------- */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* -------- Room Carousels Logic -------- */
  const roomCarousels = document.querySelectorAll('.room-carousel');
  roomCarousels.forEach(carousel => {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const thumbs = carousel.querySelectorAll('.carousel-thumb');
    const currentNumEl = carousel.querySelector('.carousel-counter .current-slide, .carousel-counter .current');
    const btnPrev = carousel.querySelector('.carousel-arrow.prev');
    const btnNext = carousel.querySelector('.carousel-arrow.next');

    if (!slides.length) return;

    let currentIndex = 0;

    const goToSlide = (index) => {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;

      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      thumbs.forEach((t, i) => t.classList.toggle('active', i === index));

      if (currentNumEl) currentNumEl.textContent = index + 1;
      currentIndex = index;

      // Scroll thumbnail into view if needed
      if (thumbs[index]) {
        thumbs[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    };

    if (btnPrev) {
      btnPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(currentIndex - 1);
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(currentIndex + 1);
      });
    }

    thumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(idx);
      });
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    const viewport = carousel.querySelector('.carousel-viewport');
    if (viewport) {
      viewport.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      viewport.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) goToSlide(currentIndex + 1);
          else goToSlide(currentIndex - 1);
        }
      }, { passive: true });
    }
  });

  /* -------- Lightbox Gallery (supports .carousel-slide and standalone images) -------- */
  const lightboxOverlay = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');

  let galleryImages = [];
  let currentImageIndex = 0;

  const clickableImages = document.querySelectorAll('.carousel-slide img, .room-gallery-item img, [data-lightbox]');
  if (clickableImages.length > 0 && lightboxOverlay) {
    clickableImages.forEach((img) => {
      const src = img.src;
      if (!galleryImages.includes(src)) {
        galleryImages.push(src);
      }
      img.addEventListener('click', () => {
        currentImageIndex = galleryImages.indexOf(src);
        openLightbox(src);
      });
    });
  }

  function openLightbox(src) {
    if (lightboxImg && lightboxOverlay) {
      lightboxImg.src = src;
      lightboxOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightboxOverlay) {
      lightboxOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function showPrevImage() {
    if (!galleryImages.length) return;
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentImageIndex];
  }

  function showNextImage() {
    if (!galleryImages.length) return;
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentImageIndex];
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrevImage(); });
  if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNextImage(); });

  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxOverlay || !lightboxOverlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
  });

  /* -------- Smooth Scroll for anchor links -------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* -------- Counter Animation (if present) -------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute('data-count'));
          let current = 0;
          const increment = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            entry.target.textContent = current;
          }, 25);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  /* -------- Smart Mini-Tag / Badge Camere su Mobile -------- */
  const initRoomAmenitiesMobile = () => {
    const roomAmenitiesContainers = document.querySelectorAll('.room-amenities');
    if (!roomAmenitiesContainers.length) return;

    // Rileva lingua corrente dal tag <html lang="...">
    const lang = (document.documentElement.lang || 'it').toLowerCase();
    const i18nLabels = {
      it: { more: (n) => `+${n}`, less: 'Mostra meno' },
      en: { more: (n) => `+${n}`, less: 'Show less' },
      de: { more: (n) => `+${n}`, less: 'Weniger anzeigen' },
      fr: { more: (n) => `+${n}`, less: 'Voir moins' }
    };
    const t = i18nLabels[lang] || i18nLabels.it;

    roomAmenitiesContainers.forEach(container => {
      const oldToggle = container.querySelector('.room-amenity-toggle');
      if (oldToggle) oldToggle.remove();

      const badges = Array.from(container.querySelectorAll('.room-amenity-badge'));
      if (badges.length > 3) {
        badges.forEach((badge, index) => {
          if (index >= 3) {
            badge.classList.add('badge-hidden-mobile');
          } else {
            badge.classList.remove('badge-hidden-mobile');
          }
        });

        const remainingCount = badges.length - 3;
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'room-amenity-toggle';
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', `${t.more(remainingCount)}`);
        toggleBtn.innerHTML = `<span>${t.more(remainingCount)}</span>`;

        toggleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const isExpanded = container.classList.toggle('is-expanded');
          toggleBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
          toggleBtn.innerHTML = `<span>${isExpanded ? t.less : t.more(remainingCount)}</span>`;
        });

        container.appendChild(toggleBtn);
      }
    });
  };

  initRoomAmenitiesMobile();

  /* -------- Navigazione Categorie Camere (Tendina Flottante Mobile + Smooth Scroll) -------- */
  const initRoomsCategoryNav = () => {
    const nav = document.querySelector('.rooms-category-nav');
    if (!nav) return;

    const toggleBtn = nav.querySelector('.rooms-category-toggle');
    const toggleLabel = nav.querySelector('.rooms-category-toggle-label');
    const pills = Array.from(nav.querySelectorAll('.rooms-category-pill'));

    const closeDropdown = () => {
      nav.classList.remove('is-open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    };

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = nav.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    pills.forEach(pill => {
      pill.addEventListener('click', (e) => {
        const href = pill.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        // FASE READ prima di ogni mutazione DOM (evita forced reflow)
        const navEl = document.getElementById('navbar');
        const navHeight = navEl ? navEl.getBoundingClientRect().height : 72;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        const selectedLabel = pill.getAttribute('data-cat-label')
          || pill.querySelector('.cat-dd-title')?.textContent.trim()
          || pill.textContent.trim();

        // FASE WRITE raggruppata
        pills.forEach(p => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        if (toggleLabel && selectedLabel) {
          toggleLabel.textContent = selectedLabel;
        }
        closeDropdown();

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'smooth'
        });

        if (history.replaceState) {
          history.replaceState(null, '', href);
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target)) {
        closeDropdown();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeDropdown();
      }
    });
  };

  initRoomsCategoryNav();

  /* -------- Horizontal Carousel Controls (Infinite Loop + rAF, zero forced reflow) -------- */
  const initHorizontalScrollNav = ({ gridSelector, prevId, nextId, cardSelector, edgeThreshold = 16 }) => {
    const grid = document.querySelector(gridSelector);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);

    if (!grid || (!prevBtn && !nextBtn)) return;

    // Frecce sempre attive e cliccabili (loop infinito)
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    let cachedStep = 0;

    const scrollByStep = (dir) => {
      window.requestAnimationFrame(() => {
        if (!cachedStep) {
          const card = grid.querySelector(cardSelector);
          const styles = window.getComputedStyle(grid);
          const gap = parseFloat(styles.columnGap || styles.gap) || 16;
          cachedStep = (card ? card.getBoundingClientRect().width : grid.clientWidth) + gap;
        }
        const scrollLeft = grid.scrollLeft;
        const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
        if (maxScroll <= 4) return;

        if (dir > 0) {
          if (scrollLeft >= maxScroll - edgeThreshold) {
            grid.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            grid.scrollBy({ left: cachedStep, behavior: 'smooth' });
          }
        } else {
          if (scrollLeft <= edgeThreshold) {
            grid.scrollTo({ left: maxScroll, behavior: 'smooth' });
          } else {
            grid.scrollBy({ left: -cachedStep, behavior: 'smooth' });
          }
        }
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        scrollByStep(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        scrollByStep(1);
      });
    }

    window.addEventListener('resize', () => { cachedStep = 0; }, { passive: true });
  };

  initHorizontalScrollNav({
    gridSelector: '.rooms-grid',
    prevId: 'roomsScrollPrev',
    nextId: 'roomsScrollNext',
    cardSelector: '.room-card',
    edgeThreshold: 16
  });

  initHorizontalScrollNav({
    gridSelector: '#servizi-preview .services-grid',
    prevId: 'servicesScrollPrev',
    nextId: 'servicesScrollNext',
    cardSelector: '.service-card',
    edgeThreshold: 16
  });

  initHorizontalScrollNav({
    gridSelector: '#recensioni .reviews-grid',
    prevId: 'reviewsScrollPrev',
    nextId: 'reviewsScrollNext',
    cardSelector: '.review-card',
    edgeThreshold: 16
  });

  /* -------- Home Showcase Gallery Carousel (FOTO CHE SCORRONO – loop infinito, solo frecce, rAF) -------- */
  const initHomeGalleryCarousel = () => {
    const carousel = document.getElementById('homeGalleryCarousel');
    if (!carousel) return;

    const track = carousel.querySelector('.home-gallery-track');
    const cards = Array.from(carousel.querySelectorAll('.home-gallery-card'));
    const prevBtn = carousel.querySelector('.home-gallery-arrow.prev');
    const nextBtn = carousel.querySelector('.home-gallery-arrow.next');

    if (!track || !cards.length) return;

    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    let cachedStep = 0;
    window.addEventListener('resize', () => { cachedStep = 0; }, { passive: true });

    const scrollStep = (dir) => {
      window.requestAnimationFrame(() => {
        if (!cachedStep) {
          const styles = window.getComputedStyle(track);
          const gap = parseFloat(styles.columnGap || styles.gap) || 20;
          cachedStep = cards[0].getBoundingClientRect().width + gap;
        }
        const scrollLeft = track.scrollLeft;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (maxScroll <= 4) return;

        if (dir > 0) {
          if (scrollLeft >= maxScroll - 14) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            track.scrollBy({ left: cachedStep, behavior: 'smooth' });
          }
        } else {
          if (scrollLeft <= 14) {
            track.scrollTo({ left: maxScroll, behavior: 'smooth' });
          } else {
            track.scrollBy({ left: -cachedStep, behavior: 'smooth' });
          }
        }
      });
    };

    // Auto-scroll fluido (rispetta prefers-reduced-motion e pausa su hover/touch/lightbox)
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let autoplayTimer = null;
    let isPaused = false;

    const startAutoplay = () => {
      if (prefersReduced || autoplayTimer) return;
      autoplayTimer = setInterval(() => {
        const lb = document.getElementById('lightbox');
        if (isPaused || document.hidden || (lb && lb.classList.contains('active'))) return;
        scrollStep(1);
      }, 4200);
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const restartAutoplay = () => {
      stopAutoplay();
      if (!isPaused) startAutoplay();
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        scrollStep(-1);
        restartAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        scrollStep(1);
        restartAutoplay();
      });
    }

    carousel.addEventListener('mouseenter', () => { isPaused = true; });
    carousel.addEventListener('mouseleave', () => { isPaused = false; });
    carousel.addEventListener('focusin', () => { isPaused = true; });
    carousel.addEventListener('focusout', () => { isPaused = false; });
    track.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
    track.addEventListener('touchend', () => {
      setTimeout(() => { isPaused = false; }, 3500);
    }, { passive: true });

    startAutoplay();
  };

  initHomeGalleryCarousel();

  /* -------- Practical Info Cards "Leggi di più" Toggle -------- */
  document.querySelectorAll('.btn-toggle-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.service-card') || btn.parentElement;
      if (!card) return;

      const extra = card.querySelector('.practical-info-extra');
      const body = card.querySelector('.practical-info-body');

      let isExpanded = false;
      if (extra) {
        isExpanded = extra.classList.toggle('is-visible');
      } else if (body) {
        isExpanded = body.classList.toggle('expanded');
      }
      btn.classList.toggle('is-expanded', isExpanded);

      const moreText = btn.getAttribute('data-more') || 'Leggi di più';
      const lessText = btn.getAttribute('data-less') || 'Riduci';

      const labelSpan = btn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = isExpanded ? lessText : moreText;
      }
    });
  });

  /* -------- Cookie Consent Banner & Google Maps Preventive Blocking -------- */
  function initCookieConsent() {
    const consentKey = 'cookie_consent';
    const consent = localStorage.getItem(consentKey);

    // Determine current language from html lang attribute or path
    let lang = document.documentElement.lang || 'it';
    const path = window.location.pathname.toLowerCase();
    if (path.includes('/en/') || path.endsWith('/en')) lang = 'en';
    else if (path.includes('/de/') || path.endsWith('/de')) lang = 'de';
    else if (path.includes('/fr/') || path.endsWith('/fr')) lang = 'fr';

    const privacyLink = 'privacy';

    const translations = {
      it: {
        text: "Utilizziamo cookie tecnici necessari al funzionamento del sito e, previo tuo consenso, cookie di terze parti (Google Maps) per mostrarti la mappa interattiva. Puoi accettare tutti i cookie o continuare solo con i cookie tecnici. Consulta la nostra <a href='" + privacyLink + "'>Privacy Policy</a>.",
        btnReject: "Rifiuta",
        btnAccept: "Accetta",
        mapBlocked: "La mappa interattiva di Google Maps richiede l'accettazione dei cookie di terze parti.",
        mapEnable: "Abilita Mappa ora",
        mapExternal: "Apri su Google Maps &rarr;"
      },
      en: {
        text: "We use technical cookies necessary for website operation and, with your consent, third-party cookies (Google Maps) to display our interactive map. You can accept all cookies or continue with technical cookies only. Read our <a href='" + privacyLink + "'>Privacy Policy</a>.",
        btnReject: "Reject",
        btnAccept: "Accept",
        mapBlocked: "The interactive Google Maps requires acceptance of third-party cookies.",
        mapEnable: "Enable Map now",
        mapExternal: "Open in Google Maps &rarr;"
      },
      de: {
        text: "Wir verwenden technisch notwendige Cookies für den Betrieb der Website und mit Ihrer Einwilligung Cookies von Drittanbietern (Google Maps) zur Anzeige der interaktiven Karte. Sie können alle Cookies akzeptieren oder nur mit technischen Cookies fortfahren. Weitere Informationen in unserer <a href='" + privacyLink + "'>Datenschutzerklärung</a>.",
        btnReject: "Ablehnen",
        btnAccept: "Akzeptieren",
        mapBlocked: "Die interaktive Google Maps Karte erfordert die Annahme von Drittanbieter-Cookies.",
        mapEnable: "Karte jetzt aktivieren",
        mapExternal: "In Google Maps öffnen &rarr;"
      },
      fr: {
        text: "Nous utilisons des cookies techniques nécessaires au fonctionnement du site et, avec votre consentement, des cookies tiers (Google Maps) pour afficher notre carte interactive. Vous pouvez accepter tous les cookies ou continuer uniquement avec les cookies techniques. Consultez notre <a href='" + privacyLink + "'>Politique de Confidentialité</a>.",
        btnReject: "Refuser",
        btnAccept: "Accepter",
        mapBlocked: "La carte interactive Google Maps nécessite l'acceptation des cookies tiers.",
        mapEnable: "Activer la Carte",
        mapExternal: "Ouvrir dans Google Maps &rarr;"
      }
    };

    const t = translations[lang] || translations.it;

    // Handle Google Maps in location pages
    const mapIframe = document.querySelector('.location-map iframe');
    const mapContainer = document.querySelector('.location-map');

    function updateMapDisplay(isAccepted) {
      if (!mapContainer || !mapIframe) return;
      let placeholder = document.getElementById('map-cookie-placeholder');

      if (isAccepted) {
        const targetSrc = mapIframe.getAttribute('data-src') || mapIframe.getAttribute('src');
        if (targetSrc && mapIframe.src !== targetSrc) {
          mapIframe.src = targetSrc;
        }
        mapIframe.style.display = 'block';
        if (placeholder) placeholder.style.display = 'none';
      } else {
        const curSrc = mapIframe.getAttribute('src');
        if (curSrc && curSrc !== 'about:blank' && !curSrc.startsWith('data:')) {
          mapIframe.setAttribute('data-src', curSrc);
          mapIframe.removeAttribute('src');
        }
        mapIframe.style.display = 'none';

        if (!placeholder) {
          placeholder = document.createElement('div');
          placeholder.id = 'map-cookie-placeholder';
          placeholder.className = 'map-cookie-placeholder';
          placeholder.innerHTML = `
            <div class="map-placeholder-content">
              <svg class="map-placeholder-icon" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#C5A059" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <h4>Google Maps</h4>
              <p>${t.mapBlocked}</p>
              <div class="map-placeholder-buttons">
                <button type="button" class="btn btn-primary" id="btn-enable-map">${t.mapEnable}</button>
                <a href="https://maps.google.com/?q=Salita+Alla+Rocca+35+47890+San+Marino" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${t.mapExternal}</a>
              </div>
            </div>
          `;
          mapContainer.appendChild(placeholder);

          const enableBtn = placeholder.querySelector('#btn-enable-map');
          if (enableBtn) {
            enableBtn.addEventListener('click', () => {
              localStorage.setItem(consentKey, 'accepted');
              updateMapDisplay(true);
              hideCookieBanner();
            });
          }
        } else {
          placeholder.style.display = 'flex';
        }
      }
    }

    // Initialize map state
    if (mapContainer && mapIframe) {
      updateMapDisplay(consent === 'accepted');
    }

    // Cookie Banner
    if (!consent) {
      let banner = document.getElementById('cookie-banner');
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'cookie-banner';
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Informativa Cookie');
        banner.innerHTML = `
          <div class="cookie-banner-content">
            <div class="cookie-banner-text">
              <span class="cookie-shield-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C5A059" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="m9 12 2 2 4-4"/>
                </svg>
              </span>
              <p>${t.text}</p>
            </div>
            <div class="cookie-banner-actions">
              <button type="button" class="cookie-btn cookie-btn-reject" id="cookie-btn-reject">${t.btnReject}</button>
              <button type="button" class="cookie-btn cookie-btn-accept" id="cookie-btn-accept">${t.btnAccept}</button>
            </div>
          </div>
        `;
        document.body.appendChild(banner);

        setTimeout(() => {
          banner.classList.add('visible');
        }, 300);

        const acceptBtn = banner.querySelector('#cookie-btn-accept');
        const rejectBtn = banner.querySelector('#cookie-btn-reject');

        if (acceptBtn) {
          acceptBtn.addEventListener('click', () => {
            localStorage.setItem(consentKey, 'accepted');
            hideCookieBanner();
            updateMapDisplay(true);
          });
        }

        if (rejectBtn) {
          rejectBtn.addEventListener('click', () => {
            localStorage.setItem(consentKey, 'rejected');
            hideCookieBanner();
            updateMapDisplay(false);
          });
        }
      }
    }

    function hideCookieBanner() {
      const b = document.getElementById('cookie-banner');
      if (b) {
        b.classList.remove('visible');
        setTimeout(() => {
          b.remove();
        }, 400);
      }
    }
  }

  initCookieConsent();

  /* -------- Inizializzazione icone Lucide (se differite) -------- */
  /* -------- Video Panoramico Dove Siamo (autoplay loop lazy-loaded, non interattivo) -------- */
  const ambientVideos = document.querySelectorAll('.dove-video-player[data-src]');
  if (ambientVideos.length > 0) {
    const startAmbientVideo = (video) => {
      if (video.dataset.loaded === 'true') {
        if (video.paused) video.play().catch(() => {});
        return;
      }
      video.dataset.loaded = 'true';
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.src = video.dataset.src;
      video.load();

      const attemptPlay = () => {
        const p = video.play();
        if (p !== undefined) {
          p.catch(() => {
            const unlock = () => {
              video.muted = true;
              video.play().catch(() => {});
            };
            window.addEventListener('touchstart', unlock, { passive: true, once: true });
            window.addEventListener('click', unlock, { passive: true, once: true });
          });
        }
      };

      attemptPlay();
      video.addEventListener('canplay', () => {
        if (video.paused) attemptPlay();
      }, { once: true });
    };

    if ('IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAmbientVideo(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '350px 0px' });

      ambientVideos.forEach((video) => videoObserver.observe(video));
    } else {
      ambientVideos.forEach(startAmbientVideo);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        ambientVideos.forEach((video) => {
          if (video.dataset.loaded === 'true' && video.paused) {
            video.play().catch(() => {});
          }
        });
      }
    });
  }

  if (window.lucide && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }

});

/* -------- Hero Video Autoplay Management -------- */
function initHeroVideo() {
  const heroVideo = document.getElementById('heroVideo');
  if (heroVideo) {
    // Forziamo le proprietà muted via JS (indispensabile per iOS Safari e Chrome Mobile)
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;

    const tryPlay = () => {
      const playPromise = heroVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Fallback di riserva se il dispositivo (es. Low Power Mode iOS) blocca l'autoplay iniziale
          const unlock = () => {
            heroVideo.play().catch(() => {});
            ['touchstart', 'scroll', 'click'].forEach(evt => {
              window.removeEventListener(evt, unlock);
            });
          };
          ['touchstart', 'scroll', 'click'].forEach(evt => {
            window.addEventListener(evt, unlock, { passive: true, once: true });
          });
        });
      }
    };

    if (heroVideo.paused) {
      tryPlay();
    }
  }
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initHeroVideo();
} else {
  document.addEventListener('DOMContentLoaded', initHeroVideo);
}

