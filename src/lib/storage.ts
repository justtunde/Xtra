// Small session helpers. Content, artworks, inquiries and auth live in
// `store.ts` / `backend.ts`.
export { slugifyTitle } from './store';

const INTRO_PLAYED_KEY = 'xtra_intro_played_v1';

export function hasIntroPlayed(): boolean {
  try {
    return sessionStorage.getItem(INTRO_PLAYED_KEY) === 'true';
  } catch {
    return true;
  }
}

export function markIntroPlayed(): void {
  try {
    sessionStorage.setItem(INTRO_PLAYED_KEY, 'true');
  } catch {
    /* ignore */
  }
}
