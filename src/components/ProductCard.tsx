import { useRef, useState, useCallback, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, X, Plus, Minus } from 'lucide-react';
import type { Product } from '../config';

interface ProductQuickViewProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
}

export const ProductQuickView = memo(function ProductQuickView({ product, isOpen, onClose }: ProductQuickViewProps) {
    const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0]);
    const [quantity, setQuantity] = useState(1);
    const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();

    const formatPrice = useCallback((price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price);
    }, []);

    const handleAddToCart = useCallback(() => {
        addToCart(product, quantity, selectedSize);
        onClose();
    }, [addToCart, product, quantity, selectedSize, onClose]);

    const handleWishlistToggle = useCallback(() => {
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    }, [isInWishlist, removeFromWishlist, addToWishlist, product]);

    const handleDecrease = useCallback(() => setQuantity((prev) => Math.max(1, prev - 1)), []);
    const handleIncrease = useCallback(() => setQuantity((prev) => prev + 1), []);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 z-50 transition-opacity"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }} // Optimized transition speed
                        className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 bg-white z-50 md:w-full md:max-w-4xl md:max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full z-10 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
                            <div className="aspect-[3/4] bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center mix-blend-multiply">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain p-4"
                                />
                            </div>

                            <div className="flex flex-col">
                                <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
                                <h2 className="text-2xl md:text-3xl font-semibold mt-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                                    {product.name}
                                </h2>
                                <p className="text-2xl font-semibold mt-4">{formatPrice(product.price)}</p>
                                <p className="text-gray-600 mt-4 line-clamp-4">{product.description}</p>

                                {product.sizes && (
                                    <div className="mt-6">
                                        <p className="text-sm font-medium mb-3">Size</p>
                                        <div className="flex gap-2 flex-wrap">
                                            {product.sizes.map((size) => (
                                                <button
                                                    key={size}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={`w-10 h-10 border rounded flex items-center justify-center text-sm transition-colors ${selectedSize === size
                                                        ? 'border-black bg-black text-white'
                                                        : 'border-gray-200 hover:border-black'
                                                        }`}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="mt-6">
                                    <p className="text-sm font-medium mb-3">Quantity</p>
                                    <div className="flex items-center gap-3 border rounded-lg w-fit">
                                        <button
                                            onClick={handleDecrease}
                                            className="p-3 hover:bg-gray-100 transition-colors"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-8 text-center">{quantity}</span>
                                        <button
                                            onClick={handleIncrease}
                                            className="p-3 hover:bg-gray-100 transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-8">
                                    <button
                                        onClick={handleAddToCart}
                                        className="flex-1 bg-black text-white py-4 font-medium tracking-wide hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 rounded-md"
                                    >
                                        <ShoppingBag className="w-5 h-5" />
                                        Add to Cart
                                    </button>
                                    <button
                                        onClick={handleWishlistToggle}
                                        className={`p-4 border rounded-md transition-colors ${isInWishlist(product.id)
                                            ? 'border-red-500 text-red-500 bg-red-50'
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
});

export const ProductCard = memo(function ProductCard({ product, index }: { product: Product; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(cardRef, { once: true, margin: '-50px' });
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();

    const formatPrice = useCallback((price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price);
    }, []);

    const handleWishlistToggle = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    }, [isInWishlist, removeFromWishlist, addToWishlist, product]);

    const handleQuickAdd = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1, product.sizes?.[0]);
    }, [addToCart, product]);

    const handleNavigate = useCallback(() => {
        navigate(`/product/${product.id}`);
    }, [navigate, product.id]);

    const handleOpenQuickView = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsQuickViewOpen(true);
    }, []);

    const handleCloseQuickView = useCallback(() => setIsQuickViewOpen(false), []);

    return (
        <>
            <motion.div
                ref={cardRef}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                    duration: 0.5, // Reduced animation duration
                    delay: (index % 6) * 0.05, // Batched delays
                    ease: "easeOut",
                }}
                className="group flex-shrink-0 w-full md:w-[320px] cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={handleNavigate}
            >
                <div className="relative aspect-[3/4] bg-gray-50 rounded-lg overflow-hidden mb-4 mix-blend-multiply flex items-center justify-center p-4">
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" // Hardware accelerated scale 
                    />

                    {product.isNew && (
                        <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 font-medium z-10 shadow-sm">
                            NEW
                        </span>
                    )}

                    <button
                        onClick={handleWishlistToggle}
                        className={`absolute top-3 right-3 p-2 rounded-full transition-all z-10 shadow-sm ${isInWishlist(product.id)
                            ? 'bg-red-500 text-white shadow-red-500/20'
                            : 'bg-white/90 text-black hover:bg-white hover:scale-110'
                            }`}
                    >
                        <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>

                    <div
                        className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 via-black/30 to-transparent transition-opacity duration-300 z-10 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <div className={`flex gap-2 transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-4'}`}>
                            <button
                                onClick={handleQuickAdd}
                                className="flex-1 bg-white text-black py-2.5 text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 rounded shadow-sm"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                Quick Add
                            </button>
                            <button
                                onClick={handleOpenQuickView}
                                className="px-4 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors rounded shadow-sm font-medium text-sm"
                            >
                                View
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <p className="text-xs text-gray-500 tracking-wider uppercase">{product.category}</p>
                    <h3 className="font-medium text-gray-900 mt-1 truncate group-hover:text-gray-600 transition-colors">
                        {product.name}
                    </h3>
                    <p className="font-semibold text-gray-900 mt-1">{formatPrice(product.price)}</p>
                </div>
            </motion.div>

            <ProductQuickView
                product={product}
                isOpen={isQuickViewOpen}
                onClose={handleCloseQuickView}
            />
        </>
    );
});
