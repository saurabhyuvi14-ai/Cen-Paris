import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import type { Product } from '../config';

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

interface CartState {
  cartItems: CartItem[];
  wishlistItems: Product[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
}

interface CartDispatch {
  addToCart: (product: Product, quantity?: number, size?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
}

const CartStateContext = createContext<CartState | undefined>(undefined);
const CartDispatchContext = createContext<CartDispatch | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    const savedWishlist = localStorage.getItem('wishlistItems');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToCart = useCallback((product: Product, quantity = 1, size?: string) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id && item.selectedSize === size);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, selectedSize: size }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const addToWishlist = useCallback((product: Product) => {
    setWishlistItems((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: number) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const isInWishlist = useCallback((productId: number) => {
    return wishlistItems.some((item) => item.id === productId);
  }, [wishlistItems]);

  const stateValue = useMemo(() => ({
    cartItems,
    wishlistItems,
    isCartOpen,
    isWishlistOpen
  }), [cartItems, wishlistItems, isCartOpen, isWishlistOpen]);

  const dispatchValue = useMemo(() => ({
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    setIsCartOpen,
    setIsWishlistOpen,
  }), [addToCart, removeFromCart, updateQuantity, clearCart, addToWishlist, removeFromWishlist, isInWishlist]);

  return (
    <CartStateContext.Provider value={stateValue}>
      <CartDispatchContext.Provider value={dispatchValue}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

// Hook that provides everything to keep backwards compatibility without changing all files
export function useCart() {
  const state = useContext(CartStateContext);
  const dispatch = useContext(CartDispatchContext);

  if (state === undefined || dispatch === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }

  const cartTotal = useMemo(() => state.cartItems.reduce((total, item) => total + item.price * item.quantity, 0), [state.cartItems]);
  const cartCount = useMemo(() => state.cartItems.reduce((count, item) => count + item.quantity, 0), [state.cartItems]);
  const wishlistCount = state.wishlistItems.length;

  return useMemo(() => ({
    ...state,
    ...dispatch,
    cartTotal,
    cartCount,
    wishlistCount,
  }), [state, dispatch, cartTotal, cartCount, wishlistCount]);
}

// Hooks specifically for state and dispatch (Optional, for deep component optimization in the future)
export function useCartState() {
  const context = useContext(CartStateContext);
  if (context === undefined) throw new Error('useCartState must be used within a CartProvider');
  return context;
}

export function useCartDispatch() {
  const context = useContext(CartDispatchContext);
  if (context === undefined) throw new Error('useCartDispatch must be used within a CartProvider');
  return context;
}
