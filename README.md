# Ikamba Foods LTD - Website

A modern, responsive website for Ikamba Foods LTD, showcasing sustainable farming operations in Rwanda. Features dairy products, poultry, piggery, honey production, livestock feeds, and seasonal crop offerings.

## ?? Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Performance Optimized**: Lazy loading images, optimized assets, and fast load times
- **SEO Friendly**: Comprehensive meta tags, Open Graph, Twitter Cards, sitemap, and robots.txt
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation support
- **PWA Ready**: Web manifest configured for Progressive Web App capabilities

## ?? Project Structure

```
/
??? index.html          # Main HTML file
??? style.css           # All styles
??? site.webmanifest    # PWA manifest
??? robots.txt          # SEO robots file
??? sitemap.xml         # SEO sitemap
??? favicon.ico         # Site favicon
??? apple-touch-icon.png # iOS home screen icon
??? web-app-manifest-*.png # PWA icons
??? [images]            # Product and testimonial images
```

## ?? Deployment

### Option 1: Static Hosting (Recommended)

This site can be deployed to any static hosting service:

#### Netlify
1. Push code to GitHub/GitLab
2. Connect repository to Netlify
3. Deploy (no build step needed)
4. Update `canonical` URLs in `index.html` and `sitemap.xml` with your domain

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Follow prompts to deploy

#### GitHub Pages
1. Push to GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Site will be available at `https://[username].github.io/[repo-name]`

#### Traditional Web Hosting
1. Upload all files to your web server's public directory
2. Ensure `index.html` is in the root
3. Configure server to serve `index.html` as default

### Option 2: Docker

A simple Dockerfile is included for containerized deployment:

```bash
docker build -t ikamba-foods .
docker run -p 80:80 ikamba-foods
```

### Important: Update URLs

Before deploying, update these URLs in `index.html`:
- Line 31: `canonical` URL
- Lines 17-28: Open Graph and Twitter meta tags (replace `https://ikambafoods.rw/`)

And in `sitemap.xml`:
- All `loc` tags with your actual domain

## ?? Configuration

### Customization

1. **Update Contact Information**: Edit contact details in `index.html` (lines ~670-680)
2. **Change Colors**: Modify CSS variables in `style.css` (lines 4-30)
3. **Update Social Links**: Replace `#` placeholders in footer with actual social media URLs
4. **Modify Products**: Add/remove products in the products section
5. **Form Handling**: Currently shows alert. Connect to a backend service or form handler (Formspree, Netlify Forms, etc.)

### Form Submission

The contact form currently uses client-side validation. To enable actual submissions:

**Option A: Netlify Forms**
- Add `netlify` attribute to form
- No backend needed

**Option B: Formspree**
- Sign up at formspree.io
- Update form `action` attribute

**Option C: Custom Backend**
- Create API endpoint
- Update form submission handler in JavaScript

## ?? Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ?? Performance

The site includes several performance optimizations:
- Image lazy loading
- Optimized image formats (WebP, AVIF)
- DNS prefetching for external resources
- Efficient CSS animations
- Minimal JavaScript footprint

## ?? Security

- Content Security Policy headers recommended (configure on server)
- Subresource Integrity (SRI) for Font Awesome CDN
- No inline scripts (except small critical JS)

## ?? SEO Checklist

- ? Semantic HTML structure
- ? Meta descriptions and keywords
- ? Open Graph tags
- ? Twitter Card tags
- ? Sitemap.xml
- ? Robots.txt
- ? Canonical URLs
- ? Alt text on all images
- ? Proper heading hierarchy
- ? Mobile-friendly meta viewport

## ?? Known Issues / Future Improvements

- [ ] Contact form needs backend integration
- [ ] Social media links need actual URLs
- [ ] Consider adding analytics (Google Analytics, Plausible, etc.)
- [ ] Add structured data (JSON-LD) for better SEO
- [ ] Consider adding a blog/news section
- [ ] Add multi-language support (Kinyarwanda)

## ?? Contact

**Ikamba Foods LTD**
- Location: Mwulire, Rwamagana, Rwanda
- Phone: +250 792 579 878
- Email: info@ikambafoods.rw

## ?? License

All rights reserved ? 2025 Ikamba Foods LTD

---

Built with ?? for sustainable farming in Rwanda
