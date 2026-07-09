# Wanderlust Explorer

A multi-page Next.js travel experience explorer where users can browse, search, and filter 100 curated experiences — all without full page reloads.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **5 pages:** Home, Experiences grid, Experience detail, Favorites, and Profile
- **Search & filters:** Regex title search, category filter, and destination filter — all synced to URL query parameters for deep linking
- **Favorites:** Heart toggle on every card with shared React state
- **Premium travel UI:** Responsive design inspired by luxury cruise and travel brands

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React hooks (`useState`, `useEffect`, custom `useFilters` hook)

## Design References

The visual design draws inspiration from these real-world travel interfaces:

1. **Norwegian Cruise Line — Alaska Cruises** ([ncl.com](https://www.ncl.com/vacation-builder/destinations/alaska))
   - Full-width hero imagery with overlay text
   - Sticky navigation with active link underline states
   - Clean, premium sans-serif typography

2. **Disney Cruise Line — Discover** ([disneycruise.disney.go.com](https://disneycruise.disney.go.com/))
   - Asymmetric image grid layouts
   - Serif headings paired with sans-serif body text
   - Promotional content blocks with strong color accents

3. **Premium Event/Experience Feature Rows** (inspired by live entertainment showcase layouts)
   - Alternating image-left / text-right feature sections
   - Dark-background featured gallery strip with full-bleed photography

## Project Structure

```
src/
├── app/              # Pages and routing
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── data/             # Experience dataset and mock user
└── types/            # TypeScript interfaces
```
