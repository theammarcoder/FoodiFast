import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Utensils, Zap, Smile } from "lucide-react";

const teamMembers = [
  { name: "Alice Johnson", role: "CEO & Founder", imageId: "about-team" },
  { name: "Bob Williams", role: "Head Chef", imageId: "about-team" },
  { name: "Charlie Brown", role: "Lead Developer", imageId: "about-team" },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold">About FoodieFast</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We believe that good food is the foundation of genuine happiness. Our mission is to bring you delicious, high-quality meals from the best local chefs, delivered right to your door with speed and care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 my-16 text-center">
          <Card>
            <CardHeader className="items-center">
              <Utensils className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Quality Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">We partner with top-rated local restaurants that use the freshest ingredients.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="items-center">
              <Zap className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Fast Delivery</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Our delivery network is optimized for speed, ensuring your food arrives hot and fresh.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="items-center">
              <Smile className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Happy Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">We're committed to providing an exceptional experience from order to delivery.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold">Meet Our Team</h2>
          <p className="mt-2 text-muted-foreground">The people behind the plates.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8">
            {teamMembers.map((member, index) => {
              const image = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
                <Card key={index} className="text-center">
                  <CardContent className="flex flex-col items-center p-6">
                    <Avatar className="w-32 h-32 mb-4">
                      {image && <AvatarImage src={`${image.imageUrl.slice(0, -8)}${300 + index}/${300 + index}`} alt={member.name} data-ai-hint={image.imageHint} />}
                      <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-primary">{member.role}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
