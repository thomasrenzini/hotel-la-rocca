/* ============================================================================
   js/menu-data.js – Listino Ufficiale Doda' Caffè (Hotel La Rocca San Marino)
   ============================================================================
   FILE UNICO CENTRALIZZATO: aggiorna qui prezzi, piatti, descrizioni o
   allergeni per modificare automaticamente tutte e 4 le lingue (IT/EN/DE/FR).

   Struttura di ogni voce:
   - id: codice univoco del prodotto
   - name: { it, en, de, fr }
   - desc (opzionale): ingredienti / formati in { it, en, de, fr }
   - note (opzionale): nota stagionale (es. solo estate, solo inverno)
   - price: prezzo numerico (es. 8.5 per € 8,50), oppure variants: [...]
   - glassPrice / bottlePrice (solo categoria "vini")
   - allergens: array numerico [1..14] (vedi tabella "allergens" in alto)
   - frozen: true se prodotto congelato (*)
   - badge: "titano" (del Titano) oppure "casa" (della casa)
   ============================================================================ */

window.DODA_MENU_DATA = {
  "copertoPrice": 1.0,
  "storageKey": "doda_table_v1",
  "ui": {
    "it": {
      "backToBar": "Torna al Bar",
      "heroOverline": "Doda' Caffè · Hotel La Rocca",
      "heroTitle": "Il Menu del Bar",
      "heroSubtitle": "Caffetteria, piadine, pizze, snack, birre artigianali, drink e vini selezionati nel cuore di San Marino.",
      "searchPlaceholder": "Cerca nel menù...",
      "searchClear": "Cancella ricerca",
      "allergensBtn": "Allergeni",
      "allergensBtnAria": "Apri la legenda degli allergeni",
      "allergenItemAria": "Dettagli allergeni per",
      "resultsTitle": "Risultati della ricerca",
      "resultsEmpty": "Nessun prodotto trovato per «{query}». Prova con un’altra parola o scegli una categoria.",
      "itemsCountOne": "1 proposta",
      "itemsCountMany": "{n} proposte",
      "copertoCategoryNote": "Per questa categoria si applica il coperto di € 1,00 a persona.",
      "copertoSummaryNote": "+ Coperto € 1,00 a persona (applicabile ai piatti selezionati)",
      "frozenLabel": "* prodotto congelato",
      "allergenLegendTitle": "Legenda Allergeni",
      "allergenLegendSubtitle": "I numeri indicati accanto ai prodotti corrispondono ai 14 allergeni alimentari.",
      "allergenHighlightHeading": "Allergeni presenti in questo prodotto",
      "allergenAllHeading": "Tutti i 14 allergeni",
      "allergenDisclaimer": "Si prega la clientela di segnalare al personale eventuali intolleranze o allergie alimentari prima di ordinare.",
      "menuValidityNote": "Il menù digitale riporta prodotti e prezzi della carta del locale. Per eventuali aggiornamenti fa fede il menù disponibile al tavolo.",
      "badgeTitano": "del Titano",
      "badgeCasa": "della casa",
      "colGlass": "Calice",
      "colBottle": "Bottiglia",
      "priceOnRequest": "s.q.",
      "addAria": "Aggiungi",
      "removeAria": "Rimuovi",
      "tableBarTitle": "Il mio tavolo",
      "tableBarOne": "1 articolo",
      "tableBarMany": "{n} articoli",
      "tableBarCta": "Vedi riepilogo",
      "tableModalOverline": "Doda' Caffè · Il mio tavolo",
      "tableModalTitle": "La tua selezione",
      "tableModalSubtitle": "Mostra al bancone o al cameriere",
      "tableEmptyTitle": "La tua selezione è vuota",
      "tableEmptyText": "Tocca il pulsante + accanto ai prodotti del menù per creare il tuo promemoria da mostrare al personale.",
      "tableEstimatedTotal": "Totale stimato",
      "tableDisclaimer": "Promemoria locale: non invia alcun ordine automatico. Mostra questa schermata al bancone o al cameriere.",
      "tableClearBtn": "Svuota selezione",
      "closeBtn": "Chiudi"
    },
    "en": {
      "backToBar": "Back to the Bar",
      "heroOverline": "Doda' Caffè · Hotel La Rocca",
      "heroTitle": "The Bar Menu",
      "heroSubtitle": "Coffee bar, Romagna piadine, pizzas, snacks, craft beers, cocktails and selected wines in the heart of San Marino.",
      "searchPlaceholder": "Search the menu...",
      "searchClear": "Clear search",
      "allergensBtn": "Allergens",
      "allergensBtnAria": "Open allergen legend",
      "allergenItemAria": "Allergen details for",
      "resultsTitle": "Search results",
      "resultsEmpty": "No items found for “{query}”. Try another word or browse the categories above.",
      "itemsCountOne": "1 item",
      "itemsCountMany": "{n} items",
      "copertoCategoryNote": "A € 1.00 cover charge per person applies to this category.",
      "copertoSummaryNote": "+ € 1.00 cover charge per person (applies to selected dishes)",
      "frozenLabel": "* frozen product",
      "allergenLegendTitle": "Allergen Guide",
      "allergenLegendSubtitle": "Numbers shown next to menu items correspond to the 14 EU food allergens.",
      "allergenHighlightHeading": "Allergens in this item",
      "allergenAllHeading": "All 14 allergens",
      "allergenDisclaimer": "Please inform our staff of any food allergies or intolerances before ordering.",
      "menuValidityNote": "This digital menu reflects the bar’s current selection and prices. In case of updates, the printed menu at the table prevails.",
      "badgeTitano": "from Mount Titano",
      "badgeCasa": "house special",
      "colGlass": "Glass",
      "colBottle": "Bottle",
      "priceOnRequest": "on request",
      "addAria": "Add",
      "removeAria": "Remove",
      "tableBarTitle": "My table",
      "tableBarOne": "1 item",
      "tableBarMany": "{n} items",
      "tableBarCta": "View summary",
      "tableModalOverline": "Doda' Caffè · My table",
      "tableModalTitle": "Your selection",
      "tableModalSubtitle": "Show at the counter or to your waiter",
      "tableEmptyTitle": "Your selection is empty",
      "tableEmptyText": "Tap the + button next to menu items to build a quick summary to show our staff.",
      "tableEstimatedTotal": "Estimated total",
      "tableDisclaimer": "Local reminder only: no order is sent automatically. Show this screen at the counter or to your waiter.",
      "tableClearBtn": "Clear selection",
      "closeBtn": "Close"
    },
    "de": {
      "backToBar": "Zurück zur Bar",
      "heroOverline": "Doda' Caffè · Hotel La Rocca",
      "heroTitle": "Unsere Barkarte",
      "heroSubtitle": "Kaffeespezialitäten, Piadine, Pizza, Snacks, Craft-Bier, Cocktails und ausgewählte Weine im Herzen von San Marino.",
      "searchPlaceholder": "In der Karte suchen...",
      "searchClear": "Suche löschen",
      "allergensBtn": "Allergene",
      "allergensBtnAria": "Allergen-Legende öffnen",
      "allergenItemAria": "Allergene für",
      "resultsTitle": "Suchergebnisse",
      "resultsEmpty": "Keine Treffer für „{query}“. Versuchen Sie ein anderes Wort oder wählen Sie eine Kategorie.",
      "itemsCountOne": "1 Eintrag",
      "itemsCountMany": "{n} Einträge",
      "copertoCategoryNote": "Für diese Kategorie fällt ein Gedeck (Coperto) von € 1,00 pro Person an.",
      "copertoSummaryNote": "+ Gedeck (Coperto) € 1,00 pro Person (gilt für ausgewählte Gerichte)",
      "frozenLabel": "* Tiefkühlprodukt",
      "allergenLegendTitle": "Allergen-Legende",
      "allergenLegendSubtitle": "Die Ziffern neben den Produkten entsprechen den 14 kennzeichnungspflichtigen Allergenen.",
      "allergenHighlightHeading": "Enthaltene Allergene",
      "allergenAllHeading": "Alle 14 Allergene",
      "allergenDisclaimer": "Bitte informieren Sie unser Personal vor der Bestellung über eventuelle Allergien oder Unverträglichkeiten.",
      "menuValidityNote": "Die digitale Karte zeigt das Angebot und die Preise unserer Bar. Bei Änderungen gilt stets die gedruckte Karte am Tisch.",
      "badgeTitano": "vom Monte Titano",
      "badgeCasa": "Hausspezialität",
      "colGlass": "Glas",
      "colBottle": "Flasche",
      "priceOnRequest": "auf Anfrage",
      "addAria": "Hinzufügen",
      "removeAria": "Entfernen",
      "tableBarTitle": "Mein Tisch",
      "tableBarOne": "1 Artikel",
      "tableBarMany": "{n} Artikel",
      "tableBarCta": "Übersicht",
      "tableModalOverline": "Doda' Caffè · Mein Tisch",
      "tableModalTitle": "Ihre Auswahl",
      "tableModalSubtitle": "An der Theke oder dem Personal zeigen",
      "tableEmptyTitle": "Ihre Auswahl ist noch leer",
      "tableEmptyText": "Tippen Sie auf das + neben den gewünschten Produkten, um Ihre Merkliste für das Personal zusammenzustellen.",
      "tableEstimatedTotal": "Geschätzte Summe",
      "tableDisclaimer": "Nur eine persönliche Merkliste – es wird keine Bestellung ausgelöst. Zeigen Sie diese Ansicht einfach an der Theke oder am Tisch.",
      "tableClearBtn": "Auswahl leeren",
      "closeBtn": "Schließen"
    },
    "fr": {
      "backToBar": "Retour au Bar",
      "heroOverline": "Doda' Caffè · Hôtel La Rocca",
      "heroTitle": "La Carte du Bar",
      "heroSubtitle": "Café, piadine, pizzas, snacks, bières artisanales, cocktails et vins sélectionnés au cœur de Saint-Marin.",
      "searchPlaceholder": "Rechercher dans la carte...",
      "searchClear": "Effacer la recherche",
      "allergensBtn": "Allergènes",
      "allergensBtnAria": "Ouvrir la légende des allergènes",
      "allergenItemAria": "Allergènes pour",
      "resultsTitle": "Résultats de recherche",
      "resultsEmpty": "Aucun produit trouvé pour « {query} ». Essayez un autre mot ou parcourez les catégories.",
      "itemsCountOne": "1 proposition",
      "itemsCountMany": "{n} propositions",
      "copertoCategoryNote": "Un couvert (coperto) de 1,00 € par personne s’applique à cette catégorie.",
      "copertoSummaryNote": "+ Couvert 1,00 € par personne (applicable aux plats sélectionnés)",
      "frozenLabel": "* produit surgelé",
      "allergenLegendTitle": "Guide des Allergènes",
      "allergenLegendSubtitle": "Les numéros indiqués à côté des produits correspondent aux 14 allergènes alimentaires.",
      "allergenHighlightHeading": "Allergènes présents dans ce produit",
      "allergenAllHeading": "Les 14 allergènes",
      "allergenDisclaimer": "Merci de signaler au personnel toute allergie ou intolérance alimentaire avant de commander.",
      "menuValidityNote": "La carte numérique présente les produits et tarifs du bar. En cas de mise à jour, la carte disponible à table fait foi.",
      "badgeTitano": "du Mont Titano",
      "badgeCasa": "spécialité maison",
      "colGlass": "Verre",
      "colBottle": "Bouteille",
      "priceOnRequest": "sur demande",
      "addAria": "Ajouter",
      "removeAria": "Retirer",
      "tableBarTitle": "Ma table",
      "tableBarOne": "1 article",
      "tableBarMany": "{n} articles",
      "tableBarCta": "Voir le résumé",
      "tableModalOverline": "Doda' Caffè · Ma table",
      "tableModalTitle": "Votre sélection",
      "tableModalSubtitle": "À montrer au comptoir ou au serveur",
      "tableEmptyTitle": "Votre sélection est vide",
      "tableEmptyText": "Touchez le bouton + à côté des produits souhaités pour préparer votre mémo à montrer au personnel.",
      "tableEstimatedTotal": "Total estimé",
      "tableDisclaimer": "Mémo local uniquement : aucune commande n’est envoyée. Montrez simplement cet écran au comptoir ou au serveur.",
      "tableClearBtn": "Vider la sélection",
      "closeBtn": "Fermer"
    }
  },
  "allergens": [
    {
      "n": 1,
      "it": "Cereali con glutine",
      "en": "Cereals containing gluten",
      "de": "Glutenhaltiges Getreide",
      "fr": "Céréales contenant du gluten"
    },
    {
      "n": 2,
      "it": "Crostacei",
      "en": "Crustaceans",
      "de": "Krebstiere",
      "fr": "Crustacés"
    },
    {
      "n": 3,
      "it": "Uova",
      "en": "Eggs",
      "de": "Eier",
      "fr": "Œufs"
    },
    {
      "n": 4,
      "it": "Pesce",
      "en": "Fish",
      "de": "Fisch",
      "fr": "Poissons"
    },
    {
      "n": 5,
      "it": "Arachidi",
      "en": "Peanuts",
      "de": "Erdnüsse",
      "fr": "Arachides"
    },
    {
      "n": 6,
      "it": "Soia",
      "en": "Soybeans",
      "de": "Sojabohnen",
      "fr": "Soja"
    },
    {
      "n": 7,
      "it": "Latte",
      "en": "Milk",
      "de": "Milch",
      "fr": "Lait"
    },
    {
      "n": 8,
      "it": "Frutta a guscio",
      "en": "Tree nuts",
      "de": "Schalenfrüchte",
      "fr": "Fruits à coque"
    },
    {
      "n": 9,
      "it": "Sedano",
      "en": "Celery",
      "de": "Sellerie",
      "fr": "Céleri"
    },
    {
      "n": 10,
      "it": "Senape",
      "en": "Mustard",
      "de": "Senf",
      "fr": "Moutarde"
    },
    {
      "n": 11,
      "it": "Sesamo",
      "en": "Sesame",
      "de": "Sesam",
      "fr": "Sésame"
    },
    {
      "n": 12,
      "it": "Solfiti",
      "en": "Sulphites",
      "de": "Sulfite",
      "fr": "Sulfites"
    },
    {
      "n": 13,
      "it": "Lupini",
      "en": "Lupin",
      "de": "Lupinen",
      "fr": "Lupin"
    },
    {
      "n": 14,
      "it": "Molluschi",
      "en": "Molluscs",
      "de": "Weichtiere",
      "fr": "Mollusques"
    }
  ],
  "categories": [
    {
      "id": "caffetteria",
      "name": {
        "it": "Caffetteria",
        "en": "Coffee Bar",
        "de": "Kaffee & Warmes",
        "fr": "Café & Boissons chaudes"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "brioches",
          "name": {
            "it": "Brioches",
            "en": "Croissant / Brioche",
            "de": "Croissant / Brioche",
            "fr": "Croissant / Brioche"
          },
          "price": 1.9
        },
        {
          "id": "espresso",
          "name": {
            "it": "Caffè espresso",
            "en": "Espresso",
            "de": "Espresso",
            "fr": "Café espresso"
          },
          "price": 1.9
        },
        {
          "id": "decaffeinato",
          "name": {
            "it": "Decaffeinato",
            "en": "Decaf Espresso",
            "de": "Entkoffeinierter Espresso",
            "fr": "Décaféiné"
          },
          "price": 2.0
        },
        {
          "id": "corretto",
          "name": {
            "it": "Caffè corretto",
            "en": "Caffè Corretto (with liqueur)",
            "de": "Caffè Corretto (mit Likör)",
            "fr": "Caffè corretto (avec liqueur)"
          },
          "price": 2.5
        },
        {
          "id": "caffe-panna",
          "name": {
            "it": "Caffè con panna",
            "en": "Espresso with Whipped Cream",
            "de": "Espresso mit Sahne",
            "fr": "Café à la crème chantilly"
          },
          "price": 2.8
        },
        {
          "id": "montebianco",
          "name": {
            "it": "Montebianco",
            "en": "Montebianco Coffee",
            "de": "Montebianco",
            "fr": "Montebianco"
          },
          "price": 2.0
        },
        {
          "id": "marocchino",
          "name": {
            "it": "Marocchino",
            "en": "Marocchino",
            "de": "Marocchino",
            "fr": "Marocchino"
          },
          "price": 2.5
        },
        {
          "id": "cappuccino",
          "name": {
            "it": "Cappuccino",
            "en": "Cappuccino",
            "de": "Cappuccino",
            "fr": "Cappuccino"
          },
          "price": 2.5,
          "variants": [
            {
              "label": {
                "it": "soia / avena",
                "en": "soy / oat milk",
                "de": "Soja / Hafer",
                "fr": "soja / avoine"
              },
              "price": 3.0
            },
            {
              "label": {
                "it": "ginseng",
                "en": "ginseng",
                "de": "Ginseng",
                "fr": "ginseng"
              },
              "price": 3.0
            },
            {
              "label": {
                "it": "decaffeinato",
                "en": "decaf",
                "de": "entkoffeiniert",
                "fr": "décaféiné"
              },
              "price": 2.6
            },
            {
              "label": {
                "it": "freddo",
                "en": "iced",
                "de": "kalt",
                "fr": "glacé"
              },
              "price": 3.5
            },
            {
              "label": {
                "it": "matcha latte (caldo / freddo)",
                "en": "matcha latte (hot/iced)",
                "de": "Matcha Latte (heiß/kalt)",
                "fr": "matcha latte (chaud/froid)"
              },
              "price": 3.5
            }
          ]
        },
        {
          "id": "iced-matcha",
          "name": {
            "it": "Iced matcha",
            "en": "Iced Matcha",
            "de": "Iced Matcha",
            "fr": "Matcha glacé"
          },
          "price": 4.5
        },
        {
          "id": "latte-bianco",
          "name": {
            "it": "Latte bianco",
            "en": "Warm Milk",
            "de": "Warme Milch",
            "fr": "Lait chaud"
          },
          "price": 2.5
        },
        {
          "id": "latte-macchiato",
          "name": {
            "it": "Latte macchiato",
            "en": "Latte Macchiato",
            "de": "Latte Macchiato",
            "fr": "Latte macchiato"
          },
          "price": 3.0
        },
        {
          "id": "orzo-ginseng",
          "name": {
            "it": "Caffè orzo / ginseng",
            "en": "Barley / Ginseng Coffee",
            "de": "Gersten- / Ginsengkaffee",
            "fr": "Café d’orge / ginseng"
          },
          "variants": [
            {
              "label": {
                "it": "piccolo",
                "en": "small",
                "de": "klein",
                "fr": "petit"
              },
              "price": 2.0
            },
            {
              "label": {
                "it": "grande",
                "en": "large",
                "de": "groß",
                "fr": "grand"
              },
              "price": 2.5
            }
          ]
        },
        {
          "id": "americano-caffe",
          "name": {
            "it": "Caffè americano",
            "en": "Americano Coffee",
            "de": "Caffè Americano",
            "fr": "Café allongé (Americano)"
          },
          "price": 2.5
        },
        {
          "id": "shakerato",
          "name": {
            "it": "Caffè shakerato",
            "en": "Iced Shaken Espresso",
            "de": "Caffè Shakerato (Eiskaffee)",
            "fr": "Café frappé (Shakerato)"
          },
          "price": 3.5
        },
        {
          "id": "the-tisana",
          "name": {
            "it": "Thè caldo / tisana",
            "en": "Hot Tea / Herbal Infusion",
            "de": "Heißer Tee / Kräutertee",
            "fr": "Thé chaud / Tisane"
          },
          "price": 3.0
        },
        {
          "id": "cioccolata",
          "name": {
            "it": "Cioccolata calda",
            "en": "Hot Chocolate",
            "de": "Heiße Schokolade",
            "fr": "Chocolat chaud"
          },
          "price": 4.0
        },
        {
          "id": "cioccolata-panna",
          "name": {
            "it": "Cioccolata calda con panna",
            "en": "Hot Chocolate with Whipped Cream",
            "de": "Heiße Schokolade mit Sahne",
            "fr": "Chocolat chaud chantilly"
          },
          "price": 5.0
        },
        {
          "id": "punch",
          "name": {
            "it": "Punch",
            "en": "Hot Punch",
            "de": "Punsch",
            "fr": "Punch chaud"
          },
          "desc": {
            "it": "mandarino / arancio / rum",
            "en": "mandarin / orange / rum",
            "de": "Mandarine / Orange / Rum",
            "fr": "mandarine / orange / rhum"
          },
          "price": 4.0
        },
        {
          "id": "vin-brule",
          "name": {
            "it": "Vin brulè",
            "en": "Mulled Wine (Vin Brulè)",
            "de": "Glühwein",
            "fr": "Vin chaud"
          },
          "note": {
            "it": "solo inverno",
            "en": "winter only",
            "de": "nur im Winter",
            "fr": "en hiver uniquement"
          },
          "price": 4.5
        },
        {
          "id": "bombardino",
          "name": {
            "it": "Bombardino",
            "en": "Bombardino",
            "de": "Bombardino",
            "fr": "Bombardino"
          },
          "price": 4.0
        },
        {
          "id": "bombardino-panna",
          "name": {
            "it": "Bombardino con panna",
            "en": "Bombardino with Whipped Cream",
            "de": "Bombardino mit Sahne",
            "fr": "Bombardino à la chantilly"
          },
          "price": 4.5
        }
      ]
    },
    {
      "id": "bibite",
      "name": {
        "it": "Bibite",
        "en": "Soft Drinks",
        "de": "Erfrischungen",
        "fr": "Boissons fraîches"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "acqua",
          "name": {
            "it": "Acqua 500ml",
            "en": "Water 500 ml",
            "de": "Wasser 500 ml",
            "fr": "Eau 500 ml"
          },
          "price": 2.0
        },
        {
          "id": "spremuta",
          "name": {
            "it": "Spremuta d'arancia",
            "en": "Fresh Orange Juice",
            "de": "Frisch gepresster Orangensaft",
            "fr": "Jus d’orange pressé"
          },
          "price": 4.0
        },
        {
          "id": "succhi",
          "name": {
            "it": "Succhi di frutta",
            "en": "Fruit Juices",
            "de": "Fruchtsäfte",
            "fr": "Jus de fruits"
          },
          "desc": {
            "it": "ananas / arancia / mela verde / pesca / mirtillo / pera / ace",
            "en": "pineapple / orange / green apple / peach / blueberry / pear / ACE",
            "de": "Ananas / Orange / Grüner Apfel / Pfirsich / Heidelbeere / Birne / ACE",
            "fr": "ananas / orange / pomme verte / pêche / myrtille / poire / ACE"
          },
          "price": 3.0
        },
        {
          "id": "estathe",
          "name": {
            "it": "Estathe limone / pesca",
            "en": "Estathé Iced Tea (lemon / peach)",
            "de": "Estathé Eistee (Zitrone / Pfirsich)",
            "fr": "Estathé thé glacé (citron / pêche)"
          },
          "price": 2.0
        },
        {
          "id": "lattina",
          "name": {
            "it": "Bibite in lattina",
            "en": "Canned Soft Drinks",
            "de": "Softdrinks (Dose)",
            "fr": "Sodas en canette"
          },
          "desc": {
            "it": "Coca-Cola / Coca-Cola 0 / Fanta / Sprite / LemonSoda",
            "en": "Coca-Cola / Coca-Cola Zero / Fanta / Sprite / LemonSoda",
            "de": "Coca-Cola / Coca-Cola Zero / Fanta / Sprite / LemonSoda",
            "fr": "Coca-Cola / Coca-Cola Zéro / Fanta / Sprite / LemonSoda"
          },
          "price": 3.5
        },
        {
          "id": "redbull",
          "name": {
            "it": "Red Bull",
            "en": "Red Bull",
            "de": "Red Bull",
            "fr": "Red Bull"
          },
          "price": 4.0
        },
        {
          "id": "bottiglia",
          "name": {
            "it": "Bibite in bottiglia",
            "en": "Bottled Soft Drinks",
            "de": "Erfrischungsgetränke (Flasche)",
            "fr": "Boissons en bouteille"
          },
          "desc": {
            "it": "The (limone / pesca) · Acqua tonica (classica / lemon / pompelmo) · Cedrata Tassoni / Chinotto Lurisia",
            "en": "Iced tea (lemon / peach) · Tonic water (classic / lemon / grapefruit) · Cedrata Tassoni / Chinotto Lurisia",
            "de": "Eistee (Zitrone / Pfirsich) · Tonic Water (klassisch / Zitrone / Grapefruit) · Cedrata Tassoni / Chinotto Lurisia",
            "fr": "Thé glacé (citron / pêche) · Eau tonique (classique / citron / pamplemousse) · Cedrata Tassoni / Chinotto Lurisia"
          },
          "price": 4.0
        },
        {
          "id": "frappe",
          "name": {
            "it": "Frappè",
            "en": "Milkshake (Frappè)",
            "de": "Milchshake (Frappè)",
            "fr": "Milk-shake (Frappè)"
          },
          "price": 5.0
        },
        {
          "id": "bubble-tea",
          "name": {
            "it": "Bubble tea",
            "en": "Bubble Tea",
            "de": "Bubble Tea",
            "fr": "Bubble Tea"
          },
          "price": 5.0
        },
        {
          "id": "granite",
          "name": {
            "it": "Granite",
            "en": "Granita (Slush)",
            "de": "Granita (Wassereis)",
            "fr": "Granité"
          },
          "desc": {
            "it": "menta / arancio / limone",
            "en": "mint / orange / lemon",
            "de": "Minze / Orange / Zitrone",
            "fr": "menthe / orange / citron"
          },
          "note": {
            "it": "solo estate",
            "en": "summer only",
            "de": "nur im Sommer",
            "fr": "en été uniquement"
          },
          "price": 4.0
        }
      ]
    },
    {
      "id": "dolci",
      "name": {
        "it": "Dolci",
        "en": "Desserts",
        "de": "Desserts",
        "fr": "Desserts"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "tiramisu",
          "name": {
            "it": "Tiramisù",
            "en": "Tiramisù",
            "de": "Tiramisù",
            "fr": "Tiramisù"
          },
          "price": 6.0,
          "allergens": [
            1,
            3,
            7
          ],
          "frozen": true
        },
        {
          "id": "cheesecake",
          "name": {
            "it": "Cheesecake ai frutti di bosco",
            "en": "Mixed Berry Cheesecake",
            "de": "Waldbeeren-Cheesecake",
            "fr": "Cheesecake aux fruits des bois"
          },
          "price": 6.0,
          "allergens": [
            1,
            3,
            7
          ],
          "frozen": true
        },
        {
          "id": "dolce-giorno",
          "name": {
            "it": "Dolce del giorno",
            "en": "Dessert of the Day",
            "de": "Dessert des Tages",
            "fr": "Dessert du jour"
          },
          "price": 6.0,
          "allergens": [
            1,
            3,
            7
          ],
          "frozen": true
        },
        {
          "id": "crema-caffe",
          "name": {
            "it": "Crema caffè",
            "en": "Chilled Coffee Cream",
            "de": "Kalte Kaffeecreme",
            "fr": "Crème glacée au café"
          },
          "note": {
            "it": "solo estate",
            "en": "summer only",
            "de": "nur im Sommer",
            "fr": "en été uniquement"
          },
          "price": 4.0,
          "allergens": [
            7
          ]
        },
        {
          "id": "pasticceria",
          "name": {
            "it": "Pasticceria secca",
            "en": "Artisan Dry Pastries",
            "de": "Feingebäck",
            "fr": "Mignardises et biscuits secs"
          },
          "price": null,
          "priceOnRequest": true,
          "allergens": [
            1,
            3,
            7,
            8
          ]
        },
        {
          "id": "piadina-nutella",
          "name": {
            "it": "Piadina con Nutella",
            "en": "Piadina with Nutella",
            "de": "Piadina mit Nutella",
            "fr": "Piadina au Nutella"
          },
          "price": 5.0,
          "allergens": [
            1,
            7,
            8
          ]
        },
        {
          "id": "macedonia",
          "name": {
            "it": "Macedonia di frutta fresca",
            "en": "Fresh Fruit Salad",
            "de": "Frischer Obstsalat",
            "fr": "Salade de fruits frais"
          },
          "price": 5.0
        },
        {
          "id": "macedonia-panna",
          "name": {
            "it": "Macedonia di frutta fresca con panna",
            "en": "Fresh Fruit Salad with Whipped Cream",
            "de": "Frischer Obstsalat mit Sahne",
            "fr": "Salade de fruits frais à la chantilly"
          },
          "price": 6.0,
          "allergens": [
            7
          ]
        },
        {
          "id": "fragole",
          "name": {
            "it": "Fragole",
            "en": "Fresh Strawberries",
            "de": "Frische Erdbeeren",
            "fr": "Fraises fraîches"
          },
          "note": {
            "it": "secondo periodo",
            "en": "seasonal availability",
            "de": "je nach Saison",
            "fr": "selon la saison"
          },
          "price": 5.0
        },
        {
          "id": "fragole-panna",
          "name": {
            "it": "Fragole con panna",
            "en": "Strawberries with Whipped Cream",
            "de": "Erdbeeren mit Sahne",
            "fr": "Fraises à la chantilly"
          },
          "note": {
            "it": "secondo periodo",
            "en": "seasonal availability",
            "de": "je nach Saison",
            "fr": "selon la saison"
          },
          "price": 6.0,
          "allergens": [
            7
          ]
        }
      ]
    },
    {
      "id": "piadine",
      "name": {
        "it": "Piadine",
        "en": "Piadine",
        "de": "Piadine",
        "fr": "Piadine"
      },
      "coperto": true,
      "layout": "standard",
      "items": [
        {
          "id": "pd-crudo",
          "name": {
            "it": "Prosciutto crudo",
            "en": "Piadina · Prosciutto Crudo",
            "de": "Piadina · Parmaschinken (Crudo)",
            "fr": "Piadina · Jambon cru"
          },
          "price": 7.0,
          "allergens": [
            1
          ]
        },
        {
          "id": "pd-crudo-fontina",
          "name": {
            "it": "Prosciutto crudo e fontina",
            "en": "Piadina · Prosciutto Crudo & Fontina Cheese",
            "de": "Piadina · Rohschinken & Fontina-Käse",
            "fr": "Piadina · Jambon cru et fontina"
          },
          "price": 8.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pd-crudo-completa",
          "name": {
            "it": "Prosciutto crudo, mozzarella, pomodoro e insalata",
            "en": "Piadina · Prosciutto Crudo, Mozzarella, Tomato & Lettuce",
            "de": "Piadina · Rohschinken, Mozzarella, Tomate & Salat",
            "fr": "Piadina · Jambon cru, mozzarella, tomate et salade"
          },
          "price": 9.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pd-crudo-stracchino",
          "name": {
            "it": "Prosciutto crudo, stracchino e rucola",
            "en": "Piadina · Prosciutto Crudo, Stracchino & Arugula",
            "de": "Piadina · Rohschinken, Stracchino & Rucola",
            "fr": "Piadina · Jambon cru, stracchino et roquette"
          },
          "price": 9.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pd-cotto",
          "name": {
            "it": "Prosciutto cotto",
            "en": "Piadina · Cooked Ham",
            "de": "Piadina · Kochschinken",
            "fr": "Piadina · Jambon blanc"
          },
          "price": 7.0,
          "allergens": [
            1
          ]
        },
        {
          "id": "pd-cotto-fontina",
          "name": {
            "it": "Prosciutto cotto e fontina",
            "en": "Piadina · Cooked Ham & Fontina Cheese",
            "de": "Piadina · Kochschinken & Fontina-Käse",
            "fr": "Piadina · Jambon blanc et fontina"
          },
          "price": 8.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pd-stracchino",
          "name": {
            "it": "Stracchino e rucola",
            "en": "Piadina · Stracchino Cheese & Arugula",
            "de": "Piadina · Stracchino-Käse & Rucola",
            "fr": "Piadina · Stracchino et roquette"
          },
          "price": 8.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pd-salame-fontina",
          "name": {
            "it": "Salame e fontina",
            "en": "Piadina · Salami & Fontina Cheese",
            "de": "Piadina · Salami & Fontina-Käse",
            "fr": "Piadina · Salami et fontina"
          },
          "price": 8.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pd-bresaola",
          "name": {
            "it": "Bresaola, pomodoro e rucola",
            "en": "Piadina · Bresaola, Tomato & Arugula",
            "de": "Piadina · Bresaola, Tomate & Rucola",
            "fr": "Piadina · Bresaola, tomate et roquette"
          },
          "price": 9.0,
          "allergens": [
            1
          ]
        },
        {
          "id": "pd-piadaburger",
          "name": {
            "it": "Piadaburger",
            "en": "Piadaburger",
            "de": "Piadaburger",
            "fr": "Piadaburger"
          },
          "desc": {
            "it": "carne*, pomodoro, insalata",
            "en": "beef patty*, tomato, lettuce",
            "de": "Rindfleisch-Patty*, Tomate, Salat",
            "fr": "steak haché*, tomate, salade"
          },
          "price": 9.0,
          "allergens": [
            1
          ],
          "frozen": true
        },
        {
          "id": "pd-vegetariana",
          "name": {
            "it": "La vegetariana",
            "en": "The Vegetarian Piadina",
            "de": "Vegetarische Piadina",
            "fr": "Piadina végétarienne"
          },
          "desc": {
            "it": "hamburger di verdure*, pomodoro, insalata",
            "en": "veggie burger*, tomato, lettuce",
            "de": "Gemüse-Burger*, Tomate, Salat",
            "fr": "steak de légumes*, tomate, salade"
          },
          "price": 9.0,
          "allergens": [
            1
          ],
          "frozen": true
        },
        {
          "id": "pd-piccante",
          "name": {
            "it": "Salame piccante, fontina e rucola",
            "en": "Piadina · Spicy Salami, Fontina & Arugula",
            "de": "Piadina · Scharfe Salami, Fontina & Rucola",
            "fr": "Piadina · Salami piquant, fontina et roquette"
          },
          "price": 8.5,
          "allergens": [
            1,
            7
          ]
        }
      ]
    },
    {
      "id": "cassoni",
      "name": {
        "it": "Cassoni",
        "en": "Cassoni",
        "de": "Cassoni",
        "fr": "Cassoni"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "cs-erbe",
          "name": {
            "it": "Erbe",
            "en": "Cassone · Wild Greens",
            "de": "Cassone · Würzkräuter & Blattgemüse",
            "fr": "Cassone · Herbes de campagne"
          },
          "price": 6.0,
          "allergens": [
            1
          ]
        },
        {
          "id": "cs-pomodoro",
          "name": {
            "it": "Pomodoro e mozzarella",
            "en": "Cassone · Tomato & Mozzarella",
            "de": "Cassone · Tomate & Mozzarella",
            "fr": "Cassone · Tomate et mozzarella"
          },
          "price": 6.5,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "cs-salsiccia",
          "name": {
            "it": "Salsiccia e patate",
            "en": "Cassone · Italian Sausage & Potatoes",
            "de": "Cassone · Salsiccia & Kartoffeln",
            "fr": "Cassone · Saucisse italienne et pommes de terre"
          },
          "price": 7.5,
          "allergens": [
            1
          ]
        },
        {
          "id": "cs-giorno",
          "name": {
            "it": "Cassone del giorno",
            "en": "Cassone of the Day",
            "de": "Cassone des Tages",
            "fr": "Cassone du jour"
          },
          "price": 7.0,
          "allergens": [
            1,
            7
          ]
        }
      ]
    },
    {
      "id": "panini",
      "name": {
        "it": "Panini",
        "en": "Sandwiches",
        "de": "Panini & Toasts",
        "fr": "Panini & Sandwichs"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "pn-cotoletta",
          "name": {
            "it": "Ciabatta con cotoletta* e insalata",
            "en": "Ciabatta with Breaded Cutlet* & Lettuce",
            "de": "Ciabatta mit paniertem Schnitzel* & Salat",
            "fr": "Ciabatta escalope panée* et salade"
          },
          "price": 10.0,
          "allergens": [
            1,
            3
          ],
          "frozen": true
        },
        {
          "id": "pn-tonno",
          "name": {
            "it": "Ciabatta con tonno, pomodoro, insalata e maionese",
            "en": "Ciabatta with Tuna, Tomato, Lettuce & Mayonnaise",
            "de": "Ciabatta mit Thunfisch, Tomate, Salat & Mayonnaise",
            "fr": "Ciabatta au thon, tomate, salade et mayonnaise"
          },
          "price": 8.5,
          "allergens": [
            1,
            3,
            4
          ]
        },
        {
          "id": "pn-cotto",
          "name": {
            "it": "Ciabatta con prosciutto cotto, fontina e insalata",
            "en": "Ciabatta with Cooked Ham, Fontina & Lettuce",
            "de": "Ciabatta mit Kochschinken, Fontina & Salat",
            "fr": "Ciabatta jambon blanc, fontina et salade"
          },
          "price": 7.5,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pn-cereali",
          "name": {
            "it": "Panino ai cereali con prosciutto crudo, mozzarella, pomodoro e insalata",
            "en": "Multigrain Roll with Prosciutto Crudo, Mozzarella, Tomato & Lettuce",
            "de": "Mehrkornbrötchen mit Rohschinken, Mozzarella, Tomate & Salat",
            "fr": "Pain aux céréales jambon cru, mozzarella, tomate et salade"
          },
          "price": 8.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pn-toast",
          "name": {
            "it": "Toast con prosciutto cotto e fontina",
            "en": "Toasted Sandwich with Cooked Ham & Fontina",
            "de": "Toast mit Kochschinken & Fontina",
            "fr": "Croque-toast jambon blanc et fontina"
          },
          "price": 6.0,
          "allergens": [
            1,
            7
          ]
        },
        {
          "id": "pn-toast-med",
          "name": {
            "it": "Toast mediterraneo",
            "en": "Mediterranean Toast",
            "de": "Mediterraner Toast",
            "fr": "Toast méditerranéen"
          },
          "desc": {
            "it": "fontina, insalata, pomodoro",
            "en": "fontina cheese, lettuce, tomato",
            "de": "Fontina-Käse, Salat, Tomate",
            "fr": "fontina, salade, tomate"
          },
          "price": 6.0,
          "allergens": [
            1,
            7
          ]
        }
      ]
    },
    {
      "id": "hamburger",
      "name": {
        "it": "Hamburger",
        "en": "Burgers",
        "de": "Burger",
        "fr": "Burgers"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "hb-green",
          "name": {
            "it": "Greenburger",
            "en": "Greenburger",
            "de": "Greenburger",
            "fr": "Greenburger"
          },
          "desc": {
            "it": "hamburger di verdure*, pomodoro, insalata",
            "en": "veggie patty*, tomato, lettuce",
            "de": "Gemüse-Patty*, Tomate, Salat",
            "fr": "steak de légumes*, tomate, salade"
          },
          "price": 9.0,
          "allergens": [
            1,
            3
          ],
          "frozen": true
        },
        {
          "id": "hb-classico",
          "name": {
            "it": "Hamburger",
            "en": "Classic Burger",
            "de": "Hamburger",
            "fr": "Hamburger"
          },
          "desc": {
            "it": "carne*, pomodoro, insalata",
            "en": "beef patty*, tomato, lettuce",
            "de": "Rindfleisch*, Tomate, Salat",
            "fr": "steak haché*, tomate, salade"
          },
          "variants": [
            {
              "label": {
                "it": "150 gr",
                "en": "150 g",
                "de": "150 g",
                "fr": "150 g"
              },
              "price": 9.0
            },
            {
              "label": {
                "it": "300 gr",
                "en": "300 g",
                "de": "300 g",
                "fr": "300 g"
              },
              "price": 12.0
            }
          ],
          "allergens": [
            1,
            3
          ],
          "frozen": true
        },
        {
          "id": "hb-cheese",
          "name": {
            "it": "Cheeseburger",
            "en": "Cheeseburger",
            "de": "Cheeseburger",
            "fr": "Cheeseburger"
          },
          "desc": {
            "it": "carne*, fontina, pomodoro, insalata",
            "en": "beef patty*, fontina cheese, tomato, lettuce",
            "de": "Rindfleisch*, Fontina, Tomate, Salat",
            "fr": "steak haché*, fontina, tomate, salade"
          },
          "variants": [
            {
              "label": {
                "it": "150 gr",
                "en": "150 g",
                "de": "150 g",
                "fr": "150 g"
              },
              "price": 9.5
            },
            {
              "label": {
                "it": "300 gr",
                "en": "300 g",
                "de": "300 g",
                "fr": "300 g"
              },
              "price": 12.5
            }
          ],
          "allergens": [
            1,
            3,
            7
          ],
          "frozen": true
        },
        {
          "id": "hb-spicy",
          "name": {
            "it": "Spicyburger",
            "en": "Spicyburger",
            "de": "Spicyburger",
            "fr": "Spicyburger"
          },
          "desc": {
            "it": "carne*, salame piccante, pomodoro, insalata, salsa piccante",
            "en": "beef patty*, spicy salami, tomato, lettuce, spicy sauce",
            "de": "Rindfleisch*, scharfe Salami, Tomate, Salat, scharfe Sauce",
            "fr": "steak haché*, salami piquant, tomate, salade, sauce piquante"
          },
          "variants": [
            {
              "label": {
                "it": "150 gr",
                "en": "150 g",
                "de": "150 g",
                "fr": "150 g"
              },
              "price": 10.0
            },
            {
              "label": {
                "it": "300 gr",
                "en": "300 g",
                "de": "300 g",
                "fr": "300 g"
              },
              "price": 13.0
            }
          ],
          "allergens": [
            1,
            3
          ],
          "frozen": true
        },
        {
          "id": "hb-onion",
          "name": {
            "it": "Onionburger",
            "en": "Onionburger",
            "de": "Onionburger",
            "fr": "Onionburger"
          },
          "desc": {
            "it": "carne*, fontina, cipolla caramellata, insalata",
            "en": "beef patty*, fontina cheese, caramelized onion, lettuce",
            "de": "Rindfleisch*, Fontina, karamellisierte Zwiebeln, Salat",
            "fr": "steak haché*, fontina, oignons caramélisés, salade"
          },
          "variants": [
            {
              "label": {
                "it": "150 gr",
                "en": "150 g",
                "de": "150 g",
                "fr": "150 g"
              },
              "price": 10.0
            },
            {
              "label": {
                "it": "300 gr",
                "en": "300 g",
                "de": "300 g",
                "fr": "300 g"
              },
              "price": 13.0
            }
          ],
          "allergens": [
            1,
            3,
            7
          ],
          "frozen": true
        }
      ]
    },
    {
      "id": "hot-dog",
      "name": {
        "it": "Hot dog",
        "en": "Hot Dogs",
        "de": "Hot Dogs",
        "fr": "Hot-Dogs"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "hd-classic",
          "name": {
            "it": "Hot dog",
            "en": "Classic Hot Dog",
            "de": "Hot Dog",
            "fr": "Hot-dog classique"
          },
          "price": 6.5,
          "allergens": [
            1,
            3
          ]
        },
        {
          "id": "hd-cheese",
          "name": {
            "it": "Cheesedog",
            "en": "Cheesedog",
            "de": "Cheesedog",
            "fr": "Cheesedog"
          },
          "desc": {
            "it": "wurstel e fontina",
            "en": "frankfurter and fontina cheese",
            "de": "Würstchen und Fontina-Käse",
            "fr": "saucisse et fontina"
          },
          "price": 7.0,
          "allergens": [
            1,
            3,
            7
          ]
        },
        {
          "id": "hd-spicy",
          "name": {
            "it": "Spicydog",
            "en": "Spicydog",
            "de": "Spicydog",
            "fr": "Spicydog"
          },
          "desc": {
            "it": "wurstel, fontina, insalata, cipolla caramellata, salsa piccante",
            "en": "frankfurter, fontina, lettuce, caramelized onion, spicy sauce",
            "de": "Würstchen, Fontina, Salat, karamellisierte Zwiebeln, scharfe Sauce",
            "fr": "saucisse, fontina, salade, oignons caramélisés, sauce piquante"
          },
          "price": 8.5,
          "allergens": [
            1,
            3,
            7
          ]
        },
        {
          "id": "patatine",
          "name": {
            "it": "Patatine fritte",
            "en": "French Fries",
            "de": "Pommes frites",
            "fr": "Frites"
          },
          "price": 5.0,
          "frozen": true
        }
      ]
    },
    {
      "id": "insalate",
      "name": {
        "it": "Insalate",
        "en": "Salads",
        "de": "Salate",
        "fr": "Salades"
      },
      "coperto": true,
      "layout": "standard",
      "items": [
        {
          "id": "is-rocca",
          "name": {
            "it": "Rocca",
            "en": "Rocca Salad",
            "de": "Salat „Rocca“",
            "fr": "Salade Rocca"
          },
          "desc": {
            "it": "insalata mista, pomodori, carote, cetrioli, mozzarella, tonno",
            "en": "mixed greens, tomatoes, carrots, cucumber, mozzarella, tuna",
            "de": "gemischter Salat, Tomaten, Karotten, Gurken, Mozzarella, Thunfisch",
            "fr": "salade verte, tomates, carottes, concombre, mozzarella, thon"
          },
          "price": 10.0
        },
        {
          "id": "is-cesta",
          "name": {
            "it": "Cesta",
            "en": "Cesta Salad",
            "de": "Salat „Cesta“",
            "fr": "Salade Cesta"
          },
          "desc": {
            "it": "insalata mista, pomodori, olive, cipolla, cetrioli, feta",
            "en": "mixed greens, tomatoes, olives, onion, cucumber, feta cheese",
            "de": "gemischter Salat, Tomaten, Oliven, Zwiebeln, Gurken, Feta",
            "fr": "salade verte, tomates, olives, oignon, concombre, feta"
          },
          "price": 10.0
        },
        {
          "id": "is-montale",
          "name": {
            "it": "Montale",
            "en": "Montale Salad",
            "de": "Salat „Montale“",
            "fr": "Salade Montale"
          },
          "desc": {
            "it": "insalata mista, grana, mela, noci, glassa di aceto balsamico",
            "en": "mixed greens, Grana cheese, apple, walnuts, balsamic glaze",
            "de": "gemischter Salat, Grana-Käse, Apfel, Walnüsse, Balsamico-Creme",
            "fr": "salade verte, grana, pomme, noix, glaçage balsamique"
          },
          "price": 10.0
        },
        {
          "id": "is-chicken",
          "name": {
            "it": "Chicken salad",
            "en": "Chicken Salad",
            "de": "Chicken Salad",
            "fr": "Salade au poulet"
          },
          "desc": {
            "it": "insalata mista, pollo*, pomodori, grana, glassa di aceto balsamico",
            "en": "mixed greens, chicken*, tomatoes, Grana cheese, balsamic glaze",
            "de": "gemischter Salat, Hähnchen*, Tomaten, Grana, Balsamico-Creme",
            "fr": "salade verte, poulet*, tomates, grana, glaçage balsamique"
          },
          "price": 14.0,
          "frozen": true
        },
        {
          "id": "is-contadina",
          "name": {
            "it": "Contadina",
            "en": "Contadina Salad",
            "de": "Bauernsalat „Contadina“",
            "fr": "Salade Contadina"
          },
          "desc": {
            "it": "farro, ceci, pomodori, olive, rucola",
            "en": "spelt, chickpeas, tomatoes, olives, arugula",
            "de": "Dinkel, Kichererbsen, Tomaten, Oliven, Rucola",
            "fr": "épeautre, pois chiches, tomates, olives, roquette"
          },
          "price": 10.0
        }
      ]
    },
    {
      "id": "classici",
      "name": {
        "it": "I nostri classici",
        "en": "Our Classics",
        "de": "Unsere Klassiker",
        "fr": "Nos Classiques"
      },
      "coperto": true,
      "layout": "standard",
      "items": [
        {
          "id": "cl-caprese",
          "name": {
            "it": "Caprese",
            "en": "Caprese",
            "de": "Caprese",
            "fr": "Caprese"
          },
          "desc": {
            "it": "mozzarella e pomodori",
            "en": "mozzarella and tomatoes",
            "de": "Mozzarella und Tomaten",
            "fr": "mozzarella et tomates"
          },
          "price": 10.0,
          "allergens": [
            7
          ]
        },
        {
          "id": "cl-melone",
          "name": {
            "it": "Prosciutto e melone",
            "en": "Prosciutto Crudo & Melon",
            "de": "Parmaschinken mit Melone",
            "fr": "Jambon cru et melon"
          },
          "note": {
            "it": "disponibile nel periodo estivo",
            "en": "available in summer",
            "de": "nur im Sommer verfügbar",
            "fr": "disponible en été"
          },
          "price": 12.0
        },
        {
          "id": "cl-bresaola",
          "name": {
            "it": "Bresaola, grana, rucola e pomodori",
            "en": "Bresaola, Grana Cheese, Arugula & Tomatoes",
            "de": "Bresaola, Grana-Käse, Rucola & Tomaten",
            "fr": "Bresaola, grana, roquette et tomates"
          },
          "price": 13.0,
          "allergens": [
            7
          ]
        },
        {
          "id": "cl-cotoletta",
          "name": {
            "it": "Cotoletta con patatine fritte",
            "en": "Breaded Cutlet with French Fries",
            "de": "Paniertes Schnitzel mit Pommes frites",
            "fr": "Escalope panée et frites"
          },
          "price": 12.0,
          "allergens": [
            1,
            3
          ],
          "frozen": true
        }
      ]
    },
    {
      "id": "pizze",
      "name": {
        "it": "Pizze",
        "en": "Pizzas",
        "de": "Pizza",
        "fr": "Pizzas"
      },
      "coperto": true,
      "layout": "standard",
      "subcategories": [
        {
          "id": "classiche",
          "key": "Le Classiche",
          "title": {
            "it": "Le Classiche",
            "en": "Classic Pizzas",
            "de": "Klassische Pizzen",
            "fr": "Les Classiques"
          },
          "subtitle": {
            "it": "base pomodoro e mozzarella",
            "en": "tomato and mozzarella base",
            "de": "Tomaten- und Mozzarella-Basis",
            "fr": "base tomate et mozzarella"
          }
        },
        {
          "id": "rosse",
          "key": "Le Rosse",
          "title": {
            "it": "Le Rosse",
            "en": "Red Pizzas",
            "de": "Rote Pizzen",
            "fr": "Les Rouges"
          },
          "subtitle": {
            "it": "base pomodoro",
            "en": "tomato base",
            "de": "Tomatenbasis",
            "fr": "base tomate"
          }
        }
      ],
      "items": [
        {
          "id": "pz-margherita",
          "name": {
            "it": "Margherita",
            "en": "Margherita",
            "de": "Margherita",
            "fr": "Margherita"
          },
          "subcategory": "Le Classiche",
          "price": 6.5,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-cotto",
          "name": {
            "it": "Prosciutto cotto",
            "en": "Cooked Ham",
            "de": "Kochschinken",
            "fr": "Jambon blanc"
          },
          "subcategory": "Le Classiche",
          "price": 8.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-crudo-rucola",
          "name": {
            "it": "Prosciutto crudo e rucola",
            "en": "Prosciutto Crudo & Arugula",
            "de": "Rohschinken & Rucola",
            "fr": "Jambon cru et roquette"
          },
          "subcategory": "Le Classiche",
          "price": 9.5,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-wurstel",
          "name": {
            "it": "Wurstel e patatine fritte",
            "en": "Frankfurter & French Fries",
            "de": "Würstchen & Pommes frites",
            "fr": "Saucisse et frites"
          },
          "subcategory": "Le Classiche",
          "price": 9.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-tonno",
          "name": {
            "it": "Tonno, olive e cipolla",
            "en": "Tuna, Olives & Onion",
            "de": "Thunfisch, Oliven & Zwiebeln",
            "fr": "Thon, olives et oignon"
          },
          "subcategory": "Le Classiche",
          "price": 9.0,
          "allergens": [
            1,
            4,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-salame",
          "name": {
            "it": "Salame",
            "en": "Salami",
            "de": "Salami",
            "fr": "Salami"
          },
          "subcategory": "Le Classiche",
          "price": 8.5,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-bresaola",
          "name": {
            "it": "Bresaola, rucola e grana",
            "en": "Bresaola, Arugula & Grana",
            "de": "Bresaola, Rucola & Grana",
            "fr": "Bresaola, roquette et grana"
          },
          "subcategory": "Le Classiche",
          "price": 11.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-diavola",
          "name": {
            "it": "Diavola",
            "en": "Diavola (Spicy Salami)",
            "de": "Diavola (Scharfe Salami)",
            "fr": "Diavola (Salami piquant)"
          },
          "subcategory": "Le Classiche",
          "price": 8.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-funghi",
          "name": {
            "it": "Prosciutto cotto e funghi trifolati",
            "en": "Cooked Ham & Sautéed Mushrooms",
            "de": "Kochschinken & gebratene Pilze",
            "fr": "Jambon blanc et champignons poêlés"
          },
          "subcategory": "Le Classiche",
          "price": 9.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-patatosa",
          "name": {
            "it": "Patatosa",
            "en": "Patatosa",
            "de": "Patatosa",
            "fr": "Patatosa"
          },
          "subcategory": "Le Classiche",
          "desc": {
            "it": "patatine fritte",
            "en": "french fries",
            "de": "Pommes frites",
            "fr": "frites"
          },
          "price": 8.5,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-grana",
          "name": {
            "it": "Grana, rucola e pomodorini",
            "en": "Grana, Arugula & Cherry Tomatoes",
            "de": "Grana, Rucola & Kirschtomaten",
            "fr": "Grana, roquette et tomates cerises"
          },
          "subcategory": "Le Classiche",
          "price": 9.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-balsamico",
          "name": {
            "it": "Prosciutto cotto, grana e glassa di aceto balsamico",
            "en": "Cooked Ham, Grana & Balsamic Glaze",
            "de": "Kochschinken, Grana & Balsamico-Creme",
            "fr": "Jambon blanc, grana et glaçage balsamique"
          },
          "subcategory": "Le Classiche",
          "price": 10.0,
          "allergens": [
            1,
            7,
            12
          ],
          "frozen": true
        },
        {
          "id": "pz-marinara",
          "name": {
            "it": "Marinara",
            "en": "Marinara",
            "de": "Marinara",
            "fr": "Marinara"
          },
          "subcategory": "Le Rosse",
          "desc": {
            "it": "aglio e prezzemolo",
            "en": "garlic and parsley",
            "de": "Knoblauch und Petersilie",
            "fr": "ail et persil"
          },
          "price": 6.0,
          "allergens": [
            1
          ],
          "frozen": true
        },
        {
          "id": "pz-italica",
          "name": {
            "it": "Italica",
            "en": "Italica",
            "de": "Italica",
            "fr": "Italica"
          },
          "subcategory": "Le Rosse",
          "desc": {
            "it": "bocconcini di mozzarella, pomodoro, rucola",
            "en": "fresh mozzarella bites, tomato, arugula",
            "de": "Mozzarella-Kugeln, Tomate, Rucola",
            "fr": "billes de mozzarella, tomate, roquette"
          },
          "price": 9.0,
          "allergens": [
            1,
            7
          ],
          "frozen": true
        },
        {
          "id": "pz-diavola-olive",
          "name": {
            "it": "Diavola con olive",
            "en": "Diavola with Olives",
            "de": "Diavola mit Oliven",
            "fr": "Diavola aux olives"
          },
          "subcategory": "Le Rosse",
          "price": 8.5,
          "allergens": [
            1
          ],
          "frozen": true
        }
      ]
    },
    {
      "id": "birre",
      "name": {
        "it": "Birre",
        "en": "Beers",
        "de": "Biere",
        "fr": "Bières"
      },
      "coperto": false,
      "layout": "standard",
      "subcategories": [
        {
          "id": "spina",
          "key": "Birre alla spina",
          "title": {
            "it": "Birre alla spina",
            "en": "Draft Beers",
            "de": "Biere vom Fass",
            "fr": "Bières pression"
          }
        },
        {
          "id": "bottiglia",
          "key": "Birre in bottiglia",
          "title": {
            "it": "Birre in bottiglia",
            "en": "Bottled Beers",
            "de": "Flaschenbiere",
            "fr": "Bières en bouteille"
          }
        }
      ],
      "items": [
        {
          "id": "br-bionda",
          "name": {
            "it": "Bionda Hacker",
            "en": "Hacker Blonde (Draft)",
            "de": "Hacker Hell (vom Fass)",
            "fr": "Hacker Blonde (pression)"
          },
          "subcategory": "Birre alla spina",
          "variants": [
            {
              "label": {
                "it": "0,20 l",
                "en": "0.20 L",
                "de": "0,20 l",
                "fr": "20 cl"
              },
              "price": 4.0
            },
            {
              "label": {
                "it": "0,40 l",
                "en": "0.40 L",
                "de": "0,40 l",
                "fr": "40 cl"
              },
              "price": 5.0
            }
          ]
        },
        {
          "id": "br-rossa",
          "name": {
            "it": "Rossa Salvator",
            "en": "Salvator Red (Draft)",
            "de": "Salvator Dunkel/Rot (vom Fass)",
            "fr": "Salvator Ambrée (pression)"
          },
          "subcategory": "Birre alla spina",
          "variants": [
            {
              "label": {
                "it": "0,20 l",
                "en": "0.20 L",
                "de": "0,20 l",
                "fr": "20 cl"
              },
              "price": 4.5
            },
            {
              "label": {
                "it": "0,40 l",
                "en": "0.40 L",
                "de": "0,40 l",
                "fr": "40 cl"
              },
              "price": 5.5
            }
          ]
        },
        {
          "id": "br-assortite",
          "name": {
            "it": "Beck's / Corona / Moretti / Ichnusa non filtrata / Beck's analcolica",
            "en": "Beck's / Corona / Moretti / Unfiltered Ichnusa / Non-alcoholic Beck's",
            "de": "Beck's / Corona / Moretti / Ichnusa naturtrüb / Beck's alkoholfrei",
            "fr": "Beck's / Corona / Moretti / Ichnusa non filtrée / Beck's sans alcool"
          },
          "subcategory": "Birre in bottiglia",
          "desc": {
            "it": "0,33 l",
            "en": "330 ml",
            "de": "0,33 l",
            "fr": "33 cl"
          },
          "price": 4.0
        },
        {
          "id": "br-guinnes",
          "name": {
            "it": "Guinness",
            "en": "Guinness",
            "de": "Guinness",
            "fr": "Guinness"
          },
          "subcategory": "Birre in bottiglia",
          "desc": {
            "it": "0,33 l",
            "en": "330 ml",
            "de": "0,33 l",
            "fr": "33 cl"
          },
          "price": 5.0
        },
        {
          "id": "br-erdinger",
          "name": {
            "it": "Erdinger",
            "en": "Erdinger Weissbier",
            "de": "Erdinger Weißbier",
            "fr": "Erdinger Weissbier"
          },
          "subcategory": "Birre in bottiglia",
          "desc": {
            "it": "0,50 l",
            "en": "500 ml",
            "de": "0,50 l",
            "fr": "50 cl"
          },
          "price": 5.5
        },
        {
          "id": "br-menabrea",
          "name": {
            "it": "Menabrea",
            "en": "Menabrea",
            "de": "Menabrea",
            "fr": "Menabrea"
          },
          "subcategory": "Birre in bottiglia",
          "desc": {
            "it": "0,66 l",
            "en": "660 ml",
            "de": "0,66 l",
            "fr": "66 cl"
          },
          "price": 6.0
        },
        {
          "id": "br-titanbrau",
          "name": {
            "it": "Titanbrau artigianale San Marino",
            "en": "Titanbrau Craft Beer (San Marino)",
            "de": "Titanbrau Craft-Bier (San Marino)",
            "fr": "Titanbrau bière artisanale (Saint-Marin)"
          },
          "subcategory": "Birre in bottiglia",
          "desc": {
            "it": "0,50 l",
            "en": "500 ml",
            "de": "0,50 l",
            "fr": "50 cl"
          },
          "price": 7.0,
          "badge": "titano"
        },
        {
          "id": "br-titanbrau-ipa",
          "name": {
            "it": "Titanbrau art. San Marino ambrata IPA",
            "en": "Titanbrau Amber IPA Craft Beer (San Marino)",
            "de": "Titanbrau Amber IPA Craft-Bier (San Marino)",
            "fr": "Titanbrau IPA ambrée artisanale (Saint-Marin)"
          },
          "subcategory": "Birre in bottiglia",
          "desc": {
            "it": "0,50 l",
            "en": "500 ml",
            "de": "0,50 l",
            "fr": "50 cl"
          },
          "price": 7.0,
          "badge": "titano"
        }
      ]
    },
    {
      "id": "drink",
      "name": {
        "it": "Drink",
        "en": "Cocktails",
        "de": "Cocktails",
        "fr": "Cocktails"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "dk-campari-soda",
          "name": {
            "it": "Campari Soda",
            "en": "Campari Soda",
            "de": "Campari Soda",
            "fr": "Campari Soda"
          },
          "price": 4.5
        },
        {
          "id": "dk-spritz-aperol",
          "name": {
            "it": "Spritz Aperol",
            "en": "Aperol Spritz",
            "de": "Aperol Spritz",
            "fr": "Aperol Spritz"
          },
          "price": 7.0
        },
        {
          "id": "dk-spritz-campari",
          "name": {
            "it": "Spritz Campari",
            "en": "Campari Spritz",
            "de": "Campari Spritz",
            "fr": "Campari Spritz"
          },
          "price": 7.5
        },
        {
          "id": "dk-spritz-hugo",
          "name": {
            "it": "Spritz Hugo",
            "en": "Hugo Spritz",
            "de": "Hugo Spritz",
            "fr": "Hugo Spritz"
          },
          "price": 7.5
        },
        {
          "id": "dk-spritz-limoncello",
          "name": {
            "it": "Spritz Limoncello",
            "en": "Limoncello Spritz",
            "de": "Limoncello Spritz",
            "fr": "Limoncello Spritz"
          },
          "price": 7.5
        },
        {
          "id": "dk-spritz-mare",
          "name": {
            "it": "Spritz Mare",
            "en": "Spritz Mare",
            "de": "Spritz Mare",
            "fr": "Spritz Mare"
          },
          "price": 8.0
        },
        {
          "id": "dk-americano",
          "name": {
            "it": "Americano",
            "en": "Americano",
            "de": "Americano",
            "fr": "Americano"
          },
          "price": 8.0
        },
        {
          "id": "dk-negroni",
          "name": {
            "it": "Negroni",
            "en": "Negroni",
            "de": "Negroni",
            "fr": "Negroni"
          },
          "price": 8.0
        },
        {
          "id": "dk-negroni-sbagliato",
          "name": {
            "it": "Negroni Sbagliato",
            "en": "Negroni Sbagliato",
            "de": "Negroni Sbagliato",
            "fr": "Negroni Sbagliato"
          },
          "price": 8.0
        },
        {
          "id": "dk-gin-tonic",
          "name": {
            "it": "Gin Tonic",
            "en": "Gin & Tonic",
            "de": "Gin Tonic",
            "fr": "Gin Tonic"
          },
          "price": 8.0
        },
        {
          "id": "dk-gin-lemon",
          "name": {
            "it": "Gin Lemon",
            "en": "Gin Lemon",
            "de": "Gin Lemon",
            "fr": "Gin Lemon"
          },
          "price": 8.0
        },
        {
          "id": "dk-bacardi",
          "name": {
            "it": "Bacardi",
            "en": "Bacardi",
            "de": "Bacardi",
            "fr": "Bacardi"
          },
          "price": 7.5
        },
        {
          "id": "dk-daiquiri",
          "name": {
            "it": "Daiquiri",
            "en": "Daiquiri",
            "de": "Daiquiri",
            "fr": "Daiquiri"
          },
          "price": 9.0
        },
        {
          "id": "dk-dry-martini",
          "name": {
            "it": "Dry Martini",
            "en": "Dry Martini",
            "de": "Dry Martini",
            "fr": "Dry Martini"
          },
          "price": 7.5
        },
        {
          "id": "dk-mimosa",
          "name": {
            "it": "Mimosa",
            "en": "Mimosa",
            "de": "Mimosa",
            "fr": "Mimosa"
          },
          "price": 8.0
        },
        {
          "id": "dk-margarita",
          "name": {
            "it": "Margarita",
            "en": "Margarita",
            "de": "Margarita",
            "fr": "Margarita"
          },
          "price": 9.0
        },
        {
          "id": "dk-paloma",
          "name": {
            "it": "Paloma",
            "en": "Paloma",
            "de": "Paloma",
            "fr": "Paloma"
          },
          "price": 9.0
        },
        {
          "id": "dk-cuba-libre",
          "name": {
            "it": "Cuba Libre",
            "en": "Cuba Libre",
            "de": "Cuba Libre",
            "fr": "Cuba Libre"
          },
          "price": 9.0
        },
        {
          "id": "dk-long-island",
          "name": {
            "it": "Long Island Iced Tea",
            "en": "Long Island Iced Tea",
            "de": "Long Island Iced Tea",
            "fr": "Long Island Iced Tea"
          },
          "price": 10.0
        },
        {
          "id": "dk-vodka-redbull",
          "name": {
            "it": "Vodka e Red Bull",
            "en": "Vodka & Red Bull",
            "de": "Wodka Red Bull",
            "fr": "Vodka Red Bull"
          },
          "price": 9.0
        },
        {
          "id": "dk-rhum-cola",
          "name": {
            "it": "Rhum e Cola",
            "en": "Rum & Cola",
            "de": "Rum Cola",
            "fr": "Rhum Cola"
          },
          "price": 8.0
        },
        {
          "id": "dk-mojito",
          "name": {
            "it": "Mojito",
            "en": "Mojito",
            "de": "Mojito",
            "fr": "Mojito"
          },
          "price": 8.5
        },
        {
          "id": "dk-special-doda",
          "name": {
            "it": "Special Drink Dodà",
            "en": "Dodà Signature Cocktail",
            "de": "Dodà Special Drink",
            "fr": "Cocktail Signature Dodà"
          },
          "price": 10.0,
          "badge": "casa"
        }
      ]
    },
    {
      "id": "analcolici",
      "name": {
        "it": "Analcolici",
        "en": "Non-Alcoholic",
        "de": "Alkoholfrei",
        "fr": "Sans Alcool"
      },
      "coperto": false,
      "layout": "standard",
      "items": [
        {
          "id": "an-crodino",
          "name": {
            "it": "Crodino",
            "en": "Crodino",
            "de": "Crodino",
            "fr": "Crodino"
          },
          "price": 4.5
        },
        {
          "id": "an-sanbitter",
          "name": {
            "it": "Sanbitter rosso",
            "en": "Red Sanbittèr",
            "de": "Sanbittèr Rot",
            "fr": "Sanbittèr rouge"
          },
          "price": 4.5
        },
        {
          "id": "an-spritz",
          "name": {
            "it": "Spritz analcolico",
            "en": "Non-Alcoholic Spritz",
            "de": "Alkoholfreier Spritz",
            "fr": "Spritz sans alcool"
          },
          "price": 6.0
        },
        {
          "id": "an-doda",
          "name": {
            "it": "Analcolico Dodà",
            "en": "Dodà Signature Mocktail",
            "de": "Alkoholfreier Dodà-Drink",
            "fr": "Mocktail Signature Dodà"
          },
          "price": 7.0,
          "badge": "casa"
        }
      ]
    },
    {
      "id": "vini",
      "name": {
        "it": "Vini",
        "en": "Wines",
        "de": "Weine",
        "fr": "Vins"
      },
      "coperto": false,
      "layout": "wine",
      "subcategories": [
        {
          "id": "rossi",
          "key": "Vini rossi",
          "title": {
            "it": "Vini rossi",
            "en": "Red Wines",
            "de": "Rotweine",
            "fr": "Vins rouges"
          }
        },
        {
          "id": "frizzanti-rossi",
          "key": "Frizzanti",
          "title": {
            "it": "Frizzanti",
            "en": "Sparkling Red",
            "de": "Perlwein (Rot)",
            "fr": "Rouge pétillant"
          }
        },
        {
          "id": "bianchi-fermi",
          "key": "Vini bianchi fermi",
          "title": {
            "it": "Vini bianchi fermi",
            "en": "Still White Wines",
            "de": "Stille Weißweine",
            "fr": "Vins blancs tranquilles"
          }
        },
        {
          "id": "bianchi-frizzanti",
          "key": "Vini bianchi frizzanti",
          "title": {
            "it": "Vini bianchi frizzanti",
            "en": "Sparkling White Wines",
            "de": "Perlende Weißweine",
            "fr": "Vins blancs pétillants"
          }
        },
        {
          "id": "prosecco",
          "key": "Prosecco",
          "title": {
            "it": "Prosecco",
            "en": "Prosecco",
            "de": "Prosecco",
            "fr": "Prosecco"
          }
        }
      ],
      "items": [
        {
          "id": "vn-brugneto",
          "name": {
            "it": "Brugneto di San Marino",
            "en": "Brugneto di San Marino",
            "de": "Brugneto di San Marino",
            "fr": "Brugneto de Saint-Marin"
          },
          "subcategory": "Vini rossi",
          "desc": {
            "it": "375 ml",
            "en": "375 ml",
            "de": "375 ml",
            "fr": "375 ml"
          },
          "glassPrice": 5.0,
          "bottlePrice": 9.5,
          "badge": "titano"
        },
        {
          "id": "vn-chianti",
          "name": {
            "it": "Chianti",
            "en": "Chianti",
            "de": "Chianti",
            "fr": "Chianti"
          },
          "subcategory": "Vini rossi",
          "desc": {
            "it": "Leonardo Da Vinci · 375 ml",
            "en": "Leonardo Da Vinci · 375 ml",
            "de": "Leonardo Da Vinci · 375 ml",
            "fr": "Leonardo Da Vinci · 375 ml"
          },
          "glassPrice": null,
          "bottlePrice": 10.5
        },
        {
          "id": "vn-valdragone-rosso",
          "name": {
            "it": "Valdragone di San Marino",
            "en": "Valdragone di San Marino (Red)",
            "de": "Valdragone di San Marino (Rot)",
            "fr": "Valdragone de Saint-Marin (Rouge)"
          },
          "subcategory": "Vini rossi",
          "glassPrice": 4.0,
          "bottlePrice": 15.0,
          "badge": "titano"
        },
        {
          "id": "vn-merlot",
          "name": {
            "it": "Merlot",
            "en": "Merlot",
            "de": "Merlot",
            "fr": "Merlot"
          },
          "subcategory": "Vini rossi",
          "desc": {
            "it": "Austo",
            "en": "Austo",
            "de": "Austo",
            "fr": "Austo"
          },
          "glassPrice": null,
          "bottlePrice": 20.0
        },
        {
          "id": "vn-sangiovese",
          "name": {
            "it": "Sangiovese appassimento",
            "en": "Sangiovese Appassimento",
            "de": "Sangiovese Appassimento",
            "fr": "Sangiovese Appassimento"
          },
          "subcategory": "Vini rossi",
          "desc": {
            "it": "Leonardo Da Vinci",
            "en": "Leonardo Da Vinci",
            "de": "Leonardo Da Vinci",
            "fr": "Leonardo Da Vinci"
          },
          "glassPrice": null,
          "bottlePrice": 29.0
        },
        {
          "id": "vn-10vendemmie",
          "name": {
            "it": "10 Vendemmie",
            "en": "10 Vendemmie",
            "de": "10 Vendemmie",
            "fr": "10 Vendemmie"
          },
          "subcategory": "Vini rossi",
          "desc": {
            "it": "Tenuta Ulisse",
            "en": "Tenuta Ulisse",
            "de": "Tenuta Ulisse",
            "fr": "Tenuta Ulisse"
          },
          "glassPrice": null,
          "bottlePrice": 55.0
        },
        {
          "id": "vn-lambrusco",
          "name": {
            "it": "Lambrusco",
            "en": "Lambrusco",
            "de": "Lambrusco",
            "fr": "Lambrusco"
          },
          "subcategory": "Frizzanti",
          "desc": {
            "it": "Ceci",
            "en": "Ceci",
            "de": "Ceci",
            "fr": "Ceci"
          },
          "glassPrice": null,
          "bottlePrice": 20.0
        },
        {
          "id": "vn-villa-antinori",
          "name": {
            "it": "Villa Antinori",
            "en": "Villa Antinori",
            "de": "Villa Antinori",
            "fr": "Villa Antinori"
          },
          "subcategory": "Vini bianchi fermi",
          "desc": {
            "it": "375 ml",
            "en": "375 ml",
            "de": "375 ml",
            "fr": "375 ml"
          },
          "glassPrice": null,
          "bottlePrice": 14.0
        },
        {
          "id": "vn-valdragone-bianco",
          "name": {
            "it": "Valdragone di San Marino",
            "en": "Valdragone di San Marino (Still White)",
            "de": "Valdragone di San Marino (Weiß)",
            "fr": "Valdragone de Saint-Marin (Blanc)"
          },
          "subcategory": "Vini bianchi fermi",
          "glassPrice": 4.0,
          "bottlePrice": 15.0,
          "badge": "titano"
        },
        {
          "id": "vn-ribolla",
          "name": {
            "it": "Ribolla Gialla",
            "en": "Ribolla Gialla",
            "de": "Ribolla Gialla",
            "fr": "Ribolla Gialla"
          },
          "subcategory": "Vini bianchi fermi",
          "glassPrice": 5.0,
          "bottlePrice": 20.0
        },
        {
          "id": "vn-verdicchio",
          "name": {
            "it": "Verdicchio Classico Superiore",
            "en": "Verdicchio Classico Superiore",
            "de": "Verdicchio Classico Superiore",
            "fr": "Verdicchio Classico Superiore"
          },
          "subcategory": "Vini bianchi fermi",
          "desc": {
            "it": "Tenuta San Sisto",
            "en": "Tenuta San Sisto",
            "de": "Tenuta San Sisto",
            "fr": "Tenuta San Sisto"
          },
          "glassPrice": null,
          "bottlePrice": 22.0
        },
        {
          "id": "vn-sauvignon",
          "name": {
            "it": "Sauvignon Rubicone",
            "en": "Sauvignon Rubicone",
            "de": "Sauvignon Rubicone",
            "fr": "Sauvignon Rubicone"
          },
          "subcategory": "Vini bianchi fermi",
          "desc": {
            "it": "Leonardo Da Vinci",
            "en": "Leonardo Da Vinci",
            "de": "Leonardo Da Vinci",
            "fr": "Leonardo Da Vinci"
          },
          "glassPrice": null,
          "bottlePrice": 29.0
        },
        {
          "id": "vn-grilet",
          "name": {
            "it": "Grilet di San Marino",
            "en": "Grilet di San Marino",
            "de": "Grilet di San Marino",
            "fr": "Grilet de Saint-Marin"
          },
          "subcategory": "Vini bianchi frizzanti",
          "desc": {
            "it": "375 ml",
            "en": "375 ml",
            "de": "375 ml",
            "fr": "375 ml"
          },
          "glassPrice": null,
          "bottlePrice": 8.0,
          "badge": "titano"
        },
        {
          "id": "vn-valdragone-frizzante",
          "name": {
            "it": "Valdragone di San Marino",
            "en": "Valdragone di San Marino (Sparkling White)",
            "de": "Valdragone di San Marino (Perlwein)",
            "fr": "Valdragone de Saint-Marin (Pétillant)"
          },
          "subcategory": "Vini bianchi frizzanti",
          "glassPrice": 4.0,
          "bottlePrice": 15.0,
          "badge": "titano"
        },
        {
          "id": "vn-riflessi",
          "name": {
            "it": "Riflessi",
            "en": "Riflessi",
            "de": "Riflessi",
            "fr": "Riflessi"
          },
          "subcategory": "Vini bianchi frizzanti",
          "desc": {
            "it": "Podere Vecciano",
            "en": "Podere Vecciano",
            "de": "Podere Vecciano",
            "fr": "Podere Vecciano"
          },
          "glassPrice": null,
          "bottlePrice": 18.0
        },
        {
          "id": "vn-pignoletto",
          "name": {
            "it": "Pignoletto",
            "en": "Pignoletto",
            "de": "Pignoletto",
            "fr": "Pignoletto"
          },
          "subcategory": "Vini bianchi frizzanti",
          "glassPrice": null,
          "bottlePrice": 19.0
        },
        {
          "id": "vn-prosecco",
          "name": {
            "it": "Prosecco",
            "en": "Prosecco",
            "de": "Prosecco",
            "fr": "Prosecco"
          },
          "subcategory": "Prosecco",
          "glassPrice": 5.0,
          "bottlePrice": 20.0
        },
        {
          "id": "vn-valdobbiadene",
          "name": {
            "it": "Valdobbiadene",
            "en": "Valdobbiadene Prosecco",
            "de": "Valdobbiadene Prosecco",
            "fr": "Prosecco Valdobbiadene"
          },
          "subcategory": "Prosecco",
          "desc": {
            "it": "Colsali",
            "en": "Colsali",
            "de": "Colsali",
            "fr": "Colsali"
          },
          "glassPrice": null,
          "bottlePrice": 25.0
        }
      ]
    }
  ]
};
