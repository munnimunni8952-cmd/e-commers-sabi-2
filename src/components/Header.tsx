import { motion, AnimatePresence } from 'motion/react';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { NAVIGATION_LINKS } from '../constants';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import AnnouncementBar from './AnnouncementBar';

interface HeaderProps {
  onNavigate: (page: 'home' | 'shop' | 'product', params?: any) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBar />
        <header 
          className={`transition-all duration-500 ${
            isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
               <div className="relative w-10 h-10 flex items-center justify-center">
                 <div className="absolute inset-0 border-2 border-[#d4af37] rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                 <span className="text-[#d4af37] font-serif text-2xl font-bold relative z-10">S</span>
               </div>
               <span className="text-xl font-sans font-medium tracking-[0.2em] text-[#d4af37] hidden sm:block">
                 SURPRIZO <span className="font-light text-white/90">LUX</span>
               </span>
            </div>

            {/* Center Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              {NAVIGATION_LINKS.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.name === 'Shop') onNavigate('shop');
                    else if (link.name === 'Home') onNavigate('home');
                  }}
                  className="relative text-sm uppercase tracking-[0.2em] font-medium text-white/80 hover:text-[#d4af37] transition-colors"
                  whileHover="hover"
                >
                  {link.name}
                  <motion.span 
                    className="absolute -bottom-1 left-0 w-full h-[1px] bg-[#d4af37] origin-left"
                    initial={{ scaleX: 0 }}
                    variants={{
                      hover: { scaleX: 1 }
                    }}
                  />
                </motion.a>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-6 text-white">
              <button className="hover:text-[#d4af37] transition-colors cursor-pointer hidden sm:block"><Search size={20} strokeWidth={1.5} /></button>
              <button className="hover:text-[#d4af37] transition-colors cursor-pointer hidden sm:block"><User size={20} strokeWidth={1.5} /></button>
              <button className="hover:text-[#d4af37] transition-colors cursor-pointer hidden sm:block"><Heart size={20} strokeWidth={1.5} /></button>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="hover:text-[#d4af37] transition-colors cursor-pointer relative"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="absolute -top-2 -right-2 bg-[#d4af37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              </button>
              <button 
                className="md:hidden hover:text-[#d4af37]"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </header>
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-8"
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-[#d4af37]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl uppercase tracking-[0.3em] text-white hover:text-[#d4af37]"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (link.name === 'Shop') onNavigate('shop');
                  else if (link.name === 'Home') onNavigate('home');
                }}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
