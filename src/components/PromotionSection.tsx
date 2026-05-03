import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function PromotionSection({ onNavigate }: { onNavigate: () => void }) {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Dark Blue Luxury */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover="hover"
            onClick={onNavigate}
            className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer"
          >
            <div className="absolute inset-0 bg-[#001f3f]/80 z-10 transition-colors group-hover:bg-[#001f3f]/60" />
            <img 
              src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1200" 
              alt="Promotion 1"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            
            <div className="relative z-20 h-full p-12 flex flex-col justify-end items-start">
              <span className="text-[#d4af37] uppercase tracking-[0.3em] text-[10px] font-bold mb-2">Exclusive</span>
              <h3 className="text-white text-3xl font-medium mb-6">Latest Watches <br /> For You</h3>
              <motion.button
                variants={{
                  hover: { x: 5 }
                }}
                className="flex items-center gap-2 text-white border-b border-white/30 pb-2 text-xs uppercase tracking-widest hover:border-white transition-all"
              >
                Discover More <ArrowRight size={14} />
              </motion.button>
            </div>
            
            {/* Glow effect on hover */}
            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,31,63,0.5)] z-15 pointer-events-none" />
            <motion.div 
              variants={{
                hover: { opacity: 1 }
              }}
              initial={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent z-25 pointer-events-none" 
            />
          </motion.div>

          {/* Card 2: Rich Red Gradient */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover="hover"
            onClick={onNavigate}
            className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#4a0000]/90 to-[#800000]/80 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1200" 
              alt="Promotion 2"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            
            <div className="relative z-20 h-full p-12 flex flex-col justify-end items-start text-left">
              <span className="text-white/60 uppercase tracking-[0.3em] text-[10px] font-bold mb-2">Seasonal Sale</span>
              <h3 className="text-white text-3xl font-medium mb-6">Up to 30% OFF <br /> All Accessories</h3>
              <motion.button
                variants={{
                  hover: { x: 5 }
                }}
                className="flex items-center gap-2 text-white border-b border-white/30 pb-2 text-xs uppercase tracking-widest hover:border-white transition-all"
              >
                Shop Sale <ArrowRight size={14} />
              </motion.button>
            </div>

            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(128,0,0,0.5)] z-15 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
