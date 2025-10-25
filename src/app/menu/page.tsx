"use client";

import { foodItems, categories } from "@/lib/data";
import { MenuList } from "@/components/MenuList";

export default function MenuPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Our Menu</h1>
      <MenuList items={foodItems} categories={categories} />
    </div>
  );
}
