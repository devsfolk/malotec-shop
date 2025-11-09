import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./add-to-cart-button";
import { getImage } from "@/lib/mock-data";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const imageData = getImage(product.imageId);

  return (
    <Link href={`/product/${product.slug}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        <CardContent className="p-0">
          <div className="aspect-square relative overflow-hidden">
            {imageData && (
                <Image
                src={imageData.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={imageData.imageHint}
                />
            )}
          </div>
        </CardContent>
        <div className="p-4 flex flex-col flex-grow">
          <CardTitle className="text-base font-semibold mb-1 leading-tight tracking-normal">
            {product.name}
          </CardTitle>
          <p className="text-lg font-bold text-primary mt-auto">
            Rs {product.price.toLocaleString()}
          </p>
        </div>
        <CardFooter className="p-4 pt-0">
          <AddToCartButton product={product} variant="secondary" />
        </CardFooter>
      </Card>
    </Link>
  );
}
