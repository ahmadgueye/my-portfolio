// Single source of truth for case studies and the archive.
// Every text field is bilingual: { fr, en }. Keep claims factual (see docs/refonte/projets.md).

export const CONTEXTS = {
  webikoo: { name: "Webikoo", href: "https://webikoo.pro" },
  dican: { name: "Dican", href: "https://dican.tech" },
  personal: { name: { fr: "Projet perso", en: "Personal project" } },
  bayan: { name: "Bayān", href: "https://bayanun.com" }, // founded by me in 2025
  gda: { name: "Galsen Digital" },
};

// Disciplines are translated through messages (Disciplines.<key>)
export const CASE_STUDIES = [
  {
    slug: "taalib",
    name: "Taalib",
    featured: true,
    context: "bayan",
    status: "beta",
    tint: "rgba(64, 160, 150, 0.22)",
    cover: "/assets/work/taalib-roadmap.webp",
    gallery: [
      { src: "/assets/work/taalib-themes.webp" },
      { src: "/assets/work/taalib-progression.webp" },
      { src: "/assets/work/taalib-memorisation.webp" },
      { src: "/assets/work/taalib-certificat.webp" },
      { src: "/assets/work/taalib-parametres.webp" },
      { src: "/assets/work/taalib-login.webp" },
      { src: "/assets/work/taalib-coran.webp" },
      { src: "/assets/work/taalib-m-roadmap.webp", kind: "phone" },
      { src: "/assets/work/taalib-m-memorisation.webp", kind: "phone" },
      { src: "/assets/work/taalib-m-roadmap-light.webp", kind: "phone" },
    ],
    category: { fr: "App web · apprentissage", en: "Web app · learning" },
    tagline: {
      fr: "Une plateforme pour apprendre l'islam et suivre la mémorisation du Coran, que j'ai menée de A à Z en exploitant toute la puissance de l'IA.",
      en: "A platform to learn Islam and track Quran memorisation, which I took from A to Z, harnessing the full power of AI.",
    },
    role: {
      fr: "Tout, de A à Z : réflexion produit, wireframes, design, développement avec l'IA, mise en production",
      en: "Everything, A to Z: product thinking, wireframes, design, AI-powered development, production",
    },
    disciplines: ["product", "design", "ai", "data"],
    links: [],
    metrics: [
      { value: "A → Z", label: { fr: "de la réflexion à la mise en production", en: "from first idea to production" } },
      { value: "Bêta", valueEn: "Beta", label: { fr: "une dizaine d'élèves", en: "around ten students" } },
    ],
    context_text: {
      fr: "Taalib est l'outil des élèves de Bayān. Il fallait pouvoir les suivre réellement : leurs cours, leurs quiz, et leur progression dans la mémorisation du Coran (hifdh).",
      en: "Taalib is the tool for Bayān's students. The goal was to really follow them: their lessons, their quizzes and their progress in memorising the Quran (hifdh).",
    },
    work: {
      fr: [
        "Conception de bout en bout : réflexion sur le besoin, parcours, wireframes, puis design de chaque écran.",
        "Gestion des étudiants, création de classes, configuration des cours, thématiques et ressources.",
        "Suivi de la mémorisation et de l'activité de chaque élève : lecture des cours, validation des quiz.",
        "Lecteur de Coran connecté à l'API Quran.com : écoute audio, plusieurs récitateurs, règles de tajwid affichées visuellement sur les mots.",
        "Système de feedbacks pour les élèves qui font leur hifdh.",
        "Côté élève : feuille de route, tableau de progression, certificats vérifiables par QR code, thème clair ou sombre et version mobile.",
      ],
      en: [
        "End-to-end design: thinking through the need, user flows, wireframes, then the design of every screen.",
        "Student management, classes, course configuration, themes and resources.",
        "Memorisation and activity tracking for every student: lessons read, quizzes passed.",
        "Quran reader connected to the Quran.com API: audio playback, several reciters, tajwid rules shown visually on the words.",
        "Feedback system for students working on their hifdh.",
        "Student side: roadmap, progress dashboard, certificates verifiable by QR code, light or dark theme and a mobile version.",
      ],
    },
    constraints: null,
    outcome: {
      fr: "Les statistiques de la plateforme montraient que certaines fonctionnalités n'étaient pas utilisées. J'ai retravaillé ces parcours et ajouté un dashboard de suivi des élèves, pour que l'outil serve vraiment. La plateforme est en bêta avec une dizaine d'élèves.",
      en: "The platform's statistics showed some features weren't being used. I reworked those flows and added a student-tracking dashboard so the tool is genuinely useful. The platform is in beta with around ten students.",
    },
    ai_note: {
      fr: "J'ai tout fait, de la réflexion aux wireframes jusqu'à la mise en production, en exploitant la puissance de l'IA pour le développement. Je ne tape pas le code ligne par ligne : je conçois, je spécifie, je dirige les agents et je vérifie ce qui part en production. C'est aussi le projet où j'ai eu le temps de pousser le design jusqu'au bout.",
      en: "I did everything, from the first thinking and wireframes to production, harnessing the power of AI for the development. I don't type the code line by line: I design, specify, direct the agents and check what ships. It's also the project where I had time to push the design all the way.",
    },
    credit: null,
  },
  {
    slug: "bayan",
    name: "Bayān",
    featured: true,
    context: "bayan",
    status: "live",
    tint: "rgba(196, 160, 82, 0.22)",
    cover: "/assets/work/bayan-v2-hero.webp",
    gallery: [
      { src: "/assets/work/bayan-v2-piliers.webp" },
      { src: "/assets/work/bayan-v2-histoire.webp" },
      { src: "/assets/work/bayan-v2-programme.webp" },
      { src: "/assets/work/bayan-v2-offres.webp" },
      { src: "/assets/work/bayan-v2-cta.webp" },
      { src: "/assets/work/bayan-v2-m-hero.webp", kind: "phone" },
      { src: "/assets/work/bayan-v2-m-piliers.webp", kind: "phone" },
      { src: "/assets/work/bayan-v2-m-offres.webp", kind: "phone" },
    ],
    category: { fr: "Site vitrine · direction artistique", en: "Website · art direction" },
    tagline: {
      fr: "La vitrine de Bayān : un site que j'ai conçu moi-même, de l'idée à la mise en page, puis refondu avec l'IA sur la base de mon design.",
      en: "Bayān's website: I designed it myself, from the idea to the layout, then redesigned it with AI on top of my own design.",
    },
    role: {
      fr: "Idée, direction artistique, mise en page, refonte avec l'IA",
      en: "Concept, art direction, layout, AI-assisted redesign",
    },
    disciplines: ["design", "web", "ai"],
    links: [{ label: "bayanun.com", href: "https://bayanun.com" }],
    metrics: [],
    context_text: {
      fr: "Bayān propose des parcours pour apprendre l'islam : lecture arabe, mémorisation du Coran et sciences islamiques. Il fallait une vitrine qui porte l'identité du projet et présente clairement le programme, la pédagogie et les offres.",
      en: "Bayān offers learning paths in Islam: Arabic reading, Quran memorisation and Islamic sciences. It needed a website carrying the project's identity and clearly presenting the programme, the teaching approach and the offers.",
    },
    work: {
      fr: [
        "Conception du site d'origine par moi-même : l'idée, la structure, la mise en page et une direction artistique inspirée de l'esthétique islamique.",
        "Refonte menée avec l'IA en partant de mon design de base, jusqu'à la mise en ligne.",
        "Parcours pensé pour l'inscription : programme, pédagogie, offres, témoignages, contact direct sur WhatsApp.",
      ],
      en: [
        "Designed the original site myself: the idea, the structure, the layout and an art direction inspired by Islamic aesthetics.",
        "Redesign carried out with AI, starting from my own base design, all the way to launch.",
        "A journey built for sign-ups: programme, teaching approach, offers, testimonials, direct contact on WhatsApp.",
      ],
    },
    constraints: null,
    outcome: {
      fr: "Le site est en ligne sur bayanun.com et mène les visiteurs vers les parcours de Bayān. Les élèves inscrits suivent ensuite leurs cours sur Taalib.",
      en: "The site is live at bayanun.com and leads visitors to Bayān's learning paths. Enrolled students then follow their lessons on Taalib.",
    },
    ai_note: {
      fr: "La première version, je l'ai conçue moi-même, de l'idée à la mise en page. Pour la refonte, je me suis appuyé sur l'IA en partant de ce design : je donne la direction, je juge le rendu et je fais itérer jusqu'à ce que ce soit juste.",
      en: "I designed the first version myself, from the idea to the layout. For the redesign I relied on AI, starting from that design: I set the direction, judge the result and iterate until it's right.",
    },
    credit: null,
  },
  {
    slug: "ovolan",
    featured: true,
    name: "Ovolan",
    context: "webikoo",
    status: "live",
    tint: "rgba(56, 132, 255, 0.2)",
    cover: "/assets/work/ovolan-desktop.webp",
    gallery: [{ src: "/assets/work/ovolan-app-1.webp", kind: "phone" }, { src: "/assets/work/ovolan-app-2.webp", kind: "phone" }, { src: "/assets/work/ovolan-app-3.webp", kind: "phone" }],
    category: { fr: "App mobile · covoiturage", en: "Mobile app · carpooling" },
    tagline: {
      fr: "Le covoiturage interurbain au Sénégal : une app mobile, un site et un dashboard admin, de l'architecture à la mise en ligne.",
      en: "Intercity carpooling in Senegal: a mobile app, a website and an admin dashboard, from architecture to launch.",
    },
    role: {
      fr: "Tout : architecture, choix des technos, développement, intégrations",
      en: "Everything: architecture, tech choices, development, integrations",
    },
    disciplines: ["mobile", "web", "payment", "architecture"],
    links: [{ label: "ovolan.app", href: "https://ovolan.app" }],
    metrics: [
      { value: "3", label: { fr: "produits livrés (app, site, admin)", en: "products shipped (app, site, admin)" } },
      { value: "iOS + Android", label: { fr: "disponible sur les stores", en: "live on the stores" } },
    ],
    context_text: {
      fr: "Ovolan met en relation passagers et conducteurs pour les trajets entre villes : les passagers cherchent un trajet, les conducteurs publient leurs places libres.",
      en: "Ovolan connects passengers and drivers for trips between cities: passengers search for a ride, drivers publish their free seats.",
    },
    work: {
      fr: [
        "Architecture de l'ensemble et choix des technologies.",
        "Développement de l'application mobile, du site de présentation et du dashboard admin (conducteurs, passagers, trajets, revenus).",
        "Démarches pour obtenir des agrégateurs SMS.",
        "Intégration de l'API de paiement.",
      ],
      en: [
        "Overall architecture and technology choices.",
        "Built the mobile app, the marketing website and the admin dashboard (drivers, passengers, trips, revenue).",
        "Worked through the process of getting SMS aggregators.",
        "Payment API integration.",
      ],
    },
    constraints: {
      fr: "Les intégrations locales ne se résument pas à du code : obtenir un agrégateur SMS passe par des démarches administratives qu'il faut anticiper dans le planning.",
      en: "Local integrations aren't just code: getting an SMS aggregator involves administrative steps that have to be planned for.",
    },
    outcome: {
      fr: "L'application est en ligne sur l'App Store et Google Play. Le lancement marketing est entre les mains du client.",
      en: "The app is live on the App Store and Google Play. The marketing launch is in the client's hands.",
    },
    ai_note: null,
    credit: { fr: "Réalisé chez Webikoo.", en: "Delivered at Webikoo." },
  },
  {
    slug: "boudoir-du-boubou",
    featured: true,
    name: "Le Boudoir du Boubou",
    context: "webikoo",
    status: "live",
    tint: "rgba(214, 92, 140, 0.2)",
    cover: "/assets/work/boudoir-desktop.webp",
    gallery: [{ src: "/assets/work/k-boudoir-du-boubou-m-390.webp", kind: "phone" }],
    category: { fr: "Marketplace · reprise de projet", en: "Marketplace · project takeover" },
    tagline: {
      fr: "Reprendre une marketplace de tenues de cérémonie laissée en difficulté, puis l'ouvrir à l'international.",
      en: "Taking over a struggling ceremonial-wear marketplace, then opening it up internationally.",
    },
    role: {
      fr: "Audit, évolutions, sécurité, redéploiements, maintenance",
      en: "Audit, new features, security, redeployments, maintenance",
    },
    disciplines: ["audit", "i18n", "payment", "security"],
    links: [{ label: "boudoirduboubou.com", href: "https://boudoirduboubou.com" }],
    metrics: [
      { value: "900+", label: { fr: "utilisateurs", en: "users" } },
      { value: "300+", label: { fr: "articles, dont 150+ publiés", en: "items, 150+ published" } },
    ],
    context_text: {
      fr: "Une plateforme de revente entre particuliers de tenues de cérémonie (mariages, baptêmes). La relation avec les anciens développeurs s'était dégradée et la cliente n'avait plus la main sur son propre code.",
      en: "A peer-to-peer resale platform for ceremonial outfits (weddings, baptisms). The relationship with the previous developers had broken down and the client no longer had control of her own code.",
    },
    work: {
      fr: [
        "Audit complet de la plateforme.",
        "Internationalisation : gestion des devises, devise affichée selon la localisation du client, filtres par pays, région et ville.",
        "Monétisation : tarif de publication d'une annonce et paiement par carte bancaire.",
        "Authentification : sécurité renforcée et récupération du mot de passe par email.",
        "Redéploiements au fil des évolutions, puis maintenance continue.",
      ],
      en: [
        "Full platform audit.",
        "Internationalisation: currency handling, currency shown based on the visitor's location, filters by country, region and city.",
        "Monetisation: listing fee and card payments.",
        "Authentication: hardened security and password recovery by email.",
        "Redeployments as features shipped, then ongoing maintenance.",
      ],
    },
    constraints: {
      fr: "Pas d'agrégateur SMS disponible : la récupération de mot de passe s'est faite par email plutôt que par SMS.",
      en: "No SMS aggregator available: password recovery was built on email instead of SMS.",
    },
    outcome: {
      fr: "La cliente a retrouvé la main sur sa plateforme, qui compte aujourd'hui plus de 900 utilisateurs et plus de 300 articles. Webikoo assure le suivi et intervient dès qu'un problème survient.",
      en: "The client regained control of her platform, which now has 900+ users and 300+ items. Webikoo handles follow-up and steps in whenever an issue comes up.",
    },
    ai_note: null,
    credit: {
      fr: "Réalisé chez Webikoo. La récupération du projet et le premier redéploiement ont été menés par mon associé ; j'ai repris la suite.",
      en: "Delivered at Webikoo. The initial recovery and first redeployment were led by my partner; I took it from there.",
    },
  },
  {
    slug: "musee-civilisations-noires",
    featured: true,
    name: "Musée des Civilisations Noires",
    context: "webikoo",
    status: "award",
    tint: "rgba(201, 135, 52, 0.24)",
    cover: "/assets/work/mcn-hero.webp",
    gallery: [
      { src: "/assets/work/mcn-expos.webp" },
      { src: "/assets/work/hackathon-mcn.webp" },
      { src: "/assets/work/mcn-oeuvres.webp" },
      { src: "/assets/work/mcn-boutique.webp" },
      { src: "/assets/work/mcn-jeux.webp" },
      { src: "/assets/work/mcn-wolof.webp" },
      { src: "/assets/work/mcn-m-hero.webp", kind: "phone" },
      { src: "/assets/work/mcn-m-boutique.webp", kind: "phone" },
      { src: "/assets/work/mcn-m-jeux.webp", kind: "phone" },
    ],
    category: { fr: "Hackathon · 2e place", en: "Hackathon · 2nd place" },
    tagline: {
      fr: "Une expérience web pour le musée : boutique, visite immersive, jeu, en français, en wolof et en anglais.",
      en: "A web experience for the museum: shop, immersive tour, game, in French, Wolof and English.",
    },
    role: {
      fr: "Intégration complète, design en équipe",
      en: "Full build, design with the team",
    },
    disciplines: ["web", "i18n", "design", "ecommerce"],
    links: [],
    metrics: [
      { value: "2e", valueEn: "2nd", label: { fr: "place au hackathon", en: "place at the hackathon" } },
      { value: "3", label: { fr: "langues : FR, wolof, EN", en: "languages: FR, Wolof, EN" } },
    ],
    context_text: {
      fr: "Un hackathon organisé autour du Musée des Civilisations Noires de Dakar, avec un délai très court pour proposer une expérience numérique.",
      en: "A hackathon around Dakar's Museum of Black Civilisations, with a very short deadline to propose a digital experience.",
    },
    work: {
      fr: [
        "Intégration complète de l'application.",
        "Boutique en ligne.",
        "Application traduite en trois langues : français, wolof et anglais.",
        "Un jeu ludique et une section de visite immersive.",
      ],
      en: [
        "Built the entire application.",
        "Online shop.",
        "App translated into three languages: French, Wolof and English.",
        "A playful game and an immersive tour section.",
      ],
    },
    constraints: {
      fr: "Le temps d'un hackathon : il fallait prioriser ce qui raconte le mieux le musée.",
      en: "Hackathon timing: we had to prioritise what told the museum's story best.",
    },
    outcome: {
      fr: "Deuxième place au hackathon.",
      en: "Second place at the hackathon.",
    },
    ai_note: null,
    credit: {
      fr: "Avec l'équipe Webikoo : le design a été réalisé ensemble.",
      en: "With the Webikoo team: the design was done together.",
    },
  },
  {
    slug: "yor",
    name: "YOR",
    context: "webikoo",
    status: "ongoing",
    tint: "rgba(34, 160, 120, 0.2)",
    cover: "/assets/work/k-yor-d-1280.webp",
    gallery: [{ src: "/assets/work/yor-shot.webp" }, { src: "/assets/work/k-yor-e0-720.webp" }, { src: "/assets/work/k-yor-m-390.webp", kind: "phone" }],
    category: { fr: "SaaS · gestion d'entreprise", en: "SaaS · business management" },
    tagline: {
      fr: "Rendre un ERP agréable à utiliser : un travail continu sur l'UX, l'UI et l'ergonomie.",
      en: "Making an ERP pleasant to use: ongoing work on UX, UI and ergonomics.",
    },
    role: {
      fr: "Amélioration UX/UI et ergonomie",
      en: "UX/UI and ergonomics improvements",
    },
    disciplines: ["ux", "design", "erp"],
    links: [{ label: "yor.sn", href: "https://yor.sn" }],
    metrics: [],
    context_text: {
      fr: "YOR est la plateforme de gestion d'entreprise éditée par Webikoo. L'application faisait le travail, mais beaucoup de choses pouvaient être améliorées pour rendre l'expérience plus agréable au quotidien.",
      en: "YOR is the business management platform built by Webikoo. The app did the job, but a lot could be improved to make everyday use more pleasant.",
    },
    work: {
      fr: [
        "Identification des frictions dans les parcours utilisateurs.",
        "Amélioration de l'interface et de l'ergonomie, écran par écran.",
        "Travail continu, au fil des retours.",
      ],
      en: [
        "Identifying friction in user flows.",
        "Improving the interface and ergonomics, screen by screen.",
        "Ongoing work, driven by feedback.",
      ],
    },
    constraints: null,
    outcome: {
      fr: "Travail en cours.",
      en: "Work in progress.",
    },
    ai_note: null,
    credit: { fr: "Produit Webikoo.", en: "A Webikoo product." },
  },
  {
    slug: "sama-chef",
    name: "Sama Chef",
    context: "webikoo",
    status: "live",
    tint: "rgba(230, 120, 60, 0.2)",
    cover: "/assets/work/samachef-erp.webp",
    gallery: [],
    category: { fr: "ERP · école de cuisine", en: "ERP · cooking school" },
    tagline: {
      fr: "L'ERP d'une école de cuisine professionnelle, et le projet où l'IA est passée d'assistant à développeur.",
      en: "The ERP of a professional cooking school, and the project where AI went from assistant to developer.",
    },
    role: {
      fr: "Seul développeur, développement des modules",
      en: "Sole developer, built the modules",
    },
    disciplines: ["erp", "web", "ai"],
    links: [],
    metrics: [],
    context_text: {
      fr: "Sama Chef avait besoin d'un site et d'un ERP pour gérer son école. J'étais le seul développeur sur le projet, avec des délais serrés.",
      en: "Sama Chef needed a website and an ERP to run the school. I was the only developer on the project, with tight deadlines.",
    },
    work: {
      fr: [
        "Développement des modules de l'ERP.",
        "Une bonne partie de l'application codée à la main, avec ChatGPT et Claude à côté pour générer des bouts de code et déboguer plus vite.",
        "Bascule sur Cursor pour tenir les délais : l'IA écrit directement dans le projet.",
      ],
      en: [
        "Built the ERP modules.",
        "A large part of the app written by hand, with ChatGPT and Claude on the side to generate snippets and debug faster.",
        "Switched to Cursor to meet the deadlines: the AI writes straight into the project.",
      ],
    },
    constraints: {
      fr: "Un seul développeur et peu de temps : il fallait aller vite sans sacrifier la base.",
      en: "One developer and little time: we had to move fast without compromising the foundations.",
    },
    outcome: {
      fr: "L'ERP a été livré, et ma façon de travailler a changé à partir de ce projet.",
      en: "The ERP shipped, and the way I work changed from this project on.",
    },
    ai_note: {
      fr: "Le point de bascule. Avant, j'utilisais ChatGPT et Claude à côté : générer un bout de code, le coller, corriger un bug plus vite. Avec Cursor, l'IA s'est mise à écrire le code directement dans le projet.",
      en: "The turning point. Before, I used ChatGPT and Claude on the side: generate a snippet, paste it, fix a bug faster. With Cursor, the AI started writing the code straight into the project.",
    },
    credit: { fr: "Réalisé chez Webikoo.", en: "Delivered at Webikoo." },
  },
  {
    slug: "sportspass",
    name: "SportsPass",
    context: "webikoo",
    status: "live",
    tint: "rgba(120, 200, 60, 0.2)",
    cover: "/assets/work/sportspass-desktop.webp",
    gallery: [{ src: "/assets/work/k-sportspass-m-390.webp", kind: "phone" }],
    category: { fr: "Apps mobiles · réservation", en: "Mobile apps · booking" },
    tagline: {
      fr: "Réserver un terrain de sport depuis son téléphone : deux apps mobiles que j'ai codées à la main, avant que l'IA n'entre dans ma façon de travailler.",
      en: "Booking a sports field from your phone: two mobile apps I wrote by hand, before AI became part of how I work.",
    },
    role: {
      fr: "Développement des apps mobiles, retouches sur l'admin",
      en: "Built the mobile apps, tweaks on the admin",
    },
    disciplines: ["mobile", "product"],
    links: [],
    metrics: [
      { value: "2", label: { fr: "apps : client et employé", en: "apps: customer and staff" } },
    ],
    context_text: {
      fr: "SportsPass permet de trouver et réserver des complexes sportifs, avec un dashboard admin pour les gérer.",
      en: "SportsPass lets people find and book sports facilities, with an admin dashboard to manage them.",
    },
    work: {
      fr: [
        "Apps mobiles en React Native et Expo.",
        "Liste des complexes sportifs et réservations.",
        "Une app client et une app employé.",
        "Affichage et scan du QR code de réservation.",
        "Quelques modifications sur le dashboard admin.",
      ],
      en: [
        "Mobile apps in React Native and Expo.",
        "Sports facility listings and bookings.",
        "A customer app and a staff app.",
        "Booking QR code display and scanning.",
        "A few changes on the admin dashboard.",
      ],
    },
    constraints: null,
    outcome: {
      fr: "Les deux applications ont été livrées.",
      en: "Both apps were delivered.",
    },
    ai_note: {
      fr: "À cette époque, l'IA ne faisait pas encore partie de mon quotidien de développeur : chaque fonctionnalité a été codée à la main.",
      en: "Back then, AI wasn't part of my day-to-day as a developer yet: every feature was written by hand.",
    },
    credit: { fr: "Réalisé chez Webikoo.", en: "Delivered at Webikoo." },
  },
];

// Archive: everything else. kind is translated through messages (Kinds.<key>)
export const ARCHIVE_GROUPS = ["webikoo", "takeover", "concept", "dican", "earlier"];

export const ARCHIVE = [
  // Takeovers
  {
    name: "NOGA Process",
    image: "/assets/work/noga-desktop.webp",
    group: "takeover",
    kind: "tool",
    desc: {
      fr: "Outils de calcul pour procédés industriels : reprise du projet, design, SEO de base",
      en: "Calculation tools for industrial processes: project takeover, design, basic SEO",
    },
    href: "https://outils-de-calcul-procedes-industriels.noga-process.com",
  },

  // Webikoo websites
  { name: "4MMC", group: "webikoo", kind: "website", desc: { fr: "Cabinet de conseil financier, site multilingue", en: "Financial advisory firm, multilingual site" }, href: "https://4mmc.pro", image: "/assets/work/4mmc-desktop.webp" },
  { name: "STEK", group: "webikoo", kind: "media", desc: { fr: "Talk-show science et tech", en: "Science & tech talk show" }, href: "https://stektalkshow.com", image: "/assets/work/stek-desktop.webp" },
  { name: "A2S Sport", group: "webikoo", kind: "portal", desc: { fr: "Formations, événements et blog", en: "Training, events and blog" }, href: "https://a2ssport.com", image: "/assets/work/a2s-desktop.webp" },
  { name: "Adaziz", group: "webikoo", kind: "website", desc: { fr: "Résidence immobilière aux Mamelles", en: "Residential property in Les Mamelles" }, href: "https://adaziz.com", image: "/assets/work/adaziz-desktop.webp" },
  { name: "M-IT Technology", group: "webikoo", kind: "website", desc: { fr: "Cabinet de conseil IT", en: "IT consulting firm" }, href: "https://m-ittechnology.com", image: "/assets/work/mit-desktop.webp" },
  { name: "Transition Quality", group: "webikoo", kind: "website", desc: { fr: "Cabinet qualité", en: "Quality management firm" }, href: "https://transitionquality.com", image: "/assets/projects/transition/transition.webp" },
  { name: "Mossane Patrimoine", group: "webikoo", kind: "website", desc: { fr: "Gestion de patrimoine", en: "Wealth advisory" }, href: "https://mossanegroup.com", image: "/assets/work/ref-mossane.webp" },
  { name: "AINA", group: "webikoo", kind: "website", desc: { fr: "Conseil stratégique", en: "Strategic consulting" }, href: "https://aina.sn", image: "/assets/work/ref-aina.webp" },
  { name: "Diamant Noir Collection", group: "webikoo", kind: "website", desc: { fr: "Hôtellerie", en: "Hospitality" }, href: "https://diamantnoircollection.com", image: "/assets/work/diamantnoir-shot.webp" },
  { name: "Kour Energy Africa", group: "webikoo", kind: "website", desc: { fr: "Compétences industrielles", en: "Industrial skills" }, href: "https://kea.sn", image: "/assets/work/kea-shot.webp" },
  { name: "Dakar Network Angels", group: "webikoo", kind: "website", desc: { fr: "Réseau d'investisseurs", en: "Investor network" }, href: "https://dakarnetworkangels.com", image: "/assets/work/dna-shot.webp" },
  { name: "Juboo Money", group: "webikoo", kind: "website", desc: { fr: "Réconciliation financière", en: "Financial reconciliation" }, href: "https://juboo.money", image: "/assets/work/juboo-shot.webp" },
  { name: "Geomat Ingénierie", group: "webikoo", kind: "website", desc: { fr: "Bureau d'études", en: "Engineering firm" }, href: "https://geomatingenierie.com", image: "/assets/work/geomat-shot.webp" },
  { name: "CELMAD", group: "webikoo", kind: "website", desc: { fr: "Leadership et management", en: "Leadership and management" }, href: "https://celmad.org", image: "/assets/work/celmad-shot.webp" },
  { name: "Espace Gourmet", group: "webikoo", kind: "website", desc: { fr: "Restaurant", en: "Restaurant" }, href: "https://espacegourmet.com", image: "/assets/work/espacegourmet-shot.webp" },
  { name: "E.S.T", group: "webikoo", kind: "website", desc: { fr: "Enseignement supérieur", en: "Higher education" }, href: "https://est-senegal.com", image: "/assets/work/est-shot.webp" },
  { name: "Visio Contact", group: "webikoo", kind: "website", desc: { fr: "Solutions informatiques", en: "IT solutions" }, href: "https://visiocontact.sn", image: "/assets/work/visiocontact-shot.webp" },
  { name: "Webikoo", group: "webikoo", kind: "website", desc: { fr: "Site de l'agence", en: "The agency's website" }, href: "https://webikoo.pro", image: "/assets/projects/webikoo/webikoo.webp" },
  { name: "Yiriba", group: "webikoo", kind: "ecommerce", desc: { fr: "Bijouterie de luxe", en: "Luxury jewellery" }, href: "https://yiribaluxury.com", image: "/assets/work/yiriba-desktop.webp" },
  { name: "NBY · Nelaw Ba Yandoor", group: "webikoo", kind: "ecommerce", desc: { fr: "Matelas et literie", en: "Mattresses and bedding" }, href: "https://nby.sn", image: "/assets/work/nby-desktop.webp" },
  { name: "Ngom Légumes", group: "webikoo", kind: "ecommerce", desc: { fr: "Fruits, légumes et produits du quotidien", en: "Fruit, vegetables and everyday products" }, href: "https://ngomlegumes.com", image: "/assets/work/ngom-desktop.webp" },

  // Creative proposals (own concepts, not client orders)
  { name: "Fly Air Sénégal", group: "concept", kind: "concept", desc: { fr: "Concept de réservation de vols", en: "Flight booking concept" }, href: "https://flyairsenegal.vercel.app", image: "/assets/work/flyair-desktop.webp" },
  { name: "Sen JOJ", group: "concept", kind: "concept", desc: { fr: "Concept autour des JOJ Dakar 2026", en: "Concept around the Dakar 2026 Youth Olympics" }, href: "https://sen-joj.vercel.app", image: "/assets/work/senjoj-desktop.webp" },

  // Dican collaborations (freelance missions)
  { name: "Amnafi", group: "dican", kind: "ecommerce", status: "inProgress", desc: { fr: "E-commerce pour un supermarché", en: "E-commerce for a supermarket" }, image: "/assets/projects/amnafi.jpg" },
  { name: "Barbu", group: "dican", kind: "website", desc: null, href: "https://barbu-sn.com", image: "/assets/work/barbu-shot.webp" },
  { name: "Pacta", group: "dican", kind: "website", status: "offline", desc: { fr: "Conseil pour l'économie numérique africaine", en: "Advisory for the African digital economy" }, image: "/assets/projects/pacta/pacta.jpg" },

  // Earlier & personal
  { name: "Cadence", group: "earlier", kind: "app", context: "personal", desc: { fr: "Suivi d'habitudes rythmé par les prières : séries, objectifs et stats. Conçu et développé seul, en dirigeant l'IA", en: "Habit tracker paced by the daily prayers: streaks, goals and stats. Designed and built on my own, directing AI" }, href: "https://mycadeeence.vercel.app", image: "/assets/work/cadence-desktop.webp" },
  { name: "Takku", group: "earlier", kind: "app", desc: { fr: "App Pomodoro de concentration", en: "Pomodoro focus app" }, href: "https://takku.vercel.app", image: "/assets/projects/takku.jpg" },
  { name: "Ominis", group: "earlier", kind: "ecommerce", context: "freelance", desc: { fr: "Beauté et santé livrées à Dakar", en: "Beauty & health delivered in Dakar" }, href: "https://ominis.store", image: "/assets/projects/ominis/ominis.jpg" },
  { name: "Jaba", group: "earlier", kind: "app", context: "thesis", desc: { fr: "Marketplace qui relie producteurs agricoles et consommateurs : app client, app de gestion et back-end", en: "Marketplace connecting farmers and consumers: customer app, management app and back end" }, image: "/assets/projects/jaba/jaba.jpg" },
  { name: "CBurger", group: "earlier", kind: "app", context: "school", desc: { fr: "Commande en ligne et gestion de fast-food : front et API, suivi des commandes, notifications par e-mail", en: "Online ordering and fast-food management: front end and API, order tracking, email notifications" }, href: "https://github.com/ahmadgueye/cburger-front", image: "/assets/projects/cburger/cbg.png" },
  { name: "Gaming Campus", group: "earlier", kind: "handcoded", desc: { fr: "Landing page en HTML, CSS et JavaScript", en: "Landing page in HTML, CSS and JavaScript" }, href: "https://ahmadgueye.github.io/gaming-campus-page/", image: "/assets/projects/gaming-campus/gaming-campus.webp" },
  { name: "Helium", group: "earlier", kind: "handcoded", desc: { fr: "Landing page avec un effet qui suit la souris", en: "Landing page with a mouse-follow effect" }, href: "https://ahmadgueye.github.io/mouse-effect/", image: "/assets/projects/helium/helium.webp" },
  { name: "Chat App", group: "earlier", kind: "handcoded", desc: { fr: "Landing page en HTML et CSS uniquement", en: "Landing page in HTML and CSS only" }, href: "https://ahmadgueye.github.io/chat-app-pure-css/", image: "/assets/projects/chat-app.png" },
  { name: "Fylo", group: "earlier", kind: "handcoded", desc: { fr: "Landing page en React et Tailwind CSS", en: "Landing page in React and Tailwind CSS" }, href: "https://ahmadgueye.github.io/fylo-dark-theme-landing-page/", image: "/assets/projects/fylo.png" },
  { name: "Bookmark", group: "earlier", kind: "handcoded", desc: { fr: "Landing page en React et Tailwind CSS", en: "Landing page in React and Tailwind CSS" }, href: "https://ahmadgueye.github.io/bookmark-landing-page/", image: "/assets/projects/bookmark/bookmark.png" },
  { name: "Manage", group: "earlier", kind: "handcoded", desc: { fr: "Landing page en React et Tailwind CSS", en: "Landing page in React and Tailwind CSS" }, href: "https://ahmadgueye.github.io/manage-landing-page/", image: "/assets/projects/manage.png" },
];

export const pick = (value, locale) => {
  if (value == null) return null;
  if (typeof value === "string") return value;
  return value[locale] ?? value.fr ?? value.en;
};

export const getCaseStudy = (slug) => CASE_STUDIES.find((c) => c.slug === slug);

export const getNextCaseStudy = (slug) => {
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
};
