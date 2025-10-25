"use client";

import type { FoodItem, Category } from "@/lib/data";
import { FoodCard } from "./FoodCard";
import { Card } from "./ui/card";

type MenuListProps = {
  items: FoodItem[];
  categories: Category[];
};

export function MenuList({ items, categories }: MenuListProps) {
  // Group items by category
  const itemsByCategory = categories.reduce((acc, category) => {
    const categoryItems = items.filter(
      (item) => item.category === category.name
    );
    if (categoryItems.length > 0) {
      acc[category.name] = categoryItems;
    }
    return acc;
  }, {} as Record<string, FoodItem[]>);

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
