import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Ruler, Layers, Star, Check, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BADGE_LABELS, CATEGORY_LABELS, COLOR_LABELS } from '../i18n';

export const ProductDetailModal: React.FC = () => {
  const {
    lang,
    t,
    products,
    selectedProductId,
    setSelectedProductId,
    isFavorite,
    toggleFavorite,
    addToCart,
    setIsCheckoutOpen,
    pushToast,
  } = useStore();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === selectedProductId);
  const fav = product ? isFavorite(product.id) : false;

  const handleAdd = () => {
    if (!product || product.stock <= 0) return;
    addToCart(product.id, 1);
    setAdded(true);
    pushToast(`${product.name[lang]} — ${t.card.added}`);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleBuyNow = () => {
    if (!product || product.stock <= 0) return;
    addToCart(product.id, 1);
    setSelectedProductId(null);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProductId(null)}
            className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', stiffness: 310, damping: 28 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-ivory rounded-[30px] shadow-float border border-espresso/10 grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelectedProductId(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ivory/90 hover:bg-cream flex items-center justify-center text-espresso shadow-sm transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Image side */}
            <div className="relative bg-cream min-h-[320px] md:min-h-[520px] overflow-hidden md:rounded-l-[30px]">
              <img
                src={product.image}
                alt={product.name[lang]}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-espresso/90 text-ivory text-[10px] font-semibold uppercase tracking-[0.18em]">
                  {BADGE_LABELS[product.badge][lang]}
                </span>
              )}
            </div>

            {/* Details side */}
            <div className="p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-taupe uppercase tracking-[0.18em]">
                  <span>{CATEGORY_LABELS[product.category][lang]}</span>
                  <span className="inline-flex items-center gap-1 text-espresso font-medium normal-case tracking-normal">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {product.rating.toFixed(1)}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-medium leading-tight">
                  {product.name[lang]}
                </h2>

                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-semibold text-burgundy">${product.price}</span>
                  <span className="text-sm text-taupe">
                    {Math.round(product.price * 12800).toLocaleString('ru-RU')} so‘m
                  </span>
                </div>

                <p className="text-sm text-espresso/75 leading-relaxed">
                  {product.description[lang]}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white border border-espresso/8">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-taupe mb-1">
                      <Layers className="w-3.5 h-3.5" />
                      {t.detail.material}
                    </div>
                    <div className="text-xs font-semibold text-espresso">
                      {product.material[lang]}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-espresso/8">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-taupe mb-1">
                      <Ruler className="w-3.5 h-3.5" />
                      {t.detail.dimensions}
                    </div>
                    <div className="text-xs font-semibold text-espresso">{product.dimensions}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-espresso/8">
                    <div className="text-[11px] uppercase tracking-wider text-taupe mb-1">
                      {t.detail.color}
                    </div>
                    <div className="text-xs font-semibold text-espresso flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full border border-espresso/20"
                        style={{ backgroundColor: COLOR_LABELS[product.color].hex }}
                      />
                      {COLOR_LABELS[product.color].label[lang]}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-espresso/8">
                    <div className="text-[11px] uppercase tracking-wider text-taupe mb-1">
                      {t.detail.availability}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        product.stock > 0 ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {product.stock > 0
                        ? `${t.detail.inStock} (${product.stock} ${t.detail.leftSuffix})`
                        : t.detail.outOfStock}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={handleAdd}
                    className={`flex-1 h-12 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                      product.stock <= 0
                        ? 'bg-sand text-taupe cursor-not-allowed'
                        : added
                        ? 'bg-emerald-700 text-ivory'
                        : 'bg-espresso hover:bg-burgundy text-ivory shadow-soft'
                    }`}
                  >
                    {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                    {added ? t.card.added : t.detail.addToCart}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(product.id)}
                    className={`h-12 px-5 rounded-full border text-sm font-medium flex items-center gap-2 transition-colors ${
                      fav
                        ? 'bg-burgundy/10 border-burgundy/30 text-burgundy'
                        : 'bg-white border-espresso/15 text-espresso hover:bg-cream'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${fav ? 'fill-burgundy text-burgundy' : ''}`} />
                    <span className="hidden sm:inline">
                      {fav ? t.detail.saved : t.detail.saveToFav}
                    </span>
                  </button>
                </div>

                {product.stock > 0 && (
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full h-11 rounded-full bg-cream hover:bg-sand text-espresso text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
                  >
                    {t.detail.buyNow}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
