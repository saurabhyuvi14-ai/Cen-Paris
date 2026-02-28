import { useRef, useState } from 'react';
import { newArrivalsConfig } from '../config';
import { useCart } from '../context/CartContext';
import { motion, useInView } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';

function ProductCard({ product, index }: { product: typeof newArrivalsConfig[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.sizes?.[0]);
  };

  // Determine column based on index for staggered effect
  const column = index % 3;
  const delay = column * 0.1 + (Math.floor(index / 3) * 0.15);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group break-inside-avoid mb-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative bg-gray-100 rounded-lg overflow-hidden mb-4">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full object-cover"
          style={{ aspectRatio: column === 1 ? '3/4' : '4/5' }}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Badges */}
        {product.isNew && (
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1"
          >
            NEW
          </motion.span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 ${
            isInWishlist(product.id)
              ? 'bg-red-500 text-white opacity-100'
              : 'bg-white/90 text-black hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent"
        >
          <div className="flex gap-2">
            <button
              onClick={handleQuickAdd}
              className="flex-1 bg-white text-black py-3 text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Quick Add
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="px-4 bg-white/20 text-white hover:bg-white/30 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Product Info */}
      <div>
        <p className="text-sm text-gray-500">{product.category}</p>
        <h3 className="font-medium text-gray-900 mt-1 group-hover:text-gray-600 transition-colors">
          {product.name}
        </h3>
        <p className="font-semibold mt-1">{formatPrice(product.price)}</p>
      </div>
    </motion.div>
  );
}

export function NewArrivals() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="new-arrivals" className="py-24 lg:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
            Just Landed
          </p>
          <h2
            className="text-4xl lg:text-5xl font-semibold text-black"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            New Arrivals
          </h2>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto">
            The latest additions to our curated collection. Be the first to discover these exclusive pieces.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {newArrivalsConfig.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-black text-black px-8 py-4 font-medium tracking-wide hover:bg-black hover:text-white transition-all duration-300"
          >
            View All New Arrivals
          </a>
        </motion.div>
      </div>
    </section>
  );
}
