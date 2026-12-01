/**
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

function cleanEnv(val: string | undefined, fallback: string): string {
  if (!val) return fallback;
  const trimmed = val.trim().replace(/^["']|["']$/g, "");
  // Guard against accidentally pasting a multi-line config block into one secret
  if (!trimmed || trimmed.includes("\n") || trimmed.includes("{")) {
    return fallback;
  }
  return trimmed;
}

const firebaseConfig = {
  apiKey: cleanEnv(
    import.meta.env.VITE_FIREBASE_API_KEY,
    "AIzaSyAxeBWkBz0VjOABuSCS5IOwSMSXOOfjKk8"
  ),
  authDomain: cleanEnv(
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    "kumbasaram-5c703.firebaseapp.com"
  ),
  projectId: cleanEnv(
    import.meta.env.VITE_FIREBASE_PROJECT_ID,
    "kumbasaram-5c703"
  ),
  storageBucket: cleanEnv(
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    "kumbasaram-5c703.firebasestorage.app"
  ),
  messagingSenderId: cleanEnv(
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    "934751166759"
  ),
  appId: cleanEnv(
    import.meta.env.VITE_FIREBASE_APP_ID,
    "1:934751166759:web:1d155a7972eb3b97d58902"
  ),
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;

function ensureApp() {
  return getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
}

export function getDb(): Firestore | null {
  if (!isFirebaseConfigured) return null;
  if (!dbInstance) {
    dbInstance = getFirestore(ensureApp());
  }
  return dbInstance;
}

export function getFirebaseAuth(): Auth | null {
  if (!isFirebaseConfigured) return null;
  if (!authInstance) {
    authInstance = getAuth(ensureApp());
  }
  return authInstance;
}
