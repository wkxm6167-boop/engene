import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    lang,
    t,
    cart,
    products,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();

  const detailed = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const openCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-ivory shadow-float flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-espresso/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-espresso">
                  <ShoppingBag className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-medium text-espresso leading-none">
                    {t.cart.title}
                  </h2>
                  <p className="text-[11px] text-taupe mt-1">
                    {(() => {
                      const count = detailed.reduce((a, b) => a + b.quantity, 0);
                      if (lang === 'en') return `${count} ${count === 1 ? 'piece' : 'pieces'}`;
                      return `${count} ${t.catalog.items}`;
                    })()}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full bg-cream hover:bg-sand flex items-center justify-center text-espresso transition-colors"
                aria-label="Close cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free delivery ribbon */}
            {detailed.length > 0 && (
              <div className="px-6 py-2.5 bg-burgundy/8 border-b border-burgundy/10 flex items-center gap-2 text-xs text-burgundy font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                {t.cart.freeDeliveryTip}
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {detailed.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center text-taupe mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-espresso">{t.cart.emptyTitle}</h3>
                  <p className="text-sm text-taupe mt-2 max-w-xs">{t.cart.emptySub}</p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-espresso text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-burgundy transition-colors"
                  >
                    {t.cart.continueBtn}
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {detailed.map(({ product, quantity }) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-4 p-3 rounded-2xl bg-white border border-espresso/8 shadow-sm"
                    >
                      <img
                        src={product.image}
                        alt={product.name[lang]}
                        className="w-20 h-24 rounded-xl object-cover bg-cream shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="font-serif text-lg text-espresso truncate leading-tight">
                              {product.name[lang]}
                            </h4>
                            <p className="text-xs text-taupe mt-0.5">${product.price}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="p-1.5 rounded-full text-taupe hover:text-burgundy hover:bg-burgundy/8 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1 bg-cream rounded-full p-0.5 border border-espresso/10">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, quantity - 1)}
                              className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-espresso transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-espresso">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, quantity + 1)}
                              className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-espresso transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-espresso">
                            ${(product.price * quantity).toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {detailed.length > 0 && (
              <div className="px-6 py-5 bg-white border-t border-espresso/10 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-espresso/70">
                    <span>{t.cart.subtotal}</span>
                    <span>${cartTotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-espresso/70">
                    <span>{t.cart.delivery}</span>
                    <span className="text-emerald-700 font-medium">{t.cart.free}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-espresso pt-2 border-t border-espresso/10">
                    <span>{t.cart.total}</span>
                    <div className="text-right">
                      <div>${cartTotal.toFixed(0)}</div>
                      <div className="text-[11px] font-normal text-taupe">
                        {Math.round(cartTotal * 12800).toLocaleString('ru-RU')} so‘m
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openCheckout}
                  className="w-full h-12 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors shadow-soft"
                >
                  {t.cart.checkoutBtn}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
