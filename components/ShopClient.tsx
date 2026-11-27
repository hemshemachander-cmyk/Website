'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, Check } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/products';
import { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'popularity';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popularity', label: 'Most Popular' },
];

const categoryFilters: (Category | 'All')[] = ['All', 'Men', 'Women', 'Accessories', 'Upcycled'];

export function ShopClient({ initialCategory }: { initialCategory: string }) {
  const [category, setCategory] = useState<string>(
    categoryFilters.includes(initialCategory as Category) ? initialCategory : 'All',
  );
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(100);
  const [sort, setSort] = useState<SortKey>('featured');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'All') list = list.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
      );
    }
    list = list.filter((p) => p.price <= maxPrice);
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
        list.sort((a, b) => b.popularity - a.popularity);
        break;
    }
    return list;
  }, [category, search, maxPrice, sort]);

  const resetFilters = () => {
    setCategory('All');
    setSearch('');
    setMaxPrice(100);
    setSort('featured');
  };

  return (
    <PageShell>
      {/* Page header */}
      <div className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              The Collection
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              Shop All Pieces
            </h1>
            <p className="mt-3 max-w-lg text-muted-foreground">
              {filtered.length} thrifted and upcycled items, each with a story worth wearing.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Controls bar */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border border-input bg-card py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <label className="hidden text-sm text-muted-foreground sm:block">Sort by</label>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="appearance-none rounded-full border border-input bg-card py-3 pl-4 pr-9 text-sm font-medium outline-none transition-colors focus:border-primary"
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Sidebar filters (desktop) */}
          <aside className="hidden lg:block">
            <FilterPanel
              category={category}
              setCategory={setCategory}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              resetFilters={resetFilters}
            />
          </aside>

          {/* Mobile filters drawer */}
          {showFilters && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-background p-6 shadow-2xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">Filters</h3>
                  <button onClick={() => setShowFilters(false)} aria-label="Close">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <FilterPanel
                  category={category}
                  setCategory={setCategory}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                  resetFilters={resetFilters}
                />
              </motion.div>
            </div>
          )}

          {/* Product grid */}
          <div>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border py-24 text-center">
                <p className="font-display text-xl font-semibold text-foreground">
                  No pieces match your filters
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try widening your search or resetting filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function FilterPanel({
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
  resetFilters,
}: {
  category: string;
  setCategory: (c: string) => void;
  maxPrice: number;
  setMaxPrice: (n: number) => void;
  resetFilters: () => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
          Category
        </h3>
        <div className="space-y-1">
          {categoryFilters.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors',
                category === c
                  ? 'bg-secondary font-medium text-primary'
                  : 'text-muted-foreground hover:bg-secondary/60',
              )}
            >
              {c}
              {category === c && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
          Max Price
        </h3>
        <input
          type="range"
          min={20}
          max={100}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[hsl(var(--primary))]"
        />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>$20</span>
          <span className="font-semibold text-primary">Up to ${maxPrice}</span>
        </div>
      </div>

      <button
        onClick={resetFilters}
        className="w-full rounded-full border border-border py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
      >
        Reset Filters
      </button>
    </div>
  );
}
