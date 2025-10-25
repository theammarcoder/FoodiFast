"use client";

import { useState, useMemo } from "react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import type { Category, FoodItem } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MenuList } from "@/components/MenuList";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const firestore = useFirestore();

  const categoriesQuery = useMemoFirebase(() => 
    firestore ? collection(firestore, "categories") : null,
    [firestore]
  );
  const { data: allCategories, isLoading: categoriesLoading } = useCollection<Category>(categoriesQuery);

  const foodItemsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    if (!selectedCategory) {
      return collection(firestore, "menu_items");
    }
    return query(
      collection(firestore, "menu_items"),
      where("categoryIds", "array-contains", selectedCategory)
    );
  }, [firestore, selectedCategory]);

  const { data: foodItems, isLoading: foodItemsLoading } = useCollection<FoodItem>(foodItemsQuery);

  const displayedCategories = useMemo(() => {
    if (!allCategories) return [];
    if (selectedCategory) {
      const activeCategory = allCategories.find((c) => c.id === selectedCategory);
      return activeCategory ? [activeCategory] : [];
    }
    return allCategories;
  }, [allCategories, selectedCategory]);

  const isLoading = categoriesLoading || foodItemsLoading;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Our Menu</h1>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        <Button
          onClick={() => setSelectedCategory(null)}
          variant={selectedCategory === null ? "default" : "outline"}
        >
          All
        </Button>
        {allCategories?.map((category: Category) => (
          <Button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            variant={selectedCategory === category.id ? "default" : "outline"}
          >
            {category.name}
          </Button>
        ))}
      </div>

      <MenuList items={foodItems ?? []} categories={displayedCategories} isLoading={isLoading} />
    </div>
  );
}
