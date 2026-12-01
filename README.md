# Orryana – Finance Platform

The new website for **Orryana**, a personal-finance creator with 30k+ followers. It replaces her WordPress site with a custom Next.js front end built around interactive finance calculators.

> **Status:** in active development – launch planned for December 2026.

## My role

Client project, designed and built by me end to end: brand application, UI design in Figma and the complete front-end implementation.

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS v4** – design tokens translated from the Figma design system
- **Motion** – animations with lazy-loaded DOM features to keep the initial bundle small
- **Recharts** – charts for the calculators
- **ESLint** and strict type checking (`tsc --noEmit`)

## Features

- **Investment calculator** (`/rechner`) – compound-interest and savings-plan projections with live charts
- **Budget calculator**
- **Cookie consent and analytics** components
- **FAQ** section (placeholder content for now)
- Brand components, navigation and footer

## Key decisions

- **Leaving WordPress for Next.js:** full control over performance and markup, and the calculators are first-class React components instead of embedded plugins.
- **Calculation logic separate from the UI:** the finance math lives in pure TypeScript functions (`src/lib/calculations.ts`); components only handle input and rendering. This keeps the logic easy to reason about and to unit-test.
- **Design system as code:** colours, type and spacing from Figma live as Tailwind v4 theme tokens, so design and implementation share one source of truth.
- **Animation without the weight:** Motion's lazy-loaded features keep the motion layer out of the critical path.

## Project structure

```
frontend/          Next.js app
  src/app/         routes (incl. /rechner)
  src/components/  UI, calculator, consent, analytics, motion
  src/lib/         calculation engine and formatting helpers
  src/content/     static content
figma_images/      design exports
logo_ideas/        brand explorations
```

## Roadmap

- Headless CMS for articles and FAQ content
- Unit tests for the calculation engine
- Launch

## Getting started

```bash
git clone https://github.com/greg-motion-dev/orry-consulting.git
cd orry-consulting/frontend
npm install
npm run dev
```

Then open http://localhost:3001.

---

Built by **Greg Telakis** – Creative UI Engineer · [gtelakis.com](https://www.gtelakis.com/)
