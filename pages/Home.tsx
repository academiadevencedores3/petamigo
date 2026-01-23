import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { api } from '../services/api';
import { Product, Category } from '../types';
import { 
  Search, 
  AlertCircle, 
  Sparkles, 
  Filter, 
  ChevronRight, 
  Bone, 
  Gamepad2, 
  Bath, 
  Bed, 
  Shirt, 
  Pill, 
  Footprints, 
  LayoutGrid 
} from 'lucide-react';

export const Home: React.FC = () => {
  const { itemsCount, toggleDrawer } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams] = useSearchParams();
  const location = useLocation();
  
  // Ref para rolar até a seção de produtos
  const productsSectionRef = useRef<HTMLDivElement>(null);

  // Listen for URL changes to update selected category
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
      // Se tiver categoria na URL, rola para os produtos
      setTimeout(() => {
          productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  // Listen for Hash changes (e.g., clicking "Produtos" in footer)
  useEffect(() => {
    if (location.hash === '#products') {
      setTimeout(() => {
        productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else if (location.pathname === '/' && !location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodData, catData] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ]);
        setProducts(prodData);
        setCategories(catData);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (slug: string) => {
    switch(slug) {
      case 'food': return <Bone className="w-4 h-4" />;
      case 'toys': return <Gamepad2 className="w-4 h-4" />;
      case 'hygiene': return <Bath className="w-4 h-4" />;
      case 'beds': return <Bed className="w-4 h-4" />;
      case 'clothes': return <Shirt className="w-4 h-4" />;
      case 'pharmacy': return <Pill className="w-4 h-4" />;
      case 'walk': return <Footprints className="w-4 h-4" />;
      default: return <LayoutGrid className="w-4 h-4" />;
    }
  };

  const updateCategory = (slug: string) => {
    setSelectedCategory(slug);
    // Optional: Update URL without reloading page to keep state in sync
    const newUrl = slug === 'all' ? '/' : `/?category=${slug}`;
    window.history.pushState({}, '', newUrl);
  };

  const handleBuyNow = () => {
    if (itemsCount > 0) {
      toggleDrawer();
    } else {
      updateCategory('all');
      setTimeout(() => {
        productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleViewCollections = () => {
     productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 overflow-x-hidden">
      {/* Hero Banner - Reverted to Gradient Style */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-500 text-white pt-8 pb-20 md:pt-16 md:pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-dots"></div>
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-60 h-60 md:w-80 md:h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-40 h-40 md:w-60 md:h-60 bg-brand-900/10 rounded-full blur-2xl"></div>

        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left animate-fade-in w-full">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-6 border border-white/20">
                <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-yellow-300" />
                <span>Ofertas imperdíveis da semana</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 leading-tight tracking-tight">
                Mime seu pet com <br/>
                <span className="text-brand-100">todo o amor.</span>
              </h2>
              <p className="text-brand-50 text-base md:text-lg mb-6 md:mb-8 max-w-md mx-auto md:mx-0 font-medium leading-relaxed">
                Encontre os melhores produtos, brinquedos e alimentos com entrega rápida e frete grátis*.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start w-full sm:w-auto">
                <button 
                  onClick={handleBuyNow}
                  className="bg-white text-brand-600 px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold shadow-xl hover:bg-gray-50 hover:scale-105 transition-all duration-300 w-full sm:w-auto text-sm md:text-base"
                >
                  {itemsCount > 0 ? 'Ver Carrinho' : 'Comprar Agora'}
                </button>
                <button 
                  onClick={handleViewCollections}
                  className="bg-brand-700/50 backdrop-blur-sm text-white border border-white/20 px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold hover:bg-brand-700 transition-all duration-300 w-full sm:w-auto text-sm md:text-base"
                >
                  Ver Coleções
                </button>
              </div>
            </div>
            
            <div className="hidden md:block relative animate-slide-in">
               {/* Illustration */}
               <div className="relative w-72 h-72 lg:w-80 lg:h-80">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                     <div className="w-52 h-52 lg:w-60 lg:h-60 bg-white/20 rounded-full flex items-center justify-center">
                        <PawPrintIcon className="w-24 h-24 lg:w-32 lg:h-32 text-white/90 drop-shadow-lg" />
                     </div>
                  </div>
                  <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg animate-bounce-short">
                    <span className="text-2xl">🦴</span>
                  </div>
                  <div className="absolute bottom-10 -left-8 bg-white p-3 rounded-2xl shadow-lg" style={{animationDelay: '1s'}}>
                    <span className="text-2xl">🐱</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={productsSectionRef} className="container mx-auto px-4 -mt-10 md:-mt-16 relative z-20">
        {/* Search & Filters Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-4 md:p-6 mb-8 md:mb-10 flex flex-col gap-4 md:gap-6">
          
          {/* Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="O que seu pet precisa hoje?"
              className="block w-full pl-11 pr-4 py-3 md:py-4 bg-gray-50 border-0 text-gray-900 rounded-2xl ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-brand-500 text-base sm:leading-6 transition-all shadow-inner appearance-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Categories - Mobile Optimized */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <Filter className="w-4 h-4 text-brand-500" />
                  Categorias
                </div>
                {/* Visual hint for scrolling on mobile */}
                <div className="md:hidden flex items-center text-xs text-brand-500 font-medium animate-pulse">
                    Deslize <ChevronRight className="w-3 h-3" />
                </div>
            </div>
            
            {/* 
                Mobile horizontal scroll: 
                - Negative margins to hit screen edges
                - Fluid scroll (removed snap-x)
                - No scrollbar
            */}
            <div className="-mx-4 md:mx-0">
                <div className="flex gap-2.5 overflow-x-auto px-4 pb-2 pt-1 touch-pan-x no-scrollbar">
                  <button
                      onClick={() => updateCategory('all')}
                      className={`flex items-center gap-2 flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform whitespace-nowrap border ${
                          selectedCategory === 'all'
                          ? 'bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-200 scale-100'
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm'
                      }`}
                      >
                      <LayoutGrid className="w-4 h-4" />
                      Todas
                  </button>
                  {categories.map(cat => (
                      <button
                      key={cat.id}
                      onClick={() => updateCategory(cat.slug)}
                      className={`flex items-center gap-2 flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform whitespace-nowrap border ${
                          selectedCategory === cat.slug
                          ? 'bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-200 scale-100'
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm'
                      }`}
                      >
                      {getCategoryIcon(cat.slug)}
                      {cat.name}
                      </button>
                  ))}
                  {/* Spacer for right edge padding */}
                  <div className="w-2 flex-shrink-0"></div>
                </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="w-1.5 h-6 md:w-2 md:h-8 bg-brand-500 rounded-full inline-block"></span>
              Destaques
            </h3>
            <span className="text-xs md:text-sm text-gray-500 font-medium">Mostrando {filteredProducts.length}</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl p-4 h-[300px] md:h-[350px] animate-pulse">
                  <div className="bg-gray-100 h-32 md:h-48 rounded-2xl mb-4"></div>
                  <div className="bg-gray-100 h-4 w-3/4 rounded mb-2"></div>
                  <div className="bg-gray-100 h-4 w-1/2 rounded mb-4"></div>
                  <div className="bg-gray-100 h-10 rounded-xl"></div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 md:py-20 text-center bg-white rounded-3xl shadow-sm border border-gray-100 px-4">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 md:w-10 md:h-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Ops! Nenhum produto encontrado.</h3>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">Tente buscar por outro termo ou navegue por outras categorias.</p>
              <button 
                onClick={() => {setSearchTerm(''); updateCategory('all');}}
                className="mt-6 text-brand-600 font-bold hover:underline text-sm"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PawPrintIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" opacity="0.1"/>
    <path d="M9 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm6 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0zM7 14.5c0-2.5 2-4.5 5-4.5s5 2 5 4.5c0 2.5-2.5 5.5-5 5.5s-5-3-5-5.5z"/>
    <circle cx="12" cy="5.5" r="1.5" />
  </svg>
);