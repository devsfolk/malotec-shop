import type { Category, Product } from '@/lib/types';

export const categories: Category[] = [
  { id: '1', name: 'Mobiles', slug: 'mobiles', imageId: 'cat-mobiles', parentId: null },
  { id: '2', name: 'Earbuds', slug: 'earbuds', imageId: 'cat-earbuds', parentId: null },
  { id: '3', name: 'Smartwatches', slug: 'smartwatches', imageId: 'cat-smartwatches', parentId: null },
  { id: '4', name: 'Power Banks', slug: 'power-banks', imageId: 'cat-powerbanks', parentId: null },
  { id: '5', name: 'Phone Chargers', slug: 'phone-chargers', imageId: 'cat-chargers', parentId: null },
  { id: '6', name: 'Mobile Accessories', slug: 'mobile-accessories', imageId: 'cat-accessories', parentId: null },
  { id: '7', name: 'Tablets', slug: 'tablets', imageId: 'cat-tablets', parentId: null },
  { id: '8', name: 'Laptops', slug: 'laptops', imageId: 'cat-laptops', parentId: null },
  { id: '9', name: 'Trimmers & Shavers', slug: 'trimmers-shavers', imageId: 'cat-trimmers', parentId: null },
  { id: '10', name: 'Bluetooth Speakers', slug: 'bluetooth-speakers', imageId: 'cat-speakers', parentId: null },
  { id: '11', name: 'Printers', slug: 'printers', imageId: 'cat-printers', parentId: null },
  
  // Subcategories for Mobiles
  { id: '101', name: 'iPhone', slug: 'iphones', imageId: 'subcat-iphone', parentId: '1' },
  { id: '102', name: 'Samsung', slug: 'samsung', imageId: 'subcat-samsung', parentId: '1' },
  { id: '103', name: 'Xiaomi', slug: 'xiaomi', imageId: 'subcat-xiaomi', parentId: '1' },
];

export const products: Product[] = [
  { id: 'prod-1', name: 'iPhone 15 Pro', slug: 'iphone-15-pro', description: 'The ultimate iPhone.', price: 350000, imageId: 'prod-iphone-15', categoryId: '101' },
  { id: 'prod-2', name: 'Samsung Galaxy S23 Ultra', slug: 'samsung-galaxy-s23-ultra', description: 'Experience the epic in everyday life.', price: 320000, imageId: 'prod-samsung-s23', categoryId: '102' },
  { id: 'prod-3', name: 'Pixel Buds Pro', slug: 'pixel-buds-pro', description: 'Wireless earbuds with premium sound.', price: 45000, imageId: 'prod-pixel-buds', categoryId: '2' },
  { id: 'prod-4', name: 'Apple Watch Series 9', slug: 'apple-watch-series-9', description: 'Smarter. Brighter. Mightier.', price: 120000, imageId: 'prod-apple-watch', categoryId: '3' },
  { id: 'prod-5', name: 'Anker PowerCore 20K', slug: 'anker-powercore-20k', description: 'High-capacity portable charger.', price: 15000, imageId: 'prod-anker-powerbank', categoryId: '4' },
  { id: 'prod-6', name: 'MacBook Air M2', slug: 'macbook-air-m2', description: 'Impressively big screen. Impossibly thin design.', price: 280000, imageId: 'prod-macbook-air', categoryId: '8' },
  { id: 'prod-7', name: 'iPhone 14', slug: 'iphone-14', description: 'A total powerhouse.', price: 280000, imageId: 'prod-iphone-15', categoryId: '101' },
  { id: 'prod-8', name: 'Samsung Galaxy A54', slug: 'samsung-galaxy-a54', description: 'Awesome is for everyone.', price: 110000, imageId: 'prod-samsung-s23', categoryId: '102' },
  { id: 'prod-9', name: 'Xiaomi Redmi Note 12', slug: 'xiaomi-redmi-note-12', description: 'Vivid AMOLED display, smooth performance.', price: 45000, imageId: 'prod-xiaomi-note-12', categoryId: '103' },
];

// Helper functions to query mock data
export const getCategories = (parentId: string | null = null) => {
  return categories.filter(c => c.parentId === parentId);
};

export const getCategoryById = (id: string) => {
    return categories.find(c => c.id === id);
}

export const getCategoryBySlug = (slug: string) => {
  return categories.find(c => c.slug === slug);
};

export const getProductsByCategory = (categoryId: string) => {
  const allCategories = [categoryId, ...categories.filter(c => c.parentId === categoryId).map(c => c.id)];
  return products.filter(p => allCategories.includes(p.categoryId));
};

export const getProductBySlug = (slug: string) => {
  return products.find(p => p.slug === slug);
};

export const getProductById = (id: string) => {
    return products.find(p => p.id === id);
}

export const getAllProducts = () => {
  return products;
}

export const getAllCategories = () => {
    return categories;
}

export const getImage = (id: string) => {
    // This is a new function since placeholder-images.ts is not used anymore.
    const { placeholderImages } = require('./placeholder-images.json');
    return placeholderImages.find((img: any) => img.id === id);
}
