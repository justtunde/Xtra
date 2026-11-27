export type ArtworkCategory =
  | 'Editorial'
  | 'Fashion Design'
  | 'Character'
  | 'Personal';

export type FilterCategory = 'All' | ArtworkCategory;

export interface Artwork {
  id: string;
  slug: string;
  title: string;
  category: ArtworkCategory;
  year: string;
  medium: string;
  client: string;
  description: string;
  imageUrl: string;
  aspect: 'portrait' | 'landscape';
  featured: boolean;
  order: number;
}

export interface ServiceOffering {
  number: string;
  title: string;
  summary: string;
  deliverables: string;
  startingRate: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ExhibitionFeature {
  year: string;
  title: string;
  venue: string;
  location: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
}
