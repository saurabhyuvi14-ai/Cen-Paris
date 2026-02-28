import { useRef, useState } from 'react';
import { featuredProductsConfig } from '../config';
import { useCart } from '../context/CartContext';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ArrowRight, ArrowLeft, X, Plus, Minus } from 'lucide-react';

interface ProductQuickViewProps {
  product: typeof featuredProductsConfig[0];
  isOpen: boolean;
  onClose: () => void;
}

function ProductQuickView({ product, isOpen, onClose }: ProductQuickViewProps) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
    onClose();
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 bg-white z-50 md:w-full md:max-w-4xl md:max-h-[90vh] overflow-auto rounded-lg"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
              {/* Image */}
              <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col">
                <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {product.name}
                </h2>
                <p className="text-2xl font-semibold mt-4">{formatPrice(product.price)}</p>
                <p className="text-gray-600 mt-4">{product.description}</p>

                {/* Size Selector */}
                {product.sizes && (
                  <div className="mt-6">
                    <p className="text-sm font-medium mb-3">Size</p>
                    <div className="flex gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-10 h-10 border rounded flex items-center justify-center text-sm transition-colors ${
                            selectedSize === size
                              ? 'border-black bg-black text-white'
                              : 'border-gray-300 hover:border-black'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="mt-6">
                  <p className="text-sm font-medium mb-3">Quantity</p>
                  <div className="flex items-center gap-3 border rounded-lg w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-8">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-black text-white py-4 font-medium tracking-wide hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={handleWishlistToggle}
                    className={`p-4 border transition-colors ${
                      isInWishlist(product.id)
                        ? 'border-red-500 text-red-500'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ProductCard({ product, index }: { product: typeof featuredProductsConfig[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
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

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.6,
          delay: index * 0.1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="group flex-shrink-0 w-[280px] md:w-[320px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-4">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Badges */}
          {product.isNew && (
            <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1">
              NEW
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
              isInWishlist(product.id)
                ? 'bg-red-500 text-white'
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
                onClick={() => setIsQuickViewOpen(true)}
                className="px-4 bg-white/20 text-white hover:bg-white/30 transition-colors"
              >
                View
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

      <ProductQuickView
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
}

export function FeaturedProducts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 340;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollability, 300);
    }
  };

  return (
    <section id="products" className="py-24 lg:py-32 bg-gray-50" ref={sectionRef}>
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="px-6 lg:px-12 flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Curated Selection
            </p>
            <h2
              className="text-4xl lg:text-5xl font-semibold text-black"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Featured Collection
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-4 mt-6 md:mt-0"
          >
            {/* Navigation Arrows */}
            <div className="flex gap-2">
              <button
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className={`p-3 border border-gray-300 transition-colors ${
                  canScrollLeft
                    ? 'hover:bg-black hover:text-white hover:border-black'
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className={`p-3 border border-gray-300 transition-colors ${
                  canScrollRight
                    ? 'hover:bg-black hover:text-white hover:border-black'
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <a
              href="#new-arrivals"
              className="flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Products Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScrollability}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-6 lg:px-12 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredProductsConfig.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
