# Himalayan Trails — Travel Guide Web App

A modern, responsive travel discovery platform for Himalayan tourism built with Next.js 14, TypeScript, and Tailwind CSS.

![Himalayan Trails](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80)

## Features

- **Homepage** — Hero section, destination search, featured destinations, popular treks, trip planner preview
- **Destinations** — Grid of 8 Himalayan destinations with search and filtering
- **Destination Detail** — Full overview, highlights, travel tips, and quick info sidebar
- **Trek Explorer** — 5 curated treks with difficulty and duration filters
- **Trip Planner** — Natural language input to generate day-by-day itineraries

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data**: JSON-based (no database required)
- **Fonts**: Cormorant Garamond + DM Sans (Google Fonts)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd himalayan-trails

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Next.js — click **Deploy**
4. Your site is live!

Or use the Vercel CLI:

```bash
npx vercel
```

## Project Structure

```
himalayan-trails/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   ├── destinations/
│   │   ├── page.tsx            # Destinations grid
│   │   └── [slug]/
│   │       └── page.tsx        # Destination detail
│   ├── treks/
│   │   └── page.tsx            # Trek explorer with filters
│   └── planner/
│       └── page.tsx            # Trip planner
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── DestinationCard.tsx
│   ├── TrekCard.tsx
│   ├── SearchBar.tsx
│   ├── TripPlanner.tsx
│   └── Footer.tsx
├── data/
│   ├── destinations.json       # 8 destinations
│   ├── treks.json              # 5 treks
│   └── itineraries.json        # Pre-built itineraries
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   └── data.ts                 # Data access utilities
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Destinations Covered

| Destination      | State             | Altitude  |
|-----------------|-------------------|-----------|
| Munsyari        | Uttarakhand       | 2,298 m   |
| Kedarnath       | Uttarakhand       | 3,583 m   |
| Valley of Flowers| Uttarakhand      | 3,658 m   |
| Spiti Valley    | Himachal Pradesh  | 3,800+ m  |
| Tawang          | Arunachal Pradesh | 3,048 m   |
| Leh Ladakh      | Ladakh (UT)       | 3,524 m   |
| Auli            | Uttarakhand       | 2,519 m   |
| Kasol           | Himachal Pradesh  | 1,640 m   |

## Customization

- **Add destinations**: Edit `data/destinations.json`
- **Add treks**: Edit `data/treks.json`
- **Add itineraries**: Edit `data/itineraries.json`
- **Change theme**: Edit `tailwind.config.ts` (colors in `peak` and `summit` palettes)

## License

MIT
