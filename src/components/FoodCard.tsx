"use client";

import Image from "next/image";
import type { FoodItem } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/CartProvider";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

type FoodCardProps = {
  item: FoodItem;
};

export function FoodCard({ item }: FoodCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const placeholder = PlaceHolderImages.find(p => p.id === item.imageId);

  const handleAddToCart = () => {
    addToCart(item);
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {placeholder && (
        <div className="relative w-full h-48">
          <Image
            src={placeholder.imageUrl}
            alt={item.name}
            fill
            style={{ objectFit: 'cover' }}
            data-ai-hint={placeholder.imageHint}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
        <CardDescription className="text-sm h-10 overflow-hidden">{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-lg font-bold text-primary">${item.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter>
        <Button onClick={handleAddToCart} className="w-full" aria-label={`Add ${item.name} to cart`}>
          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
