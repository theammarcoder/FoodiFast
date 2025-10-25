"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemoFirebase, useCollection } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Category, FoodItem } from "@/lib/data";
import { FoodCard } from "@/components/FoodCard";
import { CategoryCard } from "@/components/CategoryCard";
import { ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { UserReview } from "@/components/UserReview";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");
  const firestore = useFirestore();

  const categoriesQuery = useMemoFirebase(() => 
    firestore ? query(collection(firestore, "categories"), limit(4)) : null, 
    [firestore]
  );
  const { data: featuredCategories, isLoading: categoriesLoading } = useCollection<Category>(categoriesQuery);
  
  const foodsQuery = useMemoFirebase(() => 
    firestore ? query(collection(firestore, "menu_items"), limit(4)) : null, 
    [firestore]
  );
  const { data: featuredFoods, isLoading: foodsLoading } = useCollection<FoodItem>(foodsQuery);


  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="Delicious food background"
            fill
            style={{ objectFit: "cover" }}
            className="brightness-50"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline drop-shadow-lg">
            Craving Something Delicious?
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Get your favorite meals delivered to your doorstep, faster than ever.
          </p>
          <Button asChild size="lg" className="mt-8 animate-pulse">
            <Link href="/menu">Order Now</Link>
          </Button>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Explore Categories</h2>
          <p className="text-center text-muted-foreground mb-8">Find the food that you love.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categoriesLoading ? (
              [...Array(4)].map((_, i) => <Skeleton key={i} className="h-56 w-full" />)
            ) : (
              featuredCategories?.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Popular Dishes</h2>
           <p className="text-center text-muted-foreground mb-8">Our customers' top picks.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {foodsLoading ? (
              [...Array(4)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)
            ) : (
              featuredFoods?.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))
            )}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/menu">
                View Full Menu <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

       {/* User Review Section */}
       <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">What Our Customers Say</h2>
          <div className="mt-8 max-w-2xl mx-auto">
            <UserReview />
          </div>
        </div>
      </section>
    </div>
  );
}
