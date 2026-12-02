# Adhithyaa Sabareeswaran — Portfolio

A bold, dark-themed ML engineer portfolio built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**.

## Features

- Animated particle canvas hero with live stats
- Project cards with per-project accent colors and GitHub links
- Scroll-triggered skill progress bars
- Experience timeline in About section
- Contact form that delivers messages by email through Resend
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

### Configure contact form email

The contact form sends messages through [Resend](https://resend.com/). Copy `.env.example` to `.env.local`, replace the placeholders with your values, and add the same server-side variables in your deployment settings. Next.js does not load `.env.example` automatically.

```env
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL=Portfolio Contact <contact@your-verified-domain.com>
CONTACT_TO_EMAIL=your-email@example.com
```

For testing with Resend's `onboarding@resend.dev` sender, `CONTACT_TO_EMAIL` must be the email address associated with your Resend account. To send to another address, verify a domain with Resend and use a `CONTACT_FROM_EMAIL` address on that domain. The API key must never be prefixed with `NEXT_PUBLIC_` or exposed in browser code. `.env.example` contains a template.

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

Link: https://adhithyaasportfolio.vercel.app/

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
