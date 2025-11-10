import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { categories as allCategories } from "@/lib/mock-data";
import { AdminCategoryList } from "@/components/admin/admin-category-list";
import Link from "next/link";
import { PlusCircle } from "lucide-react";


export default function AdminCategoriesPage() {

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Categories</CardTitle>
                <CardDescription>
                Manage your categories and subcategories.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dmalo/dashboard/categories/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Category
                </Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <AdminCategoryList categories={allCategories} />
      </CardContent>
    </Card>
  );
}
