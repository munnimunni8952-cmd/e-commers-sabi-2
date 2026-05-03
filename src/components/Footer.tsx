import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 border-2 border-[#d4af37] rounded-sm rotate-45" />
                <span className="text-[#d4af37] font-serif text-2xl font-bold relative z-10">S</span>
              </div>
              <span className="text-2xl font-sans font-medium tracking-tighter text-[#d4af37]">SURPRIZO LUX</span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8 max-w-xs">
              Redefining luxury and elegance for the modern connoisseur. 
              Crafting timeless pieces that celebrate life's most premium moments.
            </p>
            <div className="flex gap-6">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="text-white/40 hover:text-[#d4af37] transition-colors">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white uppercase tracking-widest text-sm font-semibold mb-8">Collections</h4>
            <ul className="space-y-4">
              {['Watches', 'Sunglasses', 'Bracelets', 'Perfumes', 'Wallets'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-[#d4af37] transition-colors text-sm uppercase tracking-wider">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white uppercase tracking-widest text-sm font-semibold mb-8">Customer Care</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Shipping Policy', 'Returns & Exchanges', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-[#d4af37] transition-colors text-sm uppercase tracking-wider">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white uppercase tracking-widest text-sm font-semibold mb-8">Boutique</h4>
            <div className="text-white/40 text-sm leading-relaxed mb-6">
              789 Luxury Avenue, <br />
              New Delhi, India 110001
            </div>
            <div className="text-white/40 text-sm mb-2">contact@surprizolux.com</div>
            <div className="text-white/40 text-sm">+91 (11) 2345 6789</div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">
            © {currentYear} SURPRIZO LUX. ALL RIGHTS RESERVED.
          </p>
          
          <div className="flex items-center gap-6 opacity-30">
            {/* Payment Icons Simulation */}
            <span className="text-white text-[10px] border border-white px-2 py-1 uppercase tracking-widest">VISA</span>
            <span className="text-white text-[10px] border border-white px-2 py-1 uppercase tracking-widest">MASTERCARD</span>
            <span className="text-white text-[10px] border border-white px-2 py-1 uppercase tracking-widest">PAYPAL</span>
            <span className="text-white text-[10px] border border-white px-2 py-1 uppercase tracking-widest">AMEX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
