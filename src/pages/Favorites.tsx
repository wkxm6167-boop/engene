import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Card } from '../components/Card';

export const Favorites: React.FC = () => {
  const {
    t,
    products,
    favorites,
    clearFavorites,
    addToCart,
    setIsCartOpen,
    pushToast,
  } = useStore();

  const savedProducts = products.filter((p) => favorites.includes(p.id));

  const handleAddAll = () => {
    let addedCount = 0;
    savedProducts.forEach((p) => {
      if (p.stock > 0) {
        addToCart(p.id, 1);
        addedCount += 1;
      }
    });
    if (addedCount > 0) {
      pushToast(`${addedCount} ${t.catalog.items} — ${t.card.added}`);
      setIsCartOpen(true);
    }
  };

  return (
    <div className="pt-28 md:pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 min-h-[75vh]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.26em] text-burgundy font-semibold">
            {t.favorites.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-espresso font-medium">
            {t.favorites.title}
          </h1>
          <p className="text-sm text-taupe">{t.favorites.subtitle}</p>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddAll}
              className="h-11 px-6 rounded-full bg-espresso hover:bg-burgundy text-ivory text-xs font-semibold tracking-wide inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {t.favorites.addAll}
            </button>
            <button
              type="button"
              onClick={clearFavorites}
              className="h-11 px-5 rounded-full bg-cream hover:bg-sand text-espresso/80 text-xs font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.favorites.clearAll}
            </button>
          </div>
        )}
      </motion.div>

      {savedProducts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-24 px-6 rounded-[36px] bg-white border border-espresso/8 shadow-soft text-center max-w-2xl mx-auto"
        >
          <div className="w-20 h-20 rounded-full bg-blush/35 text-burgundy flex items-center justify-center mx-auto mb-6">
            <Heart className="w-9 h-9" />
          </div>
          <h2 className="font-serif text-4xl text-espresso font-medium">
            {t.favorites.emptyTitle}
          </h2>
          <p className="text-sm text-taupe mt-3 max-w-md mx-auto">{t.favorites.emptySub}</p>
          <Link
            to="/catalog"
            className="mt-8 inline-flex items-center gap-2 h-12 px-8 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold transition-colors"
          >
            {t.favorites.goCatalog}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {savedProducts.map((product, i) => (
            <Card key={product.id} product={product} index={i} />
          ))}
        </motion.div>
      )}
    </div>
  );
};
