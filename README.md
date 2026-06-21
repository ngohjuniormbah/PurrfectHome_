# PurrfectHome

A kitten adoption landing page built from a Banani UI export, implemented in
**TypeScript** with **React 19**, **Vite**, and **Tailwind CSS v4**.

## Tech stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 6** for dev server and bundling
- **Tailwind CSS v4** (CSS-first config via `@theme` in `src/index.css`)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Project structure

```
src/
  index.css              # Tailwind import + design tokens (@theme)
  main.tsx               # app entry
  App.tsx
  screens/
    Home.tsx             # composes all page sections
  components/
    NavBar.tsx           # responsive nav with mobile menu
    HeroSection.tsx
    FeaturedKittens.tsx
    ServicesSection.tsx
    ReviewsSection.tsx
    CTABanner.tsx
    Footer.tsx
    ui/
      Button.tsx         # link-button with variants (primary/dark/white/outline/ghost)
      Icon.tsx           # inline SVG icon set
      Logo.tsx           # shared brand mark
  data/
    content.ts           # page content (nav, kittens, services, reviews, footer)
```

## Notes on the conversion

- Inline styles and Banani export wrappers (`export-wrapper`, `data-component`,
  CDN `iconify-icon` script) were removed.
- Design tokens from the export were mapped to Tailwind v4 theme variables so
  utilities like `bg-primary` and `text-muted-foreground` work as designed.
- The fixed `1440px` desktop layout was made responsive (mobile-first grids,
  a collapsible mobile nav, and fluid hero/stat layouts).
- Content was extracted into `src/data/content.ts` and rendered via reusable
  components rather than repeated markup.
- Images and avatars reference the original Banani storage URLs; swap them in
  `src/data/content.ts` for your own assets.
