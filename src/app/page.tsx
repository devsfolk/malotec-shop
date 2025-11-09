import { HeroSlider } from "@/components/hero-slider";
import { CategorySelector } from "@/components/category-selector";
import { ProductGrid } from "@/components/product-grid";
import { getAllProducts, getCategories } from "@/lib/mock-data";

export default function HomePage() {
  const topLevelCategories = getCategories();
  const allProducts = getAllProducts();

  return (
    <div className="flex flex-col">
      <HeroSlider />
      <CategorySelector categories={topLevelCategories} />
      <section className="w-full py-6 md:py-12">
        <div className="container px-4 md:px-6">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-8 font-headline">
            All Products
          </h2>
          <ProductGrid products={allProducts} />
        </div>
      </section>
    </div>
  );
}
