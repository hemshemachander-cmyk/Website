'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight, Sparkles } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { Order } from '@/lib/types';

export function OrderSuccessClient({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('rewear_orders');
      if (raw) {
        const orders: Order[] = JSON.parse(raw);
        setOrder(orders.find((o) => o.id === orderId) || orders[0] || null);
      }
    } catch {
      /* ignore */
    }
  }, [orderId]);

  const displayId = order?.id || orderId || 'RW------';

  return (
    <PageShell>
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
        {/* Animated success */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="relative flex h-28 w-28 items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
            className="absolute inset-0 rounded-full bg-accent/30"
          />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <CheckCircle2 className="h-12 w-12" strokeWidth={2.5} />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="mt-6 flex items-center justify-center gap-2 text-accent">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Order Confirmed</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
            Thank you for choosing sustainable!
          </h1>
          <p className="mt-4 text-muted-foreground">
            Your order has been placed successfully. A confirmation has been sent to your email.
          </p>
        </motion.div>

        {/* Order card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8 w-full rounded-3xl border border-border bg-card p-6 text-left"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <span className="font-display text-sm font-semibold uppercase tracking-wider">
                Order ID
              </span>
            </div>
            <span className="font-display text-lg font-bold text-primary">{displayId}</span>
          </div>

          {order ? (
            <>
              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-3">
                    <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-secondary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="line-clamp-1 font-medium text-foreground">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-primary">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-border pt-4 text-sm">
                <div className="flex justify-between font-display text-base font-semibold">
                  <span>Total Paid</span>
                  <span className="text-primary">${order.total.toFixed(2)}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Payment: {order.customer.payment} · Shipping to {order.customer.name}
                </p>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Order details saved. Expected delivery in 3–5 business days.
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:gap-3"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Back to Home
          </Link>
        </motion.div>

        <p className="mt-8 max-w-sm text-xs text-muted-foreground">
          You saved approximately 2.5kg of CO₂ with this order. The planet thanks you.
        </p>
      </div>
    </PageShell>
  );
}
