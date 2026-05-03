import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onShopNow }: { onShopNow: () => void }) {
  return (
    <section className="relative min-h-screen pt-20 flex items-center overflow-hidden bg-[#0a0a0a]">
      {/* ... existing glow effects ... */}
      <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-[#d4af37]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] bg-[#d4af37]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 relative z-10">
        {/* LEFT: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-semibold"
          >
            Premium Collection
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-medium text-white leading-[1.1] tracking-tight">
            MAKE EVERY <br />
            <span className="text-[#d4af37] italic">MOMENT</span> <br />
            PREMIUM
          </h1>
          
          <p className="text-white/60 text-lg max-w-md leading-relaxed">
            Luxury watches and accessories crafted for elegance and precision. 
            Experience the pinnacle of craftsmanship.
          </p>
          
          <div className="flex flex-wrap items-center gap-6 mt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onShopNow}
              className="bg-[#d4af37] text-black px-10 py-4 font-bold uppercase tracking-widest text-sm flex items-center gap-3 transition-shadow hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
            >
              Shop Now
              <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, borderColor: '#d4af37' }}
              whileTap={{ scale: 0.95 }}
              onClick={onShopNow}
              className="border border-white/20 text-white px-10 py-4 font-medium uppercase tracking-widest text-sm transition-all hover:bg-white/5"
            >
              Explore Collection
            </motion.button>
          </div>

          <div className="flex items-center gap-4 mt-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-[2px] w-12 ${i === 1 ? 'bg-[#d4af37]' : 'bg-white/20'}`} />
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "circOut" }}
          className="relative"
        >
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 1, 0]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="relative z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1200" 
              alt="Luxury Watch" 
              className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(212,175,55,0.2)] scale-110"
              referrerPolicy="no-referrer"
            />
            {/* Reflective overlay simulation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#d4af37]/5 to-transparent opacity-30 mix-blend-overlay pointer-events-none" />
          </motion.div>
          
          {/* Circular glow behind watch */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-[#d4af37]/10 to-transparent opacity-50 blur-3xl pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
