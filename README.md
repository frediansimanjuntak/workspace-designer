# Design Your Workspace — monis.rent

An interactive workspace builder for [monis.rent](https://monis.rent). Digital
nomads and startups in Bali can visually compose their dream office — desk,
chair, monitors, lamp, plant, accessories — watch it render live as an
illustrated SVG scene, and rent the whole setup with one tap.

## Features

- **Visual builder** — pick a desk & chair, stack up to 3 monitors, add a lamp,
  plant, laptop, keyboard, mouse, webcam, speaker or coffee machine
- **Live SVG preview** — the isometric workspace recomposes instantly as items
  are added, removed or swapped (monitors auto-arrange, lamp casts a glow,
  desk style changes the legs)
- **Real catalog** — products and indicative weekly pricing from monis.rent (Bali)
- **Checkout drawer** — full rental summary with selectable duration
  (1 week to 6 months) and live total
- **Responsive** — works on laptop and phone

## Tech Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Vercel for deployment

## Getting Started

\`\`\`bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
\`\`\`

## Project Structure

\`\`\`
src/
  app/        layout, page (builder UI + checkout), globals.css
  components/ Workspace.tsx — the live SVG renderer
  lib/        catalog.ts — product data & pricing
\`\`\`

## Deployment

Deployed on Vercel. Push to \`main\` triggers an automatic production deploy.

---

Built as a take-home submission. Catalog data © monis.rent.
