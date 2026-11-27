import { SEED_ARTWORKS } from '../data/seedArtworks';
import { Artwork, Inquiry } from '../types/portfolio';

const ARTWORKS_KEY = 'xtra_portfolio_artworks_v2';
const INQUIRIES_KEY = 'xtra_portfolio_inquiries_v2';
const ADMIN_SESSION_KEY = 'xtra_admin_authenticated_v2';
const INTRO_PLAYED_KEY = 'xtra_intro_played_v1';

export const ARTWORKS_UPDATED_EVENT = 'xtra:artworks-updated';

function emitArtworksUpdated(): void {
  window.dispatchEvent(new CustomEvent(ARTWORKS_UPDATED_EVENT));
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function loadArtworks(): Artwork[] {
  try {
    const raw = localStorage.getItem(ARTWORKS_KEY);
    if (!raw) {
      localStorage.setItem(ARTWORKS_KEY, JSON.stringify(SEED_ARTWORKS));
      return [...SEED_ARTWORKS].sort((a, b) => a.order - b.order);
    }
    const parsed = JSON.parse(raw) as Artwork[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [...SEED_ARTWORKS].sort((a, b) => a.order - b.order);
    }
    return [...parsed].sort((a, b) => a.order - b.order);
  } catch {
    return [...SEED_ARTWORKS].sort((a, b) => a.order - b.order);
  }
}

export function saveArtworks(artworks: Artwork[]): Artwork[] {
  const normalized = artworks.map((item, idx) => ({
    ...item,
    slug: item.slug || slugifyTitle(item.title) || `plate-${idx + 1}`,
    order: idx,
  }));
  localStorage.setItem(ARTWORKS_KEY, JSON.stringify(normalized));
  emitArtworksUpdated();
  return normalized;
}

export function resetArtworksToSeed(): Artwork[] {
  const seeded = [...SEED_ARTWORKS].sort((a, b) => a.order - b.order);
  localStorage.setItem(ARTWORKS_KEY, JSON.stringify(seeded));
  emitArtworksUpdated();
  return seeded;
}

export function loadInquiries(): Inquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Inquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(
  payload: Omit<Inquiry, 'id' | 'createdAt'>
): Inquiry {
  const existing = loadInquiries();
  const next: Inquiry = {
    ...payload,
    id: `inq-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify([next, ...existing]));
  return next;
}

export function deleteInquiryById(id: string): Inquiry[] {
  const next = loadInquiries().filter((item) => item.id !== id);
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify(next));
  return next;
}

export function isAdminAuthenticated(): boolean {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

export function setAdminAuthenticated(authenticated: boolean): void {
  if (authenticated) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
  } else {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }
}

export function getExpectedAdminPasscode(): string {
  return import.meta.env.VITE_ADMIN_PASSCODE || 'xtra-atelier-2026';
}

export function hasIntroPlayed(): boolean {
  return sessionStorage.getItem(INTRO_PLAYED_KEY) === 'true';
}

export function markIntroPlayed(): void {
  sessionStorage.setItem(INTRO_PLAYED_KEY, 'true');
}
