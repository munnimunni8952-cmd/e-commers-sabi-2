import { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, ChevronDown } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from './ProductCard';

export default function ShopPage({ initialCategory = 'All', onProductClick }: { initialCategory?: string, onProductClick: (product: any) => void }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl text-white font-medium uppercase tracking-[0.2em] mb-4"
          >
            The Collection
          </motion.h1>
          <div className="h-1 w-20 bg-[#d4af37] mx-auto" />
        </div>

        {/* Filters & Sorting Strip */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-8 mb-12 gap-6">
          <div className="flex items-center gap-8 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 scrollbar-none">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-colors whitespace-nowrap ${activeCategory === 'All' ? 'text-[#d4af37]' : 'text-white/40 hover:text-white'}`}
            >
              All Pieces
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-colors whitespace-nowrap ${activeCategory === cat.name ? 'text-[#d4af37]' : 'text-white/40 hover:text-white'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="text-[10px] uppercase tracking-[0.2rem] text-white/40 group-hover:text-white transition-colors">Sort By</span>
              <ChevronDown size={14} className="text-white/40 group-hover:text-white transition-colors" />
            </div>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <Filter size={14} className="text-white/40 group-hover:text-white transition-colors" />
              <span className="text-[10px] uppercase tracking-[0.2rem] text-white/40 group-hover:text-white transition-colors">Filters</span>
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product.id} onClick={() => onProductClick(product)} className="cursor-pointer">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-white/20 uppercase tracking-[0.3em]">No items found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
