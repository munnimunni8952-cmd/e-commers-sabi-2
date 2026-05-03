import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star, Heart, Share2, ShieldCheck, Truck, RotateCcw, Plus, Minus, Send, Star as StarIcon } from 'lucide-react';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useCart } from '../context/CartContext';

interface ProductDetailProps {
  product: any;
  onBack: () => void;
}

export default function ProductDetailPage({ product, onBack }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', userName: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Real-time reviews from Firestore
    const reviewsRef = collection(db, 'products', product.id, 'reviews');
    const q = query(reviewsRef, orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setReviews(docs);
    });

    return () => unsubscribe();
  }, [product.id]);

  const handleSubmitReview = async (e: any) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.comment) return;
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'products', product.id, 'reviews'), {
        ...newReview,
        createdAt: serverTimestamp(),
      });
      setNewReview({ rating: 5, comment: '', userName: '' });
    } catch (error) {
      console.error("Error adding review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="pt-40 pb-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Navigation Breadcrumb */}
        <button 
          onClick={onBack}
          className="mb-8 text-white/40 hover:text-[#d4af37] transition-colors text-[10px] uppercase tracking-[0.3em] flex items-center gap-2"
        >
          ← Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* LEFT: Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              layoutId={product.id}
              className="aspect-square bg-[#1a1a1a] overflow-hidden group cursor-zoom-in"
            >
              <img 
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img: string, idx: number) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-square bg-[#1a1a1a] border ${selectedImage === img ? 'border-[#d4af37]' : 'border-transparent'} transition-all`}
                >
                  <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="flex flex-col">
            <span className="text-[#d4af37] uppercase tracking-[0.4em] text-[10px] font-bold mb-4">{product.category}</span>
            <h1 className="text-4xl md:text-5xl text-white font-medium mb-6 uppercase tracking-tight">{product.name}</h1>
            
            <div className="flex items-center gap-6 mb-8">
              <span className="text-3xl text-[#d4af37] font-serif">${product.price.toLocaleString()}</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className={s <= 4 ? 'fill-[#d4af37] text-[#d4af37]' : 'text-white/20'} />
                ))}
                <span className="text-white/40 text-[10px] uppercase tracking-widest ml-2">({reviews.length} Reviews)</span>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed mb-10 text-lg">
              {product.description}
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-white/10 rounded-sm">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 hover:text-[#d4af37] transition-colors"><Minus size={18} /></button>
                  <span className="w-12 text-center text-white">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="p-3 hover:text-[#d4af37] transition-colors"><Plus size={18} /></button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#d4af37] text-black py-4 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </motion.button>
              </div>
              <button className="w-full border border-white/20 text-white py-4 font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-all">
                Buy Now
              </button>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-[#d4af37]" strokeWidth={1} />
                <span className="text-[10px] text-white/40 uppercase tracking-[0.1em]">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={20} className="text-[#d4af37]" strokeWidth={1} />
                <span className="text-[10px] text-white/40 uppercase tracking-[0.1em]">30 Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={20} className="text-[#d4af37]" strokeWidth={1} />
                <span className="text-[10px] text-white/40 uppercase tracking-[0.1em]">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-32">
          <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-8">
            <h2 className="text-3xl text-white font-medium uppercase tracking-[0.1em]">Customer Reviews</h2>
            <button className="text-[#d4af37] border-b border-[#d4af37] pb-1 uppercase tracking-widest text-xs">Write a Review</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Review Form */}
            <div className="lg:col-span-1">
              <div className="bg-[#111] p-8 rounded-sm border border-white/5">
                <h3 className="text-white uppercase tracking-widest text-sm mb-6">Leave a Review</h3>
                <form onSubmit={handleSubmitReview} className="space-y-6">
                  <div>
                    <label className="block text-white/40 text-[10px] uppercase tracking-widest mb-2">Display Name</label>
                    <input 
                      type="text" 
                      value={newReview.userName}
                      onChange={e => setNewReview({ ...newReview, userName: e.target.value })}
                      required
                      placeholder="e.g., Alexander V."
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-xs tracking-widest focus:outline-none focus:border-[#d4af37] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/40 text-[10px] uppercase tracking-widest mb-2">Rating</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map(r => (
                        <button key={r} type="button" onClick={() => setNewReview({ ...newReview, rating: r })}>
                          <Star size={20} className={r <= newReview.rating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-white/20'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/40 text-[10px] uppercase tracking-widest mb-2">Comment</label>
                    <textarea 
                      value={newReview.comment}
                      onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                      required
                      rows={4}
                      placeholder="Share your experience..."
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-xs tracking-widest focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting}
                    className="w-full bg-white/10 text-white py-4 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white/20 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Posting...' : 'Post Review'}
                    <Send size={14} />
                  </motion.button>
                </form>
              </div>
            </div>

            {/* Review List */}
            <div className="lg:col-span-2 space-y-12">
              {reviews.length === 0 ? (
                <div className="py-20 text-center border border-white/5 border-dashed">
                  <p className="text-white/20 uppercase tracking-widest text-sm">No reviews yet. Be the first to share your thoughts.</p>
                </div>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-white/5 pb-12 last:border-0">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 flex items-center justify-center border border-[#d4af37]/30">
                          <span className="text-[#d4af37] text-xs font-bold">{rev.userName?.charAt(0).toUpperCase()}</span>
                        </div>
                        <div>
                          <h4 className="text-white text-sm uppercase tracking-wider">{rev.userName}</h4>
                          <div className="flex items-center gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map(s => (
                              <StarIcon key={s} size={10} className={s <= rev.rating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-white/20'} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] text-white/20 uppercase tracking-widest">
                        {rev.createdAt?.toDate?.() ? rev.createdAt.toDate().toLocaleDateString() : 'Just now'}
                      </span>
                    </div>
                    <p className="text-white/60 leading-relaxed italic text-sm">"{rev.comment}"</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
