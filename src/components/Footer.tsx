import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Send, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Language } from '../types';
import { CATEGORY_LABELS } from '../i18n';

export const Footer: React.FC = () => {
  const { t, lang, setLang } = useStore();

  const quickCategories = ['crescent', 'hobo', 'tote', 'baguette', 'bowling'] as const;

  return (
    <footer className="bg-espresso text-ivory/90 mt-24 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-burgundy/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-cocoa/50 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-ivory/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-ivory text-espresso flex items-center justify-center font-serif text-xl font-semibold">
                E
              </span>
              <div>
                <div className="font-serif text-3xl tracking-[0.22em] font-semibold text-ivory leading-none">
                  ENGENE
                </div>
                <div className="text-[10px] uppercase tracking-[0.34em] text-ivory/50 mt-1">
                  Atelier Bags
                </div>
              </div>
            </Link>
            <p className="text-sm text-ivory/65 leading-relaxed max-w-sm">{t.footer.about}</p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-ivory/15 hover:bg-ivory hover:text-espresso flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-ivory/15 hover:bg-ivory hover:text-espresso flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.22em] text-ivory/45 font-semibold">
              {t.footer.pages}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-ivory/75 hover:text-ivory transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="text-ivory/75 hover:text-ivory transition-colors">
                  {t.nav.catalog}
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="text-ivory/75 hover:text-ivory transition-colors">
                  {t.nav.favorites}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ivory/75 hover:text-ivory transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-ivory/75 hover:text-ivory transition-colors inline-flex items-center gap-1"
                >
                  {t.nav.admin}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.22em] text-ivory/45 font-semibold">
              {t.footer.categories}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/catalog?category=${cat}`}
                    className="text-ivory/75 hover:text-ivory transition-colors"
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.22em] text-ivory/45 font-semibold">
              {t.footer.contact}
            </h4>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-blush shrink-0" />
                <span>{t.about.addressVal}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blush shrink-0" />
                <a href="tel:+998901234567" className="hover:text-ivory transition-colors">
                  +998 90 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blush shrink-0" />
                <a href="mailto:hello@engene.uz" className="hover:text-ivory transition-colors">
                  hello@engene.uz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>
            © {new Date().getFullYear()} ENGENE. {t.footer.rights} {t.footer.madeWith}
          </p>
          <div className="flex items-center gap-2">
            {(['uz', 'ru', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2.5 py-1 rounded-full uppercase tracking-wider transition-colors ${
                  lang === code
                    ? 'bg-ivory text-espresso font-semibold'
                    : 'text-ivory/60 hover:text-ivory'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
