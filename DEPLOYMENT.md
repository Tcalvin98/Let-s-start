# Deployment Guide - Ikamba Foods LTD Website

## Pre-Deployment Checklist

### 1. **Update Contact Form Integration**
The contact form currently uses FormSpree. You need to:
- [ ] Sign up at [Formspree.io](https://formspree.io)
- [ ] Create a new form
- [ ] Replace `YOUR_FORM_ID` in `index.html` (line ~738) with your actual Formspree form ID
  ```html
  action="https://formspree.io/f/YOUR_FORM_ID"
  ```

### 2. **Update Domain References**
Replace `https://ikambafoods.rw` with your actual domain in:
- [ ] `index.html` - Open Graph meta tags (lines ~19-24)
- [ ] `index.html` - Twitter Card meta tags (lines ~26-30)
- [ ] `index.html` - Structured Data/Schema.org (lines ~113-142)
- [ ] `sitemap.xml` - All URL locations

### 3. **Update Social Media Links**
Update placeholder social media URLs in:
- [ ] `index.html` - Footer section (lines ~809-820)
- [ ] `index.html` - Schema.org sameAs array (lines ~135-140)

Replace `#` with actual social media profile URLs for:
- Facebook: `https://facebook.com/yourpage`
- Twitter: `https://twitter.com/yourhandle`
- Instagram: `https://instagram.com/yourprofile`
- LinkedIn: `https://linkedin.com/company/yourcompany`

## Deployment Options

### Option 1: Traditional Web Hosting (Shared Hosting, VPS)

#### Recommended Providers:
- **Namecheap** - Affordable, good for Rwanda
- **HostGator** - Reliable with good support
- **SiteGround** - Premium option with excellent performance
- **Local Rwanda Providers** - Check Rwanda ICT Chamber members

#### Steps:
1. **Purchase hosting and domain** (ikambafoods.rw or .com)
2. **Upload files via FTP/SFTP:**
   - Use FileZilla, Cyberduck, or hosting cPanel file manager
   - Upload all files to public_html or www directory
   - Ensure `.htaccess` file is uploaded (enable "Show hidden files")
3. **Set correct file permissions:**
   - Directories: 755
   - Files: 644
4. **Configure domain DNS** to point to your hosting
5. **Enable SSL certificate** (most hosts provide free Let's Encrypt SSL)

### Option 2: GitHub Pages (Free)

#### Steps:
1. Create a GitHub account if you don't have one
2. Create a new repository named `ikambafoods-website`
3. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/ikambafoods-website.git
   git push -u origin main
   ```
4. Go to repository Settings ? Pages
5. Under "Source", select "main" branch
6. Your site will be live at: `https://yourusername.github.io/ikambafoods-website/`
7. **Optional:** Set up custom domain in GitHub Pages settings

**Note:** `.htaccess` won't work on GitHub Pages (it's for Apache servers only)

### Option 3: Netlify (Free tier available - RECOMMENDED)

#### Steps:
1. Sign up at [Netlify.com](https://netlify.com)
2. **Drag and drop deployment:**
   - Simply drag your project folder to Netlify dashboard
   - Site goes live instantly
3. **Or connect GitHub repository:**
   - Connect your GitHub account
   - Select your repository
   - Netlify auto-deploys on every push
4. **Configure custom domain:**
   - Add your domain in Site Settings ? Domain Management
   - Update DNS records as instructed
5. **SSL is automatic and free**

**Benefits:**
- Free SSL certificate
- Global CDN
- Automatic HTTPS
- Easy custom domain setup
- Form handling built-in (alternative to Formspree)

#### Netlify-specific setup:
Create `netlify.toml` in root directory:
```toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Option 4: Vercel (Free tier available)

Similar to Netlify, excellent performance:
1. Sign up at [Vercel.com](https://vercel.com)
2. Import your GitHub repository or drag and drop
3. Configure custom domain
4. Free SSL included

## Post-Deployment Tasks

### 1. **Test Everything**
- [ ] All navigation links work
- [ ] All images load correctly
- [ ] Contact form submits successfully
- [ ] Social media links work
- [ ] Mobile responsiveness
- [ ] All browsers (Chrome, Firefox, Safari, Edge)

### 2. **SEO Setup**
- [ ] Submit sitemap to Google Search Console
  - Go to [Google Search Console](https://search.google.com/search-console)
  - Add property for your domain
  - Submit `https://yourdomain.com/sitemap.xml`
- [ ] Submit to Bing Webmaster Tools
- [ ] Set up Google Analytics (optional but recommended)

#### Add Google Analytics:
Add this before closing `</head>` tag in `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 3. **Performance Testing**
Test your site speed:
- [ ] [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] [GTmetrix](https://gtmetrix.com/)
- [ ] [WebPageTest](https://www.webpagetest.org/)

Target scores: 90+ on all metrics

### 4. **Security Checks**
- [ ] SSL certificate active (HTTPS)
- [ ] Security headers configured
- [ ] Test at [SecurityHeaders.com](https://securityheaders.com/)

### 5. **Backup Strategy**
- [ ] Regular backups of files
- [ ] Export database if you add one later
- [ ] Keep local copy of all files
- [ ] Version control with Git (highly recommended)

## Image Optimization (Optional but Recommended)

Your images could be further optimized for faster loading:

### Tools:
- **TinyPNG** - https://tinypng.com/ (online, free)
- **Squoosh** - https://squoosh.app/ (Google's image optimizer)
- **ImageOptim** - https://imageoptim.com/ (Mac app)

### Recommended settings:
- JPEG: 80-85% quality
- WebP: 80% quality (modern browsers)
- PNG: Compress with TinyPNG
- Maximum width: 2000px for hero images, 800px for products

## Content Delivery Network (CDN) - Optional

For better global performance, consider using:
- **Cloudflare** (Free plan available) - Adds CDN + DDoS protection + SSL
- **CloudFront** (AWS) - Professional option

## Monitoring & Maintenance

### Regular Tasks:
- **Weekly:** Check contact form submissions
- **Monthly:** Review Google Analytics
- **Quarterly:** Update content, check broken links
- **Yearly:** Renew domain and hosting

### Recommended Tools:
- **Uptime monitoring:** UptimeRobot (free)
- **Analytics:** Google Analytics
- **Error tracking:** Sentry (optional)

## Support & Troubleshooting

### Common Issues:

**Images not loading:**
- Check file paths are correct
- Verify files uploaded to correct directory
- Check file permissions (644 for files)

**Contact form not working:**
- Verify Formspree form ID is correct
- Check browser console for errors
- Test with different email addresses

**.htaccess not working:**
- Only works on Apache servers
- Check if mod_rewrite is enabled
- For Nginx, configuration is different

**SSL certificate issues:**
- Wait 24-48 hours after domain setup
- Clear browser cache
- Contact hosting support

## File Structure
```
/workspace/
??? index.html          # Main homepage
??? 404.html           # Error page
??? robots.txt         # Search engine crawler instructions
??? sitemap.xml        # SEO sitemap
??? site.webmanifest   # PWA manifest
??? .htaccess          # Apache server config (traditional hosting only)
??? css/
?   ??? style.css      # All styles
??? img/               # All images and icons
?   ??? *.jpg          # Photos
?   ??? *.webp         # Optimized images
?   ??? *.avif         # Modern format images
?   ??? favicon*       # Favicons
??? DEPLOYMENT.md      # This file
```

## Quick Start for Local Testing

Test the website locally before deploying:

```bash
# Option 1: Python
python3 -m http.server 8000

# Option 2: PHP
php -S localhost:8000

# Option 3: Node.js (if you have it)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

## Need Help?

- **Email:** info@ikambafoods.rw
- **Hosting Support:** Contact your hosting provider
- **Web Development:** Consider hiring a developer for advanced features

---

**Last Updated:** November 2024  
**Version:** 1.0  
**Prepared for:** Ikamba Foods LTD
