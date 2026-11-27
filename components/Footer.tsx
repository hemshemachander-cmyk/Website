'use client';

import Link from 'next/link';
import { Leaf, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/15">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-semibold">ReWear</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
              Sustainable thrift fashion with a story. Every purchase keeps clothing
              out of landfills and gives it a second life.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
              <li><Link href="/shop" className="hover:text-primary-foreground">All Products</Link></li>
              <li><Link href="/shop?category=Men" className="hover:text-primary-foreground">Men</Link></li>
              <li><Link href="/shop?category=Women" className="hover:text-primary-foreground">Women</Link></li>
              <li><Link href="/shop?category=Accessories" className="hover:text-primary-foreground">Accessories</Link></li>
              <li><Link href="/shop?category=Upcycled" className="hover:text-primary-foreground">Upcycled</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-primary-foreground">Our Mission</a></li>
              <li><a href="#" className="hover:text-primary-foreground">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary-foreground">How It Works</a></li>
              <li><a href="#" className="hover:text-primary-foreground">Careers</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider">Stay in the loop</h3>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Get drops, stories, and sustainable tips in your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex gap-2"
            >
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/50 outline-none focus:border-primary-foreground/40"
              />
              <button className="shrink-0 rounded-full bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} ReWear. Crafted for a greener wardrobe.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary-foreground">Privacy</a>
            <a href="#" className="hover:text-primary-foreground">Terms</a>
            <a href="#" className="hover:text-primary-foreground">Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
