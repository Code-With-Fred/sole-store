import { Star } from 'lucide-react';

type RatingStarsProps = {
  rating: number;
  reviewCount?: number;
  size?: number;
};

export function RatingStars({ rating, reviewCount, size = 12 }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.round(rating) ? 'fill-ink text-ink' : 'fill-smoke text-ash'}
          />
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="text-xs text-ash">
          {rating.toFixed(1)} ({reviewCount})
        </span>
      )}
    </div>
  );
}
