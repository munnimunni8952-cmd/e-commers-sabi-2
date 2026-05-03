import { motion } from 'motion/react';
import { Star, DollarSign, Headphones, CheckCircle } from 'lucide-react';

const features = [
  { icon: Star, title: "Exclusive Products" },
  { icon: DollarSign, title: "Affordable Luxury" },
  { icon: Headphones, title: "24/7 Support" },
  { icon: CheckCircle, title: "100% Satisfaction" },
];

export default function PremiumFeatures() {
  return (
    <section className="bg-[#d4af37] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left"
            >
              <feature.icon className="text-black/80" size={24} strokeWidth={1.5} />
              <span className="text-black font-semibold uppercase tracking-widest text-xs">
                {feature.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
