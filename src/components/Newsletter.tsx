import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <span className="text-[#d4af37] uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">Newsletter</span>
          <h2 className="text-3xl md:text-5xl text-white font-medium mb-6 uppercase tracking-[0.2em]">Join The Elite</h2>
          <p className="text-white/40 mb-10 max-w-lg mx-auto leading-relaxed">
            Subscribe to receive updates on new collections, exclusive events, and luxury lifestyle inspiration.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 bg-white/5 border border-white/10 px-6 py-4 text-white uppercase text-xs tracking-widest focus:outline-none focus:border-[#d4af37] transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#d4af37] text-black px-8 py-4 font-bold uppercase tracking-widest text-xs transition-shadow hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
