'use client';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Category } from "@/lib/types";
import { saveCategory } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { BackButton } from "../back-button";
import { placeholderImages } from "@/lib/placeholder-images.json";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  parentId: z.string().optional(),
  imageId: z.string().min(1, "Image is required."),
});

type AdminCategoryFormProps = {
    category?: Category;
    categories: Category[];
}

export function AdminCategoryForm({ category, categories }: AdminCategoryFormProps) {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          name: category?.name || "",
          parentId: category?.parentId || undefined,
          imageId: category?.imageId || "",
        },
    });

    const isSubmitting = form.formState.isSubmitting;
    const pageTitle = category ? "Edit Category" : "Add New Category";
    const pageDescription = category ? "Update the details of this category." : "Fill in the details for the new category.";
    const buttonText = category ? "Save Changes" : "Create Category";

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
                            if (category) {
                                formData.append('id', category.id);
                            }
                            await saveCategory(formData);
                            toast({
                                title: `Category ${category ? 'Updated' : 'Created'}`,
                                description: `The category has been successfully ${category ? 'updated' : 'created'}.`,
                            });
                        } catch (e) {
                             toast({
                                variant: 'destructive',
                                title: `Failed to ${category ? 'update' : 'create'} category`,
                                description: "An error occurred.",
                            });
                        }
                    }} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. iPhones" {...field} disabled={isSubmitting}/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="parentId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Parent Category (Optional)</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a parent category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="null">None (Main Category)</SelectItem>
                                            {categories
                                                .filter(c => c.id !== category?.id && !c.parentId) // prevent self-parenting and deep nesting
                                                .map((cat) => (
                                                    <SelectItem key={cat.id} value={cat.id}>
                                                        {cat.name}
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
