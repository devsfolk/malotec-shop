import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";

type CategorySelectorProps = {
  categories: Category[];
  title?: string;
};

export function CategorySelector({ categories, title = "Shop by Category" }: CategorySelectorProps) {
  return (
    <section className="w-full py-6 md:py-12">
      <div className="container px-4 md:px-6">
        <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-8 font-headline">
          {title}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            return (
              <Link href={`/category/${category.slug}`} key={category.id} className="group">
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
                    <div className="p-3 text-center">
                      <h3 className="text-sm font-semibold">{category.name}</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
