'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Recycle,
  Leaf,
  HeartHandshake,
  Sparkles,
  Star,
  Quote,
} from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { ProductCard } from '@/components/ProductCard';
import { products, categories } from '@/lib/products';

export default function Home() {
  const featured = products.slice(0, 8);

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/60 via-background to-background">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-accent"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Thrifted · Upcycled · Loved Again
            </motion.div>

            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-primary text-balance sm:text-6xl lg:text-7xl">
              Fashion That <br />
              <span className="italic text-accent">Saves</span> The Planet
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Discover curated thrifted and upcycled pieces with a story. Every
              garment you wear is one less in a landfill.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:gap-3 hover:opacity-90"
              >
                Shop the Collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/shop?category=Upcycled"
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
              >
                Explore Upcycled
              </Link>
            </div>

            <div className="mt-10 flex gap-8">
              {[
                { value: '2.4M', label: 'Items saved' },
                { value: '180+', label: 'Artisans' },
                { value: '98%', label: 'Happy customers' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-semibold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative z-0"
          >
            <div className="relative grid grid-cols-2 gap-4">
              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-8 overflow-hidden rounded-3xl shadow-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"
                  alt="Sustainable fashion"
                  className="h-72 w-full object-cover"
                />
              </motion.div>
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="overflow-hidden rounded-3xl shadow-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80"
                  alt="Thrifted style"
                  className="h-72 w-full object-cover"
                />
              </motion.div>
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-card px-5 py-3 shadow-2xl"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15">
                <Recycle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">CO₂ Saved Today</p>
                <p className="font-display text-sm font-semibold text-primary">312 kg</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trending Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse"
          title="Trending Categories"
          subtitle="Find your style across our most-loved collections."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={`/shop?category=${cat.name}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg font-semibold text-primary-foreground">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-primary-foreground/80">
                    Shop now <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Handpicked"
            title="Featured Pieces"
            subtitle="A curated selection of our finest thrifted finds."
            align="left"
          />
          <Link
            href="/shop"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:gap-2 sm:flex"
          >
            View all <ArrowRight className="h-4 w-4 transition-all" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Why Sustainable */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Why Sustainable
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-semibold text-balance sm:text-5xl">
              Every garment has a second story to tell
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Recycle,
                title: 'Circular Fashion',
                desc: 'We rescue pre-loved pieces and give them new life, keeping textiles out of landfills.',
              },
              {
                icon: Leaf,
                title: 'Lower Footprint',
                desc: 'Thrifted means zero new production — saving water, carbon, and raw materials.',
              },
              {
                icon: HeartHandshake,
                title: 'Fair to Makers',
                desc: 'Our upcycled line is handcrafted by artisans paid fairly for their skill.',
              },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="rounded-3xl bg-primary-foreground/10 p-8 text-center backdrop-blur"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-foreground/15">
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Loved by Thousands"
          title="What Our Community Says"
          subtitle="Real stories from real ReWear shoppers."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              name: 'Amara K.',
              quote: 'The upcycled jacket I bought is genuinely one of a kind. I get compliments every time I wear it.',
              role: 'Verified Buyer',
            },
            {
              name: 'Leo M.',
              quote: 'Finally a thrift store that feels premium. The quality is amazing and the mission resonates with me.',
              role: 'Verified Buyer',
            },
            {
              name: 'Priya S.',
              quote: 'My cashmere sweater arrived freshly cleaned and beautifully packaged. Sustainable and luxurious.',
              role: 'Verified Buyer',
            },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <Quote className="h-8 w-8 text-accent/30" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/90">“{t.quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-primary px-8 py-14 text-center text-primary-foreground sm:px-16">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary-foreground/10 blur-2xl" />
          <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
            Ready to wear your values?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">
            Join thousands making mindful fashion choices every day.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:gap-3"
          >
            Start Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-primary text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
