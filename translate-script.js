const fs = require('fs');

const en = {
  "Nav": {
    "vision": "Vision",
    "product": "Product",
    "opportunity": "Opportunity",
    "business": "Business",
    "investors": "Investors",
    "early_invest": "Early Invest"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "The Vision",
    "title": "We're Not Building an App.",
    "subtitle": "We're Building a New Market.",
    "desc": "Real-time. Controlled. Monetized.",
    "watch_vision": "Watch Vision",
    "pill1_title": "Live Experiences",
    "pill1_desc": "Anywhere in the World",
    "pill2_title": "Viewers Can Control",
    "pill2_desc": "In Real Time",
    "pill3_title": "Monetized Access",
    "pill3_desc": "For Everyone"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "The Opportunity",
    "title": "The world is shifting.",
    "sub1": "People want real, unfiltered, real-time experiences.",
    "sub2": "SpEyePhone sits at the intersection of live streaming, creator economy, and on-demand access.",
    "tile1": "Breaking News",
    "tile2": "Exclusive Access",
    "tile3": "Unique Places",
    "tile4": "Real People",
    "tile5": "Unfiltered Reality"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "How it Works",
    "title1": "Simple. Powerful.",
    "title_accent": "Live.",
    "step1": "<b>1.</b> Creator Goes LIVE anywhere",
    "step2": "<b>2.</b> Viewers Join & Pay instantly",
    "step3": "<b>3.</b> Viewers Control the Camera",
    "step4": "<b>4.</b> Creator Executes & Earns"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "Business Model",
    "title": "Multiple Revenue Streams.",
    "stream1": "<b>Pay-per-minute</b> sessions",
    "stream2": "<b>Tips &</b> Requests",
    "stream3": "<b>Premium</b> Access",
    "stream4": "<b>Media Bidding</b> System",
    "stream5": "<b>Platform</b> Commissions"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "The Difference",
    "title1": "Not social media.",
    "title2": "Not streaming.",
    "title3": "Not",
    "title_accent": "gig economy",
    "diff1": "Real-time Control",
    "diff2": "Monetized Live Access",
    "diff3": "Global Marketplace",
    "diff4": "Scalable Technology",
    "diff5": "Secure Payments",
    "diff6": "AI-Powered Moderation"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "Scale",
    "title1": "Infinite Supply.",
    "title2": "Infinite Demand.",
    "list1": "Every user can become a creator",
    "list2": "Every location becomes content",
    "list3": "Every moment has value",
    "stat1_lbl": "Global Market Potential",
    "stat1_val": "$250B+",
    "stat2_lbl": "Live Streaming Market CAGR",
    "stat2_val": "21.7%",
    "stat3_lbl": "Creator Economy Growth",
    "stat3_val": "Exploding"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "The Future",
    "title1": "The Infrastructure of",
    "title_accent": "Live Reality",
    "desc": "From real-time news to exclusive experiences, SpEyePhone becomes the global layer for live human connection."
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "Investor Opportunity",
    "title": "We are opening private discussions.",
    "list1": "Early-stage investors",
    "list2": "Strategic partners",
    "list3": "Technology & payment partners",
    "list4": "Global expansion contributors",
    "card1_ttl": "High Growth Market",
    "card1_body": "Massive global demand for real-time content and interactive experiences.",
    "card2_ttl": "Scalable & Defensible",
    "card2_body": "Unique technology and network effects create a strong competitive moat.",
    "card3_ttl": "Long-Term Vision",
    "card3_body": "Building a category-defining platform with global impact and returns."
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "Let's Build the Future",
    "headline1": "The future won't be watched.",
    "headline_accent": "It will be",
    "headline_accent2": "experienced live",
    "sub": "SpEyePhone — A new market category."
  },
  "Footer": {
    "terms": "Terms of Service",
    "privacy": "Privacy Policy",
    "moderation": "Content Moderation",
    "guidelines": "Community Guidelines",
    "creator": "Creator Policy",
    "kyc": "KYC & AML"
  }
};

const fr = {
  "Nav": {
    "vision": "Vision",
    "product": "Produit",
    "opportunity": "Opportunité",
    "business": "Business",
    "investors": "Investisseurs",
    "early_invest": "Investir Tôt"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "La Vision",
    "title": "Nous ne construisons pas une application.",
    "subtitle": "Nous construisons un nouveau marché.",
    "desc": "En temps réel. Contrôlé. Monétisé.",
    "watch_vision": "Voir la Vision",
    "pill1_title": "Expériences en Direct",
    "pill1_desc": "Partout dans le monde",
    "pill2_title": "Les Spectateurs Contrôlent",
    "pill2_desc": "En Temps Réel",
    "pill3_title": "Accès Monétisé",
    "pill3_desc": "Pour Tout le Monde"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "L'Opportunité",
    "title": "Le monde évolue.",
    "sub1": "Les gens veulent des expériences réelles, sans filtre et en temps réel.",
    "sub2": "SpEyePhone se situe à l'intersection de la diffusion en direct, de l'économie des créateurs et de l'accès à la demande.",
    "tile1": "Dernières Nouvelles",
    "tile2": "Accès Exclusif",
    "tile3": "Lieux Uniques",
    "tile4": "Vraies Personnes",
    "tile5": "Réalité Sans Filtre"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "Comment ça Marche",
    "title1": "Simple. Puissant.",
    "title_accent": "En Direct.",
    "step1": "<b>1.</b> Le créateur passe EN DIRECT n'importe où",
    "step2": "<b>2.</b> Les spectateurs rejoignent et paient",
    "step3": "<b>3.</b> Les spectateurs contrôlent la caméra",
    "step4": "<b>4.</b> Le créateur exécute et gagne"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "Modèle Économique",
    "title": "Multiples Sources de Revenus.",
    "stream1": "Sessions <b>Pay-per-minute</b>",
    "stream2": "<b>Pourboires et</b> Demandes",
    "stream3": "Accès <b>Premium</b>",
    "stream4": "Système <b>d'enchères de médias</b>",
    "stream5": "Commissions <b>de Plateforme</b>"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "La Différence",
    "title1": "Pas de réseaux sociaux.",
    "title2": "Pas de streaming.",
    "title3": "Pas de",
    "title_accent": "gig economy",
    "diff1": "Contrôle en Temps Réel",
    "diff2": "Accès Monétisé en Direct",
    "diff3": "Marché Mondial",
    "diff4": "Technologie Évolutive",
    "diff5": "Paiements Sécurisés",
    "diff6": "Modération par l'IA"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "Échelle",
    "title1": "Offre Infinie.",
    "title2": "Demande Infinie.",
    "list1": "Chaque utilisateur peut devenir un créateur",
    "list2": "Chaque lieu devient du contenu",
    "list3": "Chaque moment a de la valeur",
    "stat1_lbl": "Potentiel du Marché Mondial",
    "stat1_val": "+250 Milliards $",
    "stat2_lbl": "TCAC du Marché du Live",
    "stat2_val": "21,7%",
    "stat3_lbl": "Croissance de l'Économie des Créateurs",
    "stat3_val": "Explosion"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "Le Futur",
    "title1": "L'Infrastructure de",
    "title_accent": "la Réalité en Direct",
    "desc": "De l'actualité en temps réel aux expériences exclusives, SpEyePhone devient la couche mondiale de connexion humaine en direct."
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "Opportunité pour les Investisseurs",
    "title": "Nous ouvrons des discussions privées.",
    "list1": "Investisseurs en phase d'amorçage",
    "list2": "Partenaires stratégiques",
    "list3": "Partenaires technologiques et de paiement",
    "list4": "Contributeurs à l'expansion mondiale",
    "card1_ttl": "Marché à Forte Croissance",
    "card1_body": "Demande mondiale massive de contenu en temps réel et d'expériences interactives.",
    "card2_ttl": "Évolutif et Défendable",
    "card2_body": "Une technologie unique et des effets de réseau créent un fossé concurrentiel solide.",
    "card3_ttl": "Vision à Long Terme",
    "card3_body": "Construire une plateforme définissant la catégorie avec un impact et des rendements mondiaux."
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "Construisons le Futur",
    "headline1": "Le futur ne sera pas regardé.",
    "headline_accent": "Il sera",
    "headline_accent2": "vécu en direct",
    "sub": "SpEyePhone — Une nouvelle catégorie de marché."
  },
  "Footer": {
    "terms": "Conditions d'Utilisation",
    "privacy": "Politique de Confidentialité",
    "moderation": "Modération du Contenu",
    "guidelines": "Règles de la Communauté",
    "creator": "Politique des Créateurs",
    "kyc": "KYC & AML"
  }
};

const ro = {
  "Nav": {
    "vision": "Viziune",
    "product": "Produs",
    "opportunity": "Oportunitate",
    "business": "Afacere",
    "investors": "Investitori",
    "early_invest": "Investiție Timpurie"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "Viziunea",
    "title": "Nu Construim o Aplicație.",
    "subtitle": "Construim o Nouă Piață.",
    "desc": "În timp real. Controlat. Monetizat.",
    "watch_vision": "Urmărește Viziunea",
    "pill1_title": "Experiențe Live",
    "pill1_desc": "Oriunde în Lume",
    "pill2_title": "Spectatorii Pot Controla",
    "pill2_desc": "În Timp Real",
    "pill3_title": "Acces Monetizat",
    "pill3_desc": "Pentru Toată Lumea"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "Oportunitatea",
    "title": "Lumea se schimbă.",
    "sub1": "Oamenii își doresc experiențe reale, fără filtre, în timp real.",
    "sub2": "SpEyePhone se află la intersecția dintre live streaming, economia creatorilor și accesul la cerere.",
    "tile1": "Știri de Ultimă Oră",
    "tile2": "Acces Exclusiv",
    "tile3": "Locuri Unice",
    "tile4": "Oameni Reali",
    "tile5": "Realitate Fără Filtre"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "Cum Funcționează",
    "title1": "Simplu. Puternic.",
    "title_accent": "Live.",
    "step1": "<b>1.</b> Creatorul este LIVE oriunde",
    "step2": "<b>2.</b> Spectatorii se alătură și plătesc",
    "step3": "<b>3.</b> Spectatorii controlează camera",
    "step4": "<b>4.</b> Creatorul execută și câștigă"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "Model de Afaceri",
    "title": "Surse Multiple de Venit.",
    "stream1": "Sesiuni <b>Plătește-pe-minut</b>",
    "stream2": "<b>Bacșișuri &</b> Cereri",
    "stream3": "Acces <b>Premium</b>",
    "stream4": "Sistem de <b>Licitare Media</b>",
    "stream5": "Comisioane <b>Platformă</b>"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "Diferența",
    "title1": "Nu e rețea socială.",
    "title2": "Nu e streaming.",
    "title3": "Nu e",
    "title_accent": "economie gig",
    "diff1": "Control în Timp Real",
    "diff2": "Acces Live Monetizat",
    "diff3": "Piață Globală",
    "diff4": "Tehnologie Scalabilă",
    "diff5": "Plăți Securizate",
    "diff6": "Moderare bazată pe AI"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "Scalabilitate",
    "title1": "Ofertă Infinită.",
    "title2": "Cerere Infinită.",
    "list1": "Fiecare utilizator poate deveni creator",
    "list2": "Fiecare locație devine conținut",
    "list3": "Fiecare moment are valoare",
    "stat1_lbl": "Potențial Piață Globală",
    "stat1_val": "$250Mld+",
    "stat2_lbl": "Creștere Piață Live Streaming",
    "stat2_val": "21.7%",
    "stat3_lbl": "Creștere Economia Creatorilor",
    "stat3_val": "Explozivă"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "Viitorul",
    "title1": "Infrastructura",
    "title_accent": "Realității Live",
    "desc": "De la știri în timp real la experiențe exclusive, SpEyePhone devine stratul global pentru conexiunea umană live."
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "Oportunitate pentru Investitori",
    "title": "Deschidem discuții private.",
    "list1": "Investitori early-stage",
    "list2": "Parteneri strategici",
    "list3": "Parteneri de tehnologie & plăți",
    "list4": "Contribuitori expansiune globală",
    "card1_ttl": "Piață cu Creștere Rapidă",
    "card1_body": "Cerere globală masivă pentru conținut în timp real și experiențe interactive.",
    "card2_ttl": "Scalabil & Defensabil",
    "card2_body": "Tehnologia unică și efectele de rețea creează un avantaj competitiv puternic.",
    "card3_ttl": "Viziune pe Termen Lung",
    "card3_body": "Construirea unei platforme definitorii cu impact și randamente globale."
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "Să Construim Viitorul",
    "headline1": "Viitorul nu va fi privit.",
    "headline_accent": "Va fi",
    "headline_accent2": "experimentat live",
    "sub": "SpEyePhone — O nouă categorie de piață."
  },
  "Footer": {
    "terms": "Termeni de Utilizare",
    "privacy": "Politica de Confidențialitate",
    "moderation": "Moderarea Conținutului",
    "guidelines": "Regulile Comunității",
    "creator": "Politica pentru Creatori",
    "kyc": "KYC & AML"
  }
};

const it = {
  "Nav": {
    "vision": "Visione",
    "product": "Prodotto",
    "opportunity": "Opportunità",
    "business": "Business",
    "investors": "Investitori",
    "early_invest": "Investi Ora"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "La Visione",
    "title": "Non stiamo costruendo un'app.",
    "subtitle": "Stiamo costruendo un nuovo mercato.",
    "desc": "In tempo reale. Controllato. Monetizzato.",
    "watch_vision": "Guarda la Visione",
    "pill1_title": "Esperienze dal Vivo",
    "pill1_desc": "Ovunque nel Mondo",
    "pill2_title": "Gli Spettatori Controllano",
    "pill2_desc": "In Tempo Reale",
    "pill3_title": "Accesso Monetizzato",
    "pill3_desc": "Per Tutti"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "L'Opportunità",
    "title": "Il mondo sta cambiando.",
    "sub1": "Le persone vogliono esperienze reali, senza filtri e in tempo reale.",
    "sub2": "SpEyePhone si trova all'incrocio tra live streaming, economia dei creatori e accesso on-demand.",
    "tile1": "Ultime Notizie",
    "tile2": "Accesso Esclusivo",
    "tile3": "Luoghi Unici",
    "tile4": "Persone Reali",
    "tile5": "Realtà Senza Filtri"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "Come Funziona",
    "title1": "Semplice. Potente.",
    "title_accent": "Live.",
    "step1": "<b>1.</b> Il creatore va LIVE ovunque",
    "step2": "<b>2.</b> Gli spettatori si uniscono e pagano",
    "step3": "<b>3.</b> Gli spettatori controllano la videocamera",
    "step4": "<b>4.</b> Il creatore esegue e guadagna"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "Modello di Business",
    "title": "Molteplici Flussi di Entrate.",
    "stream1": "Sessioni <b>Pay-per-minute</b>",
    "stream2": "<b>Mance &</b> Richieste",
    "stream3": "Accesso <b>Premium</b>",
    "stream4": "Sistema di <b>Aste Media</b>",
    "stream5": "Commissioni <b>Piattaforma</b>"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "La Differenza",
    "title1": "Non è un social media.",
    "title2": "Non è streaming.",
    "title3": "Non è",
    "title_accent": "gig economy",
    "diff1": "Controllo in Tempo Reale",
    "diff2": "Accesso Live Monetizzato",
    "diff3": "Mercato Globale",
    "diff4": "Tecnologia Scalabile",
    "diff5": "Pagamenti Sicuri",
    "diff6": "Moderazione basata su IA"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "Scala",
    "title1": "Offerta Infinita.",
    "title2": "Domanda Infinita.",
    "list1": "Ogni utente può diventare un creatore",
    "list2": "Ogni luogo diventa contenuto",
    "list3": "Ogni momento ha un valore",
    "stat1_lbl": "Potenziale di Mercato Globale",
    "stat1_val": "$250Mld+",
    "stat2_lbl": "Crescita Mercato Live Streaming",
    "stat2_val": "21.7%",
    "stat3_lbl": "Crescita Economia dei Creatori",
    "stat3_val": "Esplosiva"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "Il Futuro",
    "title1": "L'Infrastruttura della",
    "title_accent": "Realtà Live",
    "desc": "Dalle notizie in tempo reale alle esperienze esclusive, SpEyePhone diventa il livello globale per la connessione umana live."
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "Opportunità per gli Investitori",
    "title": "Stiamo aprendo discussioni private.",
    "list1": "Investitori early-stage",
    "list2": "Partner strategici",
    "list3": "Partner tecnologici e di pagamento",
    "list4": "Collaboratori espansione globale",
    "card1_ttl": "Mercato in Forte Crescita",
    "card1_body": "Enorme domanda globale per contenuti in tempo reale ed esperienze interattive.",
    "card2_ttl": "Scalabile e Difendibile",
    "card2_body": "La tecnologia unica e gli effetti di rete creano un forte vantaggio competitivo.",
    "card3_ttl": "Visione a Lungo Termine",
    "card3_body": "Costruire una piattaforma che definisce la categoria con impatto e rendimenti globali."
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "Costruiamo il Futuro",
    "headline1": "Il futuro non sarà guardato.",
    "headline_accent": "Sarà",
    "headline_accent2": "vissuto live",
    "sub": "SpEyePhone — Una nuova categoria di mercato."
  },
  "Footer": {
    "terms": "Termini di Servizio",
    "privacy": "Informativa sulla Privacy",
    "moderation": "Moderazione dei Contenuti",
    "guidelines": "Linee Guida della Community",
    "creator": "Politica per i Creatori",
    "kyc": "KYC e AML"
  }
};

const es = {
  "Nav": {
    "vision": "Visión",
    "product": "Producto",
    "opportunity": "Oportunidad",
    "business": "Negocio",
    "investors": "Inversores",
    "early_invest": "Inversión Temprana"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "La Visión",
    "title": "No estamos construyendo una app.",
    "subtitle": "Estamos construyendo un nuevo mercado.",
    "desc": "En tiempo real. Controlado. Monetizado.",
    "watch_vision": "Ver Visión",
    "pill1_title": "Experiencias en Vivo",
    "pill1_desc": "En cualquier lugar del Mundo",
    "pill2_title": "Los Espectadores Controlan",
    "pill2_desc": "En Tiempo Real",
    "pill3_title": "Acceso Monetizado",
    "pill3_desc": "Para Todos"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "La Oportunidad",
    "title": "El mundo está cambiando.",
    "sub1": "Las personas quieren experiencias reales, sin filtros y en tiempo real.",
    "sub2": "SpEyePhone se encuentra en la intersección de la transmisión en vivo, la economía de los creadores y el acceso a pedido.",
    "tile1": "Noticias de Última Hora",
    "tile2": "Acceso Exclusivo",
    "tile3": "Lugares Únicos",
    "tile4": "Personas Reales",
    "tile5": "Realidad sin Filtros"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "Cómo Funciona",
    "title1": "Simple. Poderoso.",
    "title_accent": "En Vivo.",
    "step1": "<b>1.</b> El creador transmite EN VIVO en cualquier lugar",
    "step2": "<b>2.</b> Los espectadores se unen y pagan",
    "step3": "<b>3.</b> Los espectadores controlan la cámara",
    "step4": "<b>4.</b> El creador ejecuta y gana"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "Modelo de Negocio",
    "title": "Múltiples Flujos de Ingresos.",
    "stream1": "Sesiones de <b>Pago por minuto</b>",
    "stream2": "<b>Propinas y</b> Solicitudes",
    "stream3": "Acceso <b>Premium</b>",
    "stream4": "Sistema de <b>Pujas de Medios</b>",
    "stream5": "Comisiones <b>de Plataforma</b>"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "La Diferencia",
    "title1": "No es una red social.",
    "title2": "No es streaming.",
    "title3": "No es",
    "title_accent": "gig economy",
    "diff1": "Control en Tiempo Real",
    "diff2": "Acceso en Vivo Monetizado",
    "diff3": "Mercado Global",
    "diff4": "Tecnología Escalable",
    "diff5": "Pagos Seguros",
    "diff6": "Moderación por IA"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "Escala",
    "title1": "Oferta Infinita.",
    "title2": "Demanda Infinita.",
    "list1": "Cada usuario puede convertirse en creador",
    "list2": "Cada lugar se convierte en contenido",
    "list3": "Cada momento tiene valor",
    "stat1_lbl": "Potencial del Mercado Global",
    "stat1_val": "+250 Mil Millones $",
    "stat2_lbl": "Crecimiento del Mercado Live",
    "stat2_val": "21.7%",
    "stat3_lbl": "Crecimiento de la Economía de Creadores",
    "stat3_val": "Explosivo"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "El Futuro",
    "title1": "La Infraestructura de la",
    "title_accent": "Realidad en Vivo",
    "desc": "Desde noticias en tiempo real hasta experiencias exclusivas, SpEyePhone se convierte en la capa global para la conexión humana en vivo."
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "Oportunidad para Inversores",
    "title": "Estamos abriendo discusiones privadas.",
    "list1": "Inversores en etapa temprana",
    "list2": "Socios estratégicos",
    "list3": "Socios tecnológicos y de pago",
    "list4": "Colaboradores de expansión global",
    "card1_ttl": "Mercado de Alto Crecimiento",
    "card1_body": "Demanda global masiva de contenido en tiempo real y experiencias interactivas.",
    "card2_ttl": "Escalable y Defendible",
    "card2_body": "La tecnología única y los efectos de red crean un foso competitivo fuerte.",
    "card3_ttl": "Visión a Largo Plazo",
    "card3_body": "Construyendo una plataforma que define la categoría con impacto y retornos globales."
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "Construyamos el Futuro",
    "headline1": "El futuro no se verá.",
    "headline_accent": "Se",
    "headline_accent2": "vivirá en directo",
    "sub": "SpEyePhone — Una nueva categoría de mercado."
  },
  "Footer": {
    "terms": "Términos de Servicio",
    "privacy": "Política de Privacidad",
    "moderation": "Moderación de Contenido",
    "guidelines": "Normas de la Comunidad",
    "creator": "Política para Creadores",
    "kyc": "KYC y AML"
  }
};

const zh = {
  "Nav": {
    "vision": "愿景",
    "product": "产品",
    "opportunity": "机遇",
    "business": "商业模式",
    "investors": "投资者",
    "early_invest": "早期投资"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "愿景",
    "title": "我们不是在开发一个应用。",
    "subtitle": "我们在建立一个新市场。",
    "desc": "实时。可控。商业化。",
    "watch_vision": "观看愿景",
    "pill1_title": "现场体验",
    "pill1_desc": "世界任何角落",
    "pill2_title": "观众可控制",
    "pill2_desc": "实时互动",
    "pill3_title": "付费访问",
    "pill3_desc": "面向所有人"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "机遇",
    "title": "世界正在改变。",
    "sub1": "人们想要真实的、无滤镜的、实时的体验。",
    "sub2": "SpEyePhone 处于直播、创作者经济和按需访问的交汇点。",
    "tile1": "突发新闻",
    "tile2": "独家访问",
    "tile3": "独特地点",
    "tile4": "真实人物",
    "tile5": "无滤镜现实"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "如何运作",
    "title1": "简单。强大。",
    "title_accent": "实时。",
    "step1": "<b>1.</b> 创作者在任何地方进行直播",
    "step2": "<b>2.</b> 观众立即加入并付款",
    "step3": "<b>3.</b> 观众控制摄像头",
    "step4": "<b>4.</b> 创作者执行并赚钱"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "商业模式",
    "title": "多重收入来源。",
    "stream1": "<b>按分钟付费</b>会话",
    "stream2": "<b>打赏与</b>请求",
    "stream3": "<b>高级</b>访问",
    "stream4": "<b>媒体竞价</b>系统",
    "stream5": "<b>平台</b>佣金"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "与众不同",
    "title1": "不是社交媒体。",
    "title2": "不是流媒体。",
    "title3": "不是",
    "title_accent": "零工经济",
    "diff1": "实时控制",
    "diff2": "商业化的实时访问",
    "diff3": "全球市场",
    "diff4": "可扩展技术",
    "diff5": "安全支付",
    "diff6": "AI 驱动审核"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "规模",
    "title1": "无限的供应。",
    "title2": "无限的需求。",
    "list1": "每个用户都可以成为创作者",
    "list2": "每个地点都会成为内容",
    "list3": "每个时刻都有价值",
    "stat1_lbl": "全球市场潜力",
    "stat1_val": "$2500亿+",
    "stat2_lbl": "直播市场复合年增长率",
    "stat2_val": "21.7%",
    "stat3_lbl": "创作者经济增长",
    "stat3_val": "爆发式"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "未来",
    "title1": "实时现实的",
    "title_accent": "基础设施",
    "desc": "从实时新闻到独家体验，SpEyePhone 将成为实时人类连接的全球网络层。"
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "投资者机遇",
    "title": "我们正在开启私人讨论。",
    "list1": "早期投资者",
    "list2": "战略合作伙伴",
    "list3": "技术和支付合作伙伴",
    "list4": "全球扩展贡献者",
    "card1_ttl": "高增长市场",
    "card1_body": "全球对实时内容和互动体验的巨大需求。",
    "card2_ttl": "可扩展且具防御性",
    "card2_body": "独特的技术和网络效应构筑了强大的竞争壁垒。",
    "card3_ttl": "长期愿景",
    "card3_body": "构建一个定义品类的平台，具有全球影响力和回报。"
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "共建未来",
    "headline1": "未来不是用来观看的。",
    "headline_accent": "而是用来",
    "headline_accent2": "实时体验的",
    "sub": "SpEyePhone — 一个新的市场类别。"
  },
  "Footer": {
    "terms": "服务条款",
    "privacy": "隐私政策",
    "moderation": "内容审核",
    "guidelines": "社区准则",
    "creator": "创作者政策",
    "kyc": "KYC 和反洗钱"
  }
};

const ar = {
  "Nav": {
    "vision": "الرؤية",
    "product": "المنتج",
    "opportunity": "الفرصة",
    "business": "الأعمال",
    "investors": "المستثمرون",
    "early_invest": "الاستثمار المبكر"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "الرؤية",
    "title": "نحن لا نبني تطبيقاً.",
    "subtitle": "نحن نبني سوقاً جديداً.",
    "desc": "في الوقت الفعلي. محكوم. محقق للأرباح.",
    "watch_vision": "شاهد الرؤية",
    "pill1_title": "تجارب حية",
    "pill1_desc": "في أي مكان في العالم",
    "pill2_title": "المشاهدون يتحكمون",
    "pill2_desc": "في الوقت الفعلي",
    "pill3_title": "وصول مدفوع",
    "pill3_desc": "للجميع"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "الفرصة",
    "title": "العالم يتغير.",
    "sub1": "الناس يريدون تجارب حقيقية، بلا فلاتر، في الوقت الفعلي.",
    "sub2": "يقع SpEyePhone عند تقاطع البث المباشر واقتصاد المبدعين والوصول عند الطلب.",
    "tile1": "أخبار عاجلة",
    "tile2": "وصول حصري",
    "tile3": "أماكن فريدة",
    "tile4": "أشخاص حقيقيون",
    "tile5": "واقع بلا فلاتر"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "كيف يعمل",
    "title1": "بسيط. قوي.",
    "title_accent": "مباشر.",
    "step1": "<b>1.</b> المبدع يبدأ البث في أي مكان",
    "step2": "<b>2.</b> المشاهدون ينضمون ويدفعون فوراً",
    "step3": "<b>3.</b> المشاهدون يتحكمون بالكاميرا",
    "step4": "<b>4.</b> المبدع ينفذ ويكسب"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "نموذج الأعمال",
    "title": "مصادر دخل متعددة.",
    "stream1": "جلسات <b>الدفع بالدقيقة</b>",
    "stream2": "<b>البقشيش و</b> الطلبات",
    "stream3": "وصول <b>مميز</b>",
    "stream4": "نظام <b>مزايدة الوسائط</b>",
    "stream5": "عمولات <b>المنصة</b>"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "الاختلاف",
    "title1": "ليس وسائل تواصل اجتماعي.",
    "title2": "ليس بثاً تقليدياً.",
    "title3": "ليس",
    "title_accent": "اقتصاد العمل الحر",
    "diff1": "تحكم في الوقت الفعلي",
    "diff2": "وصول مباشر مدفوع",
    "diff3": "سوق عالمي",
    "diff4": "تقنية قابلة للتوسع",
    "diff5": "مدفوعات آمنة",
    "diff6": "إشراف مدعوم بالذكاء الاصطناعي"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "المدى",
    "title1": "عرض لا نهائي.",
    "title2": "طلب لا نهائي.",
    "list1": "يمكن لأي مستخدم أن يصبح مبدعاً",
    "list2": "يصبح كل مكان محتوى",
    "list3": "كل لحظة لها قيمة",
    "stat1_lbl": "إمكانيات السوق العالمي",
    "stat1_val": "+250 مليار دولار",
    "stat2_lbl": "نمو سوق البث المباشر",
    "stat2_val": "21.7%",
    "stat3_lbl": "نمو اقتصاد المبدعين",
    "stat3_val": "انفجار"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "المستقبل",
    "title1": "البنية التحتية لـ",
    "title_accent": "الواقع الحي",
    "desc": "من الأخبار في الوقت الفعلي إلى التجارب الحصرية، يصبح SpEyePhone الطبقة العالمية للاتصال البشري المباشر."
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "فرصة المستثمر",
    "title": "نحن نفتح مناقشات خاصة.",
    "list1": "مستثمرو المرحلة المبكرة",
    "list2": "الشركاء الاستراتيجيون",
    "list3": "شركاء التكنولوجيا والدفع",
    "list4": "المساهمون في التوسع العالمي",
    "card1_ttl": "سوق عالي النمو",
    "card1_body": "طلب عالمي هائل على المحتوى في الوقت الفعلي والتجارب التفاعلية.",
    "card2_ttl": "قابل للتوسع ويمكن الدفاع عنه",
    "card2_body": "تخلق التكنولوجيا الفريدة وتأثيرات الشبكة خندقاً تنافسياً قوياً.",
    "card3_ttl": "رؤية طويلة المدى",
    "card3_body": "بناء منصة تحدد الفئة بتأثير وعوائد عالمية."
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "دعونا نبني المستقبل",
    "headline1": "المستقبل لن يُشاهد.",
    "headline_accent": "بل سيُعاش",
    "headline_accent2": "مباشرة",
    "sub": "SpEyePhone — فئة سوق جديدة."
  },
  "Footer": {
    "terms": "شروط الخدمة",
    "privacy": "سياسة الخصوصية",
    "moderation": "إشراف المحتوى",
    "guidelines": "إرشادات المجتمع",
    "creator": "سياسة المبدعين",
    "kyc": "KYC و AML"
  }
};

const ja = {
  "Nav": {
    "vision": "ビジョン",
    "product": "製品",
    "opportunity": "機会",
    "business": "ビジネス",
    "investors": "投資家",
    "early_invest": "早期投資"
  },
  "Hero": {
    "eyebrow_num": "01",
    "eyebrow_text": "ビジョン",
    "title": "私たちはアプリを構築しているのではありません。",
    "subtitle": "新しい市場を構築しています。",
    "desc": "リアルタイム。制御可能。収益化。",
    "watch_vision": "ビジョンを見る",
    "pill1_title": "ライブ体験",
    "pill1_desc": "世界中どこでも",
    "pill2_title": "視聴者がコントロール",
    "pill2_desc": "リアルタイムで",
    "pill3_title": "収益化されたアクセス",
    "pill3_desc": "すべての人のために"
  },
  "Opportunity": {
    "eyebrow_num": "02",
    "eyebrow_text": "機会",
    "title": "世界は変化しています。",
    "sub1": "人々はリアルでフィルターのない、リアルタイムの体験を求めています。",
    "sub2": "SpEyePhoneは、ライブストリーミング、クリエイターエコノミー、オンデマンドアクセスの交差点に位置しています。",
    "tile1": "ニュース速報",
    "tile2": "独占アクセス",
    "tile3": "ユニークな場所",
    "tile4": "リアルな人々",
    "tile5": "フィルターのない現実"
  },
  "HowItWorks": {
    "eyebrow_num": "03",
    "eyebrow_text": "仕組み",
    "title1": "シンプル。強力。",
    "title_accent": "ライブ。",
    "step1": "<b>1.</b> クリエイターはどこでもライブ配信を開始",
    "step2": "<b>2.</b> 視聴者はすぐに参加して支払う",
    "step3": "<b>3.</b> 視聴者がカメラをコントロール",
    "step4": "<b>4.</b> クリエイターが実行して稼ぐ"
  },
  "Business": {
    "eyebrow_num": "04",
    "eyebrow_text": "ビジネスモデル",
    "title": "複数の収益源。",
    "stream1": "<b>分課金</b>セッション",
    "stream2": "<b>チップと</b>リクエスト",
    "stream3": "<b>プレミアム</b>アクセス",
    "stream4": "<b>メディア入札</b>システム",
    "stream5": "<b>プラットフォーム</b>手数料"
  },
  "Difference": {
    "eyebrow_num": "05",
    "eyebrow_text": "違い",
    "title1": "ソーシャルメディアではありません。",
    "title2": "ストリーミングではありません。",
    "title3": "",
    "title_accent": "ギグエコノミーではありません",
    "diff1": "リアルタイムコントロール",
    "diff2": "収益化されたライブアクセス",
    "diff3": "グローバルマーケットプレイス",
    "diff4": "スケーラブルな技術",
    "diff5": "安全な支払い",
    "diff6": "AIを活用したモデレーション"
  },
  "Scale": {
    "eyebrow_num": "06",
    "eyebrow_text": "規模",
    "title1": "無限の供給。",
    "title2": "無限の需要。",
    "list1": "すべてのユーザーがクリエイターになれる",
    "list2": "すべての場所がコンテンツになる",
    "list3": "すべての瞬間が価値を持つ",
    "stat1_lbl": "世界の市場ポテンシャル",
    "stat1_val": "2500億ドル以上",
    "stat2_lbl": "ライブ配信市場のCAGR",
    "stat2_val": "21.7%",
    "stat3_lbl": "クリエイターエコノミーの成長",
    "stat3_val": "爆発的"
  },
  "Future": {
    "eyebrow_num": "07",
    "eyebrow_text": "未来",
    "title1": "インフラストラクチャ",
    "title_accent": "ライブリアリティ",
    "desc": "リアルタイムのニュースから独占的な体験まで、SpEyePhoneはライブな人間関係のためのグローバルレイヤーになります。"
  },
  "Investor": {
    "eyebrow_num": "08",
    "eyebrow_text": "投資家の機会",
    "title": "非公開のディスカッションを開始しています。",
    "list1": "初期段階の投資家",
    "list2": "戦略的パートナー",
    "list3": "技術および決済パートナー",
    "list4": "グローバル展開の貢献者",
    "card1_ttl": "高成長市場",
    "card1_body": "リアルタイムコンテンツとインタラクティブな体験に対する巨大な世界的な需要。",
    "card2_ttl": "スケーラブルで防衛可能",
    "card2_body": "独自の技術とネットワーク効果により、強力な競争上の優位性を生み出します。",
    "card3_ttl": "長期的なビジョン",
    "card3_body": "世界的な影響とリターンを伴う、カテゴリを定義するプラットフォームの構築。"
  },
  "CTA": {
    "eyebrow_num": "09",
    "eyebrow_text": "未来を構築しましょう",
    "headline1": "未来は見るものではありません。",
    "headline_accent": "それは",
    "headline_accent2": "ライブで体験されるものです",
    "sub": "SpEyePhone — 新しい市場カテゴリー。"
  },
  "Footer": {
    "terms": "利用規約",
    "privacy": "プライバシーポリシー",
    "moderation": "コンテンツモデレーション",
    "guidelines": "コミュニティガイドライン",
    "creator": "クリエイターポリシー",
    "kyc": "KYCおよびAML"
  }
};

fs.writeFileSync('src/messages/en.json', JSON.stringify(en, null, 2));
fs.writeFileSync('src/messages/fr.json', JSON.stringify(fr, null, 2));
fs.writeFileSync('src/messages/ro.json', JSON.stringify(ro, null, 2));
fs.writeFileSync('src/messages/it.json', JSON.stringify(it, null, 2));
fs.writeFileSync('src/messages/es.json', JSON.stringify(es, null, 2));
fs.writeFileSync('src/messages/zh.json', JSON.stringify(zh, null, 2));
fs.writeFileSync('src/messages/ar.json', JSON.stringify(ar, null, 2));
fs.writeFileSync('src/messages/ja.json', JSON.stringify(ja, null, 2));
