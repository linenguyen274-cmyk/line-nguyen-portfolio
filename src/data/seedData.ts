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
  headline: 'Découvrez mon portfolio !',
  subheadline:
    'En recherche d’alternance pour septembre 2027 - BTS Communication',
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
      roleContext: 'CEO PAMS, Aubervilliers — Évaluation de fin d’alternance',
      quote:
        'Line a su très vite trouver sa place et se rendre indispensable. Elle apprend très vite et fait preuve de beaucoup de bon sens […] Apporte beaucoup par sa bonne humeur.',
    },
    {
      id: 'rec-aurore',
      author: 'Aurore Nogueira',
