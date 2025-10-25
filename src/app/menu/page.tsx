"use client";

import { useState, useMemo } from "react";
import { useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { useFirestore } from "@/firebase/provider";
import type { Category, FoodItem } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MenuList } from "@/components/MenuList";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const firestore = useFirestore();

  const categoriesQuery = useMemoFirebase(() => collection(firestore, "categories"), [firestore]);
  const { data: categories, isLoading: categoriesLoading } = useCollection<Category>(categoriesQuery);

  const foodItemsQuery = useMemoFirebase(() => {
    if (selectedCategory) {
      // Note: The 'in' operator is limited to 10 items in the array.
      // For more items, a different data model/query strategy would be needed.
      return query(collection(firestore, "menu_items"), where("categoryIds", "array-contains", selectedCategory));
    }
    return collection(firestore, "menu_items");
  }, [firestore, selectedCategory]);

  const { data: foodItems, isLoading: itemsLoading } = useCollection<FoodItem>(foodItemsQuery);

  const displayedCategories = useMemo(() => {
    if (!categories) return [];
    if (selectedCategory) {
      // Find the category object that matches the selected category ID
      const activeCategory = categories.find(c => c.id === selectedCategory);
      return activeCategory ? [activeCategory] : [];
    }
    return categories;
  }, [categories, selectedCategory]);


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
        {categories && categories.map((category: Category) => (
          <Button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            variant={selectedCategory === category.id ? "default" : "outline"}
          >
            {category.name}
          </Button>
        ))}
      </div>

      <MenuList items={foodItems || []} categories={displayedCategories || []} isLoading={categoriesLoading || itemsLoading} />
    </div>
  );
}
