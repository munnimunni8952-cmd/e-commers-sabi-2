import { Truck, Award, RotateCcw, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  { icon: Truck, title: "Free Shipping", desc: "Worldwide Coverage" },
  { icon: Award, title: "Premium Quality", desc: "100% Original" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30 Days Guarantee" },
  { icon: ShieldCheck, title: "Secure Payment", desc: "Encoded Protection" },
];

export default function FeatureStrip() {
  return (
    <section className="bg-[#0a0a0a] border-y border-[#d4af37]/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-5 group"
            >
              <div className="flex-shrink-0 w-12 h-12 border border-[#d4af37]/30 flex items-center justify-center transition-all duration-500 group-hover:border-[#d4af37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <feature.icon className="text-[#d4af37]" size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-white font-medium tracking-wide uppercase text-sm">{feature.title}</h3>
                <p className="text-white/40 text-[11px] uppercase tracking-wider mt-1">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
