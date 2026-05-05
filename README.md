# Mall of America — Interactive Sales Deck

Live URL: *(Deploy to Vercel to get URL)*
GitHub: *(Push to GitHub to get URL)*

## Overview
This is a fully interactive, browser-based sales deck for the Mall of America. It is designed as a cinematic, self-guided sales tool that a salesperson can screen-share on a live call or a prospect can explore independently via a link. The deck drives 3 business outcomes: retail leasing, sponsorship deals, and event bookings.

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS v4
- Framer Motion
- Lucide React Icons
- AI-Generated Imagery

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
- Real API integrations for the contact and inquiry forms (e.g., Formspree or Resend).
- Live real estate / tenant data fetching for the leasing paths.
- An interactive 3D map of the mall instead of static sections.
- Sourcing the actual high-quality B-roll video from the MOA press kits instead of fallback image overlays.
