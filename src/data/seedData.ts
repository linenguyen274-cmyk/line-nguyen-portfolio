export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  role: string;
  period: string;
  context: string;
  problematic: string;
  missions: string[];
  creativeReflection: string;
  tools: string[];
  results: string;
  coverUrl: string;
  videoUrl: string;
  galleryUrls: string[];
  featured: boolean;
  visible: boolean;
  sortOrder: number;
  layoutVariant: 'editorial' | 'media-first' | 'case-grid';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  school: string;
}

export interface RecommendationItem {
  id: string;
  author: string;
  roleContext: string;
  quote: string;
}

export interface SiteConfigData {
  fullName: string;
  headline: string;
  subheadline: string;
  positioning: string;
  aboutStory: string;
  aboutCollective: string;
  aboutInterestsNote: string;
  showPhotoOnAbout: boolean;
  photoUrl: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  location: string;
  cvPdfUrl: string;
  seoTitle: string;
  seoDescription: string;
  categories: string[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  tools: string[];
  languagesAndEngagements: string[];
  recommendations: RecommendationItem[];
}

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  fullName: 'Line Nguyen',
  headline: 'Du décor de plateau aux réseaux sociaux : je donne forme aux idées qui rassemblent.',
  subheadline:
    'Issue des métiers du design, je développe une communication à 360° — digitale, audiovisuelle, éditoriale, graphique et événementielle.',
  positioning:
    'Imaginer, concevoir, produire et fédérer autour de projets créatifs à forte sensibilité visuelle et audiovisuelle.',
  aboutStory:
    'Formée aux arts appliqués, aux métiers de la mode, au visual merchandising et à la décoration d’intérieur avant de me tourner vers la communication et le digital, j’aborde chaque projet avec un regard concret sur l’image, l’espace et le récit.',
  aboutCollective:
    'Créative, autonome, polyvalente et organisée, j’aime créer du lien, fédérer une équipe ou une communauté et faire aboutir des projets qui allient réflexion, sens pratique et énergie collective.',
  aboutInterestsNote:
    'Repères issus de mon dossier : danse hip-hop & dancehall, couture, dessin, musique R&B / Soul, univers culture pop & engagements associatifs. [À compléter dans l’admin]',
  showPhotoOnAbout: false,
  photoUrl: '',
  email: 'nguyen.line@hotmail.com',
  phone: '06 44 08 94 53',
  linkedinUrl: 'https://www.linkedin.com/in/line-nguyen-290364199',
  location: 'Rouen (76100) — Normandie, France',
  cvPdfUrl: '',
  seoTitle: 'Line Nguyen — Communication créative à 360°, Audiovisuel & Design',
  seoDescription:
    'Portfolio de Line Nguyen : communication digitale, création de contenus, montage vidéo, direction artistique, graphisme et scénographie.',
  categories: [
    'Communication digitale',
    'Audiovisuel et vidéo',
    'Direction artistique et graphisme',
    'Scénographie et événementiel',
    'Identité visuelle et branding',
  ],
  experiences: [
    {
      id: 'exp-tv5monde',
      period: '09/2026 - 03/2027',
      role: 'Monteuse / Community Manager (Stage — 6 mois)',
      organization: 'TV5MONDE — Émission « Destination Francophonie »',
      location: 'Paris',
      highlights: [
        'Gestion des comptes Instagram, Facebook, TikTok et de la plateforme de streaming.',
        'Conception, tournage et montage de vidéos courtes (Premiere Pro, CapCut).',
        'Communauté passée de 16,7k à 19k abonnés en moins de 3 mois (+14 %) ; 1 million de vues cumulées en 11/2026.',
      ],
    },
    {
      id: 'exp-pams',
      period: '10/2021 - 08/2022',
      role: 'Chargée de communication & assistante décoration (Alternance)',
      organization: 'PAMS Paris — Agence de production et décors de tournage',
      location: 'Aubervilliers',
      highlights: [
        'Communication 360° (Instagram, site WordPress, partenariats) et vidéos backstage sur ~20 tournages (publicités TV Laforêt, événements influenceurs : Natoo, Léna Situations, clip de Damso).',
        'Organisation de 2 événements internes de cohésion, de la conception au jour J.',
        'Pilotage logistique des tournages, budgets de production et administration (paie des intermittents, DUERP) / bras droit du CEO.',
      ],
    },
    {
      id: 'exp-bagadie',
      period: '08/2021 - 10/2021',
      role: 'Conceptrice de contenus & social media',
      organization: 'Maroquinerie BAGADIE',
      location: 'Paris',
      highlights: [
        'Captation et création de contenus vidéo pour les réseaux sociaux.',
        'Visual merchandising en boutique.',
        'Rédaction des fiches produits e-commerce.',
      ],
    },
    {
      id: 'exp-jkd',
      period: '03/2021 - 06/2021',
      role: 'Responsable de projet (Service civique)',
      organization: 'Association de danse JKD',
      location: 'Rouen',
      highlights: [
        'Organisation d’un événement par mois, appels à projets et rédaction du rapport d’activité.',
        'Community management et encadrement de 8 jeunes et 4 volontaires.',
      ],
    },
    {
      id: 'exp-ikea',
      period: '12/2020 - 07/2021',
      role: 'Vendeuse multi-rayons (CDI étudiant)',
      organization: 'IKEA',
      location: 'Rouen',
      highlights: [
        'Élaboration de devis.',
        'Optimisation des points chauds et mise en place d’une nouvelle scénographie de vente.',
      ],
    },
    {
      id: 'exp-cesar-lemaitre',
      period: '09/2017 - 06/2018',
      role: 'Assistante d’éducation (CDI)',
      organization: 'Collège César Lemaître',
      location: 'Vernon',
      highlights: [
        'Mise en place d’un dispositif d’accompagnement des élèves et suivi de l’assiduité.',
        'Organisation du spectacle de fin d’année.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      period: '2026 - 2028',
      degree: 'BTS Communication (en cours — rythme adaptable)',
      school: 'École Studi (Narratiiv)',
    },
    {
      id: 'edu-2',
      period: '2021 - 2022',
      degree: '1re année de Bachelor Communication (validée)',
      school: 'PPA Business School',
    },
    {
      id: 'edu-3',
      period: '2020 - 2021',
      degree: 'Prépa Art, design et arts appliqués',
      school: 'Le Crayon apprivoisé',
    },
    {
      id: 'edu-4',
      period: '2019 - 2021',
      degree: 'Formation Décoration d’intérieur',
      school: 'Centre Européen de Formation',
    },
    {
      id: 'edu-5',
      period: '2019',
      degree: 'Certification Visual Merchandising — Scénographie de vitrines (mention Bien)',
      school: 'MJM',
    },
    {
      id: 'edu-6',
      period: '2014 - 2017',
      degree: 'Bac pro Métiers de la mode — vêtement',
      school: 'Lycée Élisa Lemonnier',
    },
  ],
  skills: [
    'Communication 360° & interne',
    'Community management & stratégie éditoriale',
    'Captation & montage vidéo',
    'Direction artistique & identité visuelle',
    'Graphisme, packaging & visual merchandising',
    'Scénographie & gestion de projet événementiel',
  ],
  tools: [
    'Premiere Pro',
    'Suite Adobe (Photoshop, Illustrator)',
    'CapCut',
    'Final Cut',
    'Procreate',
    'Canva',
    'WordPress',
    'Microsoft Office',
  ],
  languagesAndEngagements: [
    'Français (natif)',
    'Anglais (B1)',
    'Arbitre FFF : niveaux départemental et régional (2014 - 2017)',
    'La Nuit De La Danse : vidéaste bénévole pour l’association',
  ],
  recommendations: [
    {
      id: 'rec-lisa',
      author: 'Lisa',
      roleContext: 'Cheffe déco à PAMS, Aubervilliers — Évaluation de fin d’alternance',
      quote:
        'Line a su très vite trouver sa place et se rendre indispensable. Elle apprend très vite et fait preuve de beaucoup de bon sens […] Apporte beaucoup par sa bonne humeur.',
    },
    {
      id: 'rec-aurore',
      author: 'Aurore Nogueira',
      roleContext: 'Responsable à ISTER, Saint-Ouen-l’Aumône — Lettre de recommandation',
      quote:
        'Line est très efficace et volontaire. J’ai éprouvé beaucoup de plaisir à travailler à ses côtés, elle est souriante, toujours motivée et très agréable.',
    },
  ],
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-tv5monde',
    slug: 'tv5monde-destination-francophonie',
    title: 'TV5MONDE — Destination Francophonie',
    category: 'Communication digitale',
    role: 'Monteuse / Community Manager (Stage — 6 mois)',
    period: '09/2026 - 03/2027',
    context:
      'Émission « Destination Francophonie » sur TV5MONDE (magazine de la langue française et des cultures francophones à travers le monde).',
    problematic:
      'Animer les réseaux sociaux et la plateforme de streaming tout en produisant des formats vidéo courts engageants et fidèles à l’univers de l’émission.',
    missions: [
      'Gestion des comptes Instagram, Facebook, TikTok et de la plateforme de streaming.',
      'Conception, tournage et montage de vidéos courtes.',
      'Rédaction et optimisation éditoriale des publications.',
    ],
    creativeReflection:
      'Adapter l’esprit découverte et culture de l’émission aux codes des formats courts et aux usages de chaque plateforme sociale.',
    tools: ['Premiere Pro', 'CapCut', 'Réseaux sociaux (Instagram, TikTok, Facebook)'],
    results:
      'Communauté passée de 16,7k à 19k abonnés en moins de 3 mois (+14 %) ; 1 million de vues cumulées en 11/2026.',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: true,
    visible: true,
    sortOrder: 1,
    layoutVariant: 'media-first',
  },
  {
    id: 'proj-bagadie',
    slug: 'bagadie-maroquinerie',
    title: 'BAGADIE — Maroquinerie',
    category: 'Communication digitale',
    role: 'Conceptrice de contenus & social media',
    period: '08/2021 - 10/2021',
    context: 'Maroquinerie BAGADIE à Paris.',
    problematic:
      'Valoriser les produits en boutique et en ligne à travers des contenus vidéo, une mise en valeur visuelle et des fiches produits claires.',
    missions: [
      'Captation et création de contenus vidéo pour les réseaux sociaux.',
      'Visual merchandising en boutique.',
      'Rédaction des fiches produits e-commerce.',
    ],
    creativeReflection:
      'Croiser l’approche produit/merchandising et la création de contenus sociaux pour mettre en avant les pièces de maroquinerie.',
    tools: ['Vidéo / Captation', 'Visual merchandising', 'Rédaction e-commerce [À compléter dans l’admin]'],
    results: '[À compléter dans l’admin — aucun chiffre vérifié renseigné dans les documents]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: true,
    visible: true,
    sortOrder: 2,
    layoutVariant: 'editorial',
  },
  {
    id: 'proj-kobo-damso-parfum',
    slug: 'kobo-damso-parfum',
    title: 'Kobo & Damso — Clip « Parfum » (Fumée épaisse)',
    category: 'Scénographie et événementiel',
    role: 'Assistante set design (assistante déco & construction) + vidéo des coulisses',
    period: '[À compléter dans l’admin]',
    context:
      'Tournage du clip « Parfum » (Kobo ft. Damso) dans un grand studio à Aubervilliers (avec participation chez PAMS).',
    problematic:
      'Participer à la préparation, l’installation du décor (ruelle sombre, atmosphère de fumée) et aux ajustements de dernière minute sur le plateau.',
    missions: [
      'Participation en tant qu’assistante décoration et assistante construction.',
      'Préparation, installation du décor et ajustements de dernière minute.',
      'Réalisation d’une vidéo des coulisses.',
    ],
    creativeReflection:
      'Apprendre la réactivité du plateau — y compris l’usage d’un canon à fumée — et documenter l’envers du décor.',
    tools: ['Décors & construction plateau', 'Captation / montage coulisses [À compléter dans l’admin]'],
    results: '[À compléter dans l’admin]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: true,
    visible: true,
    sortOrder: 3,
    layoutVariant: 'case-grid',
  },
  {
    id: 'proj-pub-laforet',
    slug: 'publicite-laforet',
    title: 'Publicité Laforêt — « La Forêt »',
    category: 'Scénographie et événementiel',
    role: 'Assistante décoration',
    period: '[À compléter dans l’admin]',
    context: 'Création de décors pour un film publicitaire Laforêt.',
    problematic:
      'Chiner du mobilier et des accessoires et aménager plusieurs espaces crédibles et vivants pour le tournage.',
    missions: [
      'Chinage de mobilier et d’accessoires.',
      'Mise en scène et décoration de plusieurs espaces : salle de bain, chambre d’enfant et cuisine.',
    ],
    creativeReflection:
      'Soigner les détails d’ambiance de chaque pièce pour servir la narration du film publicitaire.',
    tools: ['Décoration de plateau', 'Chinage & mise en scène'],
    results: '[À compléter dans l’admin]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: false,
    visible: true,
    sortOrder: 4,
    layoutVariant: 'case-grid',
  },
  {
    id: 'proj-mcfly-carlito-infini',
    slug: 'mcfly-carlito-infini-1000',
    title: 'McFly & Carlito — Clip « Infini +1000 »',
    category: 'Scénographie et événementiel',
    role: 'Assistante set design',
    period: '[À compléter dans l’admin]',
    context:
      'Création de décors pour le clip « Infini +1000 », dont une partie a été tournée en atelier.',
    problematic:
      'Donner vie aux monstres imaginés à partir des dessins des enfants de McFly & Carlito tout en gardant un esprit fait maison et spontané.',
    missions: [
      'Participation à la conception et à la fabrication des décors/créatures d’après les dessins.',
      'Travail en atelier et préparation des éléments pour le tournage.',
    ],
    creativeReflection:
      'Préserver la spontanéité, le côté artisanal et l’imaginaire enfantin des dessins d’origine.',
    tools: ['Atelier / fabrication décor', 'Procreate / croquis [À compléter dans l’admin]'],
    results: '[À compléter dans l’admin]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: false,
    visible: true,
    sortOrder: 5,
    layoutVariant: 'case-grid',
  },
  {
    id: 'proj-nuit-blanche-paris',
    slug: 'nuit-blanche-paris',
    title: 'Nuit Blanche Paris — Refonte graphique d’affiche',
    category: 'Direction artistique et graphisme',
    role: 'Direction artistique & création graphique',
    period: '[À compléter dans l’admin]',
    context:
      'Proposition de refonte visuelle d’affiche autour de l’événement culturel annuel parisien Nuit Blanche.',
    problematic:
      'Traduire la diversité artistique et l’énergie nocturne de l’événement dans une affiche contemporaine et percutante.',
    missions: [
      'Recherche graphique et composition d’affiche.',
      'Déclinaison visuelle en situation d’affichage urbain.',
    ],
    creativeReflection:
      'Jouer sur le contraste chromatique et un motif sculptural pop pour évoquer l’effervescence de la nuit.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    results: '[À compléter dans l’admin]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: true,
    visible: true,
    sortOrder: 6,
    layoutVariant: 'editorial',
  },
  {
    id: 'proj-medley-graphique',
    slug: 'medley-creations-graphiques',
    title: 'Medley créations graphiques — Sonic Funky, Château Musée Vodou & Starbucks',
    category: 'Direction artistique et graphisme',
    role: 'Graphiste / Designer',
    period: '[À compléter dans l’admin]',
    context:
      'Sélection de travaux en stage, freelance et études : logo « Sonic Funky » (magazine fictif années 70), recherches de logos pour le « Château Musée Vodou » (projet d’école) et packaging à emporter pour « Starbucks » (projet d’école).',
    problematic:
      'Répondre à des univers très différents — rétro seventies, institution culturelle et packaging fonctionnel — avec justesse.',
    missions: [
      'Conception de logos et recherches d’identité.',
      'Étude et maquettage de packaging à emporter.',
    ],
    creativeReflection:
      'Adapter les codes typographiques, les textures et la structure de l’objet à chaque brief.',
    tools: ['Adobe Illustrator', 'Procreate'],
    results: '[À compléter dans l’admin]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: false,
    visible: true,
    sortOrder: 7,
    layoutVariant: 'case-grid',
  },
  {
    id: 'proj-branding-juridique',
    slug: 'identite-visuelle-cabinet-juridique-social-lab',
    title: 'Identité visuelle — Cabinet de conseil juridique (Social Lab.)',
    category: 'Identité visuelle et branding',
    role: 'Freelance — Identité visuelle & charte graphique',
    period: '[À compléter dans l’admin]',
    context:
      'Création de l’identité visuelle d’un cabinet d’accompagnement juridique en droit social, paie et RH à Rouen (« Social Lab. »).',
    problematic:
      'Concevoir un logo minimaliste en nuances de bleu dégradé qui reste sérieux, lisible et distinctif malgré un cahier des charges précis.',
    missions: [
      'Création du monogramme / logo et de la palette de bleus.',
      'Définition des principes typographiques et de la charte graphique.',
    ],
    creativeReflection:
      'Allier sobriété institutionnelle et nuances chromatiques maîtrisées pour inspirer confiance.',
    tools: ['Adobe Illustrator', 'Palette #202f4d / #5686c2 / #7f9fd3 / #f8f7f7'],
    results: '[À compléter dans l’admin]',
    coverUrl: '',
    videoUrl: '',
    galleryUrls: [],
    featured: false,
    visible: true,
    sortOrder: 8,
    layoutVariant: 'editorial',
  },
  {
    id: 'proj-culture-pub-nike',
    slug: 'culture-pub-nike',
    title: 'Culture Pub — Projet Nike',
    category: 'Audiovisuel et vidéo',
    role: 'Écriture, montage vidéo & voix off',
    period: '[À compléter dans l’admin]',
    context:
      'Projet d’école consistant à réaliser dans un temps imparti un format inspiré de l’émission Culture Pub retraçant l’histoire et l’identité de Nike.',
    problematic:
      'Structurer un récit clair, rythmer le montage et enregistrer une voix off incarnée dans un délai contraint.',
    missions: [
      'Rédaction du script / texte éditorial.',
      'Montage vidéo.',
      'Enregistrement de la voix off.',
    ],
    creativeReflection:
      'Construire un rythme dynamique et authentique entre archives, récit et voix off.',
    tools: ['Final Cut Pro', 'Enregistrement voix off'],
    results: 'Format vidéo 4:20 publié sur YouTube (lien à vérifier/compléter dans l’admin).',
    coverUrl: '',
    videoUrl: 'https://youtu.be/sFWUX7qh8s4?si=0Cd_TTEZhN_4e7Va',
    galleryUrls: [],
    featured: true,
    visible: true,
    sortOrder: 9,
    layoutVariant: 'media-first',
  },
];
