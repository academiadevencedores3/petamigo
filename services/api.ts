import { PRODUCTS, CATEGORIES, STORE_SETTINGS } from '../data/mock';
import { Product, Category, StoreSettings, Order } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getProducts: async (): Promise<Product[]> => {
    await delay(600);
    // TODO: Inject Supabase client here: const { data } = await supabase.from('products').select('*');
    return PRODUCTS;
  },

  getCategories: async (): Promise<Category[]> => {
    await delay(400);
    return CATEGORIES;
  },

  getStoreSettings: async (): Promise<StoreSettings> => {
    await delay(300);
    return STORE_SETTINGS;
  },

  createOrder: async (order: Order): Promise<{ success: boolean; orderId: string }> => {
    await delay(1500);
    console.log('Order created:', order);
    // TODO: Inject Supabase client here: await supabase.from('orders').insert(order);
    return { success: true, orderId: `ORD-${Math.floor(Math.random() * 10000)}` };
  }
};