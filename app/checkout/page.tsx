'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Banknote, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { useStore } from '@/lib/store';
import { Order } from '@/lib/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const paymentMethods = [
  { id: 'UPI', label: 'UPI', icon: Smartphone, desc: 'Pay via any UPI app' },
  { id: 'Card', label: 'Card', icon: CreditCard, desc: 'Credit / Debit card' },
  { id: 'COD', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay when it arrives' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, deliveryFee, total, clearCart, user } = useStore();
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [payment, setPayment] = useState('UPI');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);

  if (cart.length === 0) {
    return (
      <PageShell>
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-32 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-semibold text-primary">
            Your cart is empty
          </h1>
          <p className="mt-2 text-muted-foreground">Add some pieces before checking out.</p>
          <button
            onClick={() => router.push('/shop')}
            className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Browse the Collection
          </button>
        </div>
      </PageShell>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Please enter your name';
    if (!address.trim()) e.address = 'Please enter your address';
    if (!phone.trim()) e.phone = 'Please enter your phone';
    else if (!/^[0-9+\-\s]{7,}$/.test(phone)) e.phone = 'Enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fill in all required fields');
      return;
    }
    setPlacing(true);
    const order: Order = {
      id: 'RW' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      items: cart,
      total,
      customer: { name, address, phone, payment },
      date: new Date().toISOString(),
    };
    // save order history
    try {
      const raw = window.localStorage.getItem('rewear_orders');
      const prev = raw ? JSON.parse(raw) : [];
      window.localStorage.setItem('rewear_orders', JSON.stringify([order, ...prev]));
    } catch {
      window.localStorage.setItem('rewear_orders', JSON.stringify([order]));
    }
    setTimeout(() => {
      clearCart();
      router.push(`/order-success?id=${order.id}`);
    }, 700);
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Continue shopping
        </Link>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-primary">
          Checkout
        </h1>

        <form onSubmit={placeOrder} className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
          {/* Form */}
          <div className="space-y-6">
            {/* Shipping */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Shipping Details
              </h2>
              <div className="mt-4 space-y-4">
                <FormField label="Full Name" value={name} onChange={setName} error={errors.name} placeholder="Jane Doe" />
                <FormField
                  label="Address"
                  value={address}
                  onChange={setAddress}
                  error={errors.address}
                  placeholder="123 Green Street, City, ZIP"
                  textarea
                />
                <FormField
                  label="Phone"
                  value={phone}
                  onChange={setPhone}
                  error={errors.phone}
                  placeholder="+1 234 567 890"
                  type="tel"
                />
              </div>
            </div>

            {/* Payment */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">Payment Method</h2>
              <div className="mt-4 space-y-3">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayment(m.id)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all',
                      payment === m.id
                        ? 'border-primary bg-secondary/60'
                        : 'border-border hover:border-primary/40',
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-full',
                        payment === m.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground',
                      )}
                    >
                      <m.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{m.label}</p>
                      <p className="text-xs text-muted-foreground">{m.desc}</p>
                    </div>
                    <div
                      className={cn(
                        'flex h-5 w-5 items-center justify-center rounded-full border-2',
                        payment === m.id ? 'border-primary' : 'border-border',
                      )}
                    >
                      {payment === m.id && <CheckCircle2 className="h-4 w-4 text-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">Order Summary</h2>
              <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-3">
                    <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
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
                      <p className="mt-0.5 font-semibold text-primary">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                <Row label="Delivery" value={deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`} />
                <div className="flex justify-between border-t border-border pt-2 font-display text-base font-semibold">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
              <motion.button
                type="submit"
                disabled={placing}
                whileTap={{ scale: 0.98 }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {placing ? 'Placing Order...' : `Place Order · $${total.toFixed(2)}`}
              </motion.button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                By placing your order you agree to our terms.
              </p>
            </div>
          </div>
        </form>
      </div>
    </PageShell>
  );
}

function FormField({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={cn(
            'w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:ring-2',
            error ? 'border-destructive focus:ring-destructive/20' : 'border-input focus:border-primary focus:ring-primary/15',
          )}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            'w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:ring-2',
            error ? 'border-destructive focus:ring-destructive/20' : 'border-input focus:border-primary focus:ring-primary/15',
          )}
        />
      )}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
