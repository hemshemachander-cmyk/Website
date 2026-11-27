'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { CartItem, Product, User } from './types';

const DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 75;

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: User | null;
  cartOpen: boolean;
  authOpen: boolean;
  authMode: 'login' | 'register';
  deliveryFee: number;
  subtotal: number;
  cartCount: number;
  total: number;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCart: (productId: string) => void;
  login: (email: string, password: string) => { ok: boolean; message?: string };
  register: (name: string, email: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
  setCartOpen: (open: boolean) => void;
  setAuthOpen: (open: boolean) => void;
  setAuthMode: (mode: 'login' | 'register') => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function loadUsers(): Record<string, { name: string; password: string }> {
  return loadJSON('rewear_users', {
    'demo@test.com': { name: 'Demo User', password: '123456' },
  });
}

function saveUsers(users: Record<string, { name: string; password: string }>) {
  window.localStorage.setItem('rewear_users', JSON.stringify(users));
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(loadJSON('rewear_cart', []));
    setWishlist(loadJSON('rewear_wishlist', []));
    setUser(loadJSON<User | null>('rewear_user', null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem('rewear_cart', JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) window.localStorage.setItem('rewear_wishlist', JSON.stringify(wishlist));
  }, [wishlist, hydrated]);
  useEffect(() => {
    if (hydrated) window.localStorage.setItem('rewear_user', JSON.stringify(user));
  }, [user, hydrated]);

  const addToCart = useCallback((product: Product, size: string, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, size, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.size === size ? { ...i, quantity } : i,
      ),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const moveToCart = useCallback(
    (productId: string) => {
      const { products } = require('./products') as { products: Product[] };
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      addToCart(product, 'M', 1);
      setWishlist((prev) => prev.filter((id) => id !== productId));
    },
    [addToCart],
  );

  const login = useCallback((email: string, password: string) => {
    const users = loadUsers();
    const found = users[email.toLowerCase()];
    if (!found) return { ok: false, message: 'No account found with that email.' };
    if (found.password !== password) return { ok: false, message: 'Incorrect password.' };
    setUser({ name: found.name, email: email.toLowerCase() });
    return { ok: true };
  }, []);

  const register = useCallback((name: string, email: string, password: string) => {
    const key = email.toLowerCase();
    const users = loadUsers();
    if (users[key]) return { ok: false, message: 'An account with that email already exists.' };
    users[key] = { name, password };
    saveUsers(users);
    setUser({ name, email: key });
    return { ok: true };
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const subtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [cart],
  );
  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity, 0),
    [cart],
  );
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  const value: StoreContextValue = {
    cart,
    wishlist,
    user,
    cartOpen,
    authOpen,
    authMode,
    deliveryFee,
    subtotal,
    cartCount,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    moveToCart,
    login,
    register,
    logout,
    setCartOpen,
    setAuthOpen,
    setAuthMode,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

export { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD };
