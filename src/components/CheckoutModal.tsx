import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Mail, Phone, MapPin, User, FileText, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    lang,
    t,
    cart,
    products,
    cartTotal,
    isCheckoutOpen,
    setIsCheckoutOpen,
    createOrder,
    pushToast,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const items = cart
    .map((ci) => {
      const p = products.find((prod) => prod.id === ci.productId);
      return p ? { ...ci, product: p } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const closeAndReset = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => {
      setConfirmedOrder(null);
      setErrors({});
    }, 250);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: Record<string, string> = {};
    if (!customerName.trim()) nextErr.customerName = t.checkout.errName;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = t.checkout.errEmail;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      nextErr.phone = t.checkout.errPhone;
    }
    if (!address.trim() || address.trim().length < 6) {
      nextErr.address = t.checkout.errAddress;
    }

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    const order = createOrder({ customerName, email, phone, address, note });
    setConfirmedOrder(order);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setNote('');
    pushToast(`${t.checkout.successTitle} #${order.id}`);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAndReset}
            className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-ivory rounded-[28px] shadow-float border border-espresso/10"
          >
            <button
              type="button"
              onClick={closeAndReset}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-cream hover:bg-sand flex items-center justify-center text-espresso transition-colors"
              aria-label="Close checkout"
            >
              <X className="w-4 h-4" />
            </button>

            {confirmedOrder ? (
              <div className="p-8 sm:p-12 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>
                <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-medium">
                  {t.checkout.successTitle}
                </h2>
                <p className="text-sm text-taupe mt-3 max-w-md mx-auto">
                  {t.checkout.successSub}
                </p>

                <div className="mt-8 max-w-md mx-auto p-5 rounded-2xl bg-white border border-espresso/10 text-left space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-taupe">{t.checkout.orderIdLabel}</span>
                    <span className="font-semibold text-burgundy">{confirmedOrder.id}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-taupe">{t.checkout.email}</span>
                    <span className="font-medium text-espresso truncate">{confirmedOrder.email}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-taupe">{t.checkout.phone}</span>
                    <span className="font-medium text-espresso">{confirmedOrder.phone}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-taupe shrink-0">{t.checkout.address}</span>
                    <span className="font-medium text-espresso text-right">{confirmedOrder.address}</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-espresso/10">
                    <span className="font-medium text-espresso">{t.cart.total}</span>
                    <span className="font-bold text-espresso">${confirmedOrder.total}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeAndReset}
                  className="mt-8 px-8 h-12 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold transition-colors"
                >
                  {t.checkout.doneBtn}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Form */}
                <form onSubmit={handleSubmit} className="md:col-span-7 p-6 sm:p-8 space-y-4">
                  <div>
                    <h2 className="font-serif text-3xl text-espresso font-medium leading-tight">
                      {t.checkout.title}
                    </h2>
                    <p className="text-xs text-taupe mt-1">{t.checkout.subtitle}</p>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="text-xs font-semibold text-espresso/80 mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-burgundy" />
                      {t.checkout.fullName}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.checkout.fullNamePh}
                      className={`w-full h-11 px-4 rounded-xl bg-white border text-sm text-espresso outline-none transition-all ${
                        errors.customerName
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-espresso/15 focus:border-burgundy focus:ring-2 focus:ring-burgundy/15'
                      }`}
                    />
                    {errors.customerName && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.customerName}</p>
                    )}
                  </div>

                  {/* Email (pochta) */}
                  <div>
                    <label className="text-xs font-semibold text-espresso/80 mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-burgundy" />
                      {t.checkout.email} *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.checkout.emailPh}
                      className={`w-full h-11 px-4 rounded-xl bg-white border text-sm text-espresso outline-none transition-all ${
                        errors.email
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-espresso/15 focus:border-burgundy focus:ring-2 focus:ring-burgundy/15'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-xs font-semibold text-espresso/80 mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-burgundy" />
                      {t.checkout.phone} *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.checkout.phonePh}
                      className={`w-full h-11 px-4 rounded-xl bg-white border text-sm text-espresso outline-none transition-all ${
                        errors.phone
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-espresso/15 focus:border-burgundy focus:ring-2 focus:ring-burgundy/15'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Postal / Delivery address */}
                  <div>
                    <label className="text-xs font-semibold text-espresso/80 mb-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-burgundy" />
                      {t.checkout.address} *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.checkout.addressPh}
                      className={`w-full h-11 px-4 rounded-xl bg-white border text-sm text-espresso outline-none transition-all ${
                        errors.address
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-espresso/15 focus:border-burgundy focus:ring-2 focus:ring-burgundy/15'
                      }`}
                    />
                    {errors.address && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* Note */}
                  <div>
                    <label className="text-xs font-semibold text-espresso/80 mb-1.5 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-taupe" />
                      {t.checkout.note}
                    </label>
                    <textarea
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.checkout.notePh}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-espresso/15 focus:border-burgundy focus:ring-2 focus:ring-burgundy/15 text-sm text-espresso outline-none resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 h-12 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold tracking-wide transition-colors shadow-soft"
                    >
                      {t.checkout.submit}
                    </button>
                    <button
                      type="button"
                      onClick={closeAndReset}
                      className="px-5 h-12 rounded-full bg-cream hover:bg-sand text-espresso text-sm font-medium transition-colors"
                    >
                      {t.checkout.cancel}
                    </button>
                  </div>
                </form>

                {/* Order Summary Sidebar */}
                <div className="md:col-span-5 bg-cream/75 border-t md:border-t-0 md:border-l border-espresso/10 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.2em] text-taupe font-semibold mb-4">
                      {t.checkout.orderSummary}
                    </h3>
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                      {items.map(({ product, quantity }) => (
                        <div key={product.id} className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name[lang]}
                            className="w-12 h-14 rounded-lg object-cover bg-white shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-espresso truncate">
                              {product.name[lang]}
                            </div>
                            <div className="text-[11px] text-taupe">× {quantity}</div>
                          </div>
                          <div className="text-xs font-semibold text-espresso">
                            ${product.price * quantity}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-6 border-t border-espresso/10 space-y-2.5 text-sm">
                    <div className="flex justify-between text-espresso/70">
                      <span>{t.cart.delivery}</span>
                      <span className="text-emerald-700 font-medium">{t.cart.free}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-espresso">
                      <span>{t.cart.total}</span>
                      <span>${cartTotal}</span>
                    </div>
                    <div className="text-[11px] text-taupe flex items-center gap-1.5 pt-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      ENGENE Buyer Protection & 14-day easy returns
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
