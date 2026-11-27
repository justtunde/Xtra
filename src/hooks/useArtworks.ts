import { useCallback, useEffect, useState } from 'react';
import {
  ARTWORKS_UPDATED_EVENT,
  loadArtworks,
  resetArtworksToSeed,
  saveArtworks,
} from '../lib/storage';
import { Artwork } from '../types/portfolio';

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>(() => loadArtworks());

  useEffect(() => {
    const sync = () => setArtworks(loadArtworks());
    window.addEventListener(ARTWORKS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ARTWORKS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updateArtworks = useCallback((next: Artwork[]) => {
    const saved = saveArtworks(next);
    setArtworks(saved);
  }, []);

  const resetArtworks = useCallback(() => {
    const seeded = resetArtworksToSeed();
    setArtworks(seeded);
  }, []);

  return {
    artworks,
    updateArtworks,
    resetArtworks,
  };
}
