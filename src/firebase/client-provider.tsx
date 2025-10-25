
"use client";

import { initializeFirebase } from ".";
import { FirebaseProvider } from "./provider";

// COMPOSITION: Ensures that Firebase is only initialized once on the client.
// All children of this provider will have access to the same Firebase instance.
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FirebaseProvider {...initializeFirebase()}>{children}</FirebaseProvider>;
}
