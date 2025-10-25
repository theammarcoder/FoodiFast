import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/lib/data";

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">All Categories</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Browse through our wide range of food categories. Click on any category to see the delicious options available.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
