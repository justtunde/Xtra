import { DEFAULT_CONTENT } from '../data/defaultContent';
import { SEED_ARTWORKS } from '../data/seedArtworks';
import { Artwork } from '../types/portfolio';
import { SiteContent } from '../types/content';
import { normalizeContent } from './content';

/**
 * Tiny external store holding what the public site renders. It starts from a
 * browser cache (instant first paint), is updated by the backend (Firebase
 * snapshots) and by the admin after a successful save.
 */

const CONTENT_KEY = 'xtra_site_content_v1';
const ARTWORKS_KEY = 'xtra_portfolio_artworks_v2';

type Listener = () => void;
const listeners = new Set<Listener>();
const emit = () => listeners.forEach((l) => l());

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function normalizeArtworks(list: Artwork[]): Artwork[] {
  const used = new Set<string>();
  return list.map((item, idx) => {
    let slug = item.slug || slugifyTitle(item.title) || `plate-${idx + 1}`;
    while (used.has(slug)) slug = `${slug}-${idx + 1}`;
    used.add(slug);
    return { ...item, slug, order: idx };
  });
}

const sortSeed = () => normalizeArtworks([...SEED_ARTWORKS].sort((a, b) => a.order - b.order));

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    // quota exceeded (large local images) — keep working in memory
    console.warn('[Xtra] could not cache to localStorage', err);
  }
}

function readArtworks(): Artwork[] {
  const saved = readJson(ARTWORKS_KEY);
  if (Array.isArray(saved)) {
    return normalizeArtworks(
      (saved as Artwork[]).slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    );
  }
  return sortSeed();
}

let content: SiteContent = normalizeContent(readJson(CONTENT_KEY));
let artworks: Artwork[] = typeof window === 'undefined' ? sortSeed() : readArtworks();

export const getContent = () => content;
export const getArtworks = () => artworks;

export function subscribe(l: Listener): () => void {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function commitContent(next: SiteContent): void {
  content = next;
  writeJson(CONTENT_KEY, next);
  emit();
}

export function commitArtworks(next: Artwork[]): void {
  artworks = normalizeArtworks(next);
  writeJson(ARTWORKS_KEY, artworks);
  emit();
}

export function resetStoreToDefaults(): { content: SiteContent; artworks: Artwork[] } {
  return { content: normalizeContent(DEFAULT_CONTENT), artworks: sortSeed() };
}

// keep several tabs in sync (local mode, and the admin + public site tabs)
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === CONTENT_KEY) {
      content = normalizeContent(readJson(CONTENT_KEY));
      emit();
    } else if (e.key === ARTWORKS_KEY) {
      artworks = readArtworks();
      emit();
    }
  });
}
