import { cn } from '../../lib/utils';

type SizeSelectorProps = {
  sizes: number[];
  availableSizes: number[];
  selected: number | null;
  onSelect: (size: number) => void;
  error?: string;
};

export function SizeSelector({ sizes, availableSizes, selected, onSelect, error }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const available = availableSizes.includes(size);
          const isSelected = selected === size;
          return (
            <button
              key={size}
              onClick={() => available && onSelect(size)}
              disabled={!available}
              aria-pressed={isSelected}
              aria-label={`Size ${size}${!available ? ', unavailable' : ''}`}
              className={cn(
                'w-12 h-12 text-sm border transition-all duration-150',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink',
                isSelected
                  ? 'border-ink bg-ink text-paper'
                  : available
                  ? 'border-line bg-paper text-ink hover:border-ink'
                  : 'border-line bg-smoke text-ash cursor-not-allowed line-through'
              )}
            >
              {size}
            </button>
          );
        })}
      </div>
      {error && (
        <p className="mt-2 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
