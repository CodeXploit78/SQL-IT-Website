# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SQLPro Solutions is a static marketing website for a SQL database consulting business. No build system or package manager is used.

## Development

**Run locally:** Open `index.html` directly in a browser, or use a local server:
```bash
python -m http.server 8000
# or
npx serve .
```

## Architecture

| File | Purpose |
|------|---------|
| `index.html` | Single-page site with SEO meta tags, Open Graph tags, JSON-LD structured data |
| `styles.css` | All styling with CSS custom properties (variables in `:root`) |
| `main.js` | Vanilla JS: mobile menu, smooth scroll, form validation |
| `favicon.svg` | SVG favicon |

## Design System

CSS variables defined in `:root`:
- `--primary: #2563eb` (blue)
- `--primary-dark: #1d4ed8`
- `--dark: #1e293b`
- `--gray: #64748b`
- `--light: #f8fafc`

## Key Patterns

- **Mobile menu**: Toggle `.active` class on `.nav-links` and `.mobile-menu-btn`
- **Form validation**: Real-time validation on blur, error states via `.error`/`.success` classes
- **Accessibility**: ARIA attributes on nav, skip-link, `aria-hidden` on decorative elements
- **Animations**: SVG animations for server LEDs and data flow; respects `prefers-reduced-motion`

## Contact Placeholders

Update these values for production:
- Phone: `+1 (555) 775-7767`
- Email: `contact@sqlprosolutions.com`
- URLs in meta tags: `https://sqlprosolutions.com/`
- Create `og-image.png` (1200x630px) for social sharing
