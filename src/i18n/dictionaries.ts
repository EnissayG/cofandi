export type Locale = 'fr' | 'en';

export type DrinkCategory = {
  title: string;
  products: string[];
  note?: string;
};

export type Messages = typeof fr;

export const fr = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    machines: 'Nos machines',
    locations: 'Emplacements',
    contact: 'Contactez-nous',
    langFr: 'FR',
    langEn: 'EN',
  },
  footer: {
    tagline: "L'expérience café premium en libre-service.",
    navigation: 'Navigation',
    services: 'Services',
    contact: 'Contact',
    s1: 'Installation',
    s2: 'Maintenance',
    s3: 'Support technique',
    s4: 'Approvisionnement',
    rights: 'Tous droits réservés.',
    privacy: 'Politique de confidentialité',
    terms: "Conditions d'utilisation",
    montreal: 'Montréal, Québec',
    canada: 'Canada',
  },
  hero: {
    title: "L'expérience café premium, réinventée",
    subtitle:
      'Des boissons de qualité supérieure, disponibles en libre-service dans les espaces que vous fréquentez.',
    campus: 'Présent sur le campus de Concordia',
    polyclinic: 'Polyclinique Hôpital Maisonneuve-Rosemont',
    emergency: 'Urgence Hôpital Maisonneuve-Rosemont',
    ctaFind: 'Trouver une machine',
    ctaMore: 'En savoir plus',
    alt1: 'Café Cofandi avec latte art',
    alt2: 'Tasse Cofandi fermée',
    ariaCup: 'Voir la tasse',
  },
  why: {
    title: 'Pourquoi choisir Cofandi ?',
    subtitle:
      'Une expérience pensée pour répondre aux besoins des environnements modernes et exigeants.',
    f1t: 'Qualité premium',
    f1d:
      'Des boissons préparées avec des ingrédients de première qualité pour une expérience gustative exceptionnelle.',
    f2t: 'Rapidité et simplicité',
    f2d:
      'Obtenez votre boisson en quelques secondes grâce à notre interface intuitive et notre technologie avancée.',
    f3t: 'Fiabilité garantie',
    f3d:
      'Un service disponible 24/7 avec un entretien régulier et un support technique réactif.',
    f4t: 'Large sélection',
    f4d:
      'Du café classique aux boissons spécialisées, découvrez une variété adaptée à tous les goûts.',
  },
  how: {
    title: 'Comment ça marche ?',
    subtitle: 'Trois étapes simples pour obtenir votre boisson préférée.',
    videoTitle: 'Comment acheter un café (vidéo étudiant)',
    s1t: 'Sélectionnez votre boisson',
    s1d:
      "Parcourez le menu sur l'écran tactile et choisissez la boisson qui vous fait envie parmi notre sélection.",
    s2t: 'Personnalisez votre boisson',
    s2d:
      'Ajustez les options à votre goût : intensité, teneur en sucre, type de lait ou autres réglages selon la boisson choisie.',
    s3t: 'Effectuez le paiement',
    s3d:
      'Payez par carte ou sans contact. Rapide, sécurisé, puis la machine prépare votre boisson.',
  },
  showcase: {
    title: 'Design élégant, technologie avancée',
    subtitle:
      'Nos machines allient esthétique moderne et performance exceptionnelle. Chaque détail a été pensé pour offrir une expérience utilisateur intuitive et agréable.',
    f1: 'Interface tactile haute définition',
    f2: 'Système de paiement sans contact',
    f3: 'Maintenance préventive régulière',
    f4: 'Design compact et élégant',
    cta: 'Découvrir nos machines',
    alt1: 'Machine Cofandi - vue complète',
    alt2: "Détail de l'interface Cofandi",
    alt3: 'Café premium Cofandi',
    photo1: "Un étudiant choisit sa boisson sur l'écran tactile Cofandi",
    photo2: 'Paiement par carte sans contact sur le terminal Cofandi',
    photo3: 'Machine Cofandi installée dans un hall',
  },
  locations: {
    badge: 'Présent sur le campus de Concordia',
    polyclinic: 'Polyclinique Hôpital Maisonneuve-Rosemont',
    emergency: 'Urgence Hôpital Maisonneuve-Rosemont',
    title: "D'autres emplacements à venir",
    subtitle:
      'De nouveaux emplacements de machines seront bientôt ajoutés pour encore plus de commodité.',
    cta: 'Voir tous les emplacements',
  },
  useCases: {
    title: 'Pour tous les environnements',
    subtitle:
      "Cofandi s'adapte parfaitement aux besoins de différents types d'établissements.",
    uc1t: 'Universités & campus',
    uc1d:
      'Une solution idéale pour les étudiants et le personnel académique en quête de qualité et de rapidité.',
    uc2t: 'Espaces corporatifs',
    uc2d:
      'Offrez à vos employés une expérience café premium sans quitter le bureau.',
    uc3t: 'Hôtels & hébergements',
    uc3d:
      'Proposez à vos clients un service de boissons disponible 24/7 dans vos espaces communs.',
    uc4t: 'Espaces publics',
    uc4d:
      "Salles d'attente, centres communautaires et autres lieux à fort passage.",
  },
  about: {
    heroBadge: 'À propos de Cofandi',
    heroTitle: 'Notre histoire',
    heroSubtitle:
      "Révolutionner l'expérience café en libre-service avec élégance et technologie",
    storyIntro: 'Notre histoire',
    storyParagraphs: [
      "Cofandi est née d'une initiative portée par des étudiants, animés par une volonté commune : rendre le café de qualité accessible à tous, simplement et sans contrainte.",
      "Dans un quotidien rythmé par les études, le travail et les déplacements, ils ont rapidement constaté un problème évident : obtenir un bon café prend souvent du temps. Files d'attente, qualité variable, expérience peu fiable, autant de limites qui nuisent à un moment pourtant essentiel de la journée.",
      "Plutôt que de s'en accommoder, ils ont choisi de repenser complètement l'expérience.",
      "C'est ainsi qu'est née Cofandi, une nouvelle approche du café automatisé, conçue pour offrir une qualité constante, sans attente, et accessible en tout temps.",
      "Une solution simple, efficace et rapide, qui élimine les files tout en garantissant un café digne d'un barista.",
      "Au-delà du contexte étudiant, la vision a toujours été claire : permettre à chacun, peu importe l'endroit, d'accéder facilement à une expérience café moderne, fiable et agréable.",
      "Aujourd'hui, Cofandi s'intègre autant dans les universités que dans les entreprises, les hôtels ou les espaces publics, avec un objectif précis : élever les standards du café en libre-service, en alliant simplicité, rapidité et constance.",
    ],
    valuesTitle: 'Nos valeurs',
    valuesSubtitle: 'Les principes qui guident chacune de nos décisions',
    v1t: 'Excellence',
    v1d:
      'Nous ne faisons aucun compromis sur la qualité de nos produits et services.',
    v2t: 'Accessibilité',
    v2d:
      'Rendre le café premium accessible partout où les gens vivent, travaillent et étudient.',
    v3t: 'Durabilité',
    v3d:
      "Un engagement envers des pratiques respectueuses de l'environnement et responsables.",
    teamBadge: 'Notre équipe',
    teamTitle: 'Une équipe passionnée et dévouée',
    teamSubtitle:
      'Experts en technologie, en café et en service client, unis par une vision commune : offrir la meilleure expérience café possible.',
    teamQuote:
      '"Notre équipe travaille sans relâche pour garantir que chaque interaction avec Cofandi soit mémorable et exceptionnelle."',
    teamSign: "L'équipe Cofandi",
  },
  contactPage: {
    badge: 'Contactez-nous',
    title: 'Parlons de votre projet',
    subtitle:
      'Notre équipe est prête à répondre à toutes vos questions et à discuter de vos besoins',
    email: 'Email',
    phone: 'Téléphone',
    address: 'Adresse',
    addressLines: 'Montréal, QC\nCanada',
  },
  contactForm: {
    heading: 'Contactez-nous',
    intro:
      'Nous sommes là pour répondre à toutes vos questions et vous accompagner dans votre projet.',
    emailLabel: 'Email',
    phoneLabel: 'Téléphone',
    locationLabel: 'Localisation',
    locationValue: 'Montréal, Québec\nCanada',
    name: 'Nom complet *',
    email: 'Email *',
    phone: 'Téléphone',
    org: 'Organisation',
    reason: 'Raison du contact *',
    message: 'Message *',
    namePh: 'Votre nom',
    emailPh: 'votre@email.com',
    phonePh: '(514) 555-0000',
    orgPh: 'Nom de votre entreprise ou institution',
    messagePh: 'Décrivez votre projet ou posez-nous vos questions...',
    selectPlaceholder: 'Sélectionnez une option',
    opt_install: "Demande d'installation",
    opt_demo: 'Demande de démonstration',
    opt_quote: 'Demande de devis',
    opt_maintenance: 'Maintenance et support',
    opt_partner: 'Opportunité de partenariat',
    opt_other: 'Autre question',
    submit: 'Envoyer le message',
    sending: 'Envoi en cours...',
    success: 'Message envoyé. Nous vous recontacterons rapidement.',
    error: "Une erreur est survenue. Réessayez ou contactez-nous par email.",
  },
  locationsPage: {
    heroBadge: 'Nos emplacements',
    heroTitle: 'Emplacements à venir',
    heroSubtitle:
      'Machines Cofandi sur plus de 10 emplacements. De nouveaux emplacements seront bientôt ajoutés.',
    stat1: 'Emplacements actifs',
    stat2: 'Boissons vendues par mois',
    stat3: 'Taux de satisfaction',
    sectionTitle: 'Campus Concordia',
    sectionHint: 'Cliquez sur un emplacement pour voir plus de détails',
    address: 'Adresse',
    hours: "Heures d'ouverture",
    expandAll: 'Développer tout',
    collapseAll: 'Réduire tout',
    footerNote:
      'De nouveaux emplacements de machines seront bientôt ajoutés. Merci de votre patience.',
    ctaBannerTitle: 'Vous souhaitez une machine dans votre établissement ?',
    ctaBannerSubtitle:
      "Contactez-nous pour discuter des possibilités d'installation dans votre campus, bureau ou institution",
    ctaBtn: 'Nous contacter',
    locations: [
      {
        name: 'Hall Building',
        address: '1455 Boulevard de Maisonneuve O',
        hours: 'Lun-Ven: 7h - 22h | Sam-Dim: 9h - 20h',
        floor: "Rez-de-chaussée, près de l'entrée principale",
      },
      {
        name: 'EV Building',
        address: '1515 Rue Sainte-Catherine O',
        hours: 'Lun-Ven: 7h - 22h | Sam-Dim: 9h - 20h',
        floor: '1er étage, près de la cafétéria',
      },
      {
        name: 'Library Building',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Lun-Ven: 7h - 23h | Sam-Dim: 9h - 23h',
        floor: "2e étage, zone d'étude",
      },
      {
        name: 'J. Renaud Science Complex',
        address: '7141 Rue Sherbrooke O',
        hours: 'Lun-Ven: 7h - 21h | Sam-Dim: 10h - 18h',
        floor: 'Hall principal, 1er étage',
      },
      {
        name: 'Recreation and Athletic Complex',
        address: '7200 Rue Sherbrooke O',
        hours: 'Lun-Ven: 6h - 22h | Sam-Dim: 8h - 20h',
        floor: 'Entrée principale, lobby',
      },
      {
        name: 'Instant Hall',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Lun-Ven: 7h - 22h | Sam-Dim: 9h - 19h',
        floor: 'Rez-de-chaussée',
      },
      {
        name: 'GW McConnell Building',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Lun-Ven: 7h - 22h | Sam-Dim: 9h - 20h',
        floor: "Hall d'entrée",
      },
      {
        name: 'Visual Art Building',
        address: '1395 Boulevard René-Lévesque O',
        hours: 'Lun-Ven: 8h - 21h | Sam-Dim: 10h - 18h',
        floor: 'Rez-de-chaussée, près des studios',
      },
      {
        name: 'Hall West Building',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Lun-Ven: 7h - 22h | Sam-Dim: 9h - 20h',
        floor: "À proximité de l'entrée principale",
      },
      {
        name: 'Polyclinique Hôpital Maisonneuve-Rosemont',
        address: "5415 Boulevard de l'Assomption, Montréal",
        hours: "Selon les heures de l'hôpital",
        floor: 'Hall principal',
        elsewhere: true,
      },
      {
        name: 'Urgence Hôpital Maisonneuve-Rosemont',
        address: "5415 Boulevard de l'Assomption, Montréal",
        hours: "Selon les heures de l'hôpital",
        floor: 'Hall principal',
        elsewhere: true,
      },
    ],
  },
  machinesPage: {
    heroBadge: 'Nos machines',
    heroTitle: 'Technologie & design premium',
    heroSubtitle:
      'Design élégant rencontre technologie de pointe pour une expérience café incomparable',
    techTitle: 'Technologie et innovation',
    techSubtitle:
      "Chaque machine Cofandi est équipée des dernières technologies pour garantir qualité, rapidité et facilité d'utilisation.",
    featuresTitle: 'Caractéristiques principales',
    features: [
      {
        title: 'Qualité barista',
        description:
          "Système d'extraction professionnel pour un café digne des meilleurs cafés.",
      },
      {
        title: 'Paiement sans contact',
        description:
          'Accepte cartes bancaires, Apple Pay, Google Pay et paiements mobiles.',
      },
      {
        title: 'Interface tactile HD',
        description: 'Écran tactile haute définition intuitif et facile à utiliser.',
      },
      {
        title: 'Système de filtration',
        description: 'Eau purifiée et filtrée pour un goût optimal à chaque tasse.',
      },
      {
        title: 'Service rapide',
        description:
          'Préparation rapide sans compromis sur la qualité, en moins de 60 secondes.',
      },
      {
        title: 'Maintenance préventive',
        description:
          'Entretien régulier et surveillance à distance pour une fiabilité maximale.',
      },
    ],
    drinksTitle: 'Découvrez notre large sélection de boissons',
    drinks: [
      {
        title: 'Classiques café',
        products: ['Espresso', 'Americano', 'Latte', 'Cappuccino', 'Mocha'],
      },
      {
        title: 'Collection matcha',
        products: ['Matcha', 'Matcha glacé', 'Latte matcha', 'Chai', 'Chai glacé'],
      },
      {
        title: 'Café glacé',
        products: ['Espresso glacé', 'Americano glacé', 'Latte glacé', 'Cappuccino glacé', 'Mocha glacé'],
      },
      {
        title: 'Rafraîchissements',
        products: ['Limonade', 'Thé glacé', 'Infusion fruitée', 'Agrumes', 'Fruits rouges'],
      },
      {
        title: 'Boissons pétillantes',
        products: ['Eau pétillante', 'Limonade gazeuse', 'Citron pétillant', 'Orange pétillante', 'Pomme pétillante'],
      },
    ] as DrinkCategory[],
    altMachine: 'Machine Cofandi, vue complète',
    altInterface: "Détail de l'interface Cofandi",
    altCloseup: 'Café premium Cofandi',
    ctaTitle: 'Intéressé par nos machines ?',
    ctaSubtitle:
      "Contactez-nous pour une démonstration ou pour discuter de l'installation d'une machine Cofandi dans votre établissement.",
    ctaBtn: 'Demander une démo',
    faqTitle: 'FAQ machines Cofandi',
    faqIntro:
      'Les réponses aux questions les plus fréquentes sur l’installation, l’utilisation et le service.',
    faq: [
      {
        q: "1. Combien coûte l'installation d'une machine Cofandi ?",
        a: "L'installation, l'entretien et le réapprovisionnement sont entièrement pris en charge par Cofandi. Quelques conditions peuvent s'appliquer.",
      },
      {
        q: '2. Quelles boissons sont disponibles ?',
        bullets: [
          'Espresso simple & double',
          'Café allongé',
          'Latte, cappuccino, mocha',
          'Vanille française',
          'Matcha et chai (sur machines compatibles)',
          'Options chaudes et froides selon le modèle',
        ],
      },
      {
        q: "3. Qui s'occupe de l'entretien ?",
        a: "Nous assurons l'entretien régulier, le nettoyage et la maintenance.",
      },
      {
        q: '4. Que faire en cas de panne ?',
        a: "Un numéro d'assistance est affiché sur la machine. Notre équipe intervient rapidement pour toute défaillance technique ou réclamation.",
      },
      {
        q: '5. Quels types de paiements sont acceptés ?',
        a: "Les machines acceptent les paiements sans contact (carte bancaire, téléphone, smartwatch), via le système sécurisé Nayax.",
      },
      {
        q: '6. Peut-on générer des revenus avec la machine ?',
        a: "Oui. Selon l'entente, un partage des revenus peut être offert à l'établissement en fonction des ventes réalisées.",
      },
      {
        q: '7. Peut-on personnaliser la machine ?',
        a: "Absolument. Il est possible d’y afficher votre logo ou d’utiliser l’écran pour des annonces internes, événements ou promotions.",
      },
      {
        q: '8. Quel est l’espace requis pour installer une machine ?',
        a: "Nos machines nécessitent une prise électrique standard (120V) et, selon le modèle, un accès à une source d’eau. L’installation est rapide (moins d’une journée). Certaines conditions s’appliquent.",
      },
    ],
  },
  notFound: {
    title: 'Page introuvable',
    desc: "Cette page n'existe pas.",
    back: "Retour à l'accueil",
  },
  routeError: {
    title: 'Erreur',
    desc: "Une erreur s'est produite.",
    back: "Retour à l'accueil",
  },
  seo: {
    pages: {
      home: {
        title: 'Cofandi : café libre-service premium | Montréal',
        description:
          'Machines à café premium en libre-service : qualité barista, paiement sans contact, campus Concordia. Installation pour universités, bureaux et hôtels au Québec.',
      },
      about: {
        title: 'Cofandi : café libre-service premium | Montréal',
        description:
          "Cofandi est née d'une initiative étudiante : rendre le café de qualité accessible à tous, sans files d'attente. Découvrez notre vision et nos valeurs.",
      },
      machines: {
        title: 'Cofandi : café libre-service premium | Montréal',
        description:
          'Technologie et design premium : extraction barista, écran tactile HD, paiement sans contact Nayax, maintenance incluse. Demandez une démo.',
      },
      locations: {
        title: 'Cofandi : café libre-service premium | Montréal',
        description:
          'Machines Cofandi sur le campus de Concordia, à la Polyclinique Hôpital Maisonneuve-Rosemont et à l’Urgence Hôpital Maisonneuve-Rosemont.',
      },
      contact: {
        title: 'Cofandi : café libre-service premium | Montréal',
        description:
          'Contactez Cofandi pour une installation, une démo ou un devis. Montréal, Québec : email, téléphone et formulaire.',
      },
    },
  },
};

export const en: Messages = {
  nav: {
    home: 'Home',
    about: 'About',
    machines: 'Our machines',
    locations: 'Locations',
    contact: 'Contact us',
    langFr: 'FR',
    langEn: 'EN',
  },
  footer: {
    tagline: 'Premium self-service coffee experience.',
    navigation: 'Navigation',
    services: 'Services',
    contact: 'Contact',
    s1: 'Installation',
    s2: 'Maintenance',
    s3: 'Technical support',
    s4: 'Restocking',
    rights: 'All rights reserved.',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    montreal: 'Montreal, Quebec',
    canada: 'Canada',
  },
  hero: {
    title: 'Premium coffee experience, reimagined',
    subtitle:
      'Superior-quality drinks, self-service in the spaces you use every day.',
    campus: 'Present on the Concordia campus',
    polyclinic: 'Maisonneuve-Rosemont Hospital Polyclinic',
    emergency: 'Maisonneuve-Rosemont Hospital Emergency',
    ctaFind: 'Find a machine',
    ctaMore: 'Learn more',
    alt1: 'Cofandi coffee with latte art',
    alt2: 'Cofandi closed cup',
    ariaCup: 'View cup',
  },
  why: {
    title: 'Why choose Cofandi?',
    subtitle:
      'An experience designed for modern, demanding environments.',
    f1t: 'Premium quality',
    f1d:
      'Drinks made with top-tier ingredients for an exceptional taste experience.',
    f2t: 'Speed and simplicity',
    f2d:
      'Get your drink in seconds thanks to our intuitive interface and advanced technology.',
    f3t: 'Reliability guaranteed',
    f3d:
      '24/7 service with regular maintenance and responsive technical support.',
    f4t: 'Wide selection',
    f4d:
      'From classic coffee to specialty drinks, something for every taste.',
  },
  how: {
    title: 'How it works',
    subtitle: 'Three simple steps to get your favourite drink.',
    videoTitle: 'How to buy a coffee (student video)',
    s1t: 'Choose your drink',
    s1d:
      'Browse the touchscreen menu and pick the drink you want from our selection.',
    s2t: 'Customize your drink',
    s2d:
      'Adjust strength, sugar, milk type and other options depending on your drink.',
    s3t: 'Pay',
    s3d:
      'Pay by card or contactless. Quick and secure, then the machine prepares your drink.',
  },
  showcase: {
    title: 'Elegant design, advanced technology',
    subtitle:
      'Our machines combine modern aesthetics with outstanding performance. Every detail is crafted for an intuitive, enjoyable experience.',
    f1: 'High-definition touchscreen',
    f2: 'Contactless payment',
    f3: 'Regular preventive maintenance',
    f4: 'Compact, elegant design',
    cta: 'Discover our machines',
    alt1: 'Cofandi machine, full view',
    alt2: 'Cofandi interface detail',
    alt3: 'Premium Cofandi coffee',
    photo1: 'A student picks a drink on the Cofandi touchscreen',
    photo2: 'Contactless card payment on the Cofandi terminal',
    photo3: 'Cofandi machine installed in a hallway',
  },
  locations: {
    badge: 'Present on the Concordia campus',
    polyclinic: 'Maisonneuve-Rosemont Hospital Polyclinic',
    emergency: 'Maisonneuve-Rosemont Hospital Emergency',
    title: 'More locations coming soon',
    subtitle:
      'New machine locations will be added soon for even more convenience.',
    cta: 'View all locations',
  },
  useCases: {
    title: 'For every environment',
    subtitle:
      'Cofandi fits the needs of many kinds of venues.',
    uc1t: 'Universities & campuses',
    uc1d:
      'Ideal for students and staff who want quality and speed.',
    uc2t: 'Corporate spaces',
    uc2d:
      'Give employees premium coffee without leaving the office.',
    uc3t: 'Hotels & lodging',
    uc3d:
      'Offer guests drinks around the clock in your common areas.',
    uc4t: 'Public spaces',
    uc4d:
      'Waiting rooms, community centres and other high-traffic places.',
  },
  about: {
    heroBadge: 'About Cofandi',
    heroTitle: 'Our story',
    heroSubtitle:
      'Redefining self-service coffee with elegance and technology',
    storyIntro: 'Our story',
    storyParagraphs: [
      'Cofandi began as a student-led initiative driven by a shared goal: make quality coffee accessible to everyone, simply and without hassle.',
      'In a daily rhythm of study, work and travel, they quickly saw a clear problem: getting a good coffee often takes time. Lines, inconsistent quality, unreliable experiences: all of it undermines a moment that should matter in your day.',
      'Rather than accept that, they chose to rethink the experience entirely.',
      'That is how Cofandi was born: a new take on automated coffee, built to deliver consistent quality, no waiting, and access whenever you need it.',
      'A simple, efficient and fast solution that removes lines while still offering barista-worthy coffee.',
      'Beyond the student context, the vision has always been clear: let anyone, anywhere, easily access a modern, reliable and enjoyable coffee experience.',
      'Today, Cofandi fits into universities, companies, hotels and public spaces, with one goal: raise the bar for self-service coffee through simplicity, speed and consistency.',
    ],
    valuesTitle: 'Our values',
    valuesSubtitle: 'The principles behind every decision we make',
    v1t: 'Excellence',
    v1d: 'We never compromise on the quality of our products and services.',
    v2t: 'Accessibility',
    v2d:
      'Making premium coffee available wherever people live, work and study.',
    v3t: 'Sustainability',
    v3d: 'A commitment to responsible, environmentally conscious practices.',
    teamBadge: 'Our team',
    teamTitle: 'A passionate, dedicated team',
    teamSubtitle:
      'Experts in technology, coffee and customer service, united by one vision: deliver the best possible coffee experience.',
    teamQuote:
      '"Our team works tirelessly to make every interaction with Cofandi memorable and exceptional."',
    teamSign: 'The Cofandi team',
  },
  contactPage: {
    badge: 'Contact us',
    title: "Let's talk about your project",
    subtitle:
      'Our team is ready to answer your questions and discuss your needs',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    addressLines: 'Montreal, QC\nCanada',
  },
  contactForm: {
    heading: 'Contact us',
    intro:
      'We are here to answer your questions and support your project.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    locationValue: 'Montreal, Quebec\nCanada',
    name: 'Full name *',
    email: 'Email *',
    phone: 'Phone',
    org: 'Organization',
    reason: 'Reason for contact *',
    message: 'Message *',
    namePh: 'Your name',
    emailPh: 'you@email.com',
    phonePh: '(514) 555-0000',
    orgPh: 'Your company or institution',
    messagePh: 'Describe your project or ask us anything...',
    selectPlaceholder: 'Select an option',
    opt_install: 'Installation request',
    opt_demo: 'Demo request',
    opt_quote: 'Quote request',
    opt_maintenance: 'Maintenance and support',
    opt_partner: 'Partnership opportunity',
    opt_other: 'Other question',
    submit: 'Send message',
    sending: 'Sending...',
    success: 'Message sent. We will get back to you soon.',
    error: 'Something went wrong. Please try again or email us.',
  },
  locationsPage: {
    heroBadge: 'Our locations',
    heroTitle: 'Locations coming soon',
    heroSubtitle:
      'Cofandi machines at 10+ locations. New spots will be added soon.',
    stat1: 'Active locations',
    stat2: 'Drinks sold per month',
    stat3: 'Satisfaction rate',
    sectionTitle: 'Concordia campus',
    sectionHint: 'Click a location for more details',
    address: 'Address',
    hours: 'Opening hours',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    footerNote:
      'New machine locations will be added soon. Thank you for your patience.',
    ctaBannerTitle: 'Want a machine at your venue?',
    ctaBannerSubtitle:
      'Contact us to discuss installation on your campus, in your office or institution',
    ctaBtn: 'Contact us',
    locations: [
      {
        name: 'Hall Building',
        address: '1455 Boulevard de Maisonneuve O',
        hours: 'Mon-Fri: 7 a.m. - 10 p.m. | Sat-Sun: 9 a.m. - 8 p.m.',
        floor: 'Ground floor, near the main entrance',
      },
      {
        name: 'EV Building',
        address: '1515 Rue Sainte-Catherine O',
        hours: 'Mon-Fri: 7 a.m. - 10 p.m. | Sat-Sun: 9 a.m. - 8 p.m.',
        floor: '1st floor, near the cafeteria',
      },
      {
        name: 'Library Building',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Mon-Fri: 7 a.m. - 11 p.m. | Sat-Sun: 9 a.m. - 11 p.m.',
        floor: '2nd floor, study area',
      },
      {
        name: 'J. Renaud Science Complex',
        address: '7141 Rue Sherbrooke O',
        hours: 'Mon-Fri: 7 a.m. - 9 p.m. | Sat-Sun: 10 a.m. - 6 p.m.',
        floor: 'Main hall, 1st floor',
      },
      {
        name: 'Recreation and Athletic Complex',
        address: '7200 Rue Sherbrooke O',
        hours: 'Mon-Fri: 6 a.m. - 10 p.m. | Sat-Sun: 8 a.m. - 8 p.m.',
        floor: 'Main entrance, lobby',
      },
      {
        name: 'Instant Hall',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Mon-Fri: 7 a.m. - 10 p.m. | Sat-Sun: 9 a.m. - 7 p.m.',
        floor: 'Ground floor',
      },
      {
        name: 'GW McConnell Building',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Mon-Fri: 7 a.m. - 10 p.m. | Sat-Sun: 9 a.m. - 8 p.m.',
        floor: 'Entrance hall',
      },
      {
        name: 'Visual Art Building',
        address: '1395 Boulevard René-Lévesque O',
        hours: 'Mon-Fri: 8 a.m. - 9 p.m. | Sat-Sun: 10 a.m. - 6 p.m.',
        floor: 'Ground floor, near the studios',
      },
      {
        name: 'Hall West Building',
        address: '1400 Boulevard de Maisonneuve O',
        hours: 'Mon-Fri: 7 a.m. - 10 p.m. | Sat-Sun: 9 a.m. - 8 p.m.',
        floor: 'Near the main entrance',
      },
      {
        name: 'Maisonneuve-Rosemont Hospital Polyclinic',
        address: "5415 Boulevard de l'Assomption, Montréal",
        hours: 'According to hospital hours',
        floor: 'Main hall',
        elsewhere: true,
      },
      {
        name: 'Maisonneuve-Rosemont Hospital Emergency',
        address: "5415 Boulevard de l'Assomption, Montréal",
        hours: 'According to hospital hours',
        floor: 'Main hall',
        elsewhere: true,
      },
    ],
  },
  machinesPage: {
    heroBadge: 'Our machines',
    heroTitle: 'Technology & premium design',
    heroSubtitle:
      'Elegant design meets cutting-edge tech for an unmatched coffee experience',
    techTitle: 'Technology and innovation',
    techSubtitle:
      'Every Cofandi machine uses the latest technology for quality, speed and ease of use.',
    featuresTitle: 'Key features',
    features: [
      {
        title: 'Barista-quality',
        description:
          'Professional extraction for coffee that rivals the best cafés.',
      },
      {
        title: 'Contactless payment',
        description:
          'Cards, Apple Pay, Google Pay and mobile wallets supported.',
      },
      {
        title: 'HD touchscreen',
        description: 'High-definition, intuitive touchscreen interface.',
      },
      {
        title: 'Filtration system',
        description: 'Purified, filtered water for the best taste in every cup.',
      },
      {
        title: 'Fast service',
        description: 'Quick preparation without sacrificing quality, under 60 seconds.',
      },
      {
        title: 'Preventive maintenance',
        description: 'Regular upkeep and remote monitoring for maximum reliability.',
      },
    ],
    drinksTitle: 'Explore our wide selection of beverages',
    drinks: [
      {
        title: 'Coffee Classics',
        products: ['Espresso', 'Americano', 'Latte', 'Cappuccino', 'Mocha'],
      },
      {
        title: 'Matcha Collection',
        products: ['Matcha', 'Iced Matcha', 'Matcha Latte', 'Chai', 'Iced Chai'],
      },
      {
        title: 'Iced Coffee',
        products: ['Iced Espresso', 'Iced Americano', 'Iced Latte', 'Iced Cappuccino', 'Iced Mocha'],
      },
      {
        title: 'Refreshers',
        products: ['Lemonade', 'Iced Tea', 'Fruit Infusion', 'Citrus', 'Red Berries'],
      },
      {
        title: 'Sparkling Drinks',
        products: ['Sparkling Water', 'Sparkling Lemonade', 'Sparkling Lemon', 'Sparkling Orange', 'Sparkling Apple'],
      },
    ] as DrinkCategory[],
    altMachine: 'Cofandi machine, full view',
    altInterface: 'Cofandi interface detail',
    altCloseup: 'Premium Cofandi coffee',
    ctaTitle: 'Interested in our machines?',
    ctaSubtitle:
      'Contact us for a demo or to discuss installing a Cofandi machine at your venue.',
    ctaBtn: 'Request a demo',
    faqTitle: 'FAQ machines Cofandi',
    faqIntro:
      'Answers to common questions about installation, use and service.',
    faq: [
      {
        q: '1. How much does it cost to install a Cofandi machine?',
        a: 'Installation, upkeep and restocking are fully covered by Cofandi. Some conditions may apply.',
      },
      {
        q: '2. What drinks are available?',
        bullets: [
          'Single & double espresso',
          'Americano / long black',
          'Latte, cappuccino, mocha',
          'French vanilla',
          'Matcha and chai (on compatible models)',
          'Hot and cold options depending on the model',
        ],
      },
      {
        q: '3. Who handles maintenance?',
        a: 'We provide regular cleaning, upkeep and maintenance.',
      },
      {
        q: '4. What if there is a breakdown?',
        a: 'A support number is shown on the machine. Our team responds quickly for technical issues or service requests.',
      },
      {
        q: '5. What payment types are accepted?',
        a: 'Machines accept contactless payments (card, phone, smartwatch) via the secure Nayax system.',
      },
      {
        q: '6. Can the machine generate revenue?',
        a: 'Yes. Depending on the agreement, revenue sharing with the venue may be offered based on sales.',
      },
      {
        q: '7. Can the machine be customized?',
        a: 'Absolutely. You can display your logo or use the screen for internal announcements, events or promotions.',
      },
      {
        q: '8. What space is required to install a machine?',
        a: 'Our machines need a standard 120V outlet and, depending on the model, access to water. Installation is quick (less than a day). Some conditions apply.',
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    desc: 'This page does not exist.',
    back: 'Back to home',
  },
  routeError: {
    title: 'Error',
    desc: 'Something went wrong.',
    back: 'Back to home',
  },
  seo: {
    pages: {
      home: {
        title: 'Cofandi: premium self-service coffee | Montreal',
        description:
          'Premium self-service coffee machines: barista-quality drinks, contactless payment, Concordia campus. Installations for universities, offices and hotels in Quebec.',
      },
      about: {
        title: 'Cofandi: premium self-service coffee | Montreal',
        description:
          'Cofandi started as a student-led initiative to make quality coffee accessible without the wait. Learn about our vision and values.',
      },
      machines: {
        title: 'Cofandi: premium self-service coffee | Montreal',
        description:
          'Premium tech and design: barista extraction, HD touchscreen, Nayax contactless payment, maintenance included. Request a demo.',
      },
      locations: {
        title: 'Cofandi: premium self-service coffee | Montreal',
        description:
          'Cofandi machines on the Concordia campus, at the Maisonneuve-Rosemont Hospital Polyclinic and at the Maisonneuve-Rosemont Hospital Emergency.',
      },
      contact: {
        title: 'Cofandi: premium self-service coffee | Montreal',
        description:
          'Contact Cofandi for installation, a demo or a quote. Montreal, Quebec: email, phone and form.',
      },
    },
  },
};
