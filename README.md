# Adhithyaa Sabareeswaran — Portfolio

A bold, dark-themed ML engineer portfolio built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**.

## Features

- Animated particle canvas hero with live stats
- Project cards with per-project accent colors and GitHub links
- Scroll-triggered skill progress bars
- Experience timeline in About section
- Contact form with loading/sent states
- Custom cursor with lag ring effect
- Scroll progress bar
- Side navigation dock (desktop)
- Fade-in animations on scroll
- Fully responsive (mobile + desktop)
- Google Fonts: Bebas Neue + Syne + Space Mono

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Customization

All your personal data lives in one file:

```
src/data/portfolio.ts
```

Edit the `projects`, `skills`, `about`, and `marqueeItems` arrays to update your content.

For contact links (LinkedIn, Twitter, email), edit:

```
src/components/Contact.tsx
```

## Deployment

### Vercel (recommended — free)

1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Click Deploy — done. Your portfolio will be live in ~60 seconds.

### Netlify

```bash
npm run build
# Upload the `.next` folder or connect your GitHub repo on netlify.com
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles, fonts, CSS variables
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page assembling all sections
├── components/
│   ├── Navbar.tsx         # Sticky nav with mobile menu
│   ├── Hero.tsx           # Particle canvas + name + marquee
│   ├── Projects.tsx       # 4 project cards from your GitHub
│   ├── Skills.tsx         # Animated skill bars + tech tags
│   ├── About.tsx          # Bio + experience timeline
│   ├── Contact.tsx        # Form + social links
│   ├── Footer.tsx         # Minimal footer
│   ├── CustomCursor.tsx   # Accent dot + lagging ring cursor
│   ├── ScrollProgress.tsx # Green progress bar at top
│   ├── SideDock.tsx       # Section indicator dots (desktop)
│   └── FadeIn.tsx         # Scroll-triggered fade-in wrapper
└── data/
    └── portfolio.ts       # ← Edit all your content here
```

## Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Lucide React](https://lucide.dev/) — Icons
- [Google Fonts](https://fonts.google.com/) — Bebas Neue, Syne, Space Mono
