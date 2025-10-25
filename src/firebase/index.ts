
import { initializeApp, getApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { firebaseConfig } from "./config";
import { useUser } from "./auth/use-user";
import { useCollection } from "./firestore/use-collection";
import { useDoc } from "./firestore/use-doc";
import {
  FirebaseProvider,
  FirebaseClientProvider,
  useFirebaseApp,
  useFirestore,
  useAuth,
} from "./provider";

// The initialized Firebase app instance.
let firebaseApp: FirebaseApp;
// The initialized Firebase Auth instance.
let auth: Auth;
// The initialized Firebase Firestore instance.
let firestore: Firestore;

/**
 * Initializes the Firebase app and services, and returns them.
 *
 * This function is idempotent. If the app has already been initialized,
 * it will return the existing instances.
 *
 * @returns An object containing the initialized Firebase app, Auth, and Firestore instances.
 */
export function initializeFirebase() {
  if (getApps().length === 0) {
    // If no apps are initialized, initialize a new one.
    firebaseApp = initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
  } else {
    // If an app is already initialized, use the existing one.
    firebaseApp = getApp();
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
  }

  return {
    firebaseApp,
    auth,
    firestore,
  };
}

// Re-export the providers and hooks for easy access.
export {
  FirebaseProvider,
  FirebaseClientProvider,
  useFirebaseApp,
  useFirestore,
  useAuth,
  useUser,
  useCollection,
  useDoc,
};
