import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import { CartProvider } from './context/CartContext';
import { Navigation } from './components/Navigation';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { Footer } from './sections/Footer';
import { siteConfig } from './config';
import './App.css';

// Lazy load pages for Route-based Code Splitting
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then(m => ({ default: m.CategoryPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));

// Global Skeleton Loader for Suspense Fallbacks
function GlobalSkeleton() {
  return (
    <div className="min-h-screen pt-24 px-6 lg:px-12 max-w-[1440px] mx-auto animate-pulse flex flex-col gap-8">
      <div className="h-[40vh] bg-gray-100 rounded-xl w-full"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="flex flex-col gap-4">
            <div className="aspect-[3/4] bg-gray-100 rounded-lg w-full"></div>
            <div className="w-16 h-4 bg-gray-100 rounded"></div>
            <div className="w-full h-6 bg-gray-100 rounded"></div>
            <div className="w-24 h-6 bg-gray-100 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  // Initialize Lenis smooth scroll
  useLenis();

  useEffect(() => {
    if (siteConfig.siteTitle) {
      document.title = siteConfig.siteTitle;
    }
    if (siteConfig.siteDescription) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', siteConfig.siteDescription);
    }
    if (siteConfig.language) {
      document.documentElement.lang = siteConfig.language;
    }
  }, []);

  return (
    <Router>
      <CartProvider>
        <div className="relative w-full overflow-x-hidden">
          {/* Navigation */}
          <Navigation />

          {/* Main Content */}
          <main>
            <Suspense fallback={<GlobalSkeleton />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:productId" element={<ProductDetailPage />} />
                <Route path="/:categoryId" element={<CategoryPage />} />
              </Routes>
            </Suspense>
          </main>

          {/* Shared Footer */}
          <Footer />

          {/* Shared Cart Drawer */}
          <CartDrawer />

          {/* Shared Wishlist Drawer */}
          <WishlistDrawer />
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
