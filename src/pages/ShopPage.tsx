import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/layout/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { Drawer } from '../components/ui/Drawer';
import { useFilters } from '../hooks/useFilters';
import { ALL_SIZES, MAX_PRICE } from '../data/products';
import { CATEGORY_IMAGES } from '../data/products';
import type { ProductCategory, SortOption } from '../data/types';
import { cn } from '../lib/utils';

const CATEGORIES: { label: string; value: ProductCategory }[] = [
  { label: 'Sneakers', value: 'sneakers' },
  { label: 'Running',  value: 'running'  },
  { label: 'Formal',   value: 'formal'   },
  { label: 'Boots',    value: 'boots'    },
  { label: 'Sandals',  value: 'sandals'  },
];

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Newest',             value: 'newest'     },
  { label: 'Price: Low → High', value: 'price-asc'  },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Top Rated',         value: 'rating'     },
];

const COLORS = [
  { name: 'Black',    hex: '#0A0A0A' },
  { name: 'White',    hex: '#FFFFFF' },
  { name: 'Grey',     hex: '#6E6E6E' },
  { name: 'Slate',    hex: '#A1A1A1' },
  { name: 'Natural',  hex: '#D4B896' },
  { name: 'Charcoal', hex: '#3D3D3D' },
];

function FilterPanel({
  filters,
  setFilter,
  resetFilters,
  activeFilterCount,
}: ReturnType<typeof useFilters>) {
  return (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-ash mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            onClick={() => setFilter('category', '')}
            className={cn(
              'block w-full text-left text-sm py-1 transition-colors',
              filters.category === '' ? 'font-medium text-ink' : 'text-ash hover:text-ink'
            )}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter('category', cat.value)}
              className={cn(
                'block w-full text-left text-sm py-1 transition-colors',
                filters.category === cat.value ? 'font-medium text-ink' : 'text-ash hover:text-ink'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-ash mb-3">
          Size (EU)
        </h3>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                onClick={() =>
                  setFilter('sizes', active ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size])
                }
                className={cn(
                  'w-10 h-10 text-xs border transition-all',
                  active ? 'border-ink bg-ink text-paper' : 'border-line text-ink hover:border-ink'
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-ash mb-3">
          Max Price
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-ash">
            <span>$0</span>
            <span className="font-medium text-ink">${filters.priceMax}{filters.priceMax >= MAX_PRICE ? '+' : ''}</span>
          </div>
          <input
            type="range"
            min={0}
            max={MAX_PRICE}
            step={25}
            value={filters.priceMax}
            onChange={(e) => setFilter('priceMax', Number(e.target.value))}
            className="w-full accent-ink cursor-pointer"
          />
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-[10px] font-semibold uppercase tracking-widest text-ash mb-3">
          Color
        </h3>
        <div className="flex flex-wrap gap-3">
          {COLORS.map((color) => {
            const active = filters.color === color.name;
            return (
              <button
                key={color.name}
                onClick={() => setFilter('color', active ? '' : color.name)}
                title={color.name}
                aria-label={`Filter by ${color.name}`}
                aria-pressed={active}
                className={cn(
                  'w-7 h-7 rounded-full border-2 transition-all',
                  active ? 'border-ink scale-110' : 'border-transparent hover:border-ash',
                  color.hex === '#FFFFFF' && 'border-line'
                )}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={resetFilters}
          className="text-xs uppercase tracking-widest text-ash hover:text-ink transition-colors flex items-center gap-1.5"
        >
          <X size={12} /> Clear All
        </button>
      )}
    </div>
  );
}

export function ShopPage() {
  const filterUtils = useFilters();
  const { filters, setFilter, filteredProducts, activeFilterCount } = filterUtils;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading] = useState(false);

  const activeCat = CATEGORIES.find((c) => c.value === filters.category);
  const bannerImage = filters.category ? CATEGORY_IMAGES[filters.category] : null;

  return (
    <div className="min-h-screen pt-14 sm:pt-16">
      {/* Category banner */}
      {bannerImage && (
        <div className="relative h-36 sm:h-48 overflow-hidden bg-smoke">
          <img src={bannerImage} alt={activeCat?.label} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-ink/40 flex items-center px-4 sm:px-6">
            <div className="max-w-7xl w-full mx-auto">
              <p className="text-xs text-paper/60 uppercase tracking-widest mb-1">Shop</p>
              <h1 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tighter text-paper">
                {activeCat?.label}
              </h1>
            </div>
          </div>
        </div>
      )}

      {!bannerImage && (
        <div className="border-b border-line bg-paper">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
            <p className="text-xs text-ash uppercase tracking-widest mb-1 sm:mb-2">Explore</p>
            <h1 className="text-section uppercase">All Products</h1>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 py-4 sm:py-5 border-b border-line">
          {/* Mobile filter trigger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 text-xs uppercase tracking-widest border border-line px-3 py-2 hover:border-ink transition-colors shrink-0"
          >
            <SlidersHorizontal size={13} />
            Filters
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center w-4 h-4 bg-ink text-paper text-[9px] font-bold rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Active chips — scroll horizontally on mobile */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide flex-1 min-w-0">
            {filters.category && (
              <button
                onClick={() => setFilter('category', '')}
                className="flex items-center gap-1 shrink-0 text-[10px] uppercase tracking-widest bg-ink text-paper px-2.5 py-1.5 whitespace-nowrap"
              >
                {filters.category} <X size={9} />
              </button>
            )}
            {filters.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setFilter('sizes', filters.sizes.filter((x) => x !== s))}
                className="flex items-center gap-1 shrink-0 text-[10px] uppercase tracking-widest bg-ink text-paper px-2.5 py-1.5 whitespace-nowrap"
              >
                EU {s} <X size={9} />
              </button>
            ))}
            {filters.color && (
              <button
                onClick={() => setFilter('color', '')}
                className="flex items-center gap-1 shrink-0 text-[10px] uppercase tracking-widest bg-ink text-paper px-2.5 py-1.5 whitespace-nowrap"
              >
                {filters.color} <X size={9} />
              </button>
            )}
          </div>

          {/* Right side: count + sort */}
          <div className="flex items-center gap-3 ml-auto shrink-0">
            <span className="text-xs text-ash hidden sm:block whitespace-nowrap">
              {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''}
            </span>
            <div className="relative">
              <select
                value={filters.sort}
                onChange={(e) => setFilter('sort', e.target.value as SortOption)}
                className="appearance-none bg-paper border border-line text-xs uppercase tracking-widest pl-3 pr-8 py-2 focus:outline-none focus:border-ink cursor-pointer max-w-[140px] sm:max-w-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-ash" />
            </div>
          </div>
        </div>

        <div className="flex gap-10 py-8 sm:py-10">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-48 shrink-0">
            <FilterPanel {...filterUtils} />
          </aside>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                <p className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tightest">No Results</p>
                <p className="text-sm text-ash max-w-xs">No products match your filters. Try adjusting or clearing them.</p>
                <button
                  onClick={filterUtils.resetFilters}
                  className="mt-2 text-xs uppercase tracking-widest border border-ink px-6 py-3 hover:bg-ink hover:text-paper transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Filters" side="left">
        <div className="px-6 py-6">
          <FilterPanel {...filterUtils} />
          <div className="mt-8">
            <Button variant="primary" fullWidth onClick={() => setDrawerOpen(false)}>
              View {filteredProducts.length} Result{filteredProducts.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
