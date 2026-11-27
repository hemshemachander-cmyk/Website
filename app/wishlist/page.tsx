'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { useStore } from '@/lib/store';
import { products } from '@/lib/products';
import { toast } from 'sonner';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveToCart } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  const handleMove = (id: string, name: string) => {
    moveToCart(id);
    toast.success(`${name} moved to cart`);
  };
  const handleRemove = (id: string) => {
    toggleWishlist(id);
    toast.success('Removed from wishlist');
  };

  return (
    <PageShell>
      <div className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Saved</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
            Your Wishlist
          </h1>
          <p className="mt-3 text-muted-foreground">
            {items.length > 0
              ? `${items.length} piece${items.length > 1 ? 's' : ''} you're dreaming about.`
              : 'Pieces you love will show up here.'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border py-24 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="mt-5 font-display text-xl font-semibold text-foreground">
              Your wishlist is empty
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Tap the heart on any piece to save it for later.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Discover Pieces <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/product/${product.id}`}
                  className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-secondary sm:w-28"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {product.category}
                  </p>
                  <Link
                    href={`/product/${product.id}`}
                    className="mt-0.5 block font-display text-lg font-semibold text-foreground hover:text-primary"
                  >
                    {product.name}
                  </Link>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-lg font-semibold text-primary">
                      ${product.price}
                    </span>
                    {product.oldPrice > 0 && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.oldPrice}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 sm:flex-col">
                  <button
                    onClick={() => handleMove(product.id, product.name)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:flex-none"
                  >
                    <ShoppingBag className="h-4 w-4" /> Move to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(product.id)}
                    aria-label="Remove"
                    className="flex items-center justify-center rounded-full border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
