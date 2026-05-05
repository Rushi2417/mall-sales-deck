# Mall of America — Interactive Sales Deck

Live URL: https://mall-sales-deck-lake.vercel.app/deck
GitHub: https://github.com/Rushi2417/mall-sales-deck

## Overview
This is a fully interactive, browser-based sales deck for the Mall of America. It is designed as a cinematic, self-guided sales tool that a salesperson can screen-share on a live call or a prospect can explore independently via a link. The deck drives 3 business outcomes: retail leasing, sponsorship deals, and event bookings.

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS v4
- Framer Motion
- Vercel Deployment & Analytics
- Formspree (Backend Lead Capture)
- Lucide React Icons

## Setup Instructions

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Open http://localhost:3000
```

## Design Decisions
- **Dark Luxury Aesthetic:** Apple.com meets Disney Parks meets a luxury brand pitch deck. Dominant near-black backgrounds with gold/accent highlights (`#C9A84C`), serif headings (Playfair Display), and clean sans-serif body text (Inter).
- **Non-linear Navigation:** A floating transparent-to-frosted nav bar and a vertical dot navigation system allow users to jump to any section at any time, respecting the non-linear interaction model.
- **Micro-interactions:** A custom gold ring cursor tracks the mouse on desktop, cards tilt in 3D space (`perspective`), stats count up automatically, and key text shimmers with gold gradients.
- **Cinematic Pacing:** Sections enter like cinematic "scene wipes" utilizing Framer Motion's intersection observer and staggered delays. The Luxury section contrasts the dark mode entirely by switching to a bright cream tone, slowing down the user's scroll.

## AI Tools Used
- **Midjourney & DALL-E 3:** Used to generate the luxury wing renderings, event space visuals, dining lifestyle imagery, and aerial overview concepts.
- **Antigravity (Google DeepMind):** Used to architect and build the complete Next.js 14 application from scratch, adhering to the build specifications.

## What I'd Improve With More Time
- Live real estate / tenant data fetching for the leasing paths using a headless CMS.
- An interactive 3D WebGL map of the mall instead of static sections.
- Sourcing the actual high-quality B-roll video from the MOA press kits instead of fallback image overlays.
