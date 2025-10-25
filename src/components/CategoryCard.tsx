import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type CategoryCardProps = {
  category: Category;
};

export function CategoryCard({ category }: CategoryCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === category.imageId);

  return (
    <Link href={`/menu?category=${category.name}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardContent className="p-0 flex flex-col items-center justify-center">
          {placeholder && (
            <div className="relative w-full h-40">
              <Image
                src={placeholder.imageUrl}
                alt={category.name}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={placeholder.imageHint}
                className="transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          )}
          <CardHeader>
            <CardTitle className="text-center font-headline text-xl">{category.name}</CardTitle>
          </CardHeader>
        </CardContent>
      </Card>
    </Link>
  );
}
