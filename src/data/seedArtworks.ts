import heroEditorialImg from '../assets/images/xtra_hero_editorial_1795178617072.jpg';
import editorialGownImg from '../assets/images/xtra_editorial_gown_1795178617479.jpg';
import fashionDesignImg from '../assets/images/xtra_fashion_design_1795178618759.jpg';
import characterMuseImg from '../assets/images/xtra_character_muse_1795178616294.jpg';
import personalReverieImg from '../assets/images/xtra_personal_reverie_1795178616827.jpg';
import runwayStudyImg from '../assets/images/xtra_runway_study_1795179350361.jpg';
import artistPortraitImg from '../assets/images/xtra_artist_portrait_1795178616600.jpg';
import { Artwork } from '../types/portfolio';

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
