
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { useAuth } from "..";

/**
 * A hook that provides the current authenticated user.
 *
 * This hook listens for changes in the authentication state and returns
 * the current user. It returns `null` if the user is not authenticated,
 * and `undefined` while the authentication state is being determined.
 *
 * @returns The current user, `null`, or `undefined`.
 */
export const useUser = () => {
  const auth = useAuth();
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    if (!auth) {
      setUser(undefined);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, [auth]);

  return user;
};
