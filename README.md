# Ikamba Foods LTD - Official Website

![Ikamba Foods LTD](img/farming3-min.jpg)

A modern, responsive website for **Ikamba Foods LTD**, Rwanda's leading sustainable mixed farming operation specializing in dairy farming, piggery, poultry, apiculture, livestock feeds production, and seasonal crop production.

## ?? About

Ikamba Foods LTD is committed to providing high-quality agricultural products through sustainable mixed farming practices while supporting local communities and preserving Rwanda's natural resources for future generations.

**Location:** Mwulire, Rwamagana, Rwanda  
**Contact:** +250 792 579 878  
**Email:** info@ikambafoods.rw

## ? Features

### Website Highlights
- **Fully Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean, professional design with smooth animations
- **SEO Optimized** - Complete meta tags, Open Graph, Twitter Cards, Schema.org structured data
- **Performance Optimized** - Lazy loading images, browser caching, compression
- **Accessible** - ARIA labels, semantic HTML, keyboard navigation
- **PWA Ready** - Web app manifest for "Add to Home Screen" functionality
- **Contact Form Integration** - FormSpree integration for easy contact
- **Interactive Elements** - Product filters, testimonial slider, smooth scrolling

### Sections
1. **Hero Section** - Engaging introduction with call-to-action buttons
2. **About** - Company mission, expertise, and sustainable practices
3. **Impact** - Community impact, environmental stewardship stats
4. **Products** - Filterable product catalog with 9+ products
5. **Testimonials** - Customer testimonials with carousel
6. **Contact** - Contact form and business information
7. **Footer** - Comprehensive links and social media

## ?? Project Structure

```
ikamba-foods-website/
??? index.html              # Main homepage
??? 404.html               # Custom error page
??? robots.txt             # Search engine crawler instructions
??? sitemap.xml            # SEO sitemap
??? site.webmanifest       # PWA manifest
??? .htaccess              # Apache server configuration
??? DEPLOYMENT.md          # Detailed deployment guide
??? README.md              # This file
??? css/
?   ??? style.css          # All website styles
??? img/                   # All images and assets
?   ??? farming*.jpg       # Farm photos
?   ??? *.webp             # Product images (WebP format)
?   ??? *.avif             # Modern image formats
?   ??? *.jpg              # Testimonial photos
?   ??? favicon*           # Site icons and favicons
??? js/                    # (Reserved for future JS files)
```

## ?? Quick Start

### View Locally

To test the website on your local machine:

**Option 1: Using Python**
```bash
# Navigate to project directory
cd /path/to/workspace

# Start local server
python3 -m http.server 8000

# Open browser to: http://localhost:8000
```

**Option 2: Using PHP**
```bash
php -S localhost:8000
```

**Option 3: Using Node.js**
```bash
npx serve .
```

### Prerequisites for Deployment

Before deploying, you **MUST** complete these steps:

1. **Set up FormSpree for Contact Form:**
   - Sign up at https://formspree.io
   - Create a new form
   - Replace `YOUR_FORM_ID` in `index.html` (line ~739)

2. **Update Domain URLs:**
   - Replace all instances of `https://ikambafoods.rw` with your actual domain
   - Update in: `index.html`, `sitemap.xml`

3. **Add Social Media Links:**
   - Replace `#` placeholder links in footer with real social media URLs

See **DEPLOYMENT.md** for complete deployment instructions.

## ??? Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, animations
- **JavaScript (Vanilla)** - No frameworks, pure JS for interactivity
- **Font Awesome 6.4.0** - Icons
- **Google Fonts (Inter)** - Typography
- **FormSpree** - Contact form backend
- **Lazy Loading** - Native image lazy loading for performance

## ?? Browser Support

- ? Chrome (latest)
- ? Firefox (latest)
- ? Safari (latest)
- ? Edge (latest)
- ? Mobile browsers (iOS Safari, Chrome Mobile)

## ? Performance

The website is optimized for performance:

- **Lazy Loading** - Images load only when needed
- **Optimized Images** - WebP, AVIF formats with fallbacks
- **CSS/JS Optimization** - Minified assets
- **Browser Caching** - Configured via .htaccess
- **CDN Integration** - Compatible with Cloudflare, CloudFront

**Expected Scores:**
- Google PageSpeed: 90+
- GTmetrix: A grade
- Lighthouse: 90+ on all metrics

## ?? Security Features

- **HTTPS Enforced** - Via .htaccess
- **Security Headers** - X-Frame-Options, X-XSS-Protection, CSP
- **Form Protection** - FormSpree spam protection
- **Input Validation** - Client-side form validation
- **No Vulnerabilities** - Pure static site, no backend

## ?? SEO Features

? **Meta Tags** - Title, description, keywords  
? **Open Graph** - Social media sharing optimization  
? **Twitter Cards** - Twitter-specific metadata  
? **Schema.org** - Structured data for search engines  
? **Sitemap.xml** - Search engine sitemap  
? **Robots.txt** - Crawler instructions  
? **Canonical URLs** - Duplicate content prevention  
? **Mobile-Friendly** - Responsive design  
? **Fast Loading** - Optimized performance  

## ?? Customization

### Colors
Primary colors are defined in CSS variables:
```css
:root {
  --primary: #388e3c;      /* Brand green */
  --primary-light: #4caf50;
  --primary-dark: #2e7d32;
  --secondary: #8bc34a;
  --accent: #ffc107;
}
```

### Fonts
Main font: **Inter** (Google Fonts)
- Weights: 300, 400, 500, 600, 700

### Modifying Content
- **Text Content:** Edit `index.html`
- **Styles:** Modify `css/style.css`
- **Images:** Replace files in `img/` directory (keep same filenames)

## ?? Support & Contact

**For Website Issues:**
- Check `DEPLOYMENT.md` for troubleshooting
- Review browser console for errors
- Test in different browsers

**For Business Inquiries:**
- **Email:** info@ikambafoods.rw
- **Phone:** +250 792 579 878
- **Location:** Mwulire, Rwamagana, Rwanda

## ?? License

Copyright ? 2024 Ikamba Foods LTD. All rights reserved.

## ?? Contributing

This is a private business website. For feature requests or bug reports, please contact the web administrator.

## ?? Changelog

### Version 1.0 (November 2024)
- ? Initial website launch
- ? Fully responsive design
- ? Complete SEO optimization
- ? Contact form integration
- ? Product catalog with filtering
- ? Customer testimonials
- ? PWA manifest
- ? Security headers
- ? Performance optimization
- ? Deployment documentation

## ?? Future Enhancements (Roadmap)

- [ ] Blog section for farming tips and updates
- [ ] E-commerce integration for online ordering
- [ ] Multi-language support (Kinyarwanda, French, English)
- [ ] Customer portal for order tracking
- [ ] Photo gallery with farm tours
- [ ] Newsletter subscription
- [ ] Live chat support
- [ ] Integration with social media feeds
- [ ] Product availability tracker
- [ ] Farmer partner portal

## ?? Acknowledgments

- **Design Inspiration:** Modern sustainable business websites
- **Icons:** Font Awesome
- **Fonts:** Google Fonts (Inter)
- **Images:** Ikamba Foods LTD photography

---

**Built with ?? for sustainable farming in Rwanda**

**Ikamba Foods LTD** | Sustainable Farming Excellence | Est. 2009
