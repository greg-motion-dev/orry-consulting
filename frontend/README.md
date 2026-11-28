# orryana.com – Frontend

Next.js (App Router) + React 19 + strict TypeScript + Tailwind CSS v4.

## Scripts

| Command             | Purpose                                 |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start the dev server on `localhost:3001` |
| `npm run build`     | Production build                        |
| `npm run start`     | Serve the production build on `localhost:3001` |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TS)   |
| `npm run typecheck` | Generate route types and run `tsc`      |

## Structure

- `src/app` – routes, layouts, global styles and brand tokens (`globals.css`)
- `src/components` – UI components (client islands marked with `"use client"`)
- `src/lib` – pure calculation and formatting helpers
- `src/content` – temporary typed content until Sanity is connected
