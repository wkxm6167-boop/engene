import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ToastContainer } from './components/ToastContainer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Favorites } from './pages/Favorites';
import { About } from './pages/About';
import { Admin } from './pages/Admin';

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: 'Paisley Bow Chocolate Crescent',
    category: 'BROWN',
    price: 285000,
    rating: 4.9,
    description: 'Шоколадная сумка полумесяц с шарфом-бантом пейсли.',
    image: 'https://engene.vercel.app/images/bag-01.jpg',
  },
  {
    id: 2,
    name: 'Velvet Wine Sculpted Hobo',
    category: 'BROWN',
    price: 340000,
    rating: 4.8,
    description: 'Скульптурная сумка хобо винного оттенка.',
    image: 'https://i.pinimg.com/736x/34/47/20/344720faf1e0e88f4f8370ed1fb77b80.jpg',
  },
  {
    id: 3,
    name: 'Espresso & Vanilla Crescent Duo',
    category: 'BEIGE',
    price: 310000,
    rating: 4.9,
    description: 'Минималистичная кремово-кофейная сумка на плечо.',
    image: 'https://engene.vercel.app/images/bag-02.jpg',
  },
  {
    id: 4,
    name: 'Cherry Blossom Claret Bag',
    category: 'BROWN',
    price: 275000,
    rating: 4.7,
    description: 'Бордовая ретро-сумка с глянцевым покрытием.',
    image: 'https://engene.vercel.app/images/bag-04.jpg',
  },
  {
    id: 5,
    name: 'Harlee Claret Shoulder Bag',
    category: 'BROWN',
    price: 325000,
    rating: 4.9,
    description: 'Классическая сумка на плечо в оттенке кларет.',
    image: 'https://engene.vercel.app/images/bag-06.jpg',
  },
  {
    id: 6,
    name: 'Mocha Ribbon Mini Tote',
    category: 'BROWN',
    price: 260000,
    rating: 4.8,
    description: 'Компактный мини-тоут оттенка мокко с лентой.',
    image: 'https://engene.vercel.app/images/bag-07.jpg',
  },
  {
    id: 7,
    name: 'Blush Pearl Quilted Bag',
    category: 'PINK',
    price: 330000,
    rating: 4.9,
    description: 'Нежно-розовая стёганая сумка с жемчужной цепочкой.',
    image: 'https://engene.vercel.app/images/bag-09.jpg',
  },
  {
    id: 8,
    name: 'Caramel Scarf Styling Bag',
    category: 'BEIGE',
    price: 295000,
    rating: 4.7,
    description: 'Карамельная сумка со стильным платком.',
    image: 'https://engene.vercel.app/images/bag-10.jpg',
  },
];

const ProductCardsSection: React.FC = () => {
  const [liked, setLiked] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-serif italic text-[#7d233e]">
          Коллекция сумок ENGENE
        </h2>
        <p className="text-sm text-[#8c6772] mt-2">
          Популярные модели в наличии
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURED_PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden border border-[#f3dce3] shadow-sm hover:shadow-md transition-shadow flex flex-col"
          >
            <div className="relative h-72 bg-[#f8eff2] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/600x800/F6E9E4/5C3A31?text=ENGENE+Bag+${product.id}`;
                }}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <button
                type="button"
                onClick={() => toggleLike(product.id)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#c94a6f] flex items-center justify-center shadow text-lg"
                aria-label="Добавить в избранное"
              >
                {liked.includes(product.id) ? '♥' : '♡'}
              </button>
            </div>

            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="tracking-widest text-[#a67886]">
                  {product.category}
                </span>
                <span className="text-[#9e2a4b]">★ {product.rating}</span>
              </div>

              <h3 className="text-lg font-serif italic text-[#3f272e] mt-1 leading-snug">
                {product.name}
              </h3>

              <p className="text-xs text-[#7f626b] mt-1 flex-1">
                {product.description}
              </p>

              <div className="mt-4 pt-3 border-t border-[#f7e6ec] flex items-center justify-between">
                <span className="font-bold text-sm text-[#4a2e37]">
                  {product.price.toLocaleString()} so‘m
                </span>
                <button
                  type="button"
                  className="px-4 py-1.5 rounded-full bg-[#fde8ee] hover:bg-[#c96b88] text-[#9e2a4b] hover:text-white text-xs font-semibold transition-colors"
                >
                  В корзину
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
  >
    {children}
  </motion.div>
);

const AppShell: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const showProductCards =
    location.pathname === '/' || location.pathname === '/catalog';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      {!isAdmin && <Header />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />
            <Route
              path="/catalog"
              element={
                <PageWrapper>
                  <Catalog />
                </PageWrapper>
              }
            />
            <Route
              path="/favorites"
              element={
                <PageWrapper>
                  <Favorites />
                </PageWrapper>
              }
            />
            <Route
              path="/about"
              element={
                <PageWrapper>
                  <About />
                </PageWrapper>
              }
            />
            <Route
              path="/admin"
              element={
                <PageWrapper>
                  <Admin />
                </PageWrapper>
              }
            />
            <Route
              path="*"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>

        {showProductCards && <ProductCardsSection />}
      </main>
      {!isAdmin && <Footer />}
      <CartDrawer />
      <CheckoutModal />
      <ProductDetailModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <HashRouter>
          <AppShell />
        </HashRouter>
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;