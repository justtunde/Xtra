/**
 * Firebase wiring. This file is only ever loaded through a dynamic import from
 * `backend.ts`, and only when the VITE_FIREBASE_* variables are set, so the
 * Firebase SDK never ships to visitors of a site without it configured.
 */
import { FirebaseApp, initializeApp } from 'firebase/app';
import {
  User,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { Artwork, Inquiry } from '../types/portfolio';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let app: FirebaseApp | null = null;
const getApp = () => (app ??= initializeApp(config));
const db = () => getFirestore(getApp());
const auth = () => getAuth(getApp());

const CONTENT_REF = () => doc(db(), 'site', 'content');
const ARTWORKS_REF = () => doc(db(), 'site', 'artworks');

/** Firestore rejects `undefined`; a JSON round-trip guarantees clean data. */
const clean = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

export function watchContent(cb: (data: unknown | null) => void, onError: (e: unknown) => void) {
  return onSnapshot(
    CONTENT_REF(),
    (snap) => cb(snap.exists() ? snap.data().data ?? null : null),
    onError
  );
}

export function watchArtworks(cb: (items: Artwork[] | null) => void, onError: (e: unknown) => void) {
  return onSnapshot(
    ARTWORKS_REF(),
    (snap) => cb(snap.exists() ? ((snap.data().items as Artwork[]) ?? null) : null),
    onError
  );
}

export async function writeContent(data: unknown) {
  await setDoc(CONTENT_REF(), { data: clean(data), updatedAt: serverTimestamp() });
}

export async function writeArtworks(items: Artwork[]) {
  await setDoc(ARTWORKS_REF(), { items: clean(items), updatedAt: serverTimestamp() });
}

export async function createInquiry(i: Omit<Inquiry, 'id'>) {
  await addDoc(collection(db(), 'inquiries'), {
    name: i.name,
    email: i.email,
    projectType: i.projectType,
    message: i.message,
    createdAt: i.createdAt,
  });
}

export async function readInquiries(): Promise<Inquiry[]> {
  const snap = await getDocs(query(collection(db(), 'inquiries'), orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => ({ ...(d.data() as Omit<Inquiry, 'id'>), id: d.id }));
}

export async function removeInquiry(id: string) {
  await deleteDoc(doc(db(), 'inquiries', id));
}

export const signIn = (email: string, password: string) =>
  signInWithEmailAndPassword(auth(), email, password);
export const logOut = () => signOut(auth());
export const watchAuth = (cb: (user: User | null) => void) => onAuthStateChanged(auth(), cb);
