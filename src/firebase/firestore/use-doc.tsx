
"use client";

import { useState, useEffect } from "react";
import { onSnapshot, doc, DocumentData } from "firebase/firestore";
import { useFirestore } from "..";

/**
 * A hook that provides real-time updates for a Firestore document.
 *
 * This hook subscribes to a document and returns its data. It automatically
 * updates the component when the document changes.
 *
 * @param path The path to the document.
 * @returns The document data, or `undefined` while loading.
 */
export const useDoc = <T extends DocumentData>(path: string) => {
  const firestore = useFirestore();
  const [data, setData] = useState<T | undefined>(undefined);

  useEffect(() => {
    if (!firestore) return;
    const docRef = doc(firestore, path);
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      const docData = snapshot.data() as T;
      setData(docData);
    });
    return () => unsubscribe();
  }, [firestore, path]);

  return data;
};
