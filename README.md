# Taptix Recreation

A pixel-accurate React, Vite, Tailwind CSS, and GSAP + ScrollTrigger recreation of `https://taptix.kirki.io` (`/`, `/features/`, `/about/`, and `/pricing/`). Built following the workspace JSX architecture and authoring guidelines (`src/pages/HomePage.jsx`, `src/pages/FeaturesPage.jsx`, `src/pages/AboutPage.jsx`, `src/pages/PricingPage.jsx`, layout shell, modular section components, centralized semantic tokens in `src/styles/components.css`, and unique `data-page-id` / `data-section-id` / `data-editable` instrumentation).

## Setup & Commands

```sh
npm install
npm run dev
npm run lint
npm run build
node tests/verify.mjs
node tests/verify-features.mjs
node tests/verify-about.mjs
node tests/verify-pricing.mjs
```

## Scope & Structure

Implemented pages (`/`, `/features/`, `/about/`, and `/pricing/`), with client-side navigation in `src/App.jsx`:

- `src/layouts/SiteLayout.jsx` — Shared sticky header, `<main>`, and footer shell (`initFooterAnimations()`).
- `src/components/layout/Header.jsx` — Fixed glass navigation bar (`<img>` brand logo + non-SVG wordmark, desktop links, SPA route handling for `/`, `/features/`, `/about/`, and `/pricing/`, responsive mobile menu drawer with outside-click and `Escape` key focus restoration).
- `src/pages/HomePage.jsx` & `src/components/sections/home/` — HeroSection, HowItWorksSection, FeaturesSection, StatsSection, TestimonialsSection, MoreFeaturesSection.
- `src/pages/FeaturesPage.jsx` & `src/components/sections/features/` — `FeaturesHeroSection.jsx`, `FeaturesShowcaseSection.jsx` (scroll-driven `Screen1.webp`, `Screen-3.webp`, `smart-reminders.webp`), `FeaturesBentoGrid.jsx`, and `ReasonsGridSection.jsx`.
- `src/pages/AboutPage.jsx` & `src/components/sections/about/` — Tailwind CSS sections: `AboutHeroSection.jsx` (badge pill, gradient `<h1>`, ambient glows, scroll-scaled `taptix-about.webp`), `AboutMissionStorySection.jsx`, `AboutValuesSection.jsx` (`What Drives Us`), `AboutPartnersSection.jsx` (continuous draggable partner logo marquee), and `AboutFaqSection.jsx` (interactive FAQ accordion).
- `src/pages/PricingPage.jsx` & `src/components/sections/pricing/` — Tailwind CSS sections: `PricingHeroAndPlansSection.jsx` (badge pill, gradient `<h1>`, ambient glows, interactive Monthly/Yearly billing toggle, Free/Starter/Glow Plus pricing cards, gradient CTA hover transition), and `PricingFaqSection.jsx` (interactive FAQ accordion).
- `src/components/layout/Footer.jsx` — Fixed floating Playstore / Appstore dock that lifts smoothly on footer entry (`-182px` desktop, `-133px` tablet/landscape, `-210px` mobile), animated logo/links/copyright, and ambient glow blobs.
- `src/utils/animations.js` — `initHomeAnimations()`, `initFeaturesAnimations()`, `initAboutAnimations()`, and shared `initFooterAnimations()` using `gsap`, `ScrollTrigger`, `gsap.matchMedia()`, Push-Back Stack damping, and marquee animation loops.
- `src/styles/components.css` — Centralized `:root` semantic color palette, typography scale (`Rubik`, `Inter`, `Poppins`), and responsive breakpoints (`<= 991px`, `<= 767px`, `<= 575px`).

## Verification Summary (`tests/verify.mjs` & `tests/verify-features.mjs`)

- **Build & Lint**: `npm run lint` and `npm run build` pass with zero errors.
- **Viewports Checked (Zero Horizontal Overflow, Zero Console Errors)**: `1920x1080`, `1440x900`, `1280x800`, `1024x900`, `768x1024`, `430x932`, `390x844`, `375x812`, `360x800`.
- **Visual Similarity (Pixel Diff `<= 12` RGB tolerance against live `taptix.kirki.io` captures)**:
  - Desktop initial / hero / stacks / stats / bottom: `99.30%` (`1920`), `98.88%` (`1440-y0`), `98.32%` (`y600`), `97.13%` (`y1280`), `97.55%` (`y1550`), `98.82%` (`y1850`), `99.73%` (`y2980`), `99.49%` (`y3550`), `99.75%` (`y4100`), `98.74%` (`y4980`), `98.57%` (`y6650`), `98.98%` (`y7450`), `98.31%` (`y7481`). Moving testimonials marquee snapshot (`y5850`) scored `90.53%` due to live loop phase offset.
  - Tablet & Mobile tops/scrolls: `98.19%` (`1024`), `98.61%` (`768`), `96.63%` (`430`), `96.23%` (`390`), `95.35%` (`375`), `95.90%` (`360`), `99.57%` (`390-y600`), `98.07%` (`390-y1200`), `98.04%` (`390-y2200`).
- **Interactive & Authoring Contract**:
  - `105` unique `data-editable` attributes, zero duplicates, zero broken images across `32` `<img>` nodes, `0` `data-editable` attributes on marquee clones, live DOM replacement sync verified on marquee clones, central `:root` CSS palette swap verified, mobile drawer `Escape` + focus restoration verified, marquee auto-scroll and drag verified, reverse scrolling verified (`matrix3d` matches reference to 6 decimals at `y=0`), and `prefers-reduced-motion: reduce` verified.
