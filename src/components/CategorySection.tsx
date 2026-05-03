import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { CATEGORIES } from '../constants';

export default function CategorySection({ onCategoryClick }: { onCategoryClick: (category: string) => void }) {
  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-white font-medium mb-4 uppercase tracking-[0.2em]">Our Categories</h2>
          <div className="h-1 w-20 bg-[#d4af37] mx-auto" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-10 md:gap-16">
          {CATEGORIES.map((cat, idx) => {
            const Icon = (Icons as any)[cat.icon];
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover="hover"
                onClick={() => onCategoryClick(cat.name)}
                className="flex flex-col items-center gap-6 group cursor-pointer"
              >
                {/* ... rest unchanged ... */}
                <motion.div
                  variants={{
                    hover: { 
                      scale: 1.1,
                      borderColor: '#d4af37',
                      boxShadow: '0 0 25px rgba(212, 175, 55, 0.3)'
                    }
                  }}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500"
                >
                  {Icon && <Icon className="text-white group-hover:text-[#d4af37] transition-colors" size={32} strokeWidth={1} />}
                </motion.div>
                <span className="text-white/60 group-hover:text-[#d4af37] uppercase text-[10px] tracking-[0.3em] font-medium transition-colors">
                  {cat.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
