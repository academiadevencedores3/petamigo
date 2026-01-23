import { Product, Category, StoreSettings, Seller } from '../types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Ração & Alimentos', slug: 'food' },
  { id: '2', name: 'Brinquedos', slug: 'toys' },
  { id: '3', name: 'Higiene', slug: 'hygiene' },
  { id: '4', name: 'Camas & Casinhas', slug: 'beds' },
  { id: '5', name: 'Roupas & Acessórios', slug: 'clothes' },
  { id: '6', name: 'Farmácia', slug: 'pharmacy' },
  { id: '7', name: 'Passeio', slug: 'walk' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ração Premium Adulto 15kg',
    price: 189.90,
    promoPrice: 169.90,
    image: 'https://picsum.photos/400/400?random=1',
    category: 'food',
    stock: 20,
    rating: 4.8
  },
  {
    id: '2',
    name: 'Arranhador Torre para Gatos',
    price: 250.00,
    image: 'https://picsum.photos/400/400?random=2',
    category: 'toys',
    stock: 5,
    rating: 5.0
  },
  {
    id: '3',
    name: 'Shampoo Hipoalergênico',
    price: 45.50,
    image: 'https://picsum.photos/400/400?random=3',
    category: 'hygiene',
    stock: 50,
    rating: 4.5
  },
  {
    id: '4',
    name: 'Cama Nuvem Confortável',
    price: 120.00,
    promoPrice: 89.90,
    image: 'https://picsum.photos/400/400?random=4',
    category: 'beds',
    stock: 12,
    rating: 4.9
  },
  {
    id: '5',
    name: 'Bolinha Resistente Kong',
    price: 35.90,
    image: 'https://picsum.photos/400/400?random=5',
    category: 'toys',
    stock: 100,
    rating: 4.7
  },
  {
    id: '6',
    name: 'Petiscos Naturais Sachê',
    price: 15.90,
    image: 'https://picsum.photos/400/400?random=6',
    category: 'food',
    stock: 200,
    rating: 4.6
  }
];

export const SELLERS: Seller[] = [
  { id: '1', name: 'Luciana', username: 'luciana', password: '123' }, // Nota: password 1234 ajustado no AuthContext logicamente se necessário, mantendo mock simples
  { id: '2', name: 'Marcos', username: 'marcos', password: '222' }
];

export const STORE_SETTINGS: StoreSettings = {
  freeShippingThreshold: 200.00,
  standardShippingCost: 15.00,
  cryptoWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  cryptoNetwork: 'USDT (TRC20)',
  paymentGateways: {
    mercadopago: { enabled: true, apiKey: '' },
    stripe: { enabled: false, apiKey: '' },
    asaas: { enabled: false, apiKey: '' },
    pagarme: { enabled: false, apiKey: '' },
    pix: { enabled: true, key: '12.345.678/0001-90', type: 'manual' },
    crypto: { enabled: true, wallet: '0x...', network: 'USDT' }
  }
};