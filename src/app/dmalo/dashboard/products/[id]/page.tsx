import { getProductById, getAllCategories } from "@/lib/mock-data";
import { AdminProductForm } from "@/components/admin/admin-product-form";
import { notFound } from "next/navigation";

export default function EditProductPage({ params }: { params: { id: string } }) {
  if (params.id === 'new') {
    return <AdminProductForm categories={getAllCategories()} />;
  }

  const product = getProductById(params.id);
  const categories = getAllCategories();

  if (!product) {
    notFound();
  }

  return <AdminProductForm product={product} categories={categories} />;
}
