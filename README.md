# Aldi'S Burger 🍔 - The Official Brand Identity Website

Welcome to the official repository for the **Aldi'S Burger** website. This platform acts as the core digital brand identity for the localized burger joint based in Cempaka Putih, Jakarta Pusat. Born from a simple obsession: to serve a remarkably honest, juicy, and premium local burger at an affordable price, directly from an open kitchen.

## 🚀 Tech Stack

This application is built with a modern and highly performant frontend stack to ensure lightning-fast interactions, solid SEO footprint, and seamless mobile responsiveness.

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Engine**: Turbopack for near-instant development build times.
- **Language**: [TypeScript](https://www.typescriptlang.org/) for robust type safety.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) using an intricately mapped semantic design token system.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for fluid, unobtrusive micro-interactions that elevate the perceived brand luxury.
- **Iconography**: [Lucide React](https://lucide.dev/)

## 🎨 Design Philosophy & UX Standards

The interface has been meticulously constructed using the `ui-ux-pro-max` design system ruleset.
- **Mobile-First Touch Standards**: Every interactive element (Buttons, Navigation pills, cards) guarantees a strict minimum of **44x44px touch-target bounds** so it's frictionless on mobile devices.
- **Accessible Focus States**: We don't hide keyboard navigation bounds; we celebrate them. Focus rings are seamlessly integrated using a custom offset variant for users who prefer alternative navigation methods.
- **Core Semantic Colors**: Fully custom palette implemented directly mapping to the Brand PRD:
  - `Burger Red (#E8401C)` - Warning, Error, Primary Actions.
  - `Charcoal Black (#1E1E1E)` - Readability Text.
  - `Cream White (#FDFBF7)` - Standard Background.
  - `Letuce Green (#2ECC71)` & `Golden Crust (#F39C12)` - Accent identifiers mapping onto UI Badges.

## 📁 Repository Structure

```text
├── app/                  # Next.js 16 App Router Routes
│   ├── about/            # Aldi's Brand Story & Philosophy  
│   ├── contact/          # Gateway to Organic Social Routing 
│   ├── gallery/          # Visual Proofs / Open Kitchen
│   ├── location/         # Direct Interactive Maps Integrations
│   ├── menu/             # Primary Grid Display Board
│   │   └── [slug]/       # Auto-Generating Dynamic Details
│   ├── promo/            # Actionable Active Rewards
│   ├── layout.tsx        # Semantic Globals (Navbar, Footer, SEO config)
│   └── page.tsx          # Engaging Hero Landing View
├── components/           # Reusable UI Architecture
│   ├── layout/           # Scaffolding Elements
│   └── ui/               # Standardized Button, Badge, Card abstractions
├── data/                 # SSG Payload Mapping System
│   └── menu.ts           # Systemic Source of Truth for Menu Items
```

## ✨ Key Features

1. **Statically Generated Dynamics**: Using Next.js' `generateStaticParams()`, every single custom burger detail page (e.g., `/menu/brother-burger`) compiles at build time into pure HTML. Fetch time is practically zero for end-users, ensuring optimal Core Web Vitals and zero database-query delay.
2. **Deep OpenGraph Implementations**: The website uses standardized Metadata structures so whenever a customer links a specific burger to WhatsApp or Instagram, a rich card with the correct naming and placeholder photo immediately generates.
3. **Smooth Scroll Hook Management**: Built-in declarative `data-scroll-behavior` markers natively support Next.js routing patterns cleanly overriding default browser jumping logic.
4. **Resilient Local Navigation**: Navigation incorporates dynamic Framer Motion active-state pills and accessible drawer menus targeting compact viewports perfectly.

## 🏃 Getting Started locally

First, clone the project from Github:

```bash
git clone https://github.com/aryaintarann/aldisburger.git
cd aldisburger
```

Install all semantic requirements and dependencies:
```bash
npm install
```

Turn on the Local Dev Server (using Turbopack automatically):
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎯 Next Steps & Future Iterations
- [ ] Connect GoFood API directly for localized dynamic pricing hooks.
- [ ] Incorporate User Generated Content (UGC) tracking to the gallery section.
- [ ] Translate placeholder Unsplash photos to finalized professional product shoots inside the `data/menu.ts` configuration array mappings.
