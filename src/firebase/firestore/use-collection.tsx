
"use client";

import { useState, useEffect } from "react";
import {
  onSnapshot,
  collection,
  query,
  where,
  Query,
  DocumentData,
  QueryConstraint,
} from "firebase/firestore";
import { useFirestore } from "..";

/**
 * A hook that provides real-time updates for a Firestore collection.
 *
 * This hook subscribes to a collection and returns the documents in it.
 * It automatically updates the component when the collection changes.
 *
 * @param path The path to the collection.
 * @param constraints Optional query constraints to filter the collection.
 * @returns The documents in the collection, or `undefined` while loading.
 */
export const useCollection = <T extends DocumentData>(
  path: string,
  ...constraints: QueryConstraint[]
) => {
  const firestore = useFirestore();
  const [data, setData] = useState<T[] | undefined>(undefined);

  useEffect(() => {
    if (!firestore) return;
    const collectionRef = collection(firestore, path);
    const q = query(collectionRef, ...constraints);
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      })) as T[];
      setData(docs);
    });
    return () => unsubscribe();
  }, [firestore, path, ...constraints]);

  return data;
};
