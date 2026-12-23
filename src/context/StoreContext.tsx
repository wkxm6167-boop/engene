import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  Language,
  Product,
  CartItem,
  Order,
  OrderStatus,
  ToastMessage,
} from '../types';
import { SEED_PRODUCTS, SEED_ORDERS } from '../data/seed';
import { UI_TEXT } from '../i18n';

const STORAGE_KEYS = {
  products: 'engene_products_v1',
  favorites: 'engene_favorites_v1',
  cart: 'engene_cart_v1',
  orders: 'engene_orders_v1',
  lang: 'engene_lang_v1',
  adminAuth: 'engene_admin_auth_v1',
};

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof UI_TEXT)[Language];
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'rating'>) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  clearFavorites: () => void;
  cart: CartItem[];
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  orders: Order[];
  createOrder: (info: {
    customerName: string;
    email: string;
    phone: string;
    address: string;
    note?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  isAdminAuthed: boolean;
  loginAdmin: (login: string, password: string) => boolean;
  logoutAdmin: () => void;
  toasts: ToastMessage[];
  pushToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => safeLoad<Language>(STORAGE_KEYS.lang, 'uz'));
  const [products, setProducts] = useState<Product[]>(() => safeLoad<Product[]>(STORAGE_KEYS.products, SEED_PRODUCTS));
  const [favorites, setFavorites] = useState<string[]>(() => safeLoad<string[]>(STORAGE_KEYS.favorites, ['eng-01', 'eng-04']));
  const [cart, setCart] = useState<CartItem[]>(() => safeLoad<CartItem[]>(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<Order[]>(() => safeLoad<Order[]>(STORAGE_KEYS.orders, SEED_ORDERS));
  const [isAdminAuthed, setIsAdminAuthed] = useState<boolean>(() => safeLoad<boolean>(STORAGE_KEYS.adminAuth, false));

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.adminAuth, JSON.stringify(isAdminAuthed));
  }, [isAdminAuthed]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, type: ToastMessage['type'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, text, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const addProduct = useCallback((data: Omit<Product, 'id' | 'createdAt' | 'rating'>) => {
    const newProduct: Product = {
      ...data,
      id: `eng-${Date.now().toString(36)}`,
      rating: 4.9,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id: string, patch: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
    setCart((prev) => prev.filter((item) => item.productId !== id));
  }, []);

  const resetCatalog = useCallback(() => {
    setProducts(SEED_PRODUCTS);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const clearFavorites = useCallback(() => setFavorites([]), []);

  const addToCart = useCallback((productId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
  }, []);

  const updateCartQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: qty } : item))
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const createOrder = useCallback(
    (info: {
      customerName: string;
      email: string;
      phone: string;
      address: string;
      note?: string;
    }) => {
      const orderItems = cart
        .map((ci) => {
          const p = products.find((prod) => prod.id === ci.productId);
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name.en,
            image: p.image,
            price: p.price,
            quantity: ci.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      const total = orderItems.reduce((s, item) => s + item.price * item.quantity, 0);
      const order: Order = {
        id: `ENG-${Math.floor(100000 + Math.random() * 900000)}`,
        customerName: info.customerName.trim(),
        email: info.email.trim(),
        phone: info.phone.trim(),
        address: info.address.trim(),
        note: info.note?.trim() || '',
        items: orderItems,
        total,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    [cart, products]
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  const loginAdmin = useCallback((login: string, password: string) => {
    if (login.trim() === 'salom' && password === '0000') {
      setIsAdminAuthed(true);
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthed(false);
  }, []);

  const value: StoreContextValue = {
    lang,
    setLang,
    t: UI_TEXT[lang],
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetCatalog,
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    selectedProductId,
    setSelectedProductId,
    orders,
    createOrder,
    updateOrderStatus,
    isAdminAuthed,
    loginAdmin,
    logoutAdmin,
    toasts,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
