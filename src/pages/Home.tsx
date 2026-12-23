import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Truck,
  Gift,
  RotateCcw,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Card } from '../components/Card';
import { CATEGORY_LABELS } from '../i18n';
import { BagCategory } from '../types';

const HERO_CATEGORIES: { key: BagCategory; image: string }[] = [
  { key: 'crescent', image: '/images/bag-01.jpg' },
  { key: 'hobo', image: '/images/bag-09.jpg' },
  { key: 'tote', image: '/images/bag-02.jpg' },
  { key: 'baguette', image: '/images/bag-13.jpg' },
  { key: 'bowling', image: '/images/bag-06.jpg' },
  { key: 'clutch', image: '/images/bag-12.jpg' },
];

export const Home: React.FC = () => {
  const { t, lang, products, pushToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featured = products.filter((p) => p.featured).slice(0, 8);
  const newest = [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const promiseIcons = [Truck, Gift, RotateCcw, ShieldCheck];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    pushToast(t.home.newsletterSuccess);
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden editorial-grain">
        <div className="absolute -top-20 right-0 w-[520px] h-[520px] rounded-full bg-blush/35 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sand/60 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-espresso/12 text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t.hero.eyebrow}
            </motion.div>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-[78px] leading-[1.02] tracking-tight text-espresso font-medium">
              {t.hero.titleLine1}
              <br />
              <span className="italic font-normal text-burgundy">{t.hero.titleLine2}</span>
            </h1>

            <p className="text-sm sm:text-base text-espresso/70 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                to="/catalog"
                className="w-full sm:w-auto h-13 px-8 py-3.5 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2.5 transition-all duration-300 shadow-card hover:-translate-y-0.5"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="w-full sm:w-auto h-13 px-7 py-3.5 rounded-full bg-white/80 hover:bg-white border border-espresso/15 text-espresso text-sm font-medium inline-flex items-center justify-center transition-all duration-300"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-espresso/10 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="font-serif text-3xl font-semibold text-espresso">
                  {products.length}+
                </div>
                <div className="text-[11px] text-taupe mt-0.5">{t.hero.stat1Label}</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-espresso">100%</div>
                <div className="text-[11px] text-taupe mt-0.5">{t.hero.stat2Label}</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-espresso">24h</div>
                <div className="text-[11px] text-taupe mt-0.5">{t.hero.stat3Label}</div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-7"
              >
                <div className="relative rounded-[32px] overflow-hidden shadow-float border-4 border-white aspect-[4/5] bg-cream">
                  <img
                    src="/images/bag-04.jpg"
                    alt="ENGENE Cherry Crescent"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-ivory/88 backdrop-blur-md border border-white/60 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-burgundy font-semibold">
                        Signature Edit
                      </div>
                      <div className="font-serif text-lg text-espresso leading-tight">
                        Cerise Baguette
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-espresso">$128</span>
                  </div>
                </div>
              </motion.div>

              <div className="col-span-5 flex flex-col gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[26px] overflow-hidden shadow-card border-4 border-white aspect-[4/5] bg-cream"
                >
                  <img
                    src="/images/bag-11.jpg"
                    alt="ENGENE Ivory Vanity"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[26px] overflow-hidden shadow-card border-4 border-white aspect-square bg-cream"
                >
                  <img
                    src="/images/bag-07.jpg"
                    alt="ENGENE Blush Bow"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="py-4 bg-espresso text-ivory overflow-hidden border-y border-espresso">
        <div className="marquee-track items-center gap-12">
          {[...t.home.marquee, ...t.home.marquee, ...t.home.marquee, ...t.home.marquee].map(
            (word, idx) => (
              <span
                key={idx}
                className="flex items-center gap-12 text-xs tracking-[0.34em] uppercase font-medium text-ivory/85 whitespace-nowrap"
              >
                {word}
                <Sparkles className="w-3.5 h-3.5 text-blush" />
              </span>
            )
          )}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-burgundy font-semibold mb-2">
              {t.home.categoriesEyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-medium">
              {t.home.categoriesTitle}
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-medium text-espresso hover:text-burgundy transition-colors"
          >
            {t.home.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {HERO_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.5 }}
            >
              <Link
                to={`/catalog?category=${cat.key}`}
                className="group block relative rounded-[24px] overflow-hidden aspect-[3/4] bg-cream shadow-soft"
              >
                <img
                  src={cat.image}
                  alt={CATEGORY_LABELS[cat.key][lang]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <div className="font-serif text-xl font-medium">
                    {CATEGORY_LABELS[cat.key][lang]}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-burgundy font-semibold mb-2">
              {t.home.featuredEyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-medium">
              {t.home.featuredTitle}
            </h2>
            <p className="text-sm text-taupe mt-2">{t.home.featuredSub}</p>
          </div>
          <Link
            to="/catalog"
            className="h-11 px-6 rounded-full border border-espresso/15 hover:bg-espresso hover:text-ivory text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors w-fit"
          >
            {t.home.viewAll}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {featured.map((product, i) => (
            <Card key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* EDITORIAL STORY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="rounded-[36px] overflow-hidden bg-cream border border-espresso/8 grid grid-cols-1 lg:grid-cols-12 shadow-card">
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[480px] overflow-hidden">
            <img
              src="/images/bag-14.jpg"
              alt="ENGENE Atelier"
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center gap-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-burgundy font-semibold">
              {t.home.storyEyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-medium leading-[1.08]">
              {t.home.storyTitle}
            </h2>
            <p className="text-sm sm:text-base text-espresso/70 leading-relaxed">
              {t.home.storyBody}
            </p>
            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold transition-colors"
              >
                {t.home.storyCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-burgundy font-semibold mb-2">
              {t.home.newArrivalsEyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-medium">
              {t.home.newArrivalsTitle}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {newest.map((product, i) => (
            <Card key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* PROMISES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.home.promises.map((item, idx) => {
            const Icon = promiseIcons[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-[26px] bg-white border border-espresso/8 shadow-soft space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-cream text-burgundy flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl text-espresso font-medium">{item.title}</h3>
                <p className="text-xs text-espresso/65 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 pb-8">
        <div className="relative overflow-hidden rounded-[36px] bg-burgundy text-ivory p-8 sm:p-14 text-center shadow-float">
          <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-blush/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-espresso/40 blur-3xl pointer-events-none" />

          <div className="relative max-w-xl mx-auto space-y-5">
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
              {t.home.newsletterTitle}
            </h2>
            <p className="text-sm text-ivory/80">{t.home.newsletterSub}</p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory/15 border border-ivory/25 text-sm font-medium">
                <Check className="w-4 h-4 text-emerald-300" />
                {t.home.newsletterSuccess}
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.home.newsletterPlaceholder}
                  className="flex-1 h-12 px-5 rounded-full bg-ivory/95 text-espresso placeholder:text-taupe text-sm outline-none"
                />
                <button
                  type="submit"
                  className="h-12 px-7 rounded-full bg-espresso hover:bg-ink text-ivory text-sm font-semibold tracking-wide transition-colors shrink-0"
                >
                  {t.home.newsletterBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
