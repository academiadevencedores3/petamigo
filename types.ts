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

export interface Seller {
  id: string;
  name: string;
  username: string;
  password?: string; // Only used for auth check, usually not stored in frontend types in prod
}

export interface PaymentGatewayConfig {
  enabled: boolean;
  apiKey?: string;
  secretKey?: string;
}

export interface StoreSettings {
  freeShippingThreshold: number;
  standardShippingCost: number;
  cryptoWallet: string;
  cryptoNetwork: string;
  paymentGateways: {
    mercadopago: PaymentGatewayConfig;
    stripe: PaymentGatewayConfig;
    asaas: PaymentGatewayConfig;
    pagarme: PaymentGatewayConfig;
    pix: { enabled: boolean; key: string; type: 'manual' | 'api' };
    crypto: { enabled: boolean; wallet: string; network: string };
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id?: string;
  date?: string;
  sellerId?: string;
  sellerName?: string;
  customer: {
    name: string;
    phone: string;
    cpf?: string;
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

export type UserRole = 'admin' | 'seller' | 'guest';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}