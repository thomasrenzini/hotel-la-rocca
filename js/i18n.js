/* ============================================================
   Hotel La Rocca – Sistema Multilingua (IT, EN, DE, FR)
   i18n.js
   ============================================================ */

const translations = {
  it: {
    // Navigation
    nav_home: "Home",
    nav_rooms: "Camere",
    nav_services: "Servizi",
    nav_bar: "Il nostro bar",
    nav_activities: "Attività",
    nav_location: "Dove Siamo",
    nav_book: "Prenota Ora",
    nav_book_short: "PRENOTA",
    nav_shop: "SHOP",
    nav_menu: "MENU",
    nav_close: "CHIUDI",
    nav_contact: "Contatti",
    
    // Hero Index
    hero_subtitle: "San Marino · Centro Storico",
    hero_title: "Hotel la Rocca",
    hero_tagline: "Un'esperienza unica nella Repubblica più antica del mondo.",
    hero_btn_rooms: "Scopri le Camere",
    hero_btn_story: "La Nostra Storia",
    hero_scroll: "Scorri",
    
    // About
    about_overline: "La Nostra Storia",
    about_title: "Il calore di casa, il fascino di San Marino.",
    about_lead: "Nel suggestivo centro storico di San Marino, tra vicoli ricchi di storia, monumenti affascinanti e panorami mozzafiato, potrai vivere un'esperienza unica, all'insegna del relax e dell'ospitalità.",
    about_story_h3: "Dove la Storia Incontra il Comfort",
    about_p1: "La posizione privilegiata dell'hotel ti permette di immergerti nell'atmosfera senza tempo del centro storico, patrimonio UNESCO, e di scoprire comodamente le bellezze della Repubblica più antica del mondo.",
    about_p2: "Le nostre camere sono pensate per offrirti un soggiorno piacevole e rilassante, in un ambiente dove sentirsi davvero a casa. Alcune camere sono inoltre dotate di balcone con vista panoramica, per goderti momenti speciali ammirando gli splendidi paesaggi di San Marino e dei suoi dintorni.",
    feat_unesco_title: "Centro Storico UNESCO",
    feat_unesco_desc: "A pochi passi dalle Tre Torri e dai principali luoghi di interesse",
    feat_view_title: "Vista Panoramica",
    feat_view_desc: "Sulle colline e valli di San Marino",
    feat_hospitality_title: "Ospitalità Personalizzata",
    feat_hospitality_desc: "Servizio attento ai dettagli",
    feat_parking_title: "Parcheggio",
    feat_parking_desc: "Parcheggi pubblici nelle immediate vicinanze",

    // Rooms Preview Index
    rooms_overline: "Le Nostre Camere",
    rooms_title: "Undici camere, undici modi di sentirsi a casa",
    rooms_lead: "Hotel La Rocca dispone di undici camere, ognuna diversa dall'altra, con il proprio stile e la propria personalità. Ambienti accoglienti e confortevoli, pensati per offrirti un piacevole soggiorno nel cuore di San Marino. Scopri la camera più adatta a te e lasciati accogliere da Hotel La Rocca!",
    room_all_btn: "Tutte le Camere",
    room_detail_btn: "Dettagli Camera",
    room_request_btn: "Richiedi Preventivo",

    // Services
    services_overline: "I Nostri Servizi",
    services_title: "Esperienza di Soggiorno Impeccabile",
    services_lead: "Ogni dettaglio è pensato per offrirti il massimo comfort durante la tua permanenza.",
    srv_breakfast_title: "Bar dell'Hotel",
    srv_breakfast_desc: "La nostra struttura dispone di un accogliente bar interno, a disposizione degli ospiti. Il servizio è facoltativo, a pagamento e non incluso nella tariffa della camera.",
    srv_wifi_title: "Wi-Fi Gratuito",
    srv_wifi_desc: "Connessione disponibile in tutte le aree dell'hotel e nelle camere.",
    srv_parking_title: "Parcheggio",
    srv_parking_desc: "L'hotel è in ZTL del Centro Storico, a pochi passi dai parcheggi n° 6 e n° 7 al costo di € 6 per 24 h.",
    srv_concierge_title: "Reception",
    srv_concierge_desc: "Saremo felici di accogliervi e accompagnarvi alla scoperta di San Marino. Check-in dalle 14:00 alle 19:00 · Check-out entro le 10:00.",

    // Reviews Section
    reviews_overline: "Esperienze e Recensioni",
    reviews_title: "Cosa Dicono i Nostri Ospiti",
    reviews_lead: "L'autenticità della nostra accoglienza raccontata dalle parole di chi ha soggiornato all'Hotel La Rocca.",
    reviews_badge_sub: "Valutazione eccellente dai viaggiatori",
    rev1_text: "Posizione eccezionale, a due passi dalla Prima Torre. Dalla nostra camera la vista sulle colline all'alba è stata semplicemente magica. Pulizia impeccabile e colazione ottima!",
    rev1_author: "Marco & Giulia",
    rev1_origin: "Milano, Italia",
    rev2_text: "Ein wunderschönes Hotel im Herzen von San Marino. Fantastische Aussicht, sehr saubere Zimmer und ein unvergesslicher Service. Wir werden auf jeden Fall wiederkommen!",
    rev2_author: "Thomas & Elena",
    rev2_origin: "München, Deutschland",
    rev3_text: "An unforgettable boutique stay! Perched on top of Mount Titano with breathtaking panoramas. Friendly staff, peaceful atmosphere, and exquisite rooms.",
    rev3_author: "Sarah & David",
    rev3_origin: "London, UK",
    rev_cta_title: "Hai soggiornato da noi?",
    rev_cta_desc: "La tua opinione è preziosa. Condividi la tua esperienza su TripAdvisor o Google.",
    rev_cta_tripadvisor: "Lascia una recensione su TripAdvisor",
    rev_cta_google: "Recensiscici su Google",

    // Booking & Quote Form
    quote_overline: "Prenotazione Diretta",
    quote_title: "Richiedi un Preventivo Personalizzato",
    quote_lead: "Compila il modulo per ricevere la migliore tariffa garantita e verificare la disponibilità delle nostre camere.",
    services_quote_overline: "Informazioni & Servizi",
    services_quote_title: "Hai bisogno di maggiori informazioni?",
    services_quote_lead: "Contattaci per scoprire tutti i dettagli sui nostri servizi, come le opzioni di parcheggio o l'organizzazione delle escursioni guidate a San Marino.",
    services_quote_btn: "Richiedi Informazioni",
    form_room_label: "Camera Desiderata",
    form_checkin: "Check-in",
    form_checkout: "Check-out",
    form_adults: "Adulti",
    form_children: "Bambini",
    form_name: "Nome e Cognome",
    form_name_ph: "Es. Mario Rossi",
    form_email: "Email",
    form_email_ph: "nome@esempio.com",
    form_phone: "Telefono",
    form_phone_ph: "+39 333 1234567",
    form_notes: "Richieste Speciali / Note",
    form_notes_ph: "Es. arrivo previsto tardivo, culla per neonati, allergie o preferenze...",
    form_badge: "Hotel La Rocca • San Marino",
    form_subtitle: "Preventivo gratuito e senza impegno con la miglior tariffa garantita.",
    form_optional: "(opzionale)",
    form_privacy: "Ho letto e accetto l'informativa sulla Privacy Policy",
    form_submit: "Invia Richiesta Preventivo",

    // Attività
    att_overline: "Esperienze Uniche",
    att_title: "Attività ed Escursioni",
    att_subtitle: "Vivi San Marino con esperienze autentiche e memorabili.",
    att_notice_title: "Nota Importante:",
    att_notice_desc: "Tutte le attività ed escursioni devono essere prenotate con almeno 3 giorni di anticipo rispetto alla data di arrivo in hotel, contattando direttamente la nostra struttura.",
    att_section_overline: "Le Nostre Proposte",
    att_section_title: "Scopri le Attività",
    att_section_desc: "Una selezione di esperienze uniche pensate per farti vivere la storia, la natura e il fascino panoramico del Monte Titano.",
    att_card1_title: "Trekking e Passeggiate",
    att_card1_desc: "Percorsi immersi nel verde lungo i sentieri del Monte Titano. Un'esperienza unica tra natura e storia.",
    att_card2_title: "Degustazione Enogastronomica",
    att_card2_desc: "Un viaggio tra i sapori tipici, i vini autoctoni e i formaggi del territorio sammarinese.",
    att_card3_title: "Visite Guidate del Centro Storico",
    att_card3_desc: "Tour culturali tra torri medievali, contrade e monumenti storici con guide autorizzate.",
    att_card4_title: "Escursioni in E-Bike",
    att_card4_desc: "Avventure su due ruote assistite per esplorare i panorami sammarinesi senza fatica, con guida esperta.",
    att_card5_title: "Volo su San Marino",
    att_card5_desc: "Un'esperienza mozzafiato per ammirare la Repubblica dall'alto. Vista a 360° sul territorio.",
    att_card6_title: "Tiro con l'Arco in Natura",
    att_card6_desc: "Disciplina e divertimento immersi nella cornice naturale del Titano.",

    // Footer
    footer_about: "Un hotel a gestione familiare dove ospitalità, cordialità e attenzione ai dettagli vi faranno sentire come a casa. Saremo felici di accogliervi e accompagnarvi alla scoperta del fascino di San Marino, tra storia, panorami suggestivi e momenti di relax.",
    footer_col_explore: "Navigazione",
    footer_col_contacts: "Contatti Diretti",
    footer_col_reviews: "Ospiti & Recensioni",
    footer_rating_label: "sulla base di recensioni certificate",
    footer_btn_tripadvisor: "Recensiscici su TripAdvisor",
    footer_btn_google: "Recensiscici su Google",
    footer_checkin_info: "Check-in: 14:00 - 19:00",
    footer_request: "Richiedi Preventivo",
    footer_privacy: "Privacy Policy",
    footer_cookie: "Termini e Condizioni",

    // 404 Page
    page404_title: "Pagina Non Trovata",
    page404_desc: "La pagina che stai cercando sembra essersi persa tra le antiche contrade e i bastioni del Monte Titano, oppure è stata spostata.",
    page404_btn_home: "Torna alla Home",
    page404_btn_rooms: "Scopri le Camere",
    page404_btn_contact: "Contattaci"
  },

  en: {
    // Navigation
    nav_home: "Home",
    nav_rooms: "Rooms",
    nav_services: "Services",
    nav_bar: "Our Bar",
    nav_activities: "Activities",
    nav_location: "Location",
    nav_book: "Book Now",
    nav_book_short: "BOOK",
    nav_shop: "SHOP",
    nav_menu: "MENU",
    nav_close: "CLOSE",
    nav_contact: "Contact",

    // Hero Index
    hero_subtitle: "San Marino · Historic Old Town",
    hero_title: "Hotel La Rocca",
    hero_tagline: "A unique experience in the world's oldest Republic.",
    hero_btn_rooms: "Discover Rooms",
    hero_btn_story: "Our Story",
    hero_scroll: "Scroll",

    // About
    about_overline: "Our Story",
    about_title: "The warmth of home, the charm of San Marino.",
    about_lead: "In the enchanting historic center of San Marino, among alleys steeped in history, fascinating monuments, and breathtaking views, you can enjoy a unique experience dedicated to relaxation and hospitality.",
    about_story_h3: "Where History Meets Comfort",
    about_p1: "The hotel's privileged location lets you immerse yourself in the timeless atmosphere of the UNESCO World Heritage historic center and comfortably explore the wonders of the world's oldest Republic.",
    about_p2: "Our rooms are designed to offer you a pleasant and relaxing stay in a setting where you can truly feel at home. Some rooms also feature a balcony with panoramic views, allowing you to enjoy special moments admiring the stunning landscapes of San Marino and its surroundings.",
    feat_unesco_title: "UNESCO Historic Center",
    feat_unesco_desc: "A few steps from the Three Towers and main landmarks",
    feat_view_title: "Panoramic Views",
    feat_view_desc: "Over the hills and valleys of San Marino",
    feat_hospitality_title: "Personalized Hospitality",
    feat_hospitality_desc: "Attentive care for every detail",
    feat_parking_title: "Parking",
    feat_parking_desc: "Public car parks in the immediate vicinity",

    // Rooms Preview Index
    rooms_overline: "Our Rooms",
    rooms_title: "Eleven rooms, eleven ways to feel at home",
    rooms_lead: "Hotel La Rocca features eleven rooms, each one different from the next, with its own style and personality. Cozy and comfortable spaces designed to offer you a pleasant stay in the heart of San Marino. Discover the room that suits you best and let Hotel La Rocca welcome you!",
    room_all_btn: "All Rooms",
    room_detail_btn: "Room Details",
    room_request_btn: "Request a Quote",

    // Services
    services_overline: "Our Services",
    services_title: "An Impeccable Stay Experience",
    services_lead: "Every amenity is thoughtfully designed to ensure your maximum comfort throughout your stay.",
    srv_breakfast_title: "Hotel Bar",
    srv_breakfast_desc: "Our hotel features a welcoming indoor bar available to our guests. The service is optional, paid separately, and not included in the room rate.",
    srv_wifi_title: "Free Wi-Fi",
    srv_wifi_desc: "Internet connection available in all areas of the hotel and in all rooms.",
    srv_parking_title: "Parking",
    srv_parking_desc: "The hotel is located in the Historic Center ZTL, just a few steps from public car parks No. 6 and No. 7 at a rate of € 6 per 24 h.",
    srv_concierge_title: "Reception",
    srv_concierge_desc: "We will be delighted to welcome you and help you discover San Marino. Check-in from 14:00 to 19:00 · Check-out by 10:00.",

    // Reviews Section
    reviews_overline: "Guest Experiences",
    reviews_title: "What Our Guests Say",
    reviews_lead: "The warmth of our authentic hospitality reflected through the words of our visitors.",
    reviews_badge_sub: "Superb rating by verified travelers",
    rev1_text: "Stunning location, just two minutes from the First Tower. The sunrise view over the hills from our room was magical. Spotless room and delightful breakfast!",
    rev1_author: "Marco & Giulia",
    rev1_origin: "Milan, Italy",
    rev2_text: "A marvelous hotel in the center of San Marino. Fantastic vistas, pristine rooms, and heartwarming service. We will definitely come back again!",
    rev2_author: "Thomas & Elena",
    rev2_origin: "Munich, Germany",
    rev3_text: "An unforgettable boutique stay! Perched on top of Mount Titano with breathtaking panoramas. Friendly staff, peaceful atmosphere, and exquisite rooms.",
    rev3_author: "Sarah & David",
    rev3_origin: "London, UK",
    rev_cta_title: "Have you stayed with us?",
    rev_cta_desc: "Your feedback is deeply appreciated. Share your experience on TripAdvisor or Google.",
    rev_cta_tripadvisor: "Write a Review on TripAdvisor",
    rev_cta_google: "Review us on Google",

    // Booking & Quote Form
    quote_overline: "Direct Booking",
    quote_title: "Request Your Personalized Offer",
    quote_lead: "Fill out the form below to receive the best guaranteed direct rate and room availability.",
    services_quote_overline: "Information & Services",
    services_quote_title: "Need More Information?",
    services_quote_lead: "Contact us to discover all details about our services, such as parking options or arranging guided excursions in San Marino.",
    services_quote_btn: "Request Information",
    form_room_label: "Preferred Room",
    form_checkin: "Check-in",
    form_checkout: "Check-out",
    form_adults: "Adults",
    form_children: "Children",
    form_name: "Full Name",
    form_name_ph: "e.g. John Smith",
    form_email: "Email Address",
    form_email_ph: "name@example.com",
    form_phone: "Phone",
    form_phone_ph: "+44 7123 456789",
    form_notes: "Special Requests / Notes",
    form_notes_ph: "e.g. late check-in, baby cot, dietary preferences...",
    form_badge: "Hotel La Rocca • San Marino",
    form_subtitle: "Free, non-binding quote with best rate guarantee.",
    form_optional: "(optional)",
    form_privacy: "I have read and agree to the Privacy Policy",
    form_submit: "Send Quote Request",

    // Activities
    att_overline: "Unique Experiences",
    att_title: "Activities & Excursions",
    att_subtitle: "Experience San Marino with authentic, unforgettable adventures.",
    att_notice_title: "Important Note:",
    att_notice_desc: "All activities and excursions must be booked at least 3 days prior to your arrival date by contacting our reception directly.",
    att_section_overline: "Our Suggestions",
    att_section_title: "Discover the Activities",
    att_section_desc: "A selection of unique experiences designed to let you experience the history, nature, and panoramic beauty of Mount Titano.",
    att_card1_title: "Trekking & Scenic Walks",
    att_card1_desc: "Lush green pathways along the ancient trails of Mount Titano. A unique adventure blending pristine nature and medieval history.",
    att_card2_title: "Food & Wine Tastings",
    att_card2_desc: "A sensory journey through traditional culinary delicacies, native wine labels, and artisanal local cheeses of San Marino.",
    att_card3_title: "Historic Center Guided Tours",
    att_card3_desc: "Cultural explorations among medieval fortress towers, ancient contrade, and landmarks accompanied by licensed expert guides.",
    att_card4_title: "E-Bike Guided Excursions",
    att_card4_desc: "Effortless two-wheel adventures to explore the spectacular hills and viewpoints of San Marino with expert local assistance.",
    att_card5_title: "Scenic Flight over San Marino",
    att_card5_desc: "A breathtaking flight experience to admire the ancient Republic from above, offering 360° panoramas of the mountains and coastline.",
    att_card6_title: "Outdoor Archery",
    att_card6_desc: "Focus, balance, and outdoor recreational fun immersed in the peaceful natural environment of Mount Titano.",

    // Footer
    footer_about: "A family-run hotel where hospitality, warmth, and attention to detail will make you feel right at home. We will be delighted to welcome you and guide you in discovering the charm of San Marino, amidst history, breathtaking views, and moments of relaxation.",
    footer_col_explore: "Navigation",
    footer_col_contacts: "Direct Contacts",
    footer_col_reviews: "Guests & Reviews",
    footer_rating_label: "based on verified guest reviews",
    footer_btn_tripadvisor: "Review us on TripAdvisor",
    footer_btn_google: "Review us on Google",
    footer_checkin_info: "Check-in: 14:00 - 19:00",
    footer_request: "Request a Quote",
    footer_privacy: "Privacy Policy",
    footer_cookie: "Terms and Conditions",

    // 404 Page
    page404_title: "Page Not Found",
    page404_desc: "The page you are looking for seems to have wandered through the ancient alleys of Mount Titano, or has been moved.",
    page404_btn_home: "Back to Home",
    page404_btn_rooms: "Explore Rooms",
    page404_btn_contact: "Contact Us"
  },

  de: {
    // Navigation
    nav_home: "Startseite",
    nav_rooms: "Zimmer",
    nav_services: "Leistungen",
    nav_bar: "Unsere Bar",
    nav_activities: "Aktivitäten",
    nav_location: "Lage & Anfahrt",
    nav_book: "Jetzt Buchen",
    nav_book_short: "BUCHEN",
    nav_shop: "SHOP",
    nav_menu: "MENÜ",
    nav_close: "SCHLIESSEN",
    nav_contact: "Kontakt",

    // Hero Index
    hero_subtitle: "San Marino · Historisches Zentrum",
    hero_title: "Hotel La Rocca",
    hero_tagline: "Ein einzigartiges Erlebnis in der ältesten Republik der Welt.",
    hero_btn_rooms: "Zimmer Entdecken",
    hero_btn_story: "Unsere Geschichte",
    hero_scroll: "Scrollen",

    // About
    about_overline: "Unsere Geschichte",
    about_title: "Die Wärme eines Zuhauses, der Charme von San Marino.",
    about_lead: "In der bezaubernden Altstadt von San Marino, zwischen geschichtsträchtigen Gassen, faszinierenden Denkmälern und atemberaubenden Ausblicken, erwartet Sie ein einzigartiges Erlebnis im Zeichen von Entspannung und Gastfreundschaft.",
    about_story_h3: "Wo Geschichte auf Komfort trifft",
    about_p1: "Die privilegierte Lage des Hotels ermöglicht es Ihnen, in die zeitlose Atmosphäre der zum UNESCO-Weltkulturerbe gehörenden Altstadt einzutauchen und die Schönheiten der ältesten Republik der Welt bequem zu entdecken.",
    about_p2: "Unsere Zimmer sind darauf ausgelegt, Ihnen einen angenehmen und erholsamen Aufenthalt in einer Atmosphäre zu bieten, in der Sie sich wirklich wie zu Hause fühlen. Einige Zimmer verfügen zudem über einen Balkon mit Panoramablick, von dem aus Sie besondere Momente mit Blick auf die herrliche Landschaft von San Marino und seiner Umgebung genießen können.",
    feat_unesco_title: "UNESCO-Altstadt",
    feat_unesco_desc: "Nur wenige Schritte zu den Drei Türmen und den wichtigsten Sehenswürdigkeiten",
    feat_view_title: "Panoramablick",
    feat_view_desc: "Über die Hügel und Täler von San Marino",
    feat_hospitality_title: "Persönliche Gastfreundschaft",
    feat_hospitality_desc: "Aufmerksamer Service bis ins Detail",
    feat_parking_title: "Parkplätze",
    feat_parking_desc: "Öffentliche Parkplätze in unmittelbarer Nähe",

    // Rooms Preview Index
    rooms_overline: "Unsere Zimmer",
    rooms_title: "Elf Zimmer, elf Arten, sich wie zu Hause zu fühlen",
    rooms_lead: "Das Hotel La Rocca verfügt über elf Zimmer, jedes anders als das andere, mit eigenem Stil und eigener Persönlichkeit. Einladende und komfortable Räume für einen angenehmen Aufenthalt im Herzen von San Marino. Entdecken Sie das Zimmer, das am besten zu Ihnen passt, und lassen Sie sich im Hotel La Rocca willkommen heißen!",
    room_all_btn: "Alle Zimmer",
    room_detail_btn: "Zimmerdetails",
    room_request_btn: "Angebot Anfragen",

    // Services
    services_overline: "Unser Service",
    services_title: "Ein unvergesslicher Aufenthalt",
    services_lead: "Jedes Detail wurde sorgfältig ausgewählt, um Ihnen höchsten Komfort zu bieten.",
    srv_breakfast_title: "Hotelbar",
    srv_breakfast_desc: "Unser Haus verfügt über eine gemütliche interne Bar, die unseren Gästen zur Verfügung steht. Der Service ist optional, kostenpflichtig und nicht im Zimmerpreis inbegriffen.",
    srv_wifi_title: "Kostenloses WLAN",
    srv_wifi_desc: "WLAN-Verbindung in allen Bereichen des Hotels und in allen Zimmern verfügbar.",
    srv_parking_title: "Parken",
    srv_parking_desc: "Das Hotel liegt in der ZTL-Zone der Altstadt, nur wenige Schritte von den Parkplätzen Nr. 6 und Nr. 7 entfernt (€ 6 pro 24 Std.).",
    srv_concierge_title: "Rezeption",
    srv_concierge_desc: "Wir heißen Sie herzlich willkommen und begleiten Sie gerne bei der Entdeckung von San Marino. Check-in von 14:00 bis 19:00 Uhr · Check-out bis 10:00 Uhr.",

    // Reviews Section
    reviews_overline: "Gästeerfahrungen",
    reviews_title: "Was Unsere Gäste Sagen",
    reviews_lead: "Echte Gastfreundschaft, beschrieben von Gästen, die im Hotel La Rocca verweilt haben.",
    reviews_badge_sub: "Hervorragende Bewertung von verifizierten Reisenden",
    rev1_text: "Außergewöhnliche Lage, nur zwei Minuten vom ersten Turm entfernt. Der Blick über die Hügel beim Sonnenaufgang war einfach magisch. Tadellose Sauberkeit und feines Frühstück!",
    rev1_author: "Marco & Giulia",
    rev1_origin: "Mailand, Italien",
    rev2_text: "Ein traumhaftes Hotel im Herzen von San Marino. Fantastische Aussicht, sehr saubere Zimmer und ein unvergesslicher Service. Wir werden auf jeden Fall wiederkommen!",
    rev2_author: "Thomas & Elena",
    rev2_origin: "München, Deutschland",
    rev3_text: "Ein unvergesslicher Boutique-Aufenthalt! Auf dem Gipfel des Monte Titano mit spektakulärem Panorama. Herzliches Personal und geschmackvolle Zimmer.",
    rev3_author: "Sarah & David",
    rev3_origin: "London, UK",
    rev_cta_title: "Waren Sie bereits unser Gast?",
    rev_cta_desc: "Ihre Meinung ist uns wichtig. Teilen Sie Ihre Eindrücke auf TripAdvisor oder Google.",
    rev_cta_tripadvisor: "Bewerten Sie uns auf TripAdvisor",
    rev_cta_google: "Bewerten Sie uns auf Google",

    // Booking & Quote Form
    quote_overline: "Direktanfrage",
    quote_title: "Individuelles Angebot anfordern",
    quote_lead: "Füllen Sie das Formular aus, um das beste garantierte Angebot für Ihren Wunschtermin zu erhalten.",
    services_quote_overline: "Informationen & Services",
    services_quote_title: "Benötigen Sie weitere Informationen?",
    services_quote_lead: "Kontaktieren Sie uns, um alle Details zu unseren Services zu erfahren – wie Parkmöglichkeiten oder die Organisation geführter Ausflüge in San Marino.",
    services_quote_btn: "Informationen Anfragen",
    form_room_label: "Gewünschtes Zimmer",
    form_checkin: "Check-in",
    form_checkout: "Check-out",
    form_adults: "Erwachsene",
    form_children: "Kinder",
    form_name: "Vor- und Nachname",
    form_name_ph: "z.B. Max Mustermann",
    form_email: "E-Mail-Adresse",
    form_email_ph: "name@beispiel.de",
    form_phone: "Telefon",
    form_phone_ph: "+49 170 1234567",
    form_notes: "Besondere Wünsche / Notizen",
    form_notes_ph: "z.B. späte Anreise, Babybett, Allergien...",
    form_badge: "Hotel La Rocca • San Marino",
    form_subtitle: "Kostenloses und unverbindliches Angebot mit Bestpreisgarantie.",
    form_optional: "(optional)",
    form_privacy: "Ich habe die Datenschutzerklärung gelesen und stimme zu",
    form_submit: "Anfrage Absenden",

    // Aktivitäten
    att_overline: "Einzigartige Erlebnisse",
    att_title: "Aktivitäten & Ausflüge",
    att_subtitle: "Erleben Sie San Marino mit authentischen und unvergesslichen Aktivitäten.",
    att_notice_title: "Wichtiger Hinweis:",
    att_notice_desc: "Alle Aktivitäten und Ausflüge müssen mindestens 3 Tage vor dem Anreisedatum direkt über unser Hotel reserviert werden.",
    att_section_overline: "Unsere Angebote",
    att_section_title: "Aktivitäten Entdecken",
    att_section_desc: "Eine Auswahl exklusiver Erlebnisse, um Natur, Kultur und das atemberaubende Panorama des Monte Titano hautnah zu spüren.",
    att_card1_title: "Trekking & Wanderungen",
    att_card1_desc: "Malerische Wege im Grünen entlang der Pfade des Monte Titano. Ein einzigartiges Natur- und Geschichtserlebnis.",
    att_card2_title: "Wein- & Spezialitätenverkostung",
    att_card2_desc: "Eine Genussreise durch typische Aromen, einheimische Weine und traditionelle Käsesorten der Region San Marino.",
    att_card3_title: "Geführte Touren im Historischen Zentrum",
    att_card3_desc: "Kulturelle Entdeckungstouren zwischen mittelalterlichen Wehrtürmen, Gassen und Denkmälern mit autorisierten Guides.",
    att_card4_title: "Geführte E-Bike-Touren",
    att_card4_desc: "Mühelose Ausflüge mit modernen E-Bikes, um die faszinierenden Panoramen von San Marino mit ortskundiger Begleitung zu entdecken.",
    att_card5_title: "Rundflug über San Marino",
    att_card5_desc: "Ein unvergesslicher Panoramaflug, um die älteste Republik der Welt und die Adriaküste aus der Vogelperspektive zu bewundern.",
    att_card6_title: "Bogenschießen in der Natur",
    att_card6_desc: "Konzentration, Geschicklichkeit und Freizeitspaß inmitten der erholsamen Naturkulisse des Monte Titano.",

    // Footer
    footer_about: "Ein familiengeführtes Hotel, in dem Sie sich dank Gastfreundschaft, Herzlichkeit und Liebe zum Detail wie zu Hause fühlen. Wir freuen uns darauf, Sie willkommen zu heißen und Ihnen den Zauber von San Marino zwischen Geschichte, eindrucksvollen Ausblicken und entspannten Momenten näherzubringen.",
    footer_col_explore: "Navigation",
    footer_col_contacts: "Direktkontakt",
    footer_col_reviews: "Gäste & Bewertungen",
    footer_rating_label: "basierend auf echten Gästebewertungen",
    footer_btn_tripadvisor: "Bewerten Sie uns auf TripAdvisor",
    footer_btn_google: "Bewerten Sie uns auf Google",
    footer_checkin_info: "Check-in: 14:00 - 19:00 Uhr",
    footer_request: "Angebot Anfordern",
    footer_privacy: "Datenschutz",
    footer_cookie: "Allgemeine Geschäftsbedingungen",

    // 404 Page
    page404_title: "Seite Nicht Gefunden",
    page404_desc: "Die von Ihnen gesuchte Seite hat sich offenbar in den mittelalterlichen Gassen des Monte Titano verirrt oder wurde verschoben.",
    page404_btn_home: "Zur Startseite",
    page404_btn_rooms: "Zimmer Entdecken",
    page404_btn_contact: "Kontaktieren Sie Uns"
  },

  fr: {
    // Navigation
    nav_home: "Accueil",
    nav_rooms: "Chambres",
    nav_services: "Services",
    nav_bar: "Notre bar",
    nav_activities: "Activités",
    nav_location: "Nous trouver",
    nav_book: "Réserver",
    nav_book_short: "RÉSERVER",
    nav_shop: "BOUTIQUE",
    nav_menu: "MENU",
    nav_close: "FERMER",
    nav_contact: "Contact",

    // Hero Index
    hero_subtitle: "Saint-Marin · Centre Historique",
    hero_title: "Hôtel La Rocca",
    hero_tagline: "Une expérience unique dans la plus ancienne République du monde.",
    hero_btn_rooms: "Découvrir les Chambres",
    hero_btn_story: "Notre Histoire",
    hero_scroll: "Défiler",

    // About
    about_overline: "Notre Histoire",
    about_title: "La chaleur d'un chez-soi, le charme de Saint-Marin.",
    about_lead: "Dans le charmant centre historique de Saint-Marin, entre ruelles chargées d'histoire, monuments fascinants et panoramas à couper le souffle, vivez une expérience unique placée sous le signe de la détente et de l'hospitalité.",
    about_story_h3: "Là où l'Histoire Rencontre le Confort",
    about_p1: "La situation privilégiée de l'hôtel vous permet de vous immerger dans l'atmosphère intemporelle du centre historique, classé au patrimoine mondial de l'UNESCO, et de découvrir facilement les merveilles de la plus ancienne République du monde.",
    about_p2: "Nos chambres sont pensées pour vous offrir un séjour agréable et reposant, dans un cadre où l'on se sent véritablement chez soi. Certaines chambres disposent également d'un balcon avec vue panoramique, pour savourer des instants privilégiés face aux superbes paysages de Saint-Marin et de ses environs.",
    feat_unesco_title: "Centre Historique UNESCO",
    feat_unesco_desc: "À quelques pas des Trois Tours et des principaux sites d'intérêt",
    feat_view_title: "Vue Panoramique",
    feat_view_desc: "Sur les collines et vallées de Saint-Marin",
    feat_hospitality_title: "Hospitalité Personnalisée",
    feat_hospitality_desc: "Un service attentif aux moindres détails",
    feat_parking_title: "Parking",
    feat_parking_desc: "Parkings publics à proximité immédiate",

    // Rooms Preview Index
    rooms_overline: "Nos Chambres",
    rooms_title: "Onze chambres, onze façons de se sentir chez soi",
    rooms_lead: "L'Hôtel La Rocca dispose de onze chambres, toutes différentes les unes des autres, chacune avec son propre style et sa propre personnalité. Des espaces chaleureux et confortables conçus pour vous offrir un séjour agréable au cœur de Saint-Marin. Découvrez la chambre la plus adaptée à vos envies et laissez-vous accueillir par l'Hôtel La Rocca !",
    room_all_btn: "Toutes les Chambres",
    room_detail_btn: "Détails de la Chambre",
    room_request_btn: "Demander un Devis",

    // Services
    services_overline: "Nos Services",
    services_title: "Une Expérience de Séjour Impeccable",
    services_lead: "Chaque prestation est pensée avec soin pour garantir votre confort maximal tout au long de votre séjour.",
    srv_breakfast_title: "Bar de l'Hôtel",
    srv_breakfast_desc: "Notre établissement dispose d'un bar intérieur chaleureux, à la disposition de nos hôtes. Le service est facultatif, payant et non inclus dans le tarif de la chambre.",
    srv_wifi_title: "Wi-Fi Gratuit",
    srv_wifi_desc: "Connexion disponible dans tous les espaces de l'hôtel et dans toutes les chambres.",
    srv_parking_title: "Stationnement",
    srv_parking_desc: "L'hôtel se situe dans la zone ZTL du Centre Historique, à quelques pas des parkings publics n° 6 et n° 7 au tarif de 6 € pour 24 h.",
    srv_concierge_title: "Réception",
    srv_concierge_desc: "Nous serons ravis de vous accueillir et de vous accompagner à la découverte de Saint-Marin. Check-in de 14h00 à 19h00 · Check-out avant 10h00.",

    // Reviews Section
    reviews_overline: "Expériences de nos Hôtes",
    reviews_title: "Ce que Disent nos Hôtes",
    reviews_lead: "La chaleur de notre hospitalité authentique à travers les mots de nos visiteurs.",
    reviews_badge_sub: "Note exceptionnelle de voyageurs vérifiés",
    rev1_text: "Emplacement magnifique, à seulement deux minutes de la Première Tour. Voir le lever du soleil sur les collines depuis notre chambre était magique. Chambre impeccable et petit-déjeuner délicieux !",
    rev1_author: "Marco & Giulia",
    rev1_origin: "Milan, Italie",
    rev2_text: "Un hôtel merveilleux au centre de Saint-Marin. Vues fantastiques, chambres impeccables et un accueil chaleureux. Nous reviendrons sans aucun doute !",
    rev2_author: "Thomas & Elena",
    rev2_origin: "Munich, Allemagne",
    rev3_text: "Un séjour boutique inoubliable ! Perché au sommet du Mont Titano avec des panoramas à couper le souffle. Personnel aimable, atmosphère paisible et chambres raffinées.",
    rev3_author: "Sarah & David",
    rev3_origin: "Londres, Royaume-Uni",
    rev_cta_title: "Avez-vous séjourné chez nous ?",
    rev_cta_desc: "Votre avis nous est très précieux. Partagez votre expérience sur TripAdvisor ou Google.",
    rev_cta_tripadvisor: "Laisser un Avis sur TripAdvisor",
    rev_cta_google: "Laissez-nous un avis sur Google",

    // Booking & Quote Form
    quote_overline: "Réservation Directe",
    quote_title: "Demandez votre Offre Personnalisée",
    quote_lead: "Remplissez le formulaire ci-dessous pour recevoir le meilleur tarif direct garanti et la disponibilité des chambres.",
    services_quote_overline: "Informations & Services",
    services_quote_title: "Besoin de plus d'Informations ?",
    services_quote_lead: "Contactez-nous pour découvrir tous les détails de nos services, comme les options de stationnement ou l'organisation d'excursions guidées à Saint-Marin.",
    services_quote_btn: "Demander des Informations",
    form_room_label: "Chambre Souhaitée",
    form_checkin: "Check-in",
    form_checkout: "Check-out",
    form_adults: "Adultes",
    form_children: "Enfants",
    form_name: "Nom et Prénom",
    form_name_ph: "ex. Jean Dupont",
    form_email: "Adresse E-mail",
    form_email_ph: "nom@exemple.fr",
    form_phone: "Téléphone",
    form_phone_ph: "+33 6 12 34 56 78",
    form_notes: "Demandes Particulières / Remarques",
    form_notes_ph: "ex. arrivée tardive, lit bébé, préférences alimentaires...",
    form_badge: "Hôtel La Rocca • Saint-Marin",
    form_subtitle: "Devis gratuit et sans engagement avec la garantie du meilleur tarif.",
    form_optional: "(facultatif)",
    form_privacy: "J'ai lu et j'accepte la Politique de Confidentialité",
    form_submit: "Envoyer la Demande de Devis",

    // Activities
    att_overline: "Expériences Uniques",
    att_title: "Activités & Excursions",
    att_subtitle: "Vivez Saint-Marin à travers des aventures authentiques et inoubliables.",
    att_notice_title: "Remarque Importante :",
    att_notice_desc: "Toutes les activités et excursions doivent être réservées au moins 3 jours avant votre date d'arrivée en contactant directement notre réception.",
    att_section_overline: "Nos Suggestions",
    att_section_title: "Découvrez les Activités",
    att_section_desc: "Une sélection d'expériences uniques pour vivre l'histoire, la nature et la beauté panoramique du Mont Titano.",
    att_card1_title: "Trekking & Balades Panoramiques",
    att_card1_desc: "Des sentiers verdoyants le long des anciens chemins du Mont Titano. Une aventure unique mêlant nature préservée et histoire médiévale.",
    att_card2_title: "Dégustations Œnogastronomiques",
    att_card2_desc: "Un voyage sensoriel à travers les spécialités culinaires traditionnelles, les vins locaux et les fromages artisanaux de Saint-Marin.",
    att_card3_title: "Visites Guidées du Centre Historique",
    att_card3_desc: "Explorations culturelles parmi les tours médiévales, les anciennes contrade et les monuments, accompagnées de guides experts agréés.",
    att_card4_title: "Excursions Guidées en E-Bike",
    att_card4_desc: "Des balades à deux roues sans effort pour explorer les collines et belvédères spectaculaires de Saint-Marin avec un accompagnement local expert.",
    att_card5_title: "Vol Panoramique sur Saint-Marin",
    att_card5_desc: "Une expérience de vol à couper le souffle pour admirer l'ancienne République d'en haut, avec des panoramas à 360° sur les montagnes et la côte.",
    att_card6_title: "Tir à l'Arc en Plein Air",
    att_card6_desc: "Concentration, équilibre et loisirs en plein air, au cœur de la nature paisible du Mont Titano.",

    // Footer
    footer_about: "Un hôtel à gestion familiale où hospitalité, convivialité et souci du détail vous feront vous sentir comme chez vous. Nous serons ravis de vous accueillir et de vous accompagner à la découverte du charme de Saint-Marin, entre histoire, panoramas enchanteurs et moments de détente.",
    footer_col_explore: "Navigation",
    footer_col_contacts: "Contacts Directs",
    footer_col_reviews: "Hôtes & Avis",
    footer_rating_label: "sur la base d'avis vérifiés",
    footer_btn_tripadvisor: "Laissez-nous un avis sur TripAdvisor",
    footer_btn_google: "Laissez-nous un avis sur Google",
    footer_checkin_info: "Check-in : 14h00 - 19h00",
    footer_request: "Demander un Devis",
    footer_privacy: "Politique de Confidentialité",
    footer_cookie: "Conditions Générales",

    // 404 Page
    page404_title: "Page Introuvable",
    page404_desc: "La page que vous recherchez semble s'être égarée dans les ruelles anciennes du Mont Titano, ou a été déplacée.",
    page404_btn_home: "Retour à l'Accueil",
    page404_btn_rooms: "Découvrir les Chambres",
    page404_btn_contact: "Nous Contacter"
  }

};

class I18nManager {
  constructor() {
    const path = window.location.pathname;
    if (path.includes('/en/') || path.endsWith('/en')) {
      this.currentLang = 'en';
    } else if (path.includes('/de/') || path.endsWith('/de')) {
      this.currentLang = 'de';
    } else if (path.includes('/fr/') || path.endsWith('/fr')) {
      this.currentLang = 'fr';
    } else {
      this.currentLang = 'it';
    }
    localStorage.setItem('hotel_lang', this.currentLang);
    this.init();
  }

  init() {
    this.applyLanguage(this.currentLang);
    this.setupListeners();
  }

  applyLanguage(lang) {
    if (!translations[lang]) lang = 'it';
    this.currentLang = lang;
    localStorage.setItem('hotel_lang', lang);
    document.documentElement.lang = lang;

    const dict = translations[lang];
    const flagMap = { it: '🇮🇹', en: '🇬🇧', de: '🇩🇪', fr: '🇫🇷' };

    // Aggiorna indicatori del trigger dropdown
    document.querySelectorAll('#activeLangFlag').forEach(el => el.textContent = flagMap[lang] || '🇮🇹');
    document.querySelectorAll('#activeLangCode').forEach(el => el.textContent = lang.toUpperCase());

    // Aggiorna tutti gli elementi con data-i18n (solo se il testo cambia, evitando mutazioni DOM inutili su LCP)
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] && el.innerHTML !== dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Aggiorna i placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.placeholder = dict[key];
      }
    });

    // Aggiorna stato opzioni dropdown e pulsanti legacy
    document.querySelectorAll('.lang-option, .lang-btn').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  setupListeners() {
    const closeAllDropdowns = () => {
      document.querySelectorAll('.lang-dropdown').forEach(d => {
        d.classList.remove('open');
        d.querySelector('.lang-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
      });
    };

    // Toggle dropdown al click/tap sul trigger
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.lang-dropdown-trigger');
      const dropdown = e.target.closest('.lang-dropdown');
      
      if (trigger && dropdown) {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = dropdown.classList.contains('open');
        closeAllDropdowns();
        if (!wasOpen) {
          dropdown.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      // Selezione lingua da opzione dropdown -> Navigazione a cartella (/ , /en/ , /de/)
      const opt = e.target.closest('.lang-option') || e.target.closest('.lang-btn');
      if (opt) {
        e.preventDefault();
        e.stopPropagation();
        closeAllDropdowns();

        const selectedLang = opt.getAttribute('data-lang');
        if (selectedLang) {
          localStorage.setItem('hotel_lang', selectedLang);

          if (selectedLang === this.currentLang) {
            return;
          }

          // Calcola il percorso di destinazione in modo affidabile con URL puliti
          const path = window.location.pathname;
          const segments = path.split('/').filter(Boolean);
          let page = '';
          if (segments.length > 0) {
            let last = segments[segments.length - 1];
            if (last !== 'en' && last !== 'de' && last !== 'fr' && last !== 'index.html' && last !== 'index') {
              page = last.replace(/\.html$/, '');
            }
          }

          // Destinazione root-relative pulita (funziona con e senza trailing slash su Vercel e in locale)
          const targetUrl = selectedLang === 'it'
            ? '/' + page
            : '/' + selectedLang + '/' + page;

          const hash = window.location.hash || '';
          const search = window.location.search || '';
          window.location.href = targetUrl + search + hash;
        }
        return;
      }

      // Click fuori: chiudi tutti i dropdown
      closeAllDropdowns();
    });

    // Touch per chiudere toccando fuori su dispositivi mobili
    document.addEventListener('touchstart', (e) => {
      if (!e.target.closest('.lang-dropdown')) {
        closeAllDropdowns();
      }
    }, { passive: true });

    // Chiudi con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
      }
    });
  }
}

// Inizializza globalmente
window.hotelI18n = new I18nManager();
