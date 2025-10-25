"use client";

import { useState } from "react";
import { foodItems, categories } from "@/lib/data";
import type { Category } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MenuList } from "@/components/MenuList";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredItems = selectedCategory
    ? foodItems.filter((item) => item.category === selectedCategory)
    : foodItems;

  const displayedCategories = selectedCategory
    ? categories.filter(c => c.name === selectedCategory)
    : categories;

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
        {categories.map((category: Category) => (
          <Button
            key={category.id}
            onClick={() => setSelectedCategory(category.name)}
            variant={selectedCategory === category.name ? "default" : "outline"}
          >
            {category.name}
          </Button>
        ))}
      </div>

      <MenuList items={filteredItems} categories={displayedCategories} />
    </div>
  );
}
