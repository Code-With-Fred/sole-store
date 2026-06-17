import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../../data/types';
import { Badge } from '../ui/Badge';
import { RatingStars } from '../ui/RatingStars';
import { formatPrice } from '../../lib/utils';

type ProductCardProps = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col"
    >
      <Link
        to={`/product/${product.slug}`}
        className="block relative image-zoom bg-smoke aspect-[4/5] overflow-hidden"
        onMouseEnter={() => product.images.length > 1 && setImgIndex(1)}
        onMouseLeave={() => setImgIndex(0)}
      >
        <img
          src={product.images[imgIndex]}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && <Badge variant="new">New</Badge>}
          {product.compareAtPrice && <Badge variant="sale">Sale</Badge>}
          {product.isBestseller && !product.isNew && (
            <Badge>Best</Badge>
          )}
        </div>

        {/* Wishlist — always visible on touch, hover-only on desktop */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setWishlisted((v) => !v);
          }}
          className="absolute top-3 right-3 p-2 bg-paper/80 backdrop-blur-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={14}
            className={wishlisted ? 'fill-ink text-ink' : 'text-ink'}
          />
        </button>
      </Link>

      <div className="mt-3 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-ash">{product.brand}</p>
            <Link
              to={`/product/${product.slug}`}
              className="text-sm font-medium leading-tight hover:text-ash transition-colors underline-reveal"
            >
              {product.name}
            </Link>
          </div>
          <div className="shrink-0 text-right">
            {product.compareAtPrice ? (
              <div>
                <span className="text-sm font-medium">{formatPrice(product.price)}</span>
                <span className="text-xs text-ash line-through ml-1.5">
                  {formatPrice(product.compareAtPrice)}
                </span>
              </div>
            ) : (
              <span className="text-sm font-medium">{formatPrice(product.price)}</span>
            )}
          </div>
        </div>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
      </div>
    </motion.div>
  );
}
