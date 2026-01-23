import React, { useState } from 'react';
import { PawPrint, MapPin, Mail, Phone, Heart, Home, Package, ShoppingCart, User, Truck, Info, Lock } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Footer: React.FC = () => {
  const { toggleDrawer } = useCart();
  const location = useLocation();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 text-gray-600 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[100] animate-fade-in">
          <div className="bg-gray-900/90 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3">
            <Info className="w-5 h-5 text-brand-400" />
            <span className="text-sm font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Coluna 1: Marca e Sobre */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="w-10 h-10 bg-gradient-to-tr from-brand-500 to-brand-400 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                <PawPrint className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-black text-gray-900 leading-none">PetAmigo</h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">Market</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500">
              Cuidando do seu melhor amigo com carinho, qualidade e os melhores preços do mercado. Seu pet merece o mundo!
            </p>
            <div className="flex items-center gap-2 text-brand-600 font-bold text-sm bg-brand-50 w-fit px-3 py-1 rounded-full">
              <Heart className="w-4 h-4 fill-current" />
              <span>Feito com amor para pets</span>
            </div>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div>
            <h3 className="text-gray-900 font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="flex items-center gap-2 hover:text-brand-600 transition-colors group">
                  <Home className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors" />
                  <span>Início</span>
                </Link>
              </li>
              <li>
                <Link to="/#products" className="flex items-center gap-2 hover:text-brand-600 transition-colors group">
                  <Package className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors" />
                  <span>Produtos</span>
                </Link>
              </li>
              <li>
                <button 
                  onClick={toggleDrawer} 
                  className="flex items-center gap-2 hover:text-brand-600 transition-colors group w-full text-left"
                >
                  <ShoppingCart className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors" />
                  <span>Carrinho</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => showToast('Login de clientes indisponível no momento.')}
                  className="flex items-center gap-2 hover:text-brand-600 transition-colors group w-full text-left"
                >
                  <User className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors" />
                  <span>Minha Conta</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => showToast('Você receberá o rastreio via WhatsApp.')}
                  className="flex items-center gap-2 hover:text-brand-600 transition-colors group w-full text-left"
                >
                  <Truck className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors" />
                  <span>Rastrear Pedido</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contato */}
          <div>
            <h3 className="text-gray-900 font-bold mb-4">Fale Conosco</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-brand-500 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-brand-600 transition-colors">Rua dos Bichinhos, 123<br />Vila Pet, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-brand-500 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-brand-600 transition-colors">(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-brand-500 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-brand-600 transition-colors">contato@petamigo.com.br</span>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Redes Sociais */}
          <div>
            <h3 className="text-gray-900 font-bold mb-4">Siga-nos</h3>
            <p className="text-sm text-gray-500 mb-4">Fique por dentro das novidades e promoções exclusivas.</p>
            <div className="grid grid-cols-3 gap-3">
              <SocialLink href="#" label="Instagram" icon={<InstagramIcon />} color="hover:bg-pink-500 hover:border-pink-500" />
              <SocialLink href="#" label="Facebook" icon={<FacebookIcon />} color="hover:bg-blue-600 hover:border-blue-600" />
              <SocialLink href="#" label="WhatsApp" icon={<WhatsappIcon />} color="hover:bg-green-500 hover:border-green-500" />
              <SocialLink href="#" label="YouTube" icon={<YoutubeIcon />} color="hover:bg-red-600 hover:border-red-600" />
              <SocialLink href="#" label="TikTok" icon={<TikTokIcon />} color="hover:bg-black hover:border-black" />
              <SocialLink href="#" label="Telegram" icon={<TelegramIcon />} color="hover:bg-sky-500 hover:border-sky-500" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} PetAmigo Market. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
             {/* Admin Link (Subtle) */}
            <Link to="/login" className="flex items-center gap-1 hover:text-brand-600 transition-colors">
                <Lock className="w-3 h-3" /> Acesso Restrito
            </Link>
            <a href="#" className="hover:text-gray-600">Termos de Uso</a>
            <a href="#" className="hover:text-gray-600">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, icon, color, label }: { href: string; icon: React.ReactNode; color: string; label: string }) => (
  <a
    href={href}
    aria-label={label}
    className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition-all duration-300 hover:text-white hover:scale-110 hover:shadow-lg ${color}`}
  >
    {icon}
  </a>
);

// Ícones SVG personalizados
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

const WhatsappIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
);

const TelegramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
);