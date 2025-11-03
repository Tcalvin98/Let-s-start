# Ikamba Foods LTD Marketing Site

High-impact marketing site for Ikamba Foods LTD showcasing sustainable mixed farming products and services in Rwanda. The project ships as a modern static site optimized for fast loading, accessibility, and straightforward deployment.

## Features
- Responsive layout and mobile-first navigation including accessible slide-in menu
- Product catalogue filtering, testimonial carousel, and animated impact metrics
- Progressive Web App manifest, favicons, and structured assets directory
- Vite-powered build pipeline with hashed assets for cache-friendly deployments
- Inline form validation with accessible feedback messaging

## Tech Stack
- HTML5 with semantic structure
- Modern CSS (custom properties, responsive grid/flexbox)
- Vanilla JavaScript (ES modules)
- Vite for development server and production builds

## Project Structure
```
.
??? assets/
?   ??? icons/          # Favicons & PWA icons
?   ??? images/         # Optimized marketing imagery
?   ??? scripts/        # Client-side JavaScript (ES modules)
?   ??? styles/         # Global stylesheets
??? dist/               # Production build output (generated)
??? index.html          # Site entry point
??? package.json        # Tooling & scripts
??? site.webmanifest    # Progressive Web App metadata
??? vite.config.js      # Vite configuration
```

## Getting Started

### Prerequisites
- Node.js ? 18
- npm (bundled with Node)

### Installation & Development
```bash
npm install
npm run dev
```
The dev server launches at `http://localhost:5173` by default and opens automatically.

### Linting & Testing
Currently there are no automated linting or testing tasks. Feel free to integrate ESLint, Prettier, or unit tests as needed.

## Building for Production
```bash
npm run build
```
The compiled, minified assets are output to `dist/`. Deploy this folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, etc.).

### Preview the Production Build
```bash
npm run preview
```
Serves the built assets locally, mimicking production hosting behaviour.

## Deployment Tips
- Ensure the site is deployed at the domain root or configure the `base` option in `vite.config.js` accordingly.
- Upload `dist/` contents atomically to benefit from hashed asset caching.
- Configure hosting to always serve `index.html` for direct deep links if necessary.

## Accessibility & Performance Notes
- `aria` attributes and focus management on the mobile navigation improve keyboard support.
- Intersection Observer defers counter animations until the stats section enters the viewport.
- All interactive controls expose focus states and avoid relying on alert pop-ups.
- Consider further image compression (particularly hero photography) before go-live to improve Largest Contentful Paint.

## Extending the Project
- Hook the contact form to a backend/PaaS (e.g. Formspree, Netlify Forms, AWS SES) for real submissions.
- Add analytics or tag management using environment-driven configuration.
- Integrate CMS-driven content (Sanity, Contentful, Strapi) if marketing team updates are frequent.

---

Maintained with care to support sustainable farming initiatives across Rwanda.