import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Menu, X, ShieldCheck, Globe } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Language } from '../types';

const LANGS: { code: Language; label: string }[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export const Header: React.FC = () => {
  const { lang, setLang, t, favorites, cartCount, setIsCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/catalog', label: t.nav.catalog },
    { to: '/favorites', label: t.nav.favorites },
    { to: '/about', label: t.nav.about },
    { to: '/admin', label: t.nav.admin, isAdmin: true },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'glass-nav border-b border-espresso/10 shadow-soft py-3'
            : 'bg-ivory/70 backdrop-blur-md py-4 md:py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="group flex items-center gap-2.5 shrink-0">
            <motion.span
              whileHover={{ rotate: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="w-8 h-8 rounded-full bg-espresso text-ivory flex items-center justify-center font-serif text-base tracking-wider shadow-sm"
            >
              E
            </motion.span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl sm:text-[26px] tracking-[0.22em] font-semibold text-espresso group-hover:text-burgundy transition-colors">
                ENGENE
              </span>
              <span className="text-[9px] uppercase tracking-[0.34em] text-taupe mt-0.5 hidden sm:block">
                Atelier Bags
              </span>
            </div>
          </Link>

          {/* Desktop Nav (5 pages) */}
          <nav className="hidden lg:flex items-center gap-1 bg-cream/65 border border-espresso/8 rounded-full p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="relative px-4 py-2 text-[13px] font-medium tracking-wide rounded-full transition-colors"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-espresso shadow-sm"
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center gap-1.5 ${
                        isActive ? 'text-ivory' : 'text-espresso/75 hover:text-espresso'
                      }`}
                    >
                      {item.isAdmin && <ShieldCheck className="w-3.5 h-3.5" />}
                      {item.label}
                      {item.to === '/favorites' && favorites.length > 0 && (
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                            isActive ? 'bg-ivory/20 text-ivory' : 'bg-burgundy/15 text-burgundy'
                          }`}
                        >
                          {favorites.length}
                        </span>
                      )}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center bg-cream/80 border border-espresso/10 rounded-full p-0.5">
              {LANGS.map((l) => {
                const active = lang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLang(l.code)}
                    className={`relative px-2.5 py-1 text-[11px] font-semibold tracking-wider rounded-full transition-colors ${
                      active ? 'text-ivory' : 'text-espresso/65 hover:text-espresso'
                    }`}
                    aria-label={`Switch language to ${l.label}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeLangPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-burgundy rounded-full"
                      />
                    )}
                    <span className="relative z-10">{l.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Favorites Icon */}
            <Link
              to="/favorites"
              aria-label={t.nav.favorites}
              className="relative w-10 h-10 rounded-full border border-espresso/12 bg-ivory/80 hover:bg-cream flex items-center justify-center text-espresso transition-colors"
            >
              <Heart
                className={`w-[18px] h-[18px] transition-colors ${
                  favorites.length > 0 ? 'fill-burgundy text-burgundy' : ''
                }`}
              />
              {favorites.length > 0 && (
                <motion.span
                  key={favorites.length}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-burgundy text-ivory text-[10px] font-semibold flex items-center justify-center"
                >
                  {favorites.length}
                </motion.span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={t.nav.cart}
              className="relative h-10 px-3 sm:px-4 rounded-full bg-espresso text-ivory hover:bg-burgundy flex items-center gap-2 transition-colors shadow-sm"
            >
              <ShoppingBag className="w-[17px] h-[17px]" />
              <span className="text-xs font-medium tracking-wide hidden sm:inline">
                {t.nav.cart}
              </span>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  className="min-w-[18px] h-[18px] px-1 rounded-full bg-ivory text-espresso text-[10px] font-bold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-full border border-espresso/12 bg-ivory flex items-center justify-center text-espresso"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute right-0 top-0 bottom-0 w-[82vw] max-w-xs bg-ivory shadow-float flex flex-col p-6"
            >
              <div className="flex items-center justify-between pb-6 border-b border-espresso/10">
                <span className="font-serif text-2xl tracking-[0.2em] font-semibold text-espresso">
                  ENGENE
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-espresso"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 py-6 flex-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-espresso text-ivory'
                          : 'text-espresso/80 hover:bg-cream'
                      }`
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      {item.isAdmin && <ShieldCheck className="w-4 h-4" />}
                      {item.label}
                    </span>
                    {item.to === '/favorites' && favorites.length > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-burgundy text-ivory">
                        {favorites.length}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="pt-5 border-t border-espresso/10">
                <div className="flex items-center gap-2 text-xs text-taupe mb-3">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Language / Til / Язык</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLang(l.code)}
                      className={`py-2 rounded-xl text-xs font-semibold tracking-wider transition-colors ${
                        lang === l.code
                          ? 'bg-burgundy text-ivory'
                          : 'bg-cream text-espresso hover:bg-sand'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
