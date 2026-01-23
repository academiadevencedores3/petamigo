import { PRODUCTS, CATEGORIES, STORE_SETTINGS, SELLERS } from '../data/mock';
import { Product, Category, StoreSettings, Order, Seller } from '../types';

// Chaves do LocalStorage
const KEYS = {
  PRODUCTS: 'petamigo_products',
  CATEGORIES: 'petamigo_categories',
  SETTINGS: 'petamigo_settings',
  SELLERS: 'petamigo_sellers',
  ORDERS: 'petamigo_orders'
};

// Helper para inicializar dados
const initializeData = () => {
  if (!localStorage.getItem(KEYS.PRODUCTS)) localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(PRODUCTS));
  if (!localStorage.getItem(KEYS.CATEGORIES)) localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(CATEGORIES));
  if (!localStorage.getItem(KEYS.SETTINGS)) localStorage.setItem(KEYS.SETTINGS, JSON.stringify(STORE_SETTINGS));
  if (!localStorage.getItem(KEYS.SELLERS)) localStorage.setItem(KEYS.SELLERS, JSON.stringify(SELLERS));
};

// Executa na carga
if (typeof window !== 'undefined') {
  initializeData();
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // PRODUCTS
  getProducts: async (): Promise<Product[]> => {
    await delay(300);
    return JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]');
  },
  saveProduct: async (product: Product): Promise<void> => {
    await delay(300);
    const products = JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]');
    const index = products.findIndex((p: Product) => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },
  deleteProduct: async (id: string): Promise<void> => {
    await delay(300);
    let products = JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]');
    products = products.filter((p: Product) => p.id !== id);
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },

  // CATEGORIES
  getCategories: async (): Promise<Category[]> => {
    await delay(200);
    return JSON.parse(localStorage.getItem(KEYS.CATEGORIES) || '[]');
  },
  saveCategory: async (category: Category): Promise<void> => {
    await delay(200);
    const items = JSON.parse(localStorage.getItem(KEYS.CATEGORIES) || '[]');
    const index = items.findIndex((c: Category) => c.id === category.id);
    if (index >= 0) items[index] = category;
    else items.push(category);
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(items));
  },
  deleteCategory: async (id: string): Promise<void> => {
    await delay(200);
    let items = JSON.parse(localStorage.getItem(KEYS.CATEGORIES) || '[]');
    items = items.filter((c: Category) => c.id !== id);
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(items));
  },

  // SETTINGS
  getStoreSettings: async (): Promise<StoreSettings> => {
    await delay(200);
    return JSON.parse(localStorage.getItem(KEYS.SETTINGS) || JSON.stringify(STORE_SETTINGS));
  },
  saveStoreSettings: async (settings: StoreSettings): Promise<void> => {
    await delay(300);
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  // SELLERS
  getSellers: async (): Promise<Seller[]> => {
    await delay(200);
    return JSON.parse(localStorage.getItem(KEYS.SELLERS) || '[]');
  },
  saveSeller: async (seller: Seller): Promise<void> => {
    await delay(200);
    const items = JSON.parse(localStorage.getItem(KEYS.SELLERS) || '[]');
    const index = items.findIndex((s: Seller) => s.id === seller.id);
    if (index >= 0) items[index] = seller;
    else items.push(seller);
    localStorage.setItem(KEYS.SELLERS, JSON.stringify(items));
  },
  deleteSeller: async (id: string): Promise<void> => {
    await delay(200);
    let items = JSON.parse(localStorage.getItem(KEYS.SELLERS) || '[]');
    items = items.filter((s: Seller) => s.id !== id);
    localStorage.setItem(KEYS.SELLERS, JSON.stringify(items));
  },

  // ORDERS
  createOrder: async (order: Order): Promise<{ success: boolean; orderId: string }> => {
    await delay(1000);
    const orders = JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
    const newOrder = {
      ...order,
      id: `PED-${Math.floor(Math.random() * 100000)}`,
      date: new Date().toISOString()
    };
    orders.push(newOrder);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
    return { success: true, orderId: newOrder.id };
  },
  getOrder: async (id: string): Promise<Order | null> => {
    await delay(300);
    const orders = JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
    return orders.find((o: Order) => o.id === id) || null;
  },
  getOrders: async (): Promise<Order[]> => {
    await delay(500); // Simula carga de banco de dados
    return JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
  }
};