# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start local dev server (http://localhost:5173)
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
npm run lint     # ESLint check
```

## Stack

- **Vite** + **React 18** (JSX, no TypeScript)
- **Tailwind CSS v3** — all styling via utility classes; custom theme in `tailwind.config.js`
- No routing library (single-page, scroll-based navigation)

## Architecture

All profile content lives in **`src/data/profile.js`** — this is the single source of truth for name, summary, experience, skills, education, certifications, and contact info. To update content, edit only this file.

**Component hierarchy:**
```
App.jsx
├── Navbar        — sticky, transparent→frosted on scroll, mobile hamburger
├── Hero          — full-screen, profile photo from /public/profile.jpeg
├── About         — summary paragraphs + stats grid (from profile.js)
├── Experience    — vertical timeline
├── Skills        — categorized badge grid
├── Education     — two-column cards
├── Certifications — badge cards with issuer color-coding
└── Contact       — email + LinkedIn CTAs + footer
```

`SectionTitle` is a shared component exported from `About.jsx` and imported by other sections.

## Styling conventions

- Background: `bg-navy-900` (`#0f0f1a`) — custom color defined in `tailwind.config.js`
- Gradient text: apply CSS class `gradient-text` (purple→cyan) or `gradient-text-pink`
- Animated gradient fill: apply CSS class `gradient-bg` (used on CTAs, photo ring)
- Card hover effect: apply CSS class `card-glow`
- All custom CSS animations and base styles are in `src/index.css`

## Assets

- Profile photo: `public/profile.jpeg` — referenced as `/profile.jpeg` in Hero component
- Original source files (`Linkedin Profile.pdf`, `profile picture.jpeg`, `sample website template.png`) are in the project root and are intentionally not in `src/`
