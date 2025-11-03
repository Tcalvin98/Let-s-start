# Ikamba Foods LTD Marketing Site

A responsive, single-page marketing site for Ikamba Foods LTD highlighting sustainable farming operations in Rwanda. The project is now structured for easy deployment to any static host (Netlify, GitHub Pages, Vercel, Cloudflare Pages, S3, etc.).

## What's Included
- Organized assets under `assets/` for cache-friendly delivery (`css`, `js`, `images`).
- Progressive Web App basics (`site.webmanifest`, favicons, structured metadata, `robots.txt`, `sitemap.xml`).
- Accessible navigation, testimonial slider, filtering UI, and animated stats with reduced-motion support.
- Production-ready SEO metadata (Open Graph, canonical URL, theme color).

## Project Structure
- `assets/css/style.css`
- `assets/images/`
- `assets/js/main.js`
- `index.html`
- `robots.txt`
- `sitemap.xml`
- `site.webmanifest`

## Local Development
You can serve the site with any static file server. Examples:

```bash
# Python 3
python -m http.server 8080

# or install serve (Node.js)
npm install --global serve
serve .
```

Visit `http://localhost:8080` (or the port reported) to preview the site.

## Deployment Checklist
- Update `index.html` meta tags and social links with final production URLs and profiles.
- Update `robots.txt`, `sitemap.xml`, and `site.webmanifest` with the final domain if it differs from `https://ikambafoods.rw`.
- Upload the entire project directory to your hosting provider. Static hosts automatically serve `index.html` by default.
- Configure HTTPS and add redirect rules if you plan to use a custom domain (e.g., enforce `https://` and canonical host).
- Run a Lighthouse or PageSpeed Insights audit and compress images further if necessary for the chosen hosting environment.

## Suggested Enhancements
- Integrate a real contact form handler (Netlify Forms, Formspree, AWS SES, etc.).
- Add analytics (e.g., Plausible, Google Analytics) with cookie consent if needed.
- Create a deployment pipeline (GitHub Actions or other CI) to lint, test, and publish the site automatically on merge.

## License
All rights reserved © Ikamba Foods LTD.
