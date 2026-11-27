# Project memory

## Product intent & audience

- **ReWear — Sustainable Thrift Fashion**: a localStorage-only e-commerce demo for upcycled/thrift clothing.
- Target audience: eco-conscious shoppers looking for premium secondhand fashion.
- No backend; all state (cart, wishlist, auth, orders) persists via localStorage.

## Brand personality & voice

- Sustainable, premium, planet-friendly tone.
- Headline motif: "Fashion That Saves The Planet."
- Eco storytelling (CO₂-saved badge, garment "story" sections, why-sustainable messaging).

## Visual design & UX direction

- **Themes**: dual theme via `next-themes` — default warm green-and-cream; dark mode is charcoal-green with luminous sage accent. Toggle in header (sun/moon icon with animation) and in mobile menu under "Appearance." Choice persists across reloads.
- **Palette (light)**: dark green + cream + beige (earthy, premium thrift aesthetic).
- **Palette (dark)**: charcoal-green base, luminous sage accent.
- **Typography**: modern, clean; not specified beyond "modern."
- **Motion**: Framer Motion throughout — page transitions, animated hero banner, 3D tilt hover on product cards, heart-fill animation, animated cart/wishlist badge pops, order-success animation, sun/moon toggle animation.
- **Layout**: fully responsive (mobile / tablet / desktop); filters collapse to drawer on mobile.
- **Components**: shadcn/ui + Lucide icons only; no extra UI/icon packages (except `next-themes` for theming).
- **Patterns**: ProductCard with 3D tilt; slide-out CartDrawer; modal AuthModal; shared PageShell wrapping header/cart/auth on every page; ThemeProvider wrapping app in layout.
- **Data**: 12 products with Unsplash images, fields: name, price, oldPrice, rating, category, description.

## Decisions, constraints & rationale

- Next.js App Router with parallel route generation; build produces 20 static pages.
- Server-component wrappers for pages needing `searchParams` (Shop category, Order Success), delegating interactivity to client subcomponents.
- `"use client"` directive added wherever `useState`/`useEffect` are used.
- `suppressHydrationWarning` on `<html>` tag to prevent theme-flash hydration errors.
- `next-themes` ThemeProvider used for dark/light switching instead of manual class toggling.
- Store implemented as a React Context with localStorage persistence (cart, wishlist, auth user, orders).
- Demo credentials seeded: demo@test.com / 123456.
- Checkout supports UPI / Card / COD; order success shows generated Order ID and clears cart.
- Build-verified clean (no hydration attribute warnings, no unused imports).

## Open questions & assumptions

- Tailwind theme tokens (exact hex values for green/cream/beige/dark sage) are inferred — not pinned to specific values yet.
- Product catalog is static (12 items); no admin or dynamic product management.
- Images sourced from Unsplash URLs — assumes stable hotlink availability.
- No real payment processing; checkout is a demo flow only.
- Dark mode color tokens defined in CSS; no explicit design spec for dark palette beyond "dark aesthetic" request.