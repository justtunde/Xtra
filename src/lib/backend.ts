import { SiteContent } from '../types/content';
import { Artwork, Inquiry } from '../types/portfolio';
import { normalizeContent } from './content';
import {
  commitArtworks,
  commitContent,
  getArtworks,
  normalizeArtworks,
  resetStoreToDefaults,
} from './store';

/**
 * One place that knows where data lives.
 *  - Firebase configured (VITE_FIREBASE_*): Firestore is the source of truth,
 *    admin sign-in is Firebase Auth, and every visitor sees published edits.
 *  - Otherwise: everything stays in this browser (localStorage) with the
 *    passcode login. Great for trying things out, but visitors on other
 *    devices will not see the edits.
 */

const PLACEHOLDER = /^your_/i;
const has = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && !PLACEHOLDER.test(v);

export const isRemote: boolean =
  has(import.meta.env.VITE_FIREBASE_API_KEY) &&
  has(import.meta.env.VITE_FIREBASE_PROJECT_ID) &&
  has(import.meta.env.VITE_FIREBASE_APP_ID);

type FirebaseModule = typeof import('./firebase');
let fbPromise: Promise<FirebaseModule> | null = null;
const fb = () => (fbPromise ??= import('./firebase'));

/** Firestore documents are capped at 1 MiB; leave headroom. */
const MAX_DOC_BYTES = 900_000;

function guardSize(value: unknown, what: string): void {
  const bytes = new Blob([JSON.stringify(value)]).size;
  if (bytes > MAX_DOC_BYTES) {
    throw new Error(
      `${what} is too large to publish (${Math.round(bytes / 1024)} KB). ` +
        'Upload images through Cloudinary instead of embedding them in the page.'
    );
  }
}

function friendly(err: unknown): Error {
  const code = (err as { code?: string })?.code ?? '';
  if (code === 'permission-denied')
    return new Error(
      'Firebase refused the save. Make sure you are signed in with the admin account and that the Firestore rules list your admin user id.'
    );
  if (code === 'unavailable' || code.endsWith('network-request-failed'))
    return new Error('Could not reach Firebase. Check your connection and try again.');
  if (code.startsWith('auth/')) {
    if (
      ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email'].includes(code)
    )
      return new Error('Wrong email or password.');
    if (code === 'auth/too-many-requests')
      return new Error('Too many attempts. Wait a few minutes and try again.');
  }
  return err instanceof Error ? err : new Error('Something went wrong. Please try again.');
}

// ---------------------------------------------------------------- sync ----

let syncing = false;

/** Subscribe the public site to published content. Safe to call repeatedly. */
export function startSync(): void {
  if (syncing || !isRemote) return;
  syncing = true;
  fb()
    .then((m) => {
      m.watchContent(
        (data) => {
          if (data) commitContent(normalizeContent(data));
        },
        (e) => console.warn('[Xtra] content sync failed', e)
      );
      m.watchArtworks(
        (items) => {
          if (items) commitArtworks(items);
        },
        (e) => console.warn('[Xtra] artwork sync failed', e)
      );
    })
    .catch((e) => {
      syncing = false;
      console.warn('[Xtra] Firebase failed to load; showing cached content.', e);
    });
}

// ---------------------------------------------------------------- saves ----

export async function publishContent(next: SiteContent): Promise<SiteContent> {
  const normalized = normalizeContent(next);
  if (isRemote) {
    guardSize(normalized, 'Site content');
    try {
      await (await fb()).writeContent(normalized);
    } catch (e) {
      throw friendly(e);
    }
  }
  commitContent(normalized);
  return normalized;
}

export async function publishArtworks(next: Artwork[]): Promise<Artwork[]> {
  const normalized = normalizeArtworks(next);
  if (isRemote) {
    guardSize(normalized, 'The artwork list');
    try {
      await (await fb()).writeArtworks(normalized);
    } catch (e) {
      throw friendly(e);
    }
  }
  commitArtworks(normalized);
  return normalized;
}

export async function resetEverything(): Promise<void> {
  const seed = resetStoreToDefaults();
  await publishContent(seed.content);
  await publishArtworks(seed.artworks);
}

export const currentArtworks = getArtworks;

// ------------------------------------------------------------ inquiries ----

const INQUIRIES_KEY = 'xtra_portfolio_inquiries_v2';

function localInquiries(): Inquiry[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(INQUIRIES_KEY) || '[]');
    return Array.isArray(parsed) ? (parsed as Inquiry[]) : [];
  } catch {
    return [];
  }
}

export async function submitInquiry(
  payload: Omit<Inquiry, 'id' | 'createdAt'>
): Promise<void> {
  const record = { ...payload, createdAt: new Date().toISOString() };
  if (isRemote) {
    try {
      await (await fb()).createInquiry(record);
    } catch (e) {
      throw new Error(
        friendly(e).message.startsWith('Could not reach')
          ? 'Could not send your message. Please check your connection and try again, or email directly.'
          : 'Could not send your message right now. Please email directly instead.'
      );
    }
    return;
  }
  const next: Inquiry = { ...record, id: `inq-${Date.now()}` };
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify([next, ...localInquiries()]));
}

export async function fetchInquiries(): Promise<Inquiry[]> {
  if (isRemote) {
    try {
      return await (await fb()).readInquiries();
    } catch (e) {
      throw friendly(e);
    }
  }
  return localInquiries();
}

export async function deleteInquiry(id: string): Promise<void> {
  if (isRemote) {
    try {
      await (await fb()).removeInquiry(id);
    } catch (e) {
      throw friendly(e);
    }
    return;
  }
  localStorage.setItem(
    INQUIRIES_KEY,
    JSON.stringify(localInquiries().filter((i) => i.id !== id))
  );
}

// ------------------------------------------------------------------ auth ----

export type AuthState = 'loading' | 'in' | 'out';

const SESSION_KEY = 'xtra_admin_authenticated_v2';
const localAuthListeners = new Set<(s: AuthState) => void>();
const localState = (): AuthState =>
  sessionStorage.getItem(SESSION_KEY) === 'true' ? 'in' : 'out';

export const expectedPasscode = (): string =>
  import.meta.env.VITE_ADMIN_PASSCODE || 'xtra-atelier-2026';

export function watchAdminAuth(cb: (s: AuthState) => void): () => void {
  if (isRemote) {
    let unsub = () => {};
    let cancelled = false;
    cb('loading');
    fb()
      .then((m) => {
        if (cancelled) return;
        unsub = m.watchAuth((user) => cb(user ? 'in' : 'out'));
      })
      .catch(() => cb('out'));
    return () => {
      cancelled = true;
      unsub();
    };
  }
  localAuthListeners.add(cb);
  cb(localState());
  return () => {
    localAuthListeners.delete(cb);
  };
}

export async function adminSignIn(email: string, secret: string): Promise<void> {
  if (isRemote) {
    try {
      await (await fb()).signIn(email.trim(), secret);
    } catch (e) {
      throw friendly(e);
    }
    return;
  }
  if (secret.trim() !== expectedPasscode()) throw new Error('Invalid studio passcode.');
  sessionStorage.setItem(SESSION_KEY, 'true');
  localAuthListeners.forEach((l) => l('in'));
}

export async function adminSignOut(): Promise<void> {
  if (isRemote) {
    await (await fb()).logOut();
    return;
  }
  sessionStorage.removeItem(SESSION_KEY);
  localAuthListeners.forEach((l) => l('out'));
}
