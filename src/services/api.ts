import type { Product } from '../config';

const FAKESTORE_API_URL = 'https://fakestoreapi.com';

// Simple In-Memory Cache implementation to avoid re-fetching
// Stores data and a timestamp to manage simple stale-while-revalidate logic
const cache: {
    products: { data: Product[] | null, timestamp: number },
    productDetails: Record<number, { data: Product | null, timestamp: number }>
} = {
    products: { data: null, timestamp: 0 },
    productDetails: {}
};

const CACHE_TTL = 1000 * 60 * 5; // 5 minutes

const formatProduct = (item: any): Product => {
    return {
        id: item.id,
        name: item.title,
        price: Math.round(item.price * 80), // Convert roughly to INR
        image: item.image,
        category: item.category === "men's clothing" ? 'Men'
            : item.category === "women's clothing" ? 'Women'
                : 'Kids',
        description: item.description,
        sizes: ['S', 'M', 'L', 'XL'], // Mock sizes
        isNew: item.rating ? item.rating.rate > 4.5 : false,
    };
};

export const fetchProducts = async (category?: string): Promise<Product[]> => {
    const now = Date.now();
    let allProducts: Product[] = [];

    // Use cached data if valid
    if (cache.products.data && now - cache.products.timestamp < CACHE_TTL) {
        allProducts = cache.products.data;
    } else {
        try {
            const response = await fetch(`${FAKESTORE_API_URL}/products`);
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            allProducts = data.map(formatProduct);

            // Update Cache
            cache.products = {
                data: allProducts,
                timestamp: now
            };
        } catch (error) {
            console.error('Error fetching products:', error);
            // Fallback to stale cache if available
            if (cache.products.data) {
                allProducts = cache.products.data;
            }
        }
    }

    // Filter if category is provided
    if (category && allProducts.length > 0) {
        const targetCategory = category.toLowerCase();
        return allProducts.filter(p => p.category.toLowerCase() === targetCategory);
    }

    return allProducts;
};

export const fetchProductById = async (id: number): Promise<Product | null> => {
    const now = Date.now();
    const cachedProduct = cache.productDetails[id];

    // Use cached data if valid
    if (cachedProduct && now - cachedProduct.timestamp < CACHE_TTL) {
        return cachedProduct.data;
    }

    try {
        const response = await fetch(`${FAKESTORE_API_URL}/products/${id}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        const formatted = formatProduct(data);

        // Update Cache
        cache.productDetails[id] = {
            data: formatted,
            timestamp: now
        };

        return formatted;
    } catch (error) {
        console.error('Error fetching product:', error);
        // Fallback to stale cache if available
        if (cachedProduct) {
            return cachedProduct.data;
        }
        return null;
    }
};
