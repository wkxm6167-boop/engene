import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { BADGE_LABELS, CATEGORY_LABELS, COLOR_LABELS } from '../i18n';

interface CardProps {
  product: Product;
  index?: number;
}

export const Card: React.FC<CardProps> = ({ product, index = 0 }) => {
  const {
    lang,
    t,
    isFavorite,
    toggleFavorite,
    addToCart,
    setSelectedProductId,
    pushToast,
  } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const fav = isFavorite(product.id);
  const outOfStock = product.stock <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(product.id, 1);
    setJustAdded(true);
    pushToast(`${product.name[lang]} — ${t.card.added}`);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
    pushToast(
      fav
        ? `${product.name[lang]} — ${t.card.removeFav}`
        : `${product.name[lang]} — ${t.card.addFav}`,
      'info'
    );
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      onClick={() => setSelectedProductId(product.id)}
      className="group relative flex flex-col bg-white rounded-[26px] p-2.5 sm:p-3 border border-espresso/8 shadow-soft hover:shadow-card transition-all duration-500 cursor-pointer"
    >
      {/* Image Wrapper */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-cream">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Soft gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md ${
              product.badge === 'bestseller'
                ? 'bg-espresso/90 text-ivory'
                : product.badge === 'limited'
                ? 'bg-burgundy/90 text-ivory'
                : 'bg-ivory/90 text-espresso border border-espresso/10'
            }`}
          >
            {BADGE_LABELS[product.badge][lang]}
          </span>
        )}

        {/* Favorite button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.78 }}
          onClick={handleFav}
          aria-label={fav ? t.card.removeFav : t.card.addFav}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-ivory/90 hover:bg-ivory backdrop-blur-md flex items-center justify-center shadow-sm transition-colors"
        >
          <Heart
            className={`w-[17px] h-[17px] transition-all duration-300 ${
              fav ? 'fill-burgundy text-burgundy scale-110' : 'text-espresso/75 hover:text-burgundy'
            }`}
          />
        </motion.button>

        {/* Quick View pill on hover */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProductId(product.id);
            }}
            className="flex-1 h-10 rounded-full bg-ivory/95 hover:bg-ivory text-espresso text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 backdrop-blur-md shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" />
            {t.card.quickView}
          </button>
        </div>

        {outOfStock && (
          <div className="absolute inset-0 bg-ivory/65 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full bg-espresso text-ivory text-xs font-semibold uppercase tracking-widest">
              {t.card.outOfStock}
            </span>
          </div>
        )}
      </div>

      {/* Meta Info */}
      <div className="flex flex-col flex-1 px-1.5 pt-4 pb-1.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-taupe uppercase tracking-[0.14em] mb-1.5">
          <span>{CATEGORY_LABELS[product.category][lang]}</span>
          <span className="inline-flex items-center gap-1.5 normal-case tracking-normal">
            <span
              className="w-2.5 h-2.5 rounded-full border border-espresso/15"
              style={{ backgroundColor: COLOR_LABELS[product.color].hex }}
            />
            {COLOR_LABELS[product.color].label[lang]}
          </span>
        </div>

        <h3 className="font-serif text-[21px] leading-snug text-espresso font-medium group-hover:text-burgundy transition-colors line-clamp-1">
          {product.name[lang]}
        </h3>

        <p className="text-xs text-espresso/60 leading-relaxed mt-1 line-clamp-2 flex-1">
          {product.description[lang]}
        </p>

        <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-espresso/8">
          <div className="flex flex-col leading-none">
            <span className="text-[19px] font-semibold text-espresso tracking-tight">
              ${product.price}
            </span>
            <span className="text-[10px] text-taupe mt-0.5">
              {Math.round(product.price * 12800).toLocaleString('ru-RU')} so‘m
            </span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            disabled={outOfStock}
            onClick={handleAdd}
            className={`h-10 px-4 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all duration-300 ${
              outOfStock
                ? 'bg-sand text-taupe cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-700 text-ivory'
                : 'bg-espresso text-ivory hover:bg-burgundy shadow-sm'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                {t.card.added}
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                {outOfStock ? t.card.outOfStock : t.card.addToCart}
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};
