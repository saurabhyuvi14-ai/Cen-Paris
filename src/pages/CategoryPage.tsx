import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import type { Product } from '../config';

export function CategoryPage() {
    const { categoryId } = useParams<{ categoryId: string }>();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const formattedCategory = useMemo(() => {
        return categoryId ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : '';
    }, [categoryId]);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const loadContent = async () => {
            const data = await fetchProducts(formattedCategory);
            // Simulate artificial delay for suspense/skeleton testing locally
            if (isMounted) {
                setProducts(data);
                setLoading(false);
            }
        };

        loadContent();

        return () => {
            isMounted = false;
        };
    }, [formattedCategory]);

    const categoryProducts = useMemo(() => {
        // Ensuring products are unique just in case FakeStore replicates
        const uniqueMap = new Map<number, Product>();
        products.forEach(p => uniqueMap.set(p.id, p));
        return Array.from(uniqueMap.values());
    }, [products]);

    const bannerImage = useMemo(() => {
        const banners: Record<string, string> = {
            men: '/category-men.jpg',
            women: '/category-women.jpg',
            kids: '/category-kids.jpg',
        };
        return banners[categoryId?.toLowerCase() || ''] || '/hero-bg.jpg';
    }, [categoryId]);

    return (
        <div className="pt-20">
            {/* Category Banner */}
            <div className="relative h-[40vh] min-h-[300px] w-full bg-gray-900 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img src={bannerImage} alt={formattedCategory} loading="eager" className="absolute inset-0 w-full h-full object-cover" />
                <div className="relative z-20 text-center text-white">
                    <h1 className="text-5xl md:text-6xl font-semibold mb-4 drop-shadow-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {formattedCategory}
                    </h1>
                    <p className="text-lg tracking-wide uppercase">Discover the Collection</p>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <h3 className="text-lg font-semibold mb-6">Filters</h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-medium mb-3">Sort By</h4>
                                <select className="w-full border p-2 text-sm bg-white cursor-pointer">
                                    <option>Recommended</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Newest</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="flex flex-col gap-4 animate-pulse">
                                        <div className="aspect-[3/4] bg-gray-100 rounded-lg w-full"></div>
                                        <div className="w-16 h-4 bg-gray-100 rounded"></div>
                                        <div className="w-full h-6 bg-gray-100 rounded"></div>
                                        <div className="w-24 h-6 bg-gray-100 rounded"></div>
                                    </div>
                                ))}
                            </div>
                        ) : categoryProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {categoryProducts.map((product, index) => (
                                    <ProductCard key={product.id} product={product} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-gray-500">
                                <p>No products found in this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
