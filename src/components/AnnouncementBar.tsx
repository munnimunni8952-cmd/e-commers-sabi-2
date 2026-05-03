import { motion } from 'motion/react';

export default function AnnouncementBar() {
  const text = "🚚 Free Delivery | 💰 Cash on Delivery Available | 📦 7 Days Delivery Guarantee          ";
  
  return (
    <div className="bg-[#0a0a0a] border-b border-[#d4af37]/20 py-2.5 overflow-hidden whitespace-nowrap sticky top-0 z-[100] shadow-[0_4px_20px_rgba(212,175,55,0.1)]">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="inline-block"
      >
        <span className="text-[#d4af37] text-sm font-medium uppercase tracking-[0.2em] px-4 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">
          {text} {text}
        </span>
      </motion.div>
    </div>
  );
}
