
"use client";

import React, { createContext, useContext } from "react";
import { FirebaseApp } from "firebase/app";
import { Auth } from "firebase/auth";
import { Firestore } from "firebase/firestore";

// The context for the Firebase app instance.
const FirebaseAppContext = createContext<FirebaseApp | undefined>(undefined);
// The context for the Firebase Auth instance.
const AuthContext = createContext<Auth | undefined>(undefined);
// The context for the Firebase Firestore instance.
const FirestoreContext = createContext<Firestore | undefined>(undefined);

// Props for the FirebaseProvider component.
type FirebaseProviderProps = {
  children: React.ReactNode;
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

/**
 * Provides the Firebase app, Auth, and Firestore instances to its children.
 *
 * This provider should be used at the root of the component tree to ensure
 * that all components have access to the Firebase services.
 */
export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({
  children,
  firebaseApp,
  auth,
  firestore,
}) => {
  return (
    <FirebaseAppContext.Provider value={firebaseApp}>
      <AuthContext.Provider value={auth}>
        <FirestoreContext.Provider value={firestore}>
          {children}
        </FirestoreContext.Provider>
      </AuthContext.Provider>
    </FirebaseAppContext.Provider>
  );
};

// Hook to access the Firebase app instance.
export const useFirebaseApp = () => useContext(FirebaseAppContext);
// Hook to access the Firebase Auth instance.
export const useAuth = () => useContext(AuthContext);
// Hook to access the Firebase Firestore instance.
export const useFirestore = () => useContext(FirestoreContext);
