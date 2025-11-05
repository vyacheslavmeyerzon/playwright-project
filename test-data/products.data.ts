import { PRODUCT_CATEGORIES } from '../config/constants';

/**
 * Product interface
 */
export interface Product {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sku: string;
  inStock: boolean;
  quantity?: number;
  imageUrl?: string;
  rating?: number;
  reviews?: number;
}

/**
 * Electronics products
 */
export const electronicsProducts: Product[] = [
  {
    id: 'ELEC001',
    name: 'Laptop Pro 15',
    description: 'High-performance laptop with 15-inch display',
    price: 1299.99,
    category: PRODUCT_CATEGORIES.ELECTRONICS,
    sku: 'LAPTOP-PRO-15',
    inStock: true,
    quantity: 25,
    imageUrl: 'https://via.placeholder.com/300x300?text=Laptop',
    rating: 4.5,
    reviews: 128,
  },
  {
    id: 'ELEC002',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones',
    price: 299.99,
    category: PRODUCT_CATEGORIES.ELECTRONICS,
    sku: 'HEADPHONES-WL-01',
    inStock: true,
    quantity: 50,
    imageUrl: 'https://via.placeholder.com/300x300?text=Headphones',
    rating: 4.7,
    reviews: 256,
  },
  {
    id: 'ELEC003',
    name: 'Smartphone X',
    description: 'Latest flagship smartphone with advanced features',
    price: 899.99,
    category: PRODUCT_CATEGORIES.ELECTRONICS,
    sku: 'PHONE-X-128',
    inStock: false,
    quantity: 0,
    imageUrl: 'https://via.placeholder.com/300x300?text=Smartphone',
    rating: 4.8,
    reviews: 512,
  },
];

/**
 * Clothing products
 */
export const clothingProducts: Product[] = [
  {
    id: 'CLOTH001',
    name: 'Classic T-Shirt',
    description: 'Comfortable cotton t-shirt in multiple colors',
    price: 24.99,
    category: PRODUCT_CATEGORIES.CLOTHING,
    sku: 'TSHIRT-CLR-M',
    inStock: true,
    quantity: 100,
    imageUrl: 'https://via.placeholder.com/300x300?text=T-Shirt',
    rating: 4.3,
    reviews: 89,
  },
  {
    id: 'CLOTH002',
    name: 'Denim Jeans',
    description: 'Premium denim jeans with modern fit',
    price: 79.99,
    category: PRODUCT_CATEGORIES.CLOTHING,
    sku: 'JEANS-DNM-32',
    inStock: true,
    quantity: 75,
    imageUrl: 'https://via.placeholder.com/300x300?text=Jeans',
    rating: 4.6,
    reviews: 145,
  },
];

/**
 * Books
 */
export const bookProducts: Product[] = [
  {
    id: 'BOOK001',
    name: 'Test Automation Handbook',
    description: 'Comprehensive guide to test automation',
    price: 49.99,
    category: PRODUCT_CATEGORIES.BOOKS,
    sku: 'BOOK-AUTO-001',
    inStock: true,
    quantity: 30,
    imageUrl: 'https://via.placeholder.com/300x300?text=Book',
    rating: 4.9,
    reviews: 67,
  },
];

/**
 * All products
 */
export const allProducts: Product[] = [
  ...electronicsProducts,
  ...clothingProducts,
  ...bookProducts,
];

/**
 * Featured products (in stock and high rated)
 */
export const featuredProducts: Product[] = allProducts.filter(
  (product) => product.inStock && (product.rating || 0) >= 4.5,
);

/**
 * Out of stock products
 */
export const outOfStockProducts: Product[] = allProducts.filter((product) => !product.inStock);

/**
 * Products under a certain price
 * @param maxPrice - Maximum price
 */
export function getProductsUnderPrice(maxPrice: number): Product[] {
  return allProducts.filter((product) => product.price <= maxPrice);
}

/**
 * Products by category
 * @param category - Product category
 */
export function getProductsByCategory(category: string): Product[] {
  return allProducts.filter((product) => product.category === category);
}

/**
 * Get product by ID
 * @param id - Product ID
 */
export function getProductById(id: string): Product | undefined {
  return allProducts.find((product) => product.id === id);
}

/**
 * Get product by SKU
 * @param sku - Product SKU
 */
export function getProductBySku(sku: string): Product | undefined {
  return allProducts.find((product) => product.sku === sku);
}

/**
 * Create test product
 * @param overrides - Product property overrides
 */
export function createTestProduct(overrides: Partial<Product> = {}): Product {
  const timestamp = Date.now();
  return {
    name: `Test Product ${timestamp}`,
    description: 'This is a test product',
    price: 99.99,
    category: PRODUCT_CATEGORIES.ELECTRONICS,
    sku: `TEST-SKU-${timestamp}`,
    inStock: true,
    quantity: 10,
    rating: 4.0,
    reviews: 0,
    ...overrides,
  };
}

/**
 * Sample shopping cart items
 */
export const sampleCartItems = [
  { product: electronicsProducts[0], quantity: 1 },
  { product: clothingProducts[0], quantity: 2 },
];

/**
 * Calculate total price for cart items
 * @param items - Cart items
 */
export function calculateCartTotal(items: Array<{ product: Product; quantity: number }>): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
