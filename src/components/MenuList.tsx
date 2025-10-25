"use client";

import { useMemo } from "react";
import type { FoodItem, Category } from "@/lib/data";
import { FoodCard } from "./FoodCard";
import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import { categories as allCategories } from "@/lib/data";

type MenuListProps = {
  items: FoodItem[];
  categories: Category[];
  isLoading: boolean;
};

export function MenuList({ items, categories, isLoading }: MenuListProps) {
  if (isLoading) {
    return (
      <div className="space-y-12">
        {[...Array(2)].map((_, i) => (
          <div key={i}>
            <Skeleton className="h-8 w-1/4 mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, j) => (
                <Card key={j}>
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-6 w-1/4 mt-2" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const itemsByCategory = useMemo(() => {
    const categoriesToDisplay = categories.length > 0 ? categories : allCategories;

    return categoriesToDisplay.reduce((acc, category) => {
      const categoryItems = items.filter(
        (item) => item.categoryIds.includes(category.id)
      );
      if (categoryItems.length > 0) {
        acc[category.name] = categoryItems;
      }
      return acc;
    }, {} as Record<string, FoodItem[]>);
  }, [items, categories]);

  return (
    <div>
      <div className="space-y-12">
        {Object.keys(itemsByCategory).length > 0 ? (
          Object.entries(itemsByCategory).map(([categoryName, categoryItems]) => (
            <div key={categoryName}>
              <h2 className="text-3xl font-bold mb-6">{categoryName}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {categoryItems.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <Card className="text-center py-16">
            <p className="text-xl text-muted-foreground">No items to display.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
