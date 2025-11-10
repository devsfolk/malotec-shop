import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllProducts } from "@/lib/mock-data";
import { AdminProductList } from "@/components/admin/admin-product-list";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

export default function AdminProductsPage() {
    const products = getAllProducts();
    
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Products</CardTitle>
                <CardDescription>
                Manage your products here. Add, edit, or remove them.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dmalo/dashboard/products/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Product
                </Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <AdminProductList products={products} />
      </CardContent>
    </Card>
  );
}
