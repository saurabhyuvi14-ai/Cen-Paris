import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchProductById } from '../services/api';
import type { Product } from '../config';
import { Heart, ShoppingBag, ArrowLeft, Plus, Minus, Loader2 } from 'lucide-react';

export function ProductDetailPage() {
    const { productId } = useParams<{ productId: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState<string | undefined>();
    const [quantity, setQuantity] = useState(1);

    const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();

    useEffect(() => {
        const loadProduct = async () => {
            if (productId) {
                setLoading(true);
                const data = await fetchProductById(Number(productId));
                setProduct(data);
                if (data?.sizes?.length) {
                    setSelectedSize(data.sizes[0]);
                }
                setLoading(false);
            }
        };
        loadProduct();

        // Scroll to top when opening product detail
        window.scrollTo(0, 0);
    }, [productId]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price);
    };

    const handleAddToCart = () => {
        if (product) {
            addToCart(product, quantity, selectedSize);
        }
    };

    const handleWishlistToggle = () => {
        if (product) {
            if (isInWishlist(product.id)) {
                removeFromWishlist(product.id);
            } else {
                addToWishlist(product);
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen pt-20 flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-semibold">Product not found</h2>
                <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-black hover:underline">
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-24 max-w-[1440px] mx-auto px-6 lg:px-12">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 mb-8 text-sm text-gray-500 hover:text-black transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Products
            </button>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
                {/* Image */}
                <div className="bg-gray-50 rounded-2xl overflow-hidden p-8 flex items-center justify-center mix-blend-multiply">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto max-h-[600px] object-contain"
                    />
                </div>

                {/* Product Info */}
                <div className="flex flex-col pt-4">
                    <p className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase">
                        {product.category}
                    </p>
                    <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mt-4 leading-tight font-serif" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {product.name}
                    </h1>

                    <p className="text-3xl font-medium mt-6">
                        {formatPrice(product.price)}
                    </p>

                    <div className="w-full h-px bg-gray-200 my-8" />

                    <p className="text-gray-600 leading-relaxed">
                        {product.description}
                    </p>

                    {/* Size Selector */}
                    {product.sizes && (
                        <div className="mt-10">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-sm font-medium">Select Size</p>
                                <button className="text-sm text-gray-500 underline decoration-gray-300 underline-offset-4 hover:text-black">
                                    Size Guide
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`w-14 h-14 border flex items-center justify-center text-sm transition-all duration-300 ${selectedSize === size
                                            ? 'border-black bg-black text-white'
                                            : 'border-gray-200 text-gray-700 hover:border-black'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quantity Selector */}
                    <div className="mt-8">
                        <p className="text-sm font-medium mb-4">Quantity</p>
                        <div className="flex items-center gap-4 border border-gray-200 w-fit rounded-lg overflow-hidden">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="p-4 hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                                <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="p-4 hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 mt-12 mb-8">
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-black text-white py-4 font-medium tracking-wide hover:bg-gray-900 transition-colors flex items-center justify-center gap-3 shadow-xl shadow-black/10 rounded-lg"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            Add to Cart
                        </button>
                        <button
                            onClick={handleWishlistToggle}
                            className={`p-4 border rounded-lg flex items-center justify-center transition-all duration-300 ${isInWishlist(product.id)
                                ? 'border-red-500 bg-red-50 text-red-500 shadow-md shadow-red-500/10'
                                : 'border-gray-200 text-gray-600 hover:border-black hover:text-black shadow-sm'
                                }`}
                        >
                            <Heart className={`w-6 h-6 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                        </button>
                    </div>

                    {/* Product Features */}
                    <div className="mt-6 space-y-4 pt-6 border-t border-gray-100 text-sm text-gray-600">
                        <p className="flex items-center gap-3"><span className="text-green-600">✓</span> Free standard shipping on orders over ₹5,000</p>
                        <p className="flex items-center gap-3"><span className="text-green-600">✓</span> 30-day return policy for unused items</p>
                        <p className="flex items-center gap-3"><span className="text-green-600">✓</span> Secure payment processing</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
