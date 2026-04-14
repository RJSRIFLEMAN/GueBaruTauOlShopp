"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Search,
  Heart,
  Star,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Truck,
  BadgePercent,
  Moon,
  Sun,
  User,
  Package,
  Filter,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Button({ className = "", variant = "default", children, ...props }) {
  const base = "inline-flex items-center justify-center border text-sm font-semibold transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";
  const variants = {
    default: "border-transparent bg-zinc-900 text-white hover:opacity-90 dark:bg-white dark:text-zinc-900",
    outline: "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:bg-zinc-900",
  };
  return (
    <button className={cn(base, variants[variant] || variants.default, className)} {...props}>
      {children}
    </button>
  );
}

function Card({ className = "", children, ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

function CardContent({ className = "", children, ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input
      className={cn(
        "w-full border bg-white px-4 text-sm outline-none transition placeholder:text-zinc-400 focus:border-violet-400 dark:bg-zinc-950 dark:text-white",
        className
      )}
      {...props}
    />
  );
}

function Badge({ className = "", children, ...props }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", className)} {...props}>
      {children}
    </span>
  );
}

const productsData = [
  {
    id: 1,
    name: "Nebula Hoodie",
    category: "Fashion",
    price: 349000,
    oldPrice: 429000,
    rating: 4.8,
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    description:
      "Premium unisex hoodie with soft inner lining, oversized fit, and modern streetwear silhouette.",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Aura Wireless Headset",
    category: "Electronics",
    price: 599000,
    oldPrice: 749000,
    rating: 4.9,
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    description:
      "Immersive sound, low-latency mode, and comfortable all-day wear for work and gaming.",
    badge: "Hot Deal",
  },
  {
    id: 3,
    name: "Luna Skincare Set",
    category: "Beauty",
    price: 279000,
    oldPrice: 339000,
    rating: 4.7,
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    description:
      "A gentle skincare bundle designed for hydration, glow, and daily skin barrier support.",
    badge: "New",
  },
  {
    id: 4,
    name: "Orbit Smart Watch",
    category: "Electronics",
    price: 899000,
    oldPrice: 1099000,
    rating: 4.8,
    stock: 6,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description:
      "Track fitness, sleep, and messages with a sleek modern smartwatch built for everyday life.",
    badge: "Limited",
  },
  {
    id: 5,
    name: "Nova Desk Lamp",
    category: "Home",
    price: 189000,
    oldPrice: 239000,
    rating: 4.6,
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    description:
      "Minimal desk lamp with warm and cool light modes, perfect for workspaces and study setups.",
    badge: "Editor Pick",
  },
  {
    id: 6,
    name: "Violet Mini Bag",
    category: "Fashion",
    price: 259000,
    oldPrice: 319000,
    rating: 4.7,
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
    description:
      "Compact and elegant bag with bold purple accent, ideal for daily wear and casual occasions.",
    badge: "Trending",
  },
  {
    id: 7,
    name: "Pulse Mechanical Keyboard",
    category: "Electronics",
    price: 679000,
    oldPrice: 799000,
    rating: 4.9,
    stock: 5,
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80",
    description:
      "Responsive mechanical keyboard with RGB effects, premium feel, and satisfying key travel.",
    badge: "Top Rated",
  },
  {
    id: 8,
    name: "Cloud Bottle",
    category: "Lifestyle",
    price: 99000,
    oldPrice: 129000,
    rating: 4.5,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
    description:
      "Reusable insulated bottle with a clean matte finish and easy-carry design.",
    badge: "Eco Pick",
  },
];

const categories = ["All", "Fashion", "Electronics", "Beauty", "Home", "Lifestyle"];

const formatIDR = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);

function ProductCard({ product, onOpen, onAddCart, onToggleWishlist, wished, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card className="overflow-hidden rounded-3xl border-white/30 bg-white/70 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70">
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80" />
          <Badge className="absolute left-4 top-4 rounded-full bg-violet-600 px-3 py-1 text-white hover:bg-violet-600">
            {product.badge}
          </Badge>
          <button
            onClick={() => onToggleWishlist(product.id)}
            className="absolute right-4 top-4 rounded-full bg-white/80 p-2 text-zinc-800 shadow transition hover:scale-110 dark:bg-zinc-900/80 dark:text-white"
          >
            <Heart className={`h-5 w-5 ${wished ? "fill-current text-pink-500" : ""}`} />
          </button>
        </div>

        <CardContent className="space-y-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{product.category}</span>
            <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
              <Star className="h-4 w-4 fill-current" /> {product.rating}
            </div>
          </div>

          <div>
            <h3 className="line-clamp-1 text-lg font-bold text-zinc-900 dark:text-white">{product.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300">{product.description}</p>
          </div>

          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="text-xl font-extrabold text-violet-700 dark:text-violet-400">{formatIDR(product.price)}</div>
              <div className="text-sm text-zinc-400 line-through">{formatIDR(product.oldPrice)}</div>
            </div>
            <span className="text-xs text-rose-500">Only {product.stock} left</span>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => onOpen(product)}
              variant="outline"
              className="flex-1 rounded-2xl border-violet-200 hover:bg-violet-50 dark:border-violet-800 dark:hover:bg-violet-950"
            >
              Details
            </Button>
            <Button
              onClick={() => onAddCart(product)}
              className="flex-1 rounded-2xl bg-violet-600 text-white hover:bg-violet-700"
            >
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CartDrawer({ open, onClose, cart, onIncrease, onDecrease, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: "spring", damping: 22, stiffness: 180 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-white/95 shadow-2xl backdrop-blur-2xl dark:bg-zinc-950/95"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 p-5 dark:border-zinc-800">
              <div>
                <h3 className="text-xl font-bold">Your Cart</h3>
                <p className="text-sm text-zinc-500">{cart.length} item(s) selected</p>
              </div>
              <button onClick={onClose} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingCart className="mb-4 h-14 w-14 text-violet-500" />
                  <h4 className="text-lg font-bold">Your cart is empty</h4>
                  <p className="mt-2 max-w-xs text-sm text-zinc-500">
                    Looks quiet in here. Add a few products and make the checkout button nervous.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-3 rounded-3xl border border-zinc-200 p-3 dark:border-zinc-800">
                    <img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-zinc-500">{formatIDR(item.price)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full border border-zinc-200 px-2 py-1 dark:border-zinc-700">
                          <button onClick={() => onDecrease(item.id)}><Minus className="h-4 w-4" /></button>
                          <span className="min-w-6 text-center text-sm font-semibold">{item.qty}</span>
                          <button onClick={() => onIncrease(item.id)}><Plus className="h-4 w-4" /></button>
                        </div>
                        <button onClick={() => onRemove(item.id)} className="text-rose-500 hover:opacity-80">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 border-t border-zinc-200 p-5 dark:border-zinc-800">
              <div className="flex items-center justify-between text-sm text-zinc-500">
                <span>Subtotal</span>
                <span>{formatIDR(total)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-violet-700 dark:text-violet-400">{formatIDR(total)}</span>
              </div>
              <Button className="w-full rounded-2xl bg-violet-600 py-6 text-white hover:bg-violet-700">
                Proceed to Checkout
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function ProductModal({ product, open, onClose, onAddCart }) {
  return (
    <AnimatePresence>
      {open && product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed left-1/2 top-1/2 z-50 w-[92%] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl dark:bg-zinc-950"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative h-[320px] md:h-full">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <Badge className="mb-3 bg-violet-600 text-white hover:bg-violet-600">{product.badge}</Badge>
                    <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white">{product.name}</h3>
                    <div className="mt-2 flex items-center gap-2 text-sm text-zinc-500">
                      <span>{product.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-amber-500"><Star className="h-4 w-4 fill-current" /> {product.rating}</span>
                    </div>
                  </div>
                  <button onClick={onClose} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mb-4 flex items-end gap-3">
                  <span className="text-3xl font-black text-violet-700 dark:text-violet-400">{formatIDR(product.price)}</span>
                  <span className="text-zinc-400 line-through">{formatIDR(product.oldPrice)}</span>
                </div>

                <p className="text-zinc-600 dark:text-zinc-300">{product.description}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-violet-50 p-4 dark:bg-violet-950/40">
                    <ShieldCheck className="mb-2 h-5 w-5 text-violet-600" />
                    <p className="text-sm font-semibold">Secure Quality</p>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-4 dark:bg-violet-950/40">
                    <Truck className="mb-2 h-5 w-5 text-violet-600" />
                    <p className="text-sm font-semibold">Fast Delivery</p>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-4 dark:bg-violet-950/40">
                    <BadgePercent className="mb-2 h-5 w-5 text-violet-600" />
                    <p className="text-sm font-semibold">Special Promo</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button onClick={() => onAddCart(product)} className="flex-1 rounded-2xl bg-violet-600 py-6 text-white hover:bg-violet-700">
                    Add to Cart
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-2xl py-6">
                    Buy Now
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function StatCard({ icon: Icon, title, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-white/30 bg-white/70 p-5 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70"
    >
      <Icon className="mb-3 h-6 w-6 text-violet-600" />
      <div className="text-2xl font-black text-zinc-900 dark:text-white">{value}</div>
      <div className="text-sm text-zinc-500">{title}</div>
    </motion.div>
  );
}

export default function GueBaruTauOlShop() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [faqOpen, setFaqOpen] = useState(0);

  const filteredProducts = useMemo(() => {
    return productsData.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory]);

  const featured = productsData.slice(0, 4);
  const trending = productsData.slice(4, 8);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const increaseQty = (id) => {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)));
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const openProduct = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const discount = promoCode.toLowerCase() === "ungu10" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const faqs = [
    {
      q: "Do you support same-day delivery?",
      a: "Yes, selected areas can access same-day delivery at checkout depending on courier availability.",
    },
    {
      q: "Can users track their orders?",
      a: "Yes. Every account has an order dashboard with shipment status, payment info, and purchase history.",
    },
    {
      q: "Is this design mobile friendly?",
      a: "Yes. The layout is fully responsive and optimized for mobile-first browsing and checkout flow.",
    },
  ];

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 text-zinc-900 transition-colors dark:from-zinc-950 dark:via-zinc-950 dark:to-violet-950 dark:text-white">
        <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
          <div className="absolute left-[-10%] top-[-5%] h-72 w-72 rounded-full bg-violet-400/25 blur-3xl" />
          <div className="absolute right-[-5%] top-[20%] h-96 w-96 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[30%] h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl" />
        </div>

        <header className="sticky top-0 z-30 border-b border-white/20 bg-white/60 backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-950/50">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ rotate: 8, scale: 1.06 }} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-600/30">
                <Sparkles className="h-5 w-5" />
              </motion.div>
              <div>
                <h1 className="text-lg font-black tracking-tight md:text-xl">GueBaruTauOlShop</h1>
                <p className="text-xs text-zinc-500">Modern Commerce Experience</p>
              </div>
            </div>

            <nav className="hidden items-center gap-7 md:flex">
              {['Home', 'Shop', 'Featured', 'Reviews', 'FAQ'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-zinc-700 transition hover:text-violet-600 dark:text-zinc-300">
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-3">
              <button onClick={() => setDark(!dark)} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button className="hidden rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 md:block">
                <User className="h-5 w-5" />
              </button>
              <button onClick={() => setCartOpen(true)} className="relative rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 md:hidden">
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-white/20 md:hidden"
              >
                <div className="space-y-3 px-4 py-4">
                  {['Home', 'Shop', 'Featured', 'Reviews', 'FAQ'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="relative z-10">
          <section id="home" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-5 rounded-full bg-violet-100 px-4 py-2 text-violet-700 hover:bg-violet-100 dark:bg-violet-900/40 dark:text-violet-300">
                  New Gen Online Shopping Platform
                </Badge>
                <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
                  Shop smarter with a <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">bold purple experience</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-300 md:text-lg">
                  GueBaruTauOlShop is a modern e-commerce concept with premium visuals, fluid animation, clean user flow, and conversion-focused shopping interactions. Fast. Stylish. Addictive in the good way.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button className="rounded-2xl bg-violet-600 px-6 py-6 text-white hover:bg-violet-700">
                    Explore Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="rounded-2xl px-6 py-6">
                    View Demo Store
                  </Button>
                </div>
                <div className="mt-8 grid max-w-lg grid-cols-3 gap-4">
                  <StatCard icon={Package} title="Products Curated" value="120+" />
                  <StatCard icon={ShieldCheck} title="Secure Checkout" value="100%" />
                  <StatCard icon={Truck} title="Fast Delivery" value="24H" />
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="absolute -left-8 top-10 hidden rounded-3xl border border-white/30 bg-white/70 p-4 shadow-xl backdrop-blur-xl md:block dark:border-white/10 dark:bg-zinc-900/70">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                  <div>
                    <p className="text-sm font-semibold">Instant Checkout Flow</p>
                    <p className="text-xs text-zinc-500">Less friction, more conversion</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-6 bottom-10 hidden rounded-3xl border border-white/30 bg-white/70 p-4 shadow-xl backdrop-blur-xl md:block dark:border-white/10 dark:bg-zinc-900/70">
                <div className="flex items-center gap-3">
                  <BadgePercent className="h-8 w-8 text-violet-500" />
                  <div>
                    <p className="text-sm font-semibold">Promo Ready</p>
                    <p className="text-xs text-zinc-500">Upsell without feeling pushy</p>
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/60 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60"
              >
                <img
                  src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80"
                  alt="Shopping preview"
                  className="h-[520px] w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </section>

          <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6">
            <div className="grid gap-4 rounded-[2rem] border border-white/30 bg-white/60 p-4 shadow-lg backdrop-blur-xl md:grid-cols-[1fr_auto] md:p-5 dark:border-white/10 dark:bg-zinc-900/60">
              <div className="flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products, categories, or your next bad financial decision"
                    className="h-12 rounded-2xl border-zinc-200 pl-11 dark:border-zinc-800"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                        selectedCategory === category
                          ? "bg-violet-600 text-white"
                          : "bg-zinc-100 text-zinc-700 hover:bg-violet-50 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-violet-950"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <Button variant="outline" className="rounded-2xl border-zinc-200 px-5 py-6 dark:border-zinc-800">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
            </div>
          </section>

          <section id="shop" className="mx-auto max-w-7xl px-4 py-8 md:px-6">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-3xl font-black tracking-tight">Shop Collection</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-300">Carefully selected items with modern appeal and strong visual presentation.</p>
              </div>
              <a href="#featured" className="hidden items-center gap-1 text-sm font-semibold text-violet-600 md:inline-flex">
                See featured <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={openProduct}
                  onAddCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  wished={wishlist.includes(product.id)}
                  delay={index * 0.06}
                />
              ))}
            </div>
          </section>

          <section id="featured" className="mx-auto max-w-7xl px-4 py-16 md:px-6">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-3xl font-black tracking-tight">Featured Picks</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-300">Products with strong conversion potential, premium feel, and standout appeal.</p>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {featured.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/70 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70"
                >
                  <div className="grid md:grid-cols-[220px_1fr]">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    <div className="p-6">
                      <Badge className="mb-3 bg-violet-600 text-white hover:bg-violet-600">{product.badge}</Badge>
                      <h4 className="text-2xl font-black">{product.name}</h4>
                      <p className="mt-2 text-zinc-600 dark:text-zinc-300">{product.description}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm text-amber-500">
                        <Star className="h-4 w-4 fill-current" /> {product.rating}
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-2xl font-black text-violet-700 dark:text-violet-400">{formatIDR(product.price)}</div>
                        <div className="flex gap-2">
                          <Button variant="outline" className="rounded-2xl" onClick={() => openProduct(product)}>
                            Quick View
                          </Button>
                          <Button className="rounded-2xl bg-violet-600 text-white hover:bg-violet-700" onClick={() => addToCart(product)}>
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
            <div className="grid gap-6 rounded-[2rem] border border-white/30 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 p-8 text-white shadow-2xl md:grid-cols-[1.1fr_0.9fr] dark:border-white/10">
              <div>
                <Badge className="mb-4 bg-white/20 text-white hover:bg-white/20">Promo Zone</Badge>
                <h3 className="text-3xl font-black md:text-4xl">Use code <span className="underline decoration-white/50">UNGU10</span> and get 10% off</h3>
                <p className="mt-3 max-w-xl text-white/85">
                  Smart discount placement. Clean UI. Clear urgency. This section is built to convert without looking desperate.
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-white/15 p-5 backdrop-blur-md">
                <label className="mb-2 block text-sm font-semibold">Apply promo code</label>
                <div className="flex gap-2">
                  <Input
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Type UNGU10"
                    className="h-12 rounded-2xl border-white/20 bg-white/90 text-zinc-900 placeholder:text-zinc-500"
                  />
                  <Button className="rounded-2xl bg-zinc-950 text-white hover:bg-zinc-900">Apply</Button>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatIDR(subtotal)}</span></div>
                  <div className="flex justify-between"><span>Discount</span><span>-{formatIDR(discount)}</span></div>
                  <div className="flex justify-between text-base font-bold"><span>Preview Total</span><span>{formatIDR(total)}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
            <div className="mb-8">
              <h3 className="text-3xl font-black tracking-tight">Trending Now</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-300">A second product zone helps retention and increases browsing depth.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {trending.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={openProduct}
                  onAddCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  wished={wishlist.includes(product.id)}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </section>

          <section id="reviews" className="mx-auto max-w-7xl px-4 py-16 md:px-6">
            <div className="mb-8 text-center">
              <h3 className="text-3xl font-black tracking-tight">What customers say</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-300">Trust signals matter. Nice visuals alone do not close sales.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ["Raisa", "The site feels premium and smooth. The checkout flow is very clear and the product cards are addictive to scroll.", "4.9"],
                ["Fahri", "Animations are modern but still usable. Nothing feels excessive. That is rare.", "4.8"],
                ["Nadya", "I like the purple branding. Strong identity, clean UI, and mobile version stays comfortable.", "5.0"],
              ].map(([name, text, score], i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-[2rem] border border-white/30 bg-white/70 p-6 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70"
                >
                  <div className="mb-4 flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-300">“{text}”</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <div className="font-bold">{name}</div>
                      <div className="text-sm text-zinc-500">Verified Buyer</div>
                    </div>
                    <Badge className="bg-violet-100 text-violet-700 hover:bg-violet-100 dark:bg-violet-900/40 dark:text-violet-300">{score}/5</Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="faq" className="mx-auto max-w-5xl px-4 py-16 md:px-6">
            <div className="mb-8 text-center">
              <h3 className="text-3xl font-black tracking-tight">Frequently Asked Questions</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-300">Clear answers reduce hesitation. Hesitation kills carts.</p>
            </div>
            <div className="space-y-4">
              {faqs.map((item, index) => (
                <div key={index} className="overflow-hidden rounded-[1.5rem] border border-white/30 bg-white/70 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70">
                  <button
                    onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="font-semibold">{item.q}</span>
                    <ChevronRight className={`h-5 w-5 transition ${faqOpen === index ? "rotate-90" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {faqOpen === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-5 text-sm text-zinc-600 dark:text-zinc-300"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
            <div className="grid items-center gap-6 rounded-[2rem] border border-white/30 bg-white/70 p-8 shadow-lg backdrop-blur-xl md:grid-cols-[1fr_auto] dark:border-white/10 dark:bg-zinc-900/70">
              <div>
                <h3 className="text-3xl font-black tracking-tight">Stay in the loop</h3>
                <p className="mt-2 max-w-xl text-zinc-600 dark:text-zinc-300">
                  Subscribe for product drops, promo alerts, and fresh arrivals. A good e-commerce site always builds return traffic.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                <Input placeholder="Enter your email" className="h-12 min-w-[260px] rounded-2xl" />
                <Button className="rounded-2xl bg-violet-600 px-6 py-6 text-white hover:bg-violet-700">Subscribe</Button>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/20 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/60">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-lg font-black">GueBaruTauOlShop</span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                A modern purple-first e-commerce concept with premium UI, animated interactions, and conversion-oriented layout.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold">Shop</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                <li>New Arrivals</li>
                <li>Best Sellers</li>
                <li>Discounts</li>
                <li>Wishlist</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold">Support</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                <li>Help Center</li>
                <li>Shipping Info</li>
                <li>Returns</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold">Contact</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                <li>Email: hello@guebarutauolshop.com</li>
                <li>Instagram: @guebarutauolshop</li>
                <li>TikTok: @guebarutauolshop</li>
                <li>WhatsApp: +62 812 0000 0000</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 px-4 py-4 text-center text-sm text-zinc-500 dark:border-white/10">
            © 2026 GueBaruTauOlShop. Built for a modern shopping experience.
          </div>
        </footer>

        <button className="fixed bottom-5 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-2xl shadow-violet-600/40 transition hover:scale-110 hover:bg-violet-700">
          <MessageCircle className="h-6 w-6" />
        </button>

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          onIncrease={increaseQty}
          onDecrease={decreaseQty}
          onRemove={removeItem}
        />

        <ProductModal
          product={selectedProduct}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onAddCart={addToCart}
        />
      </div>
    </div>
  );
}
