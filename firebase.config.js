import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp, getApps, getApp } from 'firebase/app';
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCkU7xvnbVwObDlkptHEjFCdauPX2tWsiA",
  authDomain: "nury-be641.firebaseapp.com",
  projectId: "nury-be641",
  storageBucket: "nury-be641.firebasestorage.app",
  messagingSenderId: "23064626170",
  appId: "1:23064626170:web:0196db3ebad0fbd8d09a43",
  measurementId: "G-8CB0KJFHXP"
};

// 1. Initialize App (Singleton)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// 2. Initialize Auth with Persistence
// We use initializeAuth directly to ensure registration occurs before any other imports access it.
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

// 3. Initialize other services
// Use initializeFirestore with experimentalForceLongPolling prevents connection issues on Android
import { initializeFirestore } from 'firebase/firestore';
export const db = initializeFirestore(app, { experimentalForceLongPolling: true });
export const storage = getStorage(app);
export { app };