import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type CategorySelectorProps = {
  categories: Category[];
  title?: string;
  onSelectCategory?: (category: Category | null) => void;
  selectedCategory?: Category | null;
};

export function CategorySelector({
  categories,
  title = "Shop by Category",
  onSelectCategory,
  selectedCategory,
}: CategorySelectorProps) {
  const isInteractive = !!onSelectCategory;

  const renderCategoryCard = (category: Category) => (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="aspect-square relative">
          {category.imageUrl && (
            <Image
              src={category.imageUrl}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={category.imageHint}
            />
          )}
        </div>
        <div className="p-2 text-center">
          <h3 className="text-xs font-semibold">{category.name}</h3>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section className="w-full pt-6 pb-2 md:pt-12 md:pb-4">
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold tracking-tighter text-left font-headline">
            {title}
            </h2>
            {isInteractive && (
                 <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onSelectCategory(null)}
                    className={cn(!selectedCategory && "bg-accent")}
                >
                    View All
                </Button>
            )}
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {categories.map((category) => (
              <CarouselItem
                key={category.id}
                className="basis-1/4 sm:basis-1/5 md:basis-1/6 lg:basis-1/8"
              >
                {isInteractive ? (
                   <button 
                     onClick={() => onSelectCategory(category)} 
                     className={cn(
                       "group w-full text-left",
                       selectedCategory?.id === category.id && "ring-2 ring-primary rounded-lg"
                     )}
                   >
                     {renderCategoryCard(category)}
                   </button>
                ) : (
                    <Link href={`/category/${category.slug}`} className="group">
                        {renderCategoryCard(category)}
                    </Link>
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
