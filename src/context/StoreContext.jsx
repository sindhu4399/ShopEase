import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/products.js';
import { isValidProduct } from '../utils/product.js';
import { getAvailableQuantity } from '../utils/stock.js';

const StoreContext = createContext(null);
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};
const readList = (key) => {
  const value = readStorage(key, []);
  return Array.isArray(value) ? value : [];
};

function readProducts(key) {
  const products = readList(key).filter((product) => isValidProduct(product));
  return [...new Map(products.map((product) => [String(product.id), product])).values()];
}

function readCart() {
  const cart = new Map();
  for (const item of readList('shopease-cart')) {
    if (!isValidProduct(item) || !Number.isSafeInteger(item.quantity) || item.quantity < 1) continue;
    const maxQuantity = getAvailableQuantity(item);
    if (maxQuantity < 1) continue;
    const key = String(item.id);
    const quantity = Math.min(maxQuantity, (cart.get(key)?.quantity ?? 0) + item.quantity);
    cart.set(key, { ...item, quantity });
  }
  return [...cart.values()];
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cart, setCart] = useState(readCart);
  const [wishlist, setWishlist] = useState(() => readProducts('shopease-wishlist'));
  const [recentlyViewed, setRecentlyViewed] = useState(() => readProducts('shopease-recently-viewed').slice(0, 6));
  const [toast, setToast] = useState(null);
  const [storageWarningShown, setStorageWarningShown] = useState(false);

  const notify = useCallback((message, type = 'success') => setToast({ message, type, id: Date.now() }), []);

  const loadProducts = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      setProducts(await getProducts(signal));
    } catch (requestError) {
      if (requestError.name !== 'AbortError') setError(requestError.message || 'Something went wrong while loading products.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, [loadProducts]);

  useEffect(() => {
    try {
      localStorage.setItem('shopease-cart', JSON.stringify(cart));
      localStorage.setItem('shopease-wishlist', JSON.stringify(wishlist));
      localStorage.setItem('shopease-recently-viewed', JSON.stringify(recentlyViewed));
    } catch {
      if (!storageWarningShown) {
        setStorageWarningShown(true);
        notify('Your changes could not be saved in this browser.', 'error');
      }
    }
  }, [cart, wishlist, recentlyViewed, notify, storageWarningShown]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback((product, quantity = 1) => {
    const existing = cart.find((item) => item.id === product.id);
    const requested = Math.floor(Number(quantity));
    const maxQuantity = getAvailableQuantity(product);
    const allowed = Math.min(requested, maxQuantity - (existing?.quantity ?? 0));
    if (!Number.isFinite(requested) || requested < 1 || allowed < 1) {
      notify(`Maximum ${maxQuantity} per item for this order`, 'error');
      return;
    }
    setCart((current) => {
      const currentItem = current.find((item) => item.id === product.id);
      return currentItem
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + allowed } : item)
        : [...current, { ...product, quantity: allowed }];
    });
    notify(allowed < requested ? `Added ${allowed}; the limit is ${maxQuantity} per item` : 'Added to your bag', allowed < requested ? 'neutral' : 'success');
  }, [cart, notify]);

  const updateQuantity = useCallback((id, quantity) => {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    const maxQuantity = getAvailableQuantity(item);
    if (quantity > maxQuantity) {
      notify(`Maximum ${maxQuantity} per item for this order`, 'error');
    }
    const nextQuantity = Math.min(quantity, maxQuantity);
    setCart((current) => nextQuantity < 1
      ? current.filter((entry) => entry.id !== id)
      : current.map((entry) => entry.id === id ? { ...entry, quantity: nextQuantity } : entry));
  }, [cart, notify]);

  const removeFromCart = useCallback((id) => {
    setCart((current) => current.filter((item) => item.id !== id));
    notify('Item removed from your bag');
  }, [notify]);

  const toggleWishlist = useCallback((product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    setWishlist((current) => exists
      ? current.filter((item) => item.id !== product.id)
      : [...current, product]);
    notify(exists ? 'Removed from your wishlist' : 'Saved to your wishlist', exists ? 'neutral' : 'success');
  }, [notify, wishlist]);

  const addRecentlyViewed = useCallback((product) => {
    setRecentlyViewed((current) => [
      product,
      ...current.filter((item) => item.id !== product.id),
    ].slice(0, 6));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const value = useMemo(() => ({
    products, loading, error, reloadProducts: loadProducts, cart, wishlist, recentlyViewed, toast, notify,
    addToCart, updateQuantity, removeFromCart, toggleWishlist, clearCart, cartCount, cartSubtotal,
    addRecentlyViewed,
  }), [products, loading, error, loadProducts, cart, wishlist, recentlyViewed, toast, notify, addToCart, updateQuantity, removeFromCart, toggleWishlist, clearCart, cartCount, cartSubtotal, addRecentlyViewed]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
