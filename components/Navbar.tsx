import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, PawPrint, Menu, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MobileMenu } from './MobileMenu';

export const Navbar: React.FC = () => {
  const { toggleDrawer, itemsCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-tr from-brand-500 to-brand-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-brand-200 transition-all group-hover:scale-105 duration-300">
                <PawPrint className="text-white w-5 h-5 md:w-7 md:h-7" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                <Heart className="w-2.5 h-2.5 md:w-3 md:h-3 text-red-500 fill-red-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight leading-none group-hover:text-brand-600 transition-colors">PetAmigo</h1>
              <p className="text-[10px] md:text-[11px] text-gray-500 font-bold uppercase tracking-widest leading-none mt-1 hidden xs:block">Seu pet merece o melhor</p>
            </div>
          </Link>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={toggleDrawer}
              className="relative p-2 md:p-3 hover:bg-gray-100 rounded-2xl transition-all hover:shadow-inner group"
              aria-label="Carrinho"
            >
              <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-brand-600 transition-colors" />
              {itemsCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] md:min-w-[20px] md:h-5 bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white shadow-sm">
                  {itemsCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-2xl transition-colors"
              aria-label="Abrir Menu"
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </header>
      
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </>
  );
};