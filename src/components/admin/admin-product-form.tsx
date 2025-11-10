'use client';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Product, Category } from "@/lib/types";
import { saveProduct } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { BackButton } from "../back-button";
import { placeholderImages } from "@/lib/placeholder-images.json";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  price: z.coerce.number().min(1, "Price is required."),
  categoryId: z.string().min(1, "Category is required."),
  imageId: z.string().min(1, "Image is required."),
});

type AdminProductFormProps = {
    product?: Product;
    categories: Category[];
}

export function AdminProductForm({ product, categories }: AdminProductFormProps) {
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          name: product?.name || "",
          description: product?.description || "",
          price: product?.price || 0,
          categoryId: product?.categoryId || "",
          imageId: product?.imageId || "",
        },
    });

    const isSubmitting = form.formState.isSubmitting;
    const pageTitle = product ? "Edit Product" : "Add New Product";
    const pageDescription = product ? "Update the details of this product." : "Fill in the details for the new product.";
    const buttonText = product ? "Save Changes" : "Create Product";

    return (
        <>
        <BackButton />
        <Card>
            <CardHeader>
                <CardTitle>{pageTitle}</CardTitle>
                <CardDescription>{pageDescription}</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form action={async (formData) => {
                        try {
                            if (product) {
                                formData.append('id', product.id);
                            }
                            await saveProduct(formData);
                            toast({
                                title: `Product ${product ? 'Updated' : 'Created'}`,
                                description: `The product has been successfully ${product ? 'updated' : 'created'}.`,
                            });
                        } catch (e) {
                             toast({
                                variant: 'destructive',
                                title: `Failed to ${product ? 'update' : 'create'} product`,
                                description: "An error occurred.",
                            });
                        }
                    }} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Product Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. iPhone 15 Pro" {...field} disabled={isSubmitting}/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="A short description of the product." {...field} disabled={isSubmitting}/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price (Rs)</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g. 350000" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="categoryId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem key={category.id} value={category.id}>
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="imageId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select an image" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {placeholderImages.map((image) => (
                                                <SelectItem key={image.id} value={image.id}>
                                                    {image.description}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Saving..." : buttonText}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
        </>
    );
}
