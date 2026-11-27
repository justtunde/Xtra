import heroEditorialImg from '../assets/images/xtra_hero_editorial_1795178617072.jpg';
import editorialGownImg from '../assets/images/xtra_editorial_gown_1795178617479.jpg';
import fashionDesignImg from '../assets/images/xtra_fashion_design_1795178618759.jpg';
import characterMuseImg from '../assets/images/xtra_character_muse_1795178616294.jpg';
import personalReverieImg from '../assets/images/xtra_personal_reverie_1795178616827.jpg';
import runwayStudyImg from '../assets/images/xtra_runway_study_1795179350361.jpg';
import artistPortraitImg from '../assets/images/xtra_artist_portrait_1795178616600.jpg';
import {
  Artwork,
  ExhibitionFeature,
  ProcessStep,
  ServiceOffering,
} from '../types/portfolio';

export const HERO_FEATURED_IMAGE = heroEditorialImg;
export const ARTIST_PORTRAIT_IMAGE = artistPortraitImg;

export const SEED_ARTWORKS: Artwork[] = [
  {
    id: 'art-1',
    slug: 'sienna-drape-no-04',
    title: 'Sienna Drape No. 04',
    category: 'Editorial',
    year: '2026',
    medium: 'Digital Ink & Gouache on Paper Texture',
    client: 'Atelier Monograph Issue IX',
    description:
      'Commissioned as the opening spread for an autumn couture feature, pairing calligraphic brush linework with layered terracotta silk folds and raw negative space.',
    imageUrl: heroEditorialImg,
    aspect: 'portrait',
    featured: true,
    order: 0,
  },
  {
    id: 'art-2',
    slug: 'dual-silhouette-runway-ii',
    title: 'Dual Silhouette Runway II',
    category: 'Editorial',
    year: '2026',
    medium: 'Calligraphic Ink & Terracotta Wash',
    client: 'London Collection Report',
    description:
      'Front-row runway dispatch capturing paired sand-linen and espresso architectural coats in stride, drawn with brisk ink splatters and gouache weight.',
    imageUrl: runwayStudyImg,
    aspect: 'landscape',
    featured: true,
    order: 1,
  },
  {
    id: 'art-3',
    slug: 'obsidian-pleat-sash',
    title: 'Obsidian Pleat & Sash',
    category: 'Editorial',
    year: '2025',
    medium: 'Procreate Ink & Watercolor Wash',
    client: 'Maison Lumière Journal',
    description:
      'An eveningwear movement study capturing pleated chiffon in motion, anchored by a burnt sienna ribbon and gestural dry-brush accents.',
    imageUrl: editorialGownImg,
    aspect: 'portrait',
    featured: true,
    order: 2,
  },
  {
    id: 'art-4',
    slug: 'structural-serenity-trench',
    title: 'Structural Serenity Trench',
    category: 'Fashion Design',
    year: '2025',
    medium: 'Atelier Flats & Wool Texture Study',
    client: 'Cura Outerwear Capsule',
    description:
      'Lookbook specification sheet translating double-faced merino wool tailoring, deep storm lapels, and fabric drape callouts for pre-production review.',
    imageUrl: fashionDesignImg,
    aspect: 'landscape',
    featured: true,
    order: 3,
  },
  {
    id: 'art-5',
    slug: 'tortoiseshell-and-ivory',
    title: 'Tortoiseshell & Ivory',
    category: 'Character',
    year: '2025',
    medium: 'Digital Cel & Contour Ink',
    client: 'Soirée Optical Campaign',
    description:
      'Stylized character key art created for an eyewear capsule launch, blending crisp architectural sunglasses with warm clay and ochre tonal modeling.',
    imageUrl: characterMuseImg,
    aspect: 'portrait',
    featured: false,
    order: 4,
  },
  {
    id: 'art-6',
    slug: 'sunday-studio-reverie',
    title: 'Sunday Studio Reverie',
    category: 'Personal',
    year: '2024',
    medium: 'Charcoal Pencil & Warm Gouache',
    client: 'Personal Archive',
    description:
      'An unhurried afternoon study exploring relaxed suiting proportions, mid-century timber lines, and soft natural window light across textured paper.',
    imageUrl: personalReverieImg,
    aspect: 'landscape',
    featured: false,
    order: 5,
  },
];

export const ARTIST_TOOLS: string[] = [
  'Procreate',
  'Adobe Photoshop',
  'Clip Studio Paint',
  'Wacom Cintiq Pro 24',
  'CLO 3D Garment Drape',
  'Adobe InDesign',
];

export const SELECTED_CLIENTS: string[] = [
  'Atelier Monograph',
  'Maison Lumière',
  'Cura Outerwear',
  'Soirée Eyewear',
  'Lagos Fashion Week',
  'Drapers Studio',
];

export const EXHIBITIONS: ExhibitionFeature[] = [
  {
    year: '2026',
    title: 'New Lines in Contemporary Couture',
    venue: 'Somerset House Print Salon',
    location: 'London',
  },
  {
    year: '2025',
    title: 'Cloth & Ink: Digital Fashion Monograph',
    venue: 'Alára Gallery Pop-Up',
    location: 'Lagos',
  },
  {
    year: '2024',
    title: 'Emerging Editorial Illustrators Annual',
    venue: 'Maison Européenne Showcase',
    location: 'Paris',
  },
  {
    year: '2024',
    title: 'Runway Dispatches Feature (Issue 18)',
    venue: 'The Fashion Illustration Journal',
    location: 'Print Feature',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    number: '01',
    title: 'Editorial & Magazine Spreads',
    summary:
      'Expressive full-bleed fashion illustrations and spot vignettes tailored for print issues, digital essays, and seasonal style guides.',
    deliverables: '300 DPI print-ready CMYK & web masters, layered PSD/TIFF',
    startingRate: 'From £650 / plate',
  },
  {
    number: '02',
    title: 'Collection & Lookbook Design',
    summary:
      'Pre-production silhouette studies, illustrated lookbook sheets, and textile drape callouts for independent designers and fashion houses.',
    deliverables: 'Annotated flats, fabric swatches, seasonal color stories',
    startingRate: 'From £1,400 / capsule',
  },
  {
    number: '03',
    title: 'Character & Campaign Key Art',
    summary:
      'Distinctive stylized figures and portrait series crafted for beauty launches, eyewear capsules, packaging, and social storytelling.',
    deliverables: 'Hero key visuals, social aspect crops, style frames',
    startingRate: 'From £950 / visual',
  },
  {
    number: '04',
    title: 'Live Runway & Event Sketching',
    summary:
      'Rapid digital portraiture and front-row silhouette capture delivered in real time for VIP guests, presentations, and press kits.',
    deliverables: 'Same-day illustrated guest portraits & social assets',
    startingRate: 'From £1,200 / session',
  },
];

export const COMMISSION_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Brief & Moodboard',
    detail:
      'Share collection references, garment silhouettes, palette direction, publication specs, and target delivery dates.',
  },
  {
    step: '02',
    title: 'Silhouette Sketches',
    detail:
      'Review 2–3 loose composition thumbnails exploring posture, framing, and editorial energy before committing to linework.',
  },
  {
    step: '03',
    title: 'Color & Texture Pass',
    detail:
      'Ink contours, gouache washes, and textile grain are built cleanly with one structured round of refinement notes.',
  },
  {
    step: '04',
    title: 'Final Delivery',
    detail:
      'High-resolution archival files packaged for print, web, and campaign rollout with clear licensing documentation.',
  },
];
