import { getCategoryById, getAllCategories } from "@/lib/mock-data";
import { AdminCategoryForm } from "@/components/admin/admin-category-form";
import { notFound } from "next/navigation";

export default function EditCategoryPage({ params }: { params: { id: string } }) {
  const allCategories = getAllCategories();
  
  if (params.id === 'new') {
    return <AdminCategoryForm categories={allCategories} />;
  }

  const category = getCategoryById(params.id);

  if (!category) {
    notFound();
  }

  return <AdminCategoryForm category={category} categories={allCategories} />;
}
