import { motion } from 'motion/react';
import { ShoppingCart, Heart } from 'lucide-react';

interface ProductProps {
  product: {
    id: string;
    name: string;
    price: number;
    currency: string;
    image: string;
    category: string;
  };
}

export default function ProductCard({ product }: ProductProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#1a1a1a] mb-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white text-black flex items-center justify-center rounded-full hover:bg-[#d4af37] transition-colors"
          >
            <ShoppingCart size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white text-black flex items-center justify-center rounded-full hover:bg-[#d4af37] transition-colors"
          >
            <Heart size={18} />
          </motion.button>
        </div>

        {/* Categories Tag */}
        <div className="absolute top-4 left-4">
          <span className="bg-black/80 text-white text-[10px] uppercase tracking-widest px-3 py-1 border border-white/10">
            {product.category}
          </span>
        </div>
      </div>

      <div className="text-center transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.2)]">
        <h3 className="text-white text-sm uppercase tracking-wider font-medium mb-2 group-hover:text-[#d4af37] transition-colors">
          {product.name}
        </h3>
        <p className="text-[#d4af37] font-serif tracking-widest text-lg">
          {product.currency}{product.price.toLocaleString()}
        </p>
      </div>
    </motion.div>
  );
}
