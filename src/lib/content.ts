import { DEFAULT_CONTENT } from '../data/defaultContent';
import { SiteContent } from '../types/content';

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Lays saved values over defaults. Anything missing or of the wrong type falls
 * back to the default, so older saved content never breaks a newer build.
 * Arrays are taken whole from the saved value (that is how lists are edited).
 */
export function mergeWithDefaults<T>(defaults: T, saved: unknown): T {
  if (Array.isArray(defaults)) {
    if (!Array.isArray(saved)) return defaults;
    const sample = defaults[0];
    if (isObject(sample)) {
      return saved
        .filter(isObject)
        .map((item) => mergeWithDefaults(sample, item)) as unknown as T;
    }
    return saved.filter((v) => typeof v === typeof sample || sample === undefined) as unknown as T;
  }
  if (isObject(defaults)) {
    const out: Json = {};
    const src = isObject(saved) ? saved : {};
    for (const key of Object.keys(defaults)) {
      out[key] = mergeWithDefaults((defaults as Json)[key], src[key]);
    }
    return out as T;
  }
  return (typeof saved === typeof defaults ? saved : defaults) as T;
}

export function normalizeContent(saved: unknown): SiteContent {
  return mergeWithDefaults(DEFAULT_CONTENT, saved);
}

export const cloneContent = (c: SiteContent): SiteContent =>
  JSON.parse(JSON.stringify(c)) as SiteContent;

export const pad2 = (n: number) => String(n).padStart(2, '0');

export interface EmphWord {
  word: string;
  emph: boolean;
}

/** `Have an *editorial* spread` → words flagged as emphasised. */
export function parseEmphasis(text: string): EmphWord[] {
  return text
    .split('*')
    .flatMap((segment, i) =>
      segment
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, emph: i % 2 === 1 }))
    );
}

export const instagramUrl = (handle: string) =>
  `https://instagram.com/${handle.trim().replace(/^@/, '')}`;

export const whatsappUrl = (number: string) =>
  `https://wa.me/${number.replace(/[^\d]/g, '')}`;

export const mailtoUrl = (email: string) => `mailto:${email.trim()}`;

/** Normalise a social/website URL typed by hand. */
export function safeUrl(url: string): string {
  const u = url.trim();
  if (!u) return '';
  if (/^(https?:|mailto:)/i.test(u)) return u;
  return `https://${u}`;
}
