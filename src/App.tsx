import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureStrip from './components/FeatureStrip';
import PromotionSection from './components/PromotionSection';
import CategorySection from './components/CategorySection';
import PremiumFeatures from './components/PremiumFeatures';
import ProductCard from './components/ProductCard';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';
import ProductDetailPage from './components/ProductDetailPage';
import { PRODUCTS } from './constants';
import { CartProvider } from './context/CartContext';

type Page = 'home' | 'shop' | 'product';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleNavigate = (page: Page, params?: any) => {
    setCurrentPage(page);
    if (params?.product) {
      setSelectedProduct(params.product);
    }
    if (params?.category) {
      setSelectedCategory(params.category);
    } else if (page === 'shop') {
      setSelectedCategory('All');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-[#d4af37] selection:text-black">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#d4af37] z-[150] origin-left"
        style={{ scaleX }}
      />

      <Header onNavigate={handleNavigate} />
      
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero onShopNow={() => handleNavigate('shop')} />
              <FeatureStrip />
              <PromotionSection onNavigate={() => handleNavigate('shop')} />
              <CategorySection onCategoryClick={handleCategoryClick} />
              <PremiumFeatures />

              {/* Featured Products Section */}
              <section className="py-24 bg-[#0a0a0a]">
                <div className="max-w-7xl mx-auto px-6">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8"
                  >
                    <div className="text-center md:text-left">
                      <h2 className="text-3xl md:text-5xl text-white font-medium uppercase tracking-[0.2em] mb-4">
                        New Arrivals
                      </h2>
                      <div className="h-1 w-20 bg-[#d4af37] md:mx-0 mx-auto" />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => handleNavigate('shop')}
                      className="text-white border-b border-[#d4af37] pb-1 uppercase tracking-widest text-xs hover:text-[#d4af37] transition-colors"
                    >
                      View All Products
                    </motion.button>
                  </motion.div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {PRODUCTS.filter(p => p.featured).map((product) => (
                      <div key={product.id} onClick={() => handleProductClick(product)} className="cursor-pointer">
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ShopPage initialCategory={selectedCategory} onProductClick={handleProductClick} />
            </motion.div>
          )}

          {currentPage === 'product' && selectedProduct && (
            <motion.div
              key="product"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ProductDetailPage 
                product={selectedProduct} 
                onBack={() => setCurrentPage('shop')} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
