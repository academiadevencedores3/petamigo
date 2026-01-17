export interface Product {
  id: string;
  name: string;
  price: number;
  promoPrice?: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface StoreSettings {
  freeShippingThreshold: number;
  standardShippingCost: number;
  cryptoWallet: string;
  cryptoNetwork: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  customer: {
    name: string;
    phone: string;
  };
  delivery: {
    method: 'pickup' | 'delivery';
    address?: {
      street: string;
      number: string;
      district: string;
      zipCode: string;
    };
  };
  payment: {
    method: 'pix' | 'credit_card' | 'debit_card' | 'cash' | 'crypto';
    cryptoHash?: string;
  };
  items: CartItem[];
  total: number;
}
