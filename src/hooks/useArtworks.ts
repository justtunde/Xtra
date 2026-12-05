import { useSyncExternalStore } from 'react';
import { getArtworks, subscribe } from '../lib/store';
import { Artwork } from '../types/portfolio';

/** Read-only view of the published artworks. Edits go through the admin. */
export function useArtworks(): { artworks: Artwork[] } {
  const artworks = useSyncExternalStore(subscribe, getArtworks, getArtworks);
  return { artworks };
}
