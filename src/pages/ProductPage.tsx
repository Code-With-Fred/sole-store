import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { getProductBySlug, getRelatedProducts, LIFESTYLE_IMAGES } from '../data/products';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { RatingStars } from '../components/ui/RatingStars';
import { SizeSelector } from '../components/ui/SizeSelector';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { Accordion } from '../components/ui/Accordion';
import { ProductCard } from '../components/layout/ProductCard';
import { cn } from '../lib/utils';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const [mainImage, setMainImage]         = useState(0);
  const [selectedSize, setSelectedSize]   = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors[0]?.name ?? '');
  const [quantity, setQuantity]           = useState(1);
  const [sizeError, setSizeError]         = useState('');
  const [adding, setAdding]               = useState(false);
  const [showSticky, setShowSticky]       = useState(false);

  const addSectionRef   = useRef<HTMLDivElement>(null);
  const mobileGalleryRef = useRef<HTMLDivElement>(null);

  const { addItem } = useCart();

  // Show sticky CTA when the add-to-cart section scrolls out of view
  useEffect(() => {
    const el = addSectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [product]);

  // Track active image from mobile gallery scroll
  const handleGalleryScroll = useCallback(() => {
    const el = mobileGalleryRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.offsetWidth);
    setMainImage(index);
  }, []);

  if (!product) return <Navigate to="/404" replace />;

  const related = getRelatedProducts(product);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      setSizeError('Please select a size to continue.');
      return;
    }
    setSizeError('');
    setAdding(true);
    await new Promise((r) => setTimeout(r, 300));
    addItem({ productId: product.id, size: selectedSize, color: selectedColor, quantity });
    setAdding(false);
  };

  const accordionItems = [
    {
      title: 'Description',
      content: <p>{product.description}</p>,
    },
    {
      title: 'Materials & Construction',
      content: (
        <ul className="space-y-1 list-disc list-inside">
          <li>Full-grain or top-grain leather upper</li>
          <li>Rubber outsole with grip pattern</li>
          <li>Cushioned anatomical footbed</li>
          <li>Goodyear welt or Blake stitch construction</li>
        </ul>
      ),
    },
    {
      title: 'Shipping & Returns',
      content: (
        <div className="space-y-2">
          <p>Free standard shipping on orders over $100. Express shipping available at checkout.</p>
          <p>Free returns within 30 days of delivery. Items must be unworn and in original packaging.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-14 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[10px] text-ash uppercase tracking-widest mb-6 sm:mb-8 overflow-hidden">
          <Link to="/shop" className="hover:text-ink transition-colors flex items-center gap-0.5 shrink-0">
            <ChevronLeft size={11} /> Shop
          </Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-ink transition-colors shrink-0">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-ink truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">

          {/* ── IMAGE GALLERY ── */}
          <div>
            {/* Mobile: full-width horizontal snap carousel */}
            <div className="lg:hidden">
              <div
                ref={mobileGalleryRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 sm:mx-0"
                onScroll={handleGalleryScroll}
              >
                {product.images.map((src, i) => (
                  <div
                    key={i}
                    className="snap-center shrink-0 w-screen sm:w-full"
                    style={{ aspectRatio: '4/5' }}
                  >
                    <img
                      src={src}
                      alt={`${product.name} — view ${i + 1}`}
                      className="w-full h-full object-cover"
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}
              </div>

              {/* Dot + counter indicator */}
              <div className="flex items-center justify-between px-4 sm:px-0 mt-3">
                <div className="flex gap-1.5">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        mobileGalleryRef.current?.scrollTo({ left: i * (mobileGalleryRef.current.offsetWidth), behavior: 'smooth' });
                        setMainImage(i);
                      }}
                      className={cn(
                        'w-1.5 h-1.5 rounded-full transition-all duration-200',
                        mainImage === i ? 'bg-ink scale-125' : 'bg-line'
                      )}
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-ash">
                  {mainImage + 1} / {product.images.length}
                </span>
              </div>
            </div>

            {/* Desktop: thumbs sidebar + main image */}
            <div className="hidden lg:flex gap-4">
              {/* Thumbnails */}
              <div className="flex flex-col gap-2 w-20 shrink-0">
                {product.images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(i)}
                    className={cn(
                      'w-full aspect-[4/5] overflow-hidden border-2 transition-all',
                      mainImage === i
                        ? 'border-ink'
                        : 'border-transparent opacity-50 hover:opacity-100'
                    )}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>

              {/* Main image */}
              <motion.div
                key={mainImage}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="flex-1 relative bg-smoke overflow-hidden"
                style={{ aspectRatio: '4/5' }}
              >
                <img
                  src={product.images[mainImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.isNew && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="new">New</Badge>
                  </div>
                )}
                {product.compareAtPrice && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="sale">Sale</Badge>
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* ── PRODUCT INFO ── */}
          <div className="flex flex-col">
            <div>
              <p className="text-[10px] text-ash uppercase tracking-widest mb-1">{product.brand}</p>
              <h1 className="text-2xl sm:text-3xl font-display font-bold uppercase tracking-tighter leading-tight">
                {product.name}
              </h1>
              <p className="text-[10px] text-ash uppercase tracking-widest mt-1">{product.category}</p>
            </div>

            {/* Price + Rating */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 sm:mt-5">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="text-sm text-ash line-through">{formatPrice(product.compareAtPrice)}</span>
                )}
              </div>
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
            </div>

            <div className="h-px bg-line my-5 sm:my-6" />

            {/* Color selector */}
            <div className="mb-5 sm:mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-widest font-medium">Color</span>
                <span className="text-xs text-ash">{selectedColor}</span>
              </div>
              <div className="flex gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={color.name}
                    aria-pressed={selectedColor === color.name}
                    title={color.name}
                    className={cn(
                      'w-8 h-8 rounded-full border-2 transition-all',
                      selectedColor === color.name ? 'border-ink scale-110' : 'border-transparent hover:border-ash',
                      color.hex === '#FFFFFF' && 'border-line'
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-5 sm:mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-widest font-medium">Size (EU)</span>
                <button className="text-xs text-ash underline-reveal hover:text-ink transition-colors">
                  Size Guide
                </button>
              </div>
              <SizeSelector
                sizes={[38, 39, 40, 41, 42, 43, 44, 45, 46]}
                availableSizes={product.sizes}
                selected={selectedSize}
                onSelect={(s) => { setSelectedSize(s); setSizeError(''); }}
                error={sizeError}
              />
            </div>

            {/* Qty + Add to Cart */}
            <div ref={addSectionRef} className="flex gap-3 mb-4 sm:mb-6">
              <QuantityStepper value={quantity} onChange={setQuantity} max={product.stock} />
              <Button
                variant="primary"
                size="lg"
                fullWidth
                loading={adding}
                onClick={handleAddToCart}
              >
                {adding ? 'Adding…' : 'Add to Cart'}
              </Button>
            </div>

            {product.stock <= 5 && (
              <p className="text-xs text-red-600 uppercase tracking-widest mb-4">
                Only {product.stock} left in stock
              </p>
            )}

            {/* Accordion */}
            <div className="mt-2">
              <Accordion items={accordionItems} defaultOpen={0} />
            </div>
          </div>
        </div>

        {/* ── LIFESTYLE IMAGE STRIP ── */}
        <div className="mt-16 sm:mt-20 mb-2">
          <p className="text-xs text-ash uppercase tracking-widest mb-4">Styled With</p>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {LIFESTYLE_IMAGES.slice(0, 3).map((src, i) => (
              <div key={i} className="overflow-hidden image-zoom bg-smoke" style={{ aspectRatio: '3/4' }}>
                <img
                  src={src}
                  alt={`${product.name} lifestyle ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── RELATED PRODUCTS ── */}
        {related.length > 0 && (
          <div className="mt-14 sm:mt-20 pt-10 sm:pt-12 border-t border-line">
            <div className="mb-7 sm:mb-8">
              <p className="text-xs text-ash uppercase tracking-widest mb-1 sm:mb-2">You May Also Like</p>
              <h2 className="text-section uppercase">Related Styles</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── STICKY MOBILE ADD-TO-CART ── */}
      <AnimatedStickyBar
        show={showSticky}
        product={product}
        onAdd={handleAddToCart}
        adding={adding}
      />
    </div>
  );
}

// Isolated component so framer-motion AnimatePresence is clean
import { AnimatePresence as FMPresence } from 'framer-motion';

function AnimatedStickyBar({
  show,
  product,
  onAdd,
  adding,
}: {
  show: boolean;
  product: ReturnType<typeof getProductBySlug> & object;
  onAdd: () => void;
  adding: boolean;
}) {
  return (
    <FMPresence>
      {show && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-paper border-t border-line px-4 py-3 safe-area-pb"
        >
          <div className="flex items-center gap-3 max-w-lg mx-auto">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-tight truncate">{product.name}</p>
              <p className="text-xs text-ash">{formatPrice(product.price)}</p>
            </div>
            <Button variant="primary" onClick={onAdd} loading={adding}>
              Add to Cart
            </Button>
          </div>
        </motion.div>
      )}
    </FMPresence>
  );
}
