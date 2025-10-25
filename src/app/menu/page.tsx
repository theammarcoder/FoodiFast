"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";
import { FoodCard } from "@/components/FoodCard";
import { Button } from "@/components/ui/button";
import { foodItems, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function MenuPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") {
      return foodItems;
    }
    return foodItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Our Menu</h1>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        <Button
          variant={selectedCategory === "All" ? "default" : "outline"}
          onClick={() => setSelectedCategory("All")}
          className={cn("transition-all", selectedCategory === "All" && "bg-primary text-primary-foreground")}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.name ? "default" : "outline"}
            onClick={() => setSelectedCategory(category.name)}
            className={cn("transition-all", selectedCategory === category.name && "bg-primary text-primary-foreground")}
          >
            {category.name}
          </Button>
        ))}
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">No items found in this category.</p>
        </div>
      )}
    </div>
  );
}
