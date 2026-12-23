import React, { useMemo, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Search,
  Eye,
  EyeOff,
  ArrowLeft,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Upload,
  X,
  Check,
  Mail,
  Phone,
  MapPin,
  RotateCcw,
  Menu,
  Grid3X3,
  List,
  Lock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useStore } from '../context/StoreContext';
import {
  BagCategory,
  BagColor,
  Language,
  OrderStatus,
  Product,
} from '../types';
import {
  BADGE_LABELS,
  CATEGORY_LABELS,
  COLOR_LABELS,
  STATUS_LABELS,
} from '../i18n';

type AdminTab = 'overview' | 'products' | 'orders' | 'settings';

const CATEGORIES = Object.keys(CATEGORY_LABELS) as BagCategory[];
const COLORS = Object.keys(COLOR_LABELS) as BagColor[];
const ORDER_STATUSES: OrderStatus[] = ['new', 'processing', 'shipped', 'delivered', 'cancelled'];
const CHART_COLORS = ['#5C1E28', '#3D2A23', '#B5A392', '#A56D43', '#D49BA1', '#1F1B19', '#8A6A5C'];

const PRESET_IMAGES = Array.from({ length: 20 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `/images/bag-${num}.jpg`;
});

const STATUS_BADGE_STYLE: Record<OrderStatus, string> = {
  new: 'bg-sky-100 text-sky-800 border-sky-200',
  processing: 'bg-amber-100 text-amber-800 border-amber-200',
  shipped: 'bg-violet-100 text-violet-800 border-violet-200',
  delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
};

interface ProductFormState {
  image: string;
  name: { uz: string; ru: string; en: string };
  description: { uz: string; ru: string; en: string };
  material: { uz: string; ru: string; en: string };
  price: string;
  stock: string;
  dimensions: string;
  category: BagCategory;
  color: BagColor;
  badge: '' | 'new' | 'bestseller' | 'limited';
  featured: boolean;
}

const EMPTY_FORM: ProductFormState = {
  image: '/images/bag-01.jpg',
  name: { uz: '', ru: '', en: '' },
  description: { uz: '', ru: '', en: '' },
  material: { uz: 'Tabiiy charm', ru: 'Натуральная кожа', en: 'Genuine leather' },
  price: '125',
  stock: '10',
  dimensions: '26 × 16 × 8 cm',
  category: 'crescent',
  color: 'espresso',
  badge: 'new',
  featured: false,
};

export const Admin: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetCatalog,
    orders,
    updateOrderStatus,
    isAdminAuthed,
    loginAdmin,
    logoutAdmin,
    pushToast,
  } = useStore();

  // Login State
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginErr, setLoginErr] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  // Dashboard UI state
  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);
  const [productQuery, setProductQuery] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<BagCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | 'all'>('all');

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formLang, setFormLang] = useState<Language>(lang);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Metrics & chart data
  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0),
    [orders]
  );
  const lowStockProducts = useMemo(() => products.filter((p) => p.stock <= 5), [products]);

  const weeklySales = useMemo(() => {
    const base = [
      { day: 'Mon', revenue: 420, orders: 3 },
      { day: 'Tue', revenue: 680, orders: 5 },
      { day: 'Wed', revenue: 540, orders: 4 },
      { day: 'Thu', revenue: 890, orders: 6 },
      { day: 'Fri', revenue: 1120, orders: 8 },
      { day: 'Sat', revenue: 1380, orders: 10 },
      { day: 'Sun', revenue: 740 + totalRevenue * 0.4, orders: orders.length + 2 },
    ];
    return base.map((b) => ({ ...b, revenue: Math.round(b.revenue) }));
  }, [totalRevenue, orders.length]);

  const categoryChartData = useMemo(() => {
    const map = new Map<BagCategory, number>();
    products.forEach((p) => {
      map.set(p.category, (map.get(p.category) || 0) + 1);
    });
    return Array.from(map.entries()).map(([key, value]) => ({
      name: CATEGORY_LABELS[key][lang],
      value,
    }));
  }, [products, lang]);

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (productCatFilter !== 'all' && p.category !== productCatFilter) return false;
      if (q) {
        const hay = `${p.name.uz} ${p.name.ru} ${p.name.en} ${p.description.uz} ${p.description.ru} ${p.description.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, productQuery, productCatFilter]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  // Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(loginInput, passwordInput);
    if (!ok) {
      setLoginErr(true);
      setShakeKey((k) => k + 1);
    } else {
      setLoginErr(false);
      setLoginInput('');
      setPasswordInput('');
      pushToast('Welcome to ENGENE Admin Console');
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormLang(lang);
    setShowGalleryPicker(false);
    setIsFormOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingId(p.id);
    setForm({
      image: p.image,
      name: { ...p.name },
      description: { ...p.description },
      material: { ...p.material },
      price: String(p.price),
      stock: String(p.stock),
      dimensions: p.dimensions,
      category: p.category,
      color: p.color,
      badge: p.badge || '',
      featured: Boolean(p.featured),
    });
    setFormLang(lang);
    setShowGalleryPicker(false);
    setIsFormOpen(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      pushToast('Image should be smaller than 4MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackName = form.name.uz.trim() || form.name.ru.trim() || form.name.en.trim();
    const fallbackDesc =
      form.description.uz.trim() || form.description.ru.trim() || form.description.en.trim();
    const fallbackMat =
      form.material.uz.trim() || form.material.ru.trim() || form.material.en.trim() || 'Leather';

    if (!fallbackName) {
      pushToast('Please enter a product name', 'error');
      return;
    }
    const payload = {
      image: form.image.trim() || '/images/bag-01.jpg',
      name: {
        uz: form.name.uz.trim() || fallbackName,
        ru: form.name.ru.trim() || fallbackName,
        en: form.name.en.trim() || fallbackName,
      },
      description: {
        uz: form.description.uz.trim() || fallbackDesc || fallbackName,
        ru: form.description.ru.trim() || fallbackDesc || fallbackName,
        en: form.description.en.trim() || fallbackDesc || fallbackName,
      },
      material: {
        uz: form.material.uz.trim() || fallbackMat,
        ru: form.material.ru.trim() || fallbackMat,
        en: form.material.en.trim() || fallbackMat,
      },
      price: Math.max(1, Number(form.price) || 0),
      stock: Math.max(0, Math.floor(Number(form.stock) || 0)),
      dimensions: form.dimensions.trim() || '25 × 16 × 8 cm',
      category: form.category,
      color: form.color,
      badge: form.badge ? form.badge : null,
      featured: form.featured,
    };

    if (editingId) {
      updateProduct(editingId, payload);
      pushToast(t.admin.savedToast);
    } else {
      addProduct(payload);
      pushToast(t.admin.createdToast);
    }
    setIsFormOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    pushToast(t.admin.deletedToast, 'info');
    setDeleteTarget(null);
  };

  // === LOGIN GATE ===
  if (!isAdminAuthed) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-4 sm:p-6">
        <motion.div
          key={shakeKey}
          initial={{ opacity: 0, y: 18 }}
          animate={
            loginErr
              ? { opacity: 1, y: 0, x: [0, -10, 10, -6, 6, 0] }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.45 }}
          className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-[36px] overflow-hidden bg-white border border-espresso/10 shadow-float"
        >
          {/* Editorial Visual Left */}
          <div className="hidden md:flex md:col-span-6 relative bg-espresso overflow-hidden flex-col justify-between p-10 text-ivory">
            <img
              src="/images/bag-13.jpg"
              alt="ENGENE Atelier"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/30" />
            <div className="relative z-10 flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-ivory text-espresso flex items-center justify-center font-serif text-lg font-semibold">
                E
              </span>
              <span className="font-serif text-2xl tracking-[0.22em] font-semibold">ENGENE</span>
            </div>
            <div className="relative z-10 space-y-2">
              <div className="text-xs uppercase tracking-[0.26em] text-blush">Atelier Console</div>
              <h2 className="font-serif text-4xl leading-tight font-medium">
                Craft, curate &amp; manage your collection.
              </h2>
            </div>
          </div>

          {/* Form Right */}
          <div className="md:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe hover:text-espresso transition-colors mb-8 w-fit"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.admin.backToStore}
            </Link>

            <div className="w-12 h-12 rounded-2xl bg-burgundy/10 text-burgundy flex items-center justify-center mb-5">
              <Lock className="w-5 h-5" />
            </div>

            <h1 className="font-serif text-4xl text-espresso font-medium leading-tight">
              {t.admin.loginTitle}
            </h1>
            <p className="text-sm text-taupe mt-1.5 mb-7">{t.admin.loginSub}</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-espresso/80 mb-1.5">
                  {t.admin.loginLabel}
                </label>
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => {
                    setLoginInput(e.target.value);
                    setLoginErr(false);
                  }}
                  placeholder={t.admin.loginPh}
                  autoComplete="username"
                  className="w-full h-12 px-4 rounded-xl bg-cream/60 border border-espresso/15 focus:border-burgundy focus:bg-white text-sm text-espresso outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso/80 mb-1.5">
                  {t.admin.passLabel}
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setLoginErr(false);
                    }}
                    placeholder={t.admin.passPh}
                    autoComplete="current-password"
                    className="w-full h-12 pl-4 pr-11 rounded-xl bg-cream/60 border border-espresso/15 focus:border-burgundy focus:bg-white text-sm text-espresso outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe hover:text-espresso p-1"
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginErr && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                  {t.admin.loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold tracking-wide transition-colors shadow-soft mt-2"
              >
                {t.admin.loginBtn}
              </button>
            </form>

            {/* Quick language toggle */}
            <div className="flex items-center gap-2 mt-8 pt-6 border-t border-espresso/10">
              {(['uz', 'ru', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                    lang === code
                      ? 'bg-espresso text-ivory'
                      : 'bg-cream text-taupe hover:text-espresso'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // === AUTHENTICATED ADMIN CONSOLE ===
  const navItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'overview', label: t.admin.sidebar.overview, icon: LayoutDashboard },
    { id: 'products', label: t.admin.sidebar.products, icon: Package, badge: products.length },
    {
      id: 'orders',
      label: t.admin.sidebar.orders,
      icon: ShoppingCart,
      badge: orders.filter((o) => o.status === 'new').length || undefined,
    },
    { id: 'settings', label: t.admin.sidebar.settings, icon: Settings },
  ];

  const renderSidebar = () => (
    <div className="flex flex-col h-full bg-espresso text-ivory p-5">
      <div className="flex items-center justify-between pb-6 mb-4 border-b border-ivory/10">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-full bg-ivory text-espresso flex items-center justify-center font-serif text-lg font-semibold">
            E
          </span>
          <div>
            <div className="font-serif text-xl tracking-[0.2em] font-semibold leading-none">
              ENGENE
            </div>
            <div className="text-[9px] uppercase tracking-[0.3em] text-ivory/50 mt-1">
              Admin Studio
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-ivory/10"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSidebarMobileOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                active
                  ? 'bg-ivory text-espresso shadow-sm'
                  : 'text-ivory/70 hover:bg-ivory/10 hover:text-ivory'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4" />
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                    active ? 'bg-burgundy text-ivory' : 'bg-ivory/15 text-ivory'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="pt-5 border-t border-ivory/10 space-y-2">
        <Link
          to="/"
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-ivory/70 hover:text-ivory hover:bg-ivory/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.admin.backToStore}
        </Link>
        <button
          type="button"
          onClick={logoutAdmin}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-blush hover:bg-burgundy/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          {t.admin.sidebar.logout}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F1EB] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {renderSidebar()}
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarMobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarMobileOpen(false)}
              className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute left-0 top-0 bottom-0 w-72 shadow-float"
            >
              {renderSidebar()}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/85 backdrop-blur-md border-b border-espresso/10 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarMobileOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl bg-cream flex items-center justify-center text-espresso"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-medium leading-none">
              {navItems.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-cream rounded-full p-0.5 border border-espresso/10">
              {(['uz', 'ru', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                    lang === code ? 'bg-burgundy text-ivory' : 'text-taupe hover:text-espresso'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={openAddModal}
              className="h-9 px-4 rounded-full bg-espresso hover:bg-burgundy text-ivory text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.admin.addProduct}</span>
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-8">
          {/* === OVERVIEW TAB === */}
          {tab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                {[
                  {
                    label: t.admin.kpi.revenue,
                    value: `$${totalRevenue.toLocaleString()}`,
                    sub: '+18.4% vs last week',
                    icon: DollarSign,
                    tint: 'bg-emerald-50 text-emerald-700',
                  },
                  {
                    label: t.admin.kpi.orders,
                    value: String(orders.length),
                    sub: `${orders.filter((o) => o.status === 'new').length} new pending`,
                    icon: ShoppingCart,
                    tint: 'bg-sky-50 text-sky-700',
                  },
                  {
                    label: t.admin.kpi.products,
                    value: String(products.length),
                    sub: `${products.filter((p) => p.featured).length} featured`,
                    icon: Package,
                    tint: 'bg-burgundy/10 text-burgundy',
                  },
                  {
                    label: t.admin.kpi.lowStock,
                    value: String(lowStockProducts.length),
                    sub: '≤ 5 pcs remaining',
                    icon: AlertTriangle,
                    tint: 'bg-amber-50 text-amber-700',
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="p-5 rounded-3xl bg-white border border-espresso/8 shadow-soft flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs font-medium text-taupe">{kpi.label}</p>
                        <div className="font-serif text-4xl font-semibold text-espresso mt-1.5">
                          {kpi.value}
                        </div>
                        <p className="text-[11px] text-taupe mt-1.5 inline-flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 text-emerald-600" />
                          {kpi.sub}
                        </p>
                      </div>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${kpi.tint}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-8 p-6 rounded-3xl bg-white border border-espresso/8 shadow-soft">
                  <h2 className="font-serif text-2xl text-espresso font-medium mb-4">
                    {t.admin.charts.salesTitle}
                  </h2>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={weeklySales}>
                        <defs>
                          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#5C1E28" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#5C1E28" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E8DFD3" />
                        <XAxis dataKey="day" stroke="#9C8C7E" fontSize={12} />
                        <YAxis stroke="#9C8C7E" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 16,
                            border: '1px solid #E8DFD3',
                            backgroundColor: '#FAF7F2',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#5C1E28"
                          strokeWidth={2.5}
                          fill="url(#revGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="xl:col-span-4 p-6 rounded-3xl bg-white border border-espresso/8 shadow-soft">
                  <h2 className="font-serif text-2xl text-espresso font-medium mb-4">
                    {t.admin.charts.categoryTitle}
                  </h2>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryChartData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={50}
                          outerRadius={82}
                          paddingAngle={3}
                        >
                          {categoryChartData.map((_, i) => (
                            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {categoryChartData.map((d, i) => (
                      <span key={d.name} className="inline-flex items-center gap-1.5 text-[11px] text-espresso/80">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                        />
                        {d.name} ({d.value})
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="p-6 rounded-3xl bg-white border border-espresso/8 shadow-soft">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-serif text-2xl text-espresso font-medium">
                    {t.admin.recentOrders}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab('orders')}
                    className="text-xs font-semibold text-burgundy hover:underline"
                  >
                    {t.home.viewAll} →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-[11px] uppercase tracking-wider text-taupe border-b border-espresso/10">
                        <th className="pb-3 pr-4">ID</th>
                        <th className="pb-3 pr-4">Customer</th>
                        <th className="pb-3 pr-4">Phone</th>
                        <th className="pb-3 pr-4">Total</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-espresso/8">
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o.id}>
                          <td className="py-3.5 pr-4 font-semibold text-espresso">{o.id}</td>
                          <td className="py-3.5 pr-4 text-espresso/85">{o.customerName}</td>
                          <td className="py-3.5 pr-4 text-taupe">{o.phone}</td>
                          <td className="py-3.5 pr-4 font-semibold text-espresso">${o.total}</td>
                          <td className="py-3.5">
                            <span
                              className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border ${STATUS_BADGE_STYLE[o.status]}`}
                            >
                              {STATUS_LABELS[o.status][lang]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* === PRODUCTS TAB === */}
          {tab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="font-serif text-3xl text-espresso font-medium">
                    {t.admin.productsTitle}
                  </h2>
                  <p className="text-sm text-taupe">{t.admin.productsSub}</p>
                </div>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="h-11 px-6 rounded-full bg-espresso hover:bg-burgundy text-ivory text-xs font-semibold inline-flex items-center gap-2 transition-colors shadow-soft w-fit"
                >
                  <Plus className="w-4 h-4" />
                  {t.admin.addProduct}
                </button>
              </div>

              {/* Filters */}
              <div className="p-4 rounded-3xl bg-white border border-espresso/8 shadow-soft flex flex-col md:flex-row gap-3 items-stretch md:items-center">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-taupe absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder={t.admin.searchProducts}
                    className="w-full h-10 pl-10 pr-4 rounded-full bg-cream/70 border border-espresso/10 text-sm outline-none focus:border-burgundy"
                  />
                </div>
                <select
                  value={productCatFilter}
                  onChange={(e) => setProductCatFilter(e.target.value as BagCategory | 'all')}
                  className="h-10 px-4 py-0 leading-none rounded-full bg-cream/70 border border-espresso/10 text-sm text-espresso outline-none"
                >
                  <option value="all">{t.catalog.allCategories}</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {CATEGORY_LABELS[c][lang]}
                    </option>
                  ))}
                </select>
                <div className="flex items-center bg-cream rounded-full p-0.5 self-start md:self-auto">
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded-full transition-colors ${
                      viewMode === 'table' ? 'bg-white text-espresso shadow-sm' : 'text-taupe'
                    }`}
                    aria-label="Table view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-full transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-espresso shadow-sm' : 'text-taupe'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {viewMode === 'table' ? (
                <div className="bg-white rounded-3xl border border-espresso/8 shadow-soft overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-cream/60 text-[11px] uppercase tracking-wider text-taupe border-b border-espresso/10">
                        <tr>
                          <th className="py-3.5 pl-5 pr-4">{t.admin.tableHeaders.product}</th>
                          <th className="py-3.5 px-4">{t.admin.tableHeaders.category}</th>
                          <th className="py-3.5 px-4">{t.admin.tableHeaders.price}</th>
                          <th className="py-3.5 px-4">{t.admin.tableHeaders.stock}</th>
                          <th className="py-3.5 px-4">{t.admin.tableHeaders.badge}</th>
                          <th className="py-3.5 pl-4 pr-5 text-right">
                            {t.admin.tableHeaders.actions}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-espresso/8">
                        {filteredProducts.map((p) => (
                          <tr key={p.id} className="hover:bg-ivory/60 transition-colors">
                            <td className="py-3 pl-5 pr-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.image}
                                  alt={p.name[lang]}
                                  className="w-12 h-14 rounded-xl object-cover bg-cream shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="font-serif text-lg text-espresso font-medium leading-tight truncate max-w-[240px]">
                                    {p.name[lang]}
                                  </div>
                                  <div className="text-[11px] text-taupe truncate max-w-[240px]">
                                    {p.description[lang]}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-xs text-espresso/80">
                              {CATEGORY_LABELS[p.category][lang]}
                            </td>
                            <td className="py-3 px-4 font-semibold text-espresso">${p.price}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                  p.stock === 0
                                    ? 'bg-red-100 text-red-700'
                                    : p.stock <= 5
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {p.stock}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              {p.badge ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-burgundy/10 text-burgundy text-[11px] font-semibold">
                                  {BADGE_LABELS[p.badge][lang]}
                                </span>
                              ) : (
                                <span className="text-taupe text-xs">—</span>
                              )}
                            </td>
                            <td className="py-3 pl-4 pr-5">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(p)}
                                  className="w-8 h-8 rounded-full bg-cream hover:bg-espresso hover:text-ivory text-espresso flex items-center justify-center transition-colors"
                                  title="Edit"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget(p)}
                                  className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 flex items-center justify-center transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-3xl bg-white border border-espresso/8 p-3 shadow-soft flex flex-col"
                    >
                      <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream mb-3 relative">
                        <img
                          src={p.image}
                          alt={p.name[lang]}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-espresso/85 text-ivory text-[11px] font-semibold">
                          ${p.price}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl text-espresso font-medium truncate">
                        {p.name[lang]}
                      </h3>
                      <p className="text-xs text-taupe line-clamp-2 mt-0.5 flex-1">
                        {p.description[lang]}
                      </p>
                      <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-espresso/8">
                        <span className="text-[11px] text-taupe">Stock: {p.stock}</span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(p)}
                            className="px-3 py-1.5 rounded-full bg-cream hover:bg-espresso hover:text-ivory text-xs font-medium flex items-center gap-1 transition-colors"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p)}
                            className="px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 text-xs font-medium flex items-center gap-1 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* === ORDERS TAB === */}
          {tab === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-serif text-3xl text-espresso font-medium">
                  {t.admin.ordersTitle}
                </h2>
                <p className="text-sm text-taupe">{t.admin.ordersSub}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOrderStatusFilter('all')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    orderStatusFilter === 'all'
                      ? 'bg-espresso text-ivory'
                      : 'bg-white text-espresso/75 border border-espresso/10'
                  }`}
                >
                  {t.catalog.allCategories} ({orders.length})
                </button>
                {ORDER_STATUSES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      orderStatusFilter === st
                        ? 'bg-espresso text-ivory'
                        : 'bg-white text-espresso/75 border border-espresso/10'
                    }`}
                  >
                    {STATUS_LABELS[st][lang]} ({orders.filter((o) => o.status === st).length})
                  </button>
                ))}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="p-16 text-center rounded-3xl bg-white border border-espresso/8 text-taupe">
                  {t.admin.noOrders}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 sm:p-6 rounded-3xl bg-white border border-espresso/8 shadow-soft space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-espresso/8">
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-serif text-2xl font-semibold text-espresso">
                              #{order.id}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE_STYLE[order.status]}`}
                            >
                              {STATUS_LABELS[order.status][lang]}
                            </span>
                          </div>
                          <p className="text-xs text-taupe mt-1">
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold text-burgundy">${order.total}</span>
                          <select
                            value={order.status}
                            onChange={(e) => {
                              updateOrderStatus(order.id, e.target.value as OrderStatus);
                              pushToast(t.admin.savedToast);
                            }}
                            className="h-9 px-3 py-0 leading-none rounded-full bg-cream border border-espresso/12 text-xs font-semibold text-espresso outline-none"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {STATUS_LABELS[st][lang]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        {/* Customer details */}
                        <div className="lg:col-span-6 space-y-2 text-xs sm:text-sm bg-cream/55 p-4 rounded-2xl">
                          <div className="text-[10px] uppercase tracking-widest text-taupe font-semibold mb-1">
                            {t.admin.customerInfo}
                          </div>
                          <div className="font-semibold text-espresso">{order.customerName}</div>
                          <div className="flex items-center gap-2 text-espresso/80">
                            <Mail className="w-3.5 h-3.5 text-burgundy shrink-0" />
                            <span>{order.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-espresso/80">
                            <Phone className="w-3.5 h-3.5 text-burgundy shrink-0" />
                            <span>{order.phone}</span>
                          </div>
                          <div className="flex items-start gap-2 text-espresso/80">
                            <MapPin className="w-3.5 h-3.5 text-burgundy shrink-0 mt-0.5" />
                            <span>{order.address}</span>
                          </div>
                          {order.note && (
                            <p className="text-xs italic text-taupe pt-1">“{order.note}”</p>
                          )}
                        </div>

                        {/* Items */}
                        <div className="lg:col-span-6 space-y-2.5">
                          {order.items.map((item, idx) => (
                            <div
                              key={`${item.productId}-${idx}`}
                              className="flex items-center gap-3 p-2.5 rounded-2xl border border-espresso/8"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-12 h-14 rounded-xl object-cover bg-cream shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-espresso truncate">
                                  {item.name}
                                </div>
                                <div className="text-xs text-taupe">
                                  ${item.price} × {item.quantity}
                                </div>
                              </div>
                              <div className="text-sm font-semibold text-espresso">
                                ${item.price * item.quantity}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* === SETTINGS TAB === */}
          {tab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl space-y-6"
            >
              <h2 className="font-serif text-3xl text-espresso font-medium">
                {t.admin.settingsTitle}
              </h2>

              <div className="p-6 rounded-3xl bg-white border border-espresso/8 shadow-soft space-y-4">
                <h3 className="font-serif text-2xl text-espresso font-medium">
                  {t.admin.resetDataTitle}
                </h3>
                <p className="text-sm text-taupe">{t.admin.resetDataDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    resetCatalog();
                    pushToast(t.admin.resetSuccess);
                  }}
                  className="h-11 px-6 rounded-full bg-cream hover:bg-burgundy hover:text-ivory text-espresso text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t.admin.resetBtn}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* === ADD / EDIT PRODUCT MODAL === */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-ivory rounded-[30px] shadow-float border border-espresso/10"
            >
              <div className="sticky top-0 z-10 bg-ivory/95 backdrop-blur-md px-6 py-5 border-b border-espresso/10 flex items-center justify-between">
                <h2 className="font-serif text-3xl text-espresso font-medium">
                  {editingId ? t.admin.editProduct : t.admin.addProduct}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="w-9 h-9 rounded-full bg-cream hover:bg-sand flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-6">
                {/* Image Upload & Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                  <div className="sm:col-span-4">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream border border-espresso/10">
                      <img
                        src={form.image || '/images/bag-01.jpg'}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-8 space-y-3">
                    <label className="block text-xs font-semibold text-espresso/80">
                      {t.admin.form.image}
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-10 px-4 rounded-full bg-espresso text-ivory text-xs font-semibold inline-flex items-center gap-2 hover:bg-burgundy transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {t.admin.form.uploadBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowGalleryPicker((v) => !v)}
                        className="h-10 px-4 rounded-full bg-cream hover:bg-sand text-espresso text-xs font-semibold"
                      >
                        Gallery (20)
                      </button>
                    </div>
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                      placeholder={t.admin.form.urlPh}
                      className="w-full h-10 px-4 rounded-xl bg-white border border-espresso/15 text-xs outline-none focus:border-burgundy"
                    />
                    {showGalleryPicker && (
                      <div className="grid grid-cols-5 gap-2 p-2.5 rounded-2xl bg-white border border-espresso/10 max-h-40 overflow-y-auto">
                        {PRESET_IMAGES.map((src) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => {
                              setForm((f) => ({ ...f, image: src }));
                              setShowGalleryPicker(false);
                            }}
                            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                              form.image === src ? 'border-burgundy scale-95' : 'border-transparent'
                            }`}
                          >
                            <img src={src} alt="" className="w-full h-full object-cover" />
                            {form.image === src && (
                              <span className="absolute inset-0 bg-burgundy/40 flex items-center justify-center text-white">
                                <Check className="w-4 h-4" />
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Localized fields with tabs */}
                <div className="p-4 rounded-2xl bg-white border border-espresso/10 space-y-4">
                  <div className="flex items-center gap-1.5">
                    {(['uz', 'ru', 'en'] as Language[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setFormLang(code)}
                        className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                          formLang === code
                            ? 'bg-burgundy text-ivory'
                            : 'bg-cream text-espresso/70 hover:bg-sand'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                    <span className="text-[11px] text-taupe ml-2">
                      UZ / RU / EN
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.nameLabel} ({formLang.toUpperCase()}) *
                    </label>
                    <input
                      type="text"
                      value={form.name[formLang]}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: { ...f.name, [formLang]: e.target.value } }))
                      }
                      className="w-full h-11 px-4 rounded-xl bg-cream/40 border border-espresso/15 text-sm outline-none focus:border-burgundy focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.descLabel} ({formLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={form.description[formLang]}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          description: { ...f.description, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-cream/40 border border-espresso/15 text-sm outline-none focus:border-burgundy focus:bg-white resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.materialLabel} ({formLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={form.material[formLang]}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          material: { ...f.material, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full h-10 px-4 rounded-xl bg-cream/40 border border-espresso/15 text-sm outline-none focus:border-burgundy focus:bg-white"
                    />
                  </div>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.priceLabel}
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={form.price}
                      onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                      className="w-full h-11 px-4 rounded-xl bg-white border border-espresso/15 text-sm outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.stockLabel}
                    </label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={form.stock}
                      onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                      className="w-full h-11 px-4 rounded-xl bg-white border border-espresso/15 text-sm outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.dimensionsLabel}
                    </label>
                    <input
                      type="text"
                      value={form.dimensions}
                      onChange={(e) => setForm((f) => ({ ...f, dimensions: e.target.value }))}
                      className="w-full h-11 px-4 rounded-xl bg-white border border-espresso/15 text-sm outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.categoryLabel}
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, category: e.target.value as BagCategory }))
                      }
                      className="w-full h-11 px-3 rounded-xl bg-white border border-espresso/15 text-sm outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {CATEGORY_LABELS[c][lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.colorLabel}
                    </label>
                    <select
                      value={form.color}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, color: e.target.value as BagColor }))
                      }
                      className="w-full h-11 px-3 rounded-xl bg-white border border-espresso/15 text-sm outline-none"
                    >
                      {COLORS.map((c) => (
                        <option key={c} value={c}>
                          {COLOR_LABELS[c].label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-espresso/80 mb-1">
                      {t.admin.form.badgeLabel}
                    </label>
                    <select
                      value={form.badge}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          badge: e.target.value as '' | 'new' | 'bestseller' | 'limited',
                        }))
                      }
                      className="w-full h-11 px-3 rounded-xl bg-white border border-espresso/15 text-sm outline-none"
                    >
                      <option value="">{t.admin.form.noBadge}</option>
                      <option value="new">{BADGE_LABELS.new[lang]}</option>
                      <option value="bestseller">{BADGE_LABELS.bestseller[lang]}</option>
                      <option value="limited">{BADGE_LABELS.limited[lang]}</option>
                    </select>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 text-sm text-espresso cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                    className="w-4 h-4 accent-burgundy rounded"
                  />
                  {t.admin.form.featuredLabel}
                </label>

                <div className="flex items-center gap-3 pt-4 border-t border-espresso/10">
                  <button
                    type="submit"
                    className="flex-1 h-12 rounded-full bg-espresso hover:bg-burgundy text-ivory text-sm font-semibold transition-colors shadow-soft"
                  >
                    {editingId ? t.admin.form.saveBtn : t.admin.form.createBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-6 h-12 rounded-full bg-cream hover:bg-sand text-espresso text-sm font-medium transition-colors"
                  >
                    {t.admin.form.cancelBtn}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* === DELETE CONFIRMATION MODAL === */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteTarget(null)}
              className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative w-full max-w-md bg-white rounded-[28px] p-7 shadow-float text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-3xl text-espresso font-medium">
                {t.admin.deleteConfirmTitle}
              </h3>
              <p className="text-sm text-taupe">
                {t.admin.deleteConfirmText}
                <br />
                <strong className="text-espresso">{deleteTarget.name[lang]}</strong>
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="flex-1 h-11 rounded-full bg-cream hover:bg-sand text-espresso text-sm font-medium transition-colors"
                >
                  {t.admin.form.cancelBtn}
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="flex-1 h-11 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors"
                >
                  {t.admin.confirmDelete}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
