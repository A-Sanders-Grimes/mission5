# M5 · APEX OS — Motorsport Telemetry & Garage Build Landing Page

Responsive landing page built with React 19, Vite, and **Tailwind CSS v4** (`@import "tailwindcss";` + `@theme`), continuing the automotive Garage Build & Telemetry narrative.

## How to Run
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`

## Rubric Highlights
- **CSS-First Tailwind v4 (`@theme`):** Configured via `@tailwindcss/vite` with zero `tailwind.config.js`. Custom color palette (`--color-asphalt-*`, `--color-apex-red`, `--color-telemetry-cyan`), font stacks (`--font-display`, `--font-sans`, `--font-mono`), spacing/radius tokens, and a custom `--animate-pit-entrance` `@keyframes` utility registered directly inside `@theme`.
- **Mobile-First Responsive (`360px` → `768px` → `1280px`):** Single-column stacked cards and touch-friendly full-width CTAs at `360px`, expanding at `md:` (`768px`) into horizontal navigation and 3-column grids, and at `lg:` (`1024px`–`1280px`) into an asymmetric 12-column hero split.
- **Flexbox vs. Grid:** Flexbox is used strictly for 1D alignment (navbar items, badge rows, CTA groups, sector progress bar, footer), while CSS Grid handles 2D structures (12-column hero split, 2x2 telemetry sensor matrix, 3-column capabilities, workflow, and pricing grids).
- **Dark & Light Mode:** Uses `@custom-variant dark (&:where(.dark, .dark *));` paired with semantic `dark:` utilities for high-contrast asphalt surfaces in both themes.

## AI Usage
I used Gemini as a coding partner to structure the Tailwind v4 `@theme` design tokens, `@custom-variant dark` setup, and responsive grid breakpoints.
Example prompt: "Build a mobile-first Tailwind CSS v4 landing page for a motorsport telemetry and garage build platform using @theme tokens, dark mode, and a @keyframes entrance animation."
I manually verified the layout at `360px`, `768px`, and `1280px` in browser DevTools, tested the light/dark theme toggle for contrast, and tailored the automotive copy and telemetry metrics.

## Autopsy
1. **CSS-first `@theme` over legacy JS config:** I used Tailwind v4's `@theme` block in `src/index.css` instead of a `tailwind.config.js` file so design tokens compile directly into native CSS variables and utility classes (including `animate-pit-entrance`).
2. **Class-based `@custom-variant dark` over media-only dark mode:** Defining `@custom-variant dark (&:where(.dark, .dark *));` lets users toggle between dark pit-wall mode and high-contrast daylight paddock mode interactively while keeping explicit `dark:` variants across surfaces and borders.
