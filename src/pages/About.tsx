import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const LOOKBOOK = [
  '/images/bag-01.jpg',
  '/images/bag-13.jpg',
  '/images/bag-08.jpg',
  '/images/bag-15.jpg',
  '/images/bag-10.jpg',
  '/images/bag-12.jpg',
];

export const About: React.FC = () => {
  const { t } = useStore();

  return (
    <div className="pt-28 md:pt-32 pb-12">
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream border border-espresso/10 text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              <Sparkles className="w-3.5 h-3.5" />
              {t.about.eyebrow}
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl text-espresso font-medium leading-[1.06]">
              {t.about.title}
            </h1>
            <p className="text-base text-espresso/70 leading-relaxed">{t.about.lead}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/catalog"
                className="h-12 px-7 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            <div className="rounded-[28px] overflow-hidden aspect-[4/5] shadow-card border-4 border-white mt-6">
              <img src="/images/bag-03.jpg" alt="ENGENE hobo duo" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-[28px] overflow-hidden aspect-[4/5] shadow-card border-4 border-white">
              <img src="/images/bag-14.jpg" alt="ENGENE suede tote" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="bg-cream/65 border-y border-espresso/8 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-[32px] bg-white border border-espresso/8 shadow-soft space-y-4"
          >
            <div className="text-xs font-serif italic text-burgundy text-xl">01</div>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-medium">
              {t.about.section1Title}
            </h2>
            <p className="text-sm text-espresso/70 leading-relaxed">{t.about.section1Body}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 sm:p-10 rounded-[32px] bg-white border border-espresso/8 shadow-soft space-y-4"
          >
            <div className="text-xs font-serif italic text-burgundy text-xl">02</div>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-medium">
              {t.about.section2Title}
            </h2>
            <p className="text-sm text-espresso/70 leading-relaxed">{t.about.section2Body}</p>
          </motion.div>
        </div>
      </section>

      {/* Lookbook Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <p className="text-xs uppercase tracking-[0.26em] text-burgundy font-semibold">
            {t.about.lookbookEyebrow}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-medium">
            {t.about.lookbookTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {LOOKBOOK.map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="group rounded-[26px] overflow-hidden aspect-[4/5] bg-cream shadow-soft border-2 border-white"
            >
              <img
                src={src}
                alt={`Lookbook ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Showroom info */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-[36px] bg-espresso text-ivory p-8 sm:p-12 shadow-float">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-8 text-center">
            {t.about.section3Title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-ivory/8 border border-ivory/10 space-y-2">
              <MapPin className="w-5 h-5 text-blush" />
              <div className="text-xs uppercase tracking-wider text-ivory/50">
                {t.about.addressLabel}
              </div>
              <div className="text-sm font-medium">{t.about.addressVal}</div>
            </div>
            <div className="p-5 rounded-2xl bg-ivory/8 border border-ivory/10 space-y-2">
              <Phone className="w-5 h-5 text-blush" />
              <div className="text-xs uppercase tracking-wider text-ivory/50">
                {t.about.phoneLabel}
              </div>
              <div className="text-sm font-medium">+998 90 123 45 67</div>
            </div>
            <div className="p-5 rounded-2xl bg-ivory/8 border border-ivory/10 space-y-2">
              <Clock className="w-5 h-5 text-blush" />
              <div className="text-xs uppercase tracking-wider text-ivory/50">
                {t.about.hoursLabel}
              </div>
              <div className="text-sm font-medium">{t.about.hoursVal}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
