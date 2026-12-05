export type ArtworkCategory = string;

export type FilterCategory = string;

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

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
}
