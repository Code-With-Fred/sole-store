import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw, Shield, Truck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/layout/ProductCard';
import { formatPrice } from '../lib/utils';
import {
  getNewArrivals,
  getBestsellers,
  LIFESTYLE_IMAGES,
  HERO_IMAGES,
  CATEGORY_IMAGES,
  EDITORIAL_IMAGE,
} from '../data/products';
import type { ProductCategory } from '../data/types';

const CATEGORIES: { label: string; slug: ProductCategory }[] = [
  { label: 'Sneakers', slug: 'sneakers' },
  { label: 'Running',  slug: 'running'  },
  { label: 'Formal',   slug: 'formal'   },
  { label: 'Boots',    slug: 'boots'    },
];

const VALUES = [
  { icon: Truck,    label: 'Free Shipping', desc: 'On all orders over $100' },
  { icon: RotateCcw, label: 'Free Returns', desc: '30-day no-fuss returns'  },
  { icon: Shield,   label: 'Authenticity',  desc: 'Every pair verified'     },
];

export function HomePage() {
  const newArrivals = getNewArrivals();
  const bestsellers = getBestsellers();
  const [email, setEmail]         = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden" style={{ height: '100svh', minHeight: '600px' }}>

        {/* Full-bleed background image */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={HERO_IMAGES[0]}
            alt="SOLE SS26 Collection"
            className="w-full h-full object-cover object-center"
            fetchPriority="high"
          />
        </motion.div>

        {/* Gradient overlays — darken bottom-left where text sits */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-ink/10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-20 sm:pt-28 lg:pt-36 pb-10 sm:pb-14">

          {/* Top: collection label */}
          <motion.p
            className="text-[10px] sm:text-[11px] text-paper/55 uppercase tracking-[0.45em]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            SS26 Collection
          </motion.p>

          {/* Bottom: headline + CTAs */}
          <div>
            <h1
              className="font-display font-bold text-paper uppercase leading-[0.88] tracking-tightest mb-8 sm:mb-10"
              style={{ fontSize: 'clamp(2.8rem, 11vw, 11rem)' }}
            >
              {['WEAR', 'NOTHING', 'ELSE'].map((word, i) => (
                <motion.span
                  key={word}
                  className="block"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.div
              className="flex flex-wrap items-center gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.82 }}
            >
              <Link to="/shop">
                <Button variant="primary" size="lg">Shop Now</Button>
              </Link>
              <Link
                to="/shop?sort=newest"
                className="inline-flex items-center gap-2 px-6 py-4 text-[11px] font-medium uppercase tracking-widest text-paper border border-paper/30 hover:border-paper hover:bg-paper/10 transition-all duration-200"
              >
                New Arrivals <ArrowRight size={11} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── VALUE STRIP ─── */}
      <div className="border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {VALUES.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-4 py-4 sm:py-5 px-4 sm:px-6">
                <Icon size={18} className="text-ash shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider">{label}</p>
                  <p className="text-xs text-ash mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── NEW ARRIVALS ─── */}
      <section className="max-w-7xl mx-auto py-14 sm:py-20">
        <div className="flex items-end justify-between mb-8 sm:mb-10 px-4 sm:px-6">
          <div>
            <p className="text-xs text-ash uppercase tracking-widest mb-1 sm:mb-2">Just Dropped</p>
            <h2 className="text-section uppercase">New Arrivals</h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="text-xs uppercase tracking-widest underline-reveal flex items-center gap-1.5 shrink-0"
          >
            View All <ArrowRight size={12} />
          </Link>
        </div>

        {/* Snap-scroll rail on mobile → grid on md+ */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-4 sm:px-6 md:grid md:grid-cols-4 md:overflow-visible md:pb-0 md:snap-none scrollbar-hide">
          {newArrivals.map((product, i) => (
            <div
              key={product.id}
              className="min-w-[72vw] sm:min-w-[44vw] md:min-w-0 flex-shrink-0 md:flex-shrink snap-start"
            >
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── CATEGORY TILES ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs text-ash uppercase tracking-widest mb-1 sm:mb-2">Browse</p>
          <h2 className="text-section uppercase">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group block relative image-zoom overflow-hidden bg-smoke"
                style={{ aspectRatio: '3/4' }}
              >
                <img
                  src={CATEGORY_IMAGES[cat.slug]}
                  alt={cat.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink/30 group-hover:bg-ink/50 transition-colors duration-300" />
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
                  <p className="text-paper font-display font-bold text-base sm:text-xl uppercase tracking-tighter drop-shadow">
                    {cat.label}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── EDITORIAL BREAK ─── */}
      <section className="bg-smoke py-14 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 md:order-1"
            >
              <p className="text-xs text-ash uppercase tracking-widest mb-3 sm:mb-4">Craft</p>
              <h2 className="text-hero uppercase mb-5 sm:mb-6">
                Built for<br />the Long Game
              </h2>
              <p className="text-sm text-ash leading-relaxed mb-7 sm:mb-8 max-w-md">
                Every SOLE shoe starts with material selection and ends with a hundred small decisions.
                We don't rush the process — the construction is the product.
              </p>
              <Link to="/shop?category=formal">
                <Button variant="secondary">
                  Explore Formal <ArrowRight size={14} />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="image-zoom order-1 md:order-2"
            >
              <img
                src={EDITORIAL_IMAGE}
                alt="Shoe craftsmanship"
                className="w-full object-cover"
                style={{ aspectRatio: '4/5' }}
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── BESTSELLERS ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-end justify-between mb-8 sm:mb-10">
          <div>
            <p className="text-xs text-ash uppercase tracking-widest mb-1 sm:mb-2">Fan Favourites</p>
            <h2 className="text-section uppercase">Bestsellers</h2>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-widest underline-reveal flex items-center gap-1.5 shrink-0"
          >
            Shop All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {bestsellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ─── LOOKBOOK ─── */}
      <section className="bg-smoke py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8 sm:mb-10">
            <div>
              <p className="text-xs text-ash uppercase tracking-widest mb-1 sm:mb-2">SS26</p>
              <h2 className="text-section uppercase">The Lookbook</h2>
            </div>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-widest underline-reveal flex items-center gap-1.5 shrink-0"
            >
              Shop the Look <ArrowRight size={12} />
            </Link>
          </div>

          {/* Mosaic grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
            {/* Tall first image spans 2 rows on md */}
            {LIFESTYLE_IMAGES.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`image-zoom overflow-hidden bg-smoke ${
                  i === 0 ? 'md:row-span-2' : ''
                }`}
              >
                <img
                  src={src}
                  alt={`Lookbook image ${i + 1}`}
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: i === 0 ? '4/5' : i % 2 === 0 ? '4/3' : '1/1',
                  }}
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="bg-ink text-paper py-16 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs text-paper/40 uppercase tracking-widest mb-3 sm:mb-4">Stay Informed</p>
          <h2 className="text-hero uppercase text-paper mb-4 sm:mb-6">
            First Access.<br />Always.
          </h2>
          <p className="text-sm text-paper/50 mb-8 sm:mb-10">
            Drop alerts, seasonal edits, and nothing you didn't sign up for.
          </p>
          {subscribed ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-paper/60 uppercase tracking-widest"
            >
              You're in. Welcome.
            </motion.p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-5 py-4 bg-paper/10 border border-paper/20 text-paper text-sm placeholder:text-paper/30 focus:outline-none focus:border-paper"
              />
              <button
                type="submit"
                className="px-6 py-4 bg-paper text-ink text-xs font-semibold uppercase tracking-widest hover:bg-smoke transition-colors border border-paper"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
