import { notFound } from "next/navigation";
import { getCategoryBySlug, getCategories, getProductsByCategory } from "@/lib/mock-data";
import { CategorySelector } from "@/components/category-selector";
import { ProductGrid } from "@/components/product-grid";

type CategoryPageProps = {
  params: {
    categorySlug: string;
  };
};

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.categorySlug);

  if (!category) {
    notFound();
  }

  const subCategories = getCategories(category.id);

  if (subCategories.length > 0) {
    return (
      <CategorySelector
        categories={subCategories}
        title={`Shop by Brand in ${category.name}`}
      />
    );
  }

  const products = getProductsByCategory(category.id);

  return (
    <div className="container px-4 md:px-6 py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-8 font-headline">
        {category.name}
      </h1>
      <ProductGrid products={products} />
    </div>
  );
}

// Optional: Pre-render pages for better performance
// export async function generateStaticParams() {
//   const allCategories = require('@/lib/mock-data').categories;
//   return allCategories.map((cat: any) => ({
//     categorySlug: cat.slug,
//   }));
// }
