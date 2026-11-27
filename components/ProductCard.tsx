'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Star, Eye } from 'lucide-react';
import { useRef } from 'react';
import { Product } from '@/lib/types';
import { useStore } from '@/lib/store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const ref = useRef<HTMLDivElement>(null);
  const inWishlist = isInWishlist(product.id);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
  };

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 'M', 1);
    toast.success(`${product.name} added to cart`, {
      description: 'Size M · 1 item',
    });
  };

  const onWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(
      inWishlist ? 'Removed from wishlist' : 'Saved to wishlist',
    );
  };

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4) }}
      className="perspective-1000"
    >
      <Link href={`/product/${product.id}`} className="group block">
        <div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="preserve-3d relative overflow-hidden rounded-2xl border border-border/60 bg-card transition-[box-shadow] duration-300 will-change-transform hover:shadow-2xl hover:shadow-primary/10"
        >
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {product.badge && (
                <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={onWishlist}
              aria-label="Toggle wishlist"
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur transition-transform hover:scale-110"
            >
              <Heart
                className={cn(
                  'h-4.5 w-4.5 transition-all',
                  inWishlist ? 'fill-destructive text-destructive' : 'text-foreground',
                )}
              />
              {inWishlist && (
                <motion.span
                  key={product.id}
                  initial={{ scale: 0, opacity: 0.5 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 rounded-full bg-destructive/30"
                />
              )}
            </button>

            {/* Quick actions */}
            <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-gradient-to-t from-primary/90 to-primary/0 p-4 transition-transform duration-300 group-hover:translate-y-0">
              <button
                onClick={quickAdd}
                className="flex-1 rounded-full bg-primary-foreground py-2.5 text-xs font-semibold text-primary transition-opacity hover:opacity-90"
              >
                Quick Add
              </button>
              <span className="flex items-center gap-1 rounded-full bg-primary-foreground/20 px-3 py-2.5 text-xs font-medium text-primary-foreground backdrop-blur">
                <Eye className="h-3.5 w-3.5" /> View
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {product.category}
            </p>
            <h3 className="line-clamp-1 font-display text-[15px] font-semibold text-foreground">
              {product.name}
            </h3>
            <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span className="font-medium text-foreground">{product.rating}</span>
              <span>({product.reviews})</span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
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
        </div>
      </Link>
    </motion.div>
  );
}
