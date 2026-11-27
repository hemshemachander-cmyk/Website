'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  Minus,
  Plus,
  ChevronRight,
  Recycle,
  Truck,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/lib/types';
import { products } from '@/lib/products';
import { useStore } from '@/lib/store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const SIZES = ['S', 'M', 'L', 'XL'];

export function ProductClient({ product }: { product: Product | null }) {
  const { addToCart, toggleWishlist, isInWishlist, setCartOpen } = useStore();
  const [size, setSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <PageShell>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-32 text-center">
          <h1 className="font-display text-3xl font-semibold text-primary">Product not found</h1>
          <p className="mt-3 text-muted-foreground">This piece may have found a new home.</p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Shop
          </Link>
        </div>
      </PageShell>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddCart = () => {
    addToCart(product, size, qty);
    toast.success(`${product.name} added to cart`, {
      description: `Size ${size} · ${qty} item${qty > 1 ? 's' : ''}`,
      action: { label: 'View Cart', onClick: () => setCartOpen(true) },
    });
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    toast.success(inWishlist ? 'Removed from wishlist' : 'Saved to wishlist');
  };

  return (
    <PageShell>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-primary">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="relative overflow-hidden rounded-3xl bg-secondary">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={product.gallery[activeImage] || product.image}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-[4/5] w-full object-cover"
                />
              </AnimatePresence>
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase text-primary-foreground">
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase text-accent-foreground">
                  -{discount}%
                </span>
              )}
            </div>
            {product.gallery.length > 1 && (
              <div className="flex gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      'h-20 w-20 overflow-hidden rounded-xl border-2 transition-colors',
                      activeImage === i ? 'border-primary' : 'border-transparent',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {product.category}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-4 w-4',
                      i < Math.round(product.rating)
                        ? 'fill-amber-500 text-amber-500'
                        : 'text-border',
                    )}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl font-semibold text-primary">
                ${product.price}
              </span>
              {product.oldPrice > 0 && (
                <span className="text-lg text-muted-foreground line-through">
                  ${product.oldPrice}
                </span>
              )}
            </div>

            <p className="mt-5 leading-relaxed text-muted-foreground">{product.description}</p>

            {/* Story callout */}
            <div className="mt-5 rounded-2xl border border-border bg-secondary/50 p-4">
              <div className="flex items-center gap-2 text-accent">
                <Recycle className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">The Story</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{product.story}</p>
            </div>

            {/* Meta */}
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-border p-3">
                <p className="text-xs text-muted-foreground">Condition</p>
                <p className="mt-0.5 font-medium text-foreground">{product.condition}</p>
              </div>
              <div className="rounded-xl border border-border p-3">
                <p className="text-xs text-muted-foreground">Material</p>
                <p className="mt-0.5 font-medium text-foreground">{product.material}</p>
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">Select Size</p>
                <p className="text-xs text-muted-foreground">UK sizing</p>
              </div>
              <div className="mt-3 flex gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn(
                      'h-11 w-12 rounded-xl border text-sm font-medium transition-all',
                      size === s
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/40',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-foreground">Quantity</p>
              <div className="mt-3 inline-flex items-center rounded-full border border-border">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease"
                  className="rounded-full p-3 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase"
                  className="rounded-full p-3 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex gap-3">
              <button
                onClick={handleAddCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <ShoppingBag className="h-5 w-5" />
                Add to Cart
              </button>
              <button
                onClick={handleWishlist}
                aria-label="Wishlist"
                className={cn(
                  'flex h-14 w-14 items-center justify-center rounded-full border transition-all',
                  inWishlist
                    ? 'border-destructive bg-destructive/10 text-destructive'
                    : 'border-border bg-card text-foreground hover:border-primary/40',
                )}
              >
                <Heart className={cn('h-5 w-5', inWishlist && 'fill-destructive')} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-accent" /> Free delivery over $75
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-accent" /> Quality verified
              </span>
              <span className="flex items-center gap-1.5">
                <Recycle className="h-4 w-4 text-accent" /> Carbon-neutral shipping
              </span>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold text-primary">You may also love</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
