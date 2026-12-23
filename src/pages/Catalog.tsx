import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Card } from '../components/Card';
import { BagCategory, BagColor } from '../types';
import { CATEGORY_LABELS, COLOR_LABELS } from '../i18n';

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as BagCategory[];
const ALL_COLORS = Object.keys(COLOR_LABELS) as BagColor[];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export const Catalog: React.FC = () => {
  const { lang, t, products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = (searchParams.get('category') as BagCategory | 'all') || 'all';
  const [category, setCategory] = useState<BagCategory | 'all'>(initialCat);
  const [color, setColor] = useState<BagColor | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category') as BagCategory | null;
    if (paramCat && ALL_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (next: BagCategory | 'all') => {
    setCategory(next);
    if (next === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (color !== 'all' && p.color !== color) return false;
      if (q) {
        const hay = `${p.name.uz} ${p.name.ru} ${p.name.en} ${p.description.uz} ${p.description.ru} ${p.description.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'newest')
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    else sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

    return sorted;
  }, [products, category, color, query, sort]);

  const resetAll = () => {
    setCategory('all');
    setColor('all');
    setQuery('');
    setSort('featured');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="pt-28 md:pt-32 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto mb-12 space-y-3"
      >
        <p className="text-xs uppercase tracking-[0.26em] text-burgundy font-semibold">
          {t.catalog.eyebrow}
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl text-espresso font-medium">
          {t.catalog.title}
        </h1>
        <p className="text-sm text-taupe">{t.catalog.subtitle}</p>
      </motion.div>

      {/* Filter Toolbar */}
      <div className="bg-white/90 backdrop-blur-md rounded-[28px] border border-espresso/8 shadow-soft p-4 sm:p-5 mb-10 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-taupe absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="w-full h-11 pl-11 pr-4 rounded-full bg-cream/70 border border-espresso/10 focus:border-burgundy focus:bg-white text-sm text-espresso outline-none transition-all"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-taupe hidden sm:block" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-11 px-4 py-0 leading-none rounded-full bg-cream/70 border border-espresso/10 text-sm text-espresso font-medium outline-none focus:border-burgundy cursor-pointer flex items-center"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="newest">{t.catalog.sortNewest}</option>
              <option value="price-asc">{t.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.catalog.sortPriceDesc}</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              category === 'all'
                ? 'bg-espresso text-ivory shadow-sm'
                : 'bg-cream/80 text-espresso/75 hover:bg-sand'
            }`}
          >
            {t.catalog.allCategories}
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                category === cat
                  ? 'bg-espresso text-ivory shadow-sm'
                  : 'bg-cream/80 text-espresso/75 hover:bg-sand'
              }`}
            >
              {CATEGORY_LABELS[cat][lang]}
            </button>
          ))}
        </div>

        {/* Color swatches + count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-espresso/8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setColor('all')}
              className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                color === 'all'
                  ? 'border-espresso bg-espresso/10 text-espresso'
                  : 'border-espresso/10 text-taupe hover:text-espresso'
              }`}
            >
              {t.catalog.allColors}
            </button>
            {ALL_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border transition-all ${
                  color === c
                    ? 'border-burgundy bg-burgundy/10 text-burgundy'
                    : 'border-espresso/10 text-espresso/70 hover:border-espresso/30'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: COLOR_LABELS[c].hex }}
                />
                {COLOR_LABELS[c].label[lang]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-taupe shrink-0">
            <span>
              {t.catalog.showing} <strong className="text-espresso">{filtered.length}</strong>{' '}
              {t.catalog.items}
            </span>
            {(category !== 'all' || color !== 'all' || query) && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-burgundy font-semibold hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                {t.catalog.resetFilters}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center rounded-[32px] bg-white border border-espresso/8 shadow-soft">
          <h3 className="font-serif text-3xl text-espresso">{t.catalog.noResultsTitle}</h3>
          <p className="text-sm text-taupe mt-2">{t.catalog.noResultsSub}</p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 px-6 py-2.5 rounded-full bg-espresso text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-burgundy transition-colors"
          >
            {t.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map((product, i) => (
            <Card key={product.id} product={product} index={i} />
          ))}
        </motion.div>
      )}
    </div>
  );
};
