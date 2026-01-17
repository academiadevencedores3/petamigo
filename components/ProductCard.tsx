import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus, Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const hasDiscount = !!product.promoPrice;
  const discountPercentage = hasDiscount
    ? Math.round(((product.price - product.promoPrice!) / product.price) * 100)
    : 0;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-gray-50 p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
        />
        {hasDiscount && (
          <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg">
            -{discountPercentage}% OFF
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1 mb-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
                <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                />
            ))}
          </div>
          <span className="text-xs text-gray-400 font-medium ml-1">({product.rating})</span>
        </div>

        <h3 className="font-bold text-gray-800 line-clamp-2 mb-3 leading-snug flex-1 text-lg group-hover:text-brand-600 transition-colors">
            {product.name}
        </h3>

        <div className="mt-auto">
             {hasDiscount && (
                <p className="text-sm text-gray-400 line-through mb-0.5">
                    R$ {product.price.toFixed(2)}
                </p>
            )}
            <div className="flex items-center justify-between gap-3">
                <p className="text-2xl font-black text-brand-600">
                R$ {(product.promoPrice || product.price).toFixed(2)}
                </p>
                
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                    }}
                    className="w-12 h-12 flex items-center justify-center bg-gray-900 text-white rounded-2xl hover:bg-brand-600 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-gray-200"
                    aria-label="Adicionar ao carrinho"
                >
                    <Plus className="w-6 h-6" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};