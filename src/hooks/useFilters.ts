import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { FilterState, ProductCategory, SortOption } from '../data/types';
import { getProducts, MAX_PRICE } from '../data/products';

const DEFAULT_FILTERS: FilterState = {
  category: '',
  sizes: [],
  priceMin: 0,
  priceMax: MAX_PRICE,
  color: '',
  sort: 'newest',
};

export function useFilters() {
  const [params, setParams] = useSearchParams();

  const filters: FilterState = useMemo(() => {
    const sizesRaw = params.get('sizes');
    return {
      category: (params.get('category') as ProductCategory | '') || '',
      sizes: sizesRaw ? sizesRaw.split(',').map(Number) : [],
      priceMin: Number(params.get('priceMin') ?? DEFAULT_FILTERS.priceMin),
      priceMax: Number(params.get('priceMax') ?? DEFAULT_FILTERS.priceMax),
      color: params.get('color') ?? '',
      sort: (params.get('sort') as SortOption) || 'newest',
    };
  }, [params]);

  const setFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        if (key === 'sizes' && Array.isArray(value)) {
          if (value.length === 0) next.delete('sizes');
          else next.set('sizes', value.join(','));
        } else if (
          value === '' ||
          value === DEFAULT_FILTERS[key]
        ) {
          next.delete(key as string);
        } else {
          next.set(key as string, String(value));
        }
        return next;
      });
    },
    [setParams]
  );

  const resetFilters = useCallback(() => {
    setParams({});
  }, [setParams]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category) count++;
    if (filters.sizes.length) count++;
    if (filters.priceMin > 0 || filters.priceMax < MAX_PRICE) count++;
    if (filters.color) count++;
    return count;
  }, [filters]);

  const filteredProducts = useMemo(() => {
    let products = getProducts();

    if (filters.category) {
      products = products.filter((p) => p.category === filters.category);
    }
    if (filters.sizes.length) {
      products = products.filter((p) =>
        filters.sizes.some((s) => p.sizes.includes(s))
      );
    }
    if (filters.priceMin > 0) {
      products = products.filter((p) => p.price >= filters.priceMin);
    }
    if (filters.priceMax < MAX_PRICE) {
      products = products.filter((p) => p.price <= filters.priceMax);
    }
    if (filters.color) {
      products = products.filter((p) =>
        p.colors.some((c) => c.name.toLowerCase() === filters.color.toLowerCase())
      );
    }

    switch (filters.sort) {
      case 'price-asc':
        products = [...products].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products = [...products].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products = [...products].sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        products = [...products].sort((a, b) =>
          (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
        );
        break;
    }

    return products;
  }, [filters]);

  return { filters, setFilter, resetFilters, activeFilterCount, filteredProducts };
}
