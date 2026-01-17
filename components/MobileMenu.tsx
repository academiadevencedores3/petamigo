import React, { useEffect, useState } from 'react';
import { X, ChevronRight, Bone, Gamepad2, Bath, Bed, Shirt, Pill, Footprints, LayoutGrid, PawPrint } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Category } from '../types';
import { api } from '../services/api';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && categories.length === 0) {
      api.getCategories().then(setCategories);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCategoryClick = (slug: string) => {
    navigate(`/?category=${slug}`);
    onClose();
  };

  const getCategoryIcon = (slug: string) => {
    switch(slug) {
      case 'food': return <Bone className="w-5 h-5" />;
      case 'toys': return <Gamepad2 className="w-5 h-5" />;
      case 'hygiene': return <Bath className="w-5 h-5" />;
      case 'beds': return <Bed className="w-5 h-5" />;
      case 'clothes': return <Shirt className="w-5 h-5" />;
      case 'pharmacy': return <Pill className="w-5 h-5" />;
      case 'walk': return <Footprints className="w-5 h-5" />;
      default: return <LayoutGrid className="w-5 h-5" />;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-[80%] max-w-sm bg-white h-full shadow-2xl flex flex-col animate-slide-in-left">
        <div className="p-6 bg-brand-600 text-white flex flex-col justify-between h-40 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <PawPrint className="w-32 h-32 transform rotate-12" />
          </div>
          
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="mt-auto relative z-10">
            <h2 className="text-2xl font-black tracking-tight">Menu</h2>
            <p className="text-brand-100 text-sm font-medium">Categorias & Departamentos</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 mb-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Navegação</p>
          </div>
          
          <button
            onClick={() => handleCategoryClick('all')}
            className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 border-l-4 border-transparent hover:border-brand-500 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-700 group-hover:text-brand-700">Ver Tudo</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-brand-500" />
          </button>

          <div className="my-2 border-t border-gray-100"></div>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className="w-full flex items-center justify-between px-6 py-3.5 hover:bg-gray-50 border-l-4 border-transparent hover:border-brand-500 transition-all group"
            >
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors border border-gray-100">
                    {getCategoryIcon(cat.slug)}
                 </div>
                <span className="font-medium text-gray-700 group-hover:text-gray-900">{cat.name}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-brand-500" />
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="flex gap-4 justify-center">
            <Link to="/checkout" onClick={onClose} className="text-sm font-bold text-gray-600 hover:text-brand-600">
                Meus Pedidos
            </Link>
            <span className="text-gray-300">|</span>
            <Link to="/" onClick={onClose} className="text-sm font-bold text-gray-600 hover:text-brand-600">
                Ajuda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};