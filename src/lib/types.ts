export type Category = {
  id: string;
  name: string;
  slug: string;
  imageId: string;
  parentId?: string | null;
};

export type Product = {
  id: string;
  name:string;
  slug: string;
  description: string;
  price: number;
  imageId: string;
  categoryId: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
