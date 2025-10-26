"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PaginatedMenu } from "@/components/PaginatedMenu";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category, FoodItem } from "@/lib/data";
import { categories, foodItems as allFoodItems } from "@/lib/data";
import { useMemo } from "react";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredFoodItems = useMemo(() => {
    if (!selectedCategory) {
      return allFoodItems;
    }
    return allFoodItems.filter((item) =>
      item.categoryIds.includes(selectedCategory)
    );
  }, [selectedCategory]);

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
        {categories?.map((category: Category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? "default" : "outline"}
            >
              {category.name}
            </Button>
          ))}
      </div>

      <PaginatedMenu items={filteredFoodItems} />
    </div>
  );
}
