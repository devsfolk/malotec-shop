import type { Category, Product } from '@/lib/types';
import { placeholderImages } from './placeholder-images.json';

const getImageData = (id: string) => placeholderImages.find((img: any) => img.id === id);

export const categories: Category[] = [
  { id: '1', name: 'Mobiles', slug: 'mobiles', imageUrl: getImageData('cat-mobiles')?.imageUrl || '', imageHint: getImageData('cat-mobiles')?.imageHint, parentId: null },
  { id: '2', name: 'Earbuds', slug: 'earbuds', imageUrl: getImageData('cat-earbuds')?.imageUrl || '', imageHint: getImageData('cat-earbuds')?.imageHint, parentId: null },
  { id: '3', name: 'Smartwatches', slug: 'smartwatches', imageUrl: getImageData('cat-smartwatches')?.imageUrl || '', imageHint: getImageData('cat-smartwatches')?.imageHint, parentId: null },
  { id: '4', name: 'Power Banks', slug: 'power-banks', imageUrl: getImageData('cat-powerbanks')?.imageUrl || '', imageHint: getImageData('cat-powerbanks')?.imageHint, parentId: null },
  { id: '5', name: 'Phone Chargers', slug: 'phone-chargers', imageUrl: getImageData('cat-chargers')?.imageUrl || '', imageHint: getImageData('cat-chargers')?.imageHint, parentId: null },
  { id: '6', name: 'Mobile Accessories', slug: 'mobile-accessories', imageUrl: getImageData('cat-accessories')?.imageUrl || '', imageHint: getImageData('cat-accessories')?.imageHint, parentId: null },
  { id: '7', name: 'Tablets', slug: 'tablets', imageUrl: getImageData('cat-tablets')?.imageUrl || '', imageHint: getImageData('cat-tablets')?.imageHint, parentId: null },
  { id: '8', name: 'Laptops', slug: 'laptops', imageUrl: getImageData('cat-laptops')?.imageUrl || '', imageHint: getImageData('cat-laptops')?.imageHint, parentId: null },
  { id: '9', name: 'Trimmers & Shavers', slug: 'trimmers-shavers', imageUrl: getImageData('cat-trimmers')?.imageUrl || '', imageHint: getImageData('cat-trimmers')?.imageHint, parentId: null },
  { id: '10', name: 'Bluetooth Speakers', slug: 'bluetooth-speakers', imageUrl: getImageData('cat-speakers')?.imageUrl || '', imageHint: getImageData('cat-speakers')?.imageHint, parentId: null },
  { id: '11', name: 'Printers', slug: 'printers', imageUrl: getImageData('cat-printers')?.imageUrl || '', imageHint: getImageData('cat-printers')?.imageHint, parentId: null },
  
  // Subcategories for Mobiles
  { id: '101', name: 'iPhone', slug: 'iphones', imageUrl: getImageData('subcat-iphone')?.imageUrl || '', imageHint: getImageData('subcat-iphone')?.imageHint, parentId: '1' },
  { id: '102', name: 'Samsung', slug: 'samsung', imageUrl: getImageData('subcat-samsung')?.imageUrl || '', imageHint: getImageData('subcat-samsung')?.imageHint, parentId: '1' },
  { id: '103', name: 'Xiaomi', slug: 'xiaomi', imageUrl: getImageData('subcat-xiaomi')?.imageUrl || '', imageHint: getImageData('subcat-xiaomi')?.imageHint, parentId: '1' },
];

export const products: Product[] = [
  { id: 'prod-1', name: 'iPhone 15 Pro', slug: 'iphone-15-pro', description: 'The ultimate iPhone.', price: 350000, imageUrl: getImageData('prod-iphone-15')?.imageUrl || '', imageHint: getImageData('prod-iphone-15')?.imageHint, categoryId: '101' },
  { id: 'prod-2', name: 'Samsung Galaxy S23 Ultra', slug: 'samsung-galaxy-s23-ultra', description: 'Experience the epic in everyday life.', price: 320000, imageUrl: getImageData('prod-samsung-s23')?.imageUrl || '', imageHint: getImageData('prod-samsung-s23')?.imageHint, categoryId: '102' },
  { id: 'prod-3', name: 'Pixel Buds Pro', slug: 'pixel-buds-pro', description: 'Wireless earbuds with premium sound.', price: 45000, imageUrl: getImageData('prod-pixel-buds')?.imageUrl || '', imageHint: getImageData('prod-pixel-buds')?.imageHint, categoryId: '2' },
  { id: 'prod-4', name: 'Apple Watch Series 9', slug: 'apple-watch-series-9', description: 'Smarter. Brighter. Mightier.', price: 120000, imageUrl: getImageData('prod-apple-watch')?.imageUrl || '', imageHint: getImageData('prod-apple-watch')?.imageHint, categoryId: '3' },
  { id: 'prod-5', name: 'Anker PowerCore 20K', slug: 'anker-powercore-20k', description: 'High-capacity portable charger.', price: 15000, imageUrl: getImageData('prod-anker-powerbank')?.imageUrl || '', imageHint: getImageData('prod-anker-powerbank')?.imageHint, categoryId: '4' },
  { id: 'prod-6', name: 'MacBook Air M2', slug: 'macbook-air-m2', description: 'Impressively big screen. Impossibly thin design.', price: 280000, imageUrl: getImageData('prod-macbook-air')?.imageUrl || '', imageHint: getImageData('prod-macbook-air')?.imageHint, categoryId: '8' },
  { id: 'prod-7', name: 'iPhone 14', slug: 'iphone-14', description: 'A total powerhouse.', price: 280000, imageUrl: getImageData('prod-iphone-15')?.imageUrl || '', imageHint: getImageData('prod-iphone-15')?.imageHint, categoryId: '101' },
  { id: 'prod-8', name: 'Samsung Galaxy A54', slug: 'samsung-galaxy-a54', description: 'Awesome is for everyone.', price: 110000, imageUrl: getImageData('prod-samsung-s23')?.imageUrl || '', imageHint: getImageData('prod-samsung-s23')?.imageHint, categoryId: '102' },
  { id: 'prod-9', name: 'Xiaomi Redmi Note 12', slug: 'xiaomi-redmi-note-12', description: 'Vivid AMOLED display, smooth performance.', price: 45000, imageUrl: getImageData('prod-xiaomi-note-12')?.imageUrl || '', imageHint: getImageData('prod-xiaomi-note-12')?.imageHint, categoryId: '103' },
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
  const allCategoryIds = [categoryId, ...categories.filter(c => c.parentId === categoryId).map(c => c.id)];
  return products.filter(p => allCategoryIds.includes(p.categoryId));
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

// This function is no longer needed as we are storing URLs directly.
// We keep it here in case some components still reference it, to avoid breaking the build.
export const getImage = (id: string) => {
    return placeholderImages.find((img: any) => img.id === id);
}
