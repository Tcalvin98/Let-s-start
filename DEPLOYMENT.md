# Deployment Guide for Ikamba Foods Website

This guide provides step-by-step instructions for deploying the Ikamba Foods website to various platforms.

## Pre-Deployment Checklist

- [ ] Update all URLs in `index.html` (canonical, Open Graph, Twitter tags)
- [ ] Update URLs in `sitemap.xml`
- [ ] Update domain in `robots.txt`
- [ ] Configure contact form backend (see below)
- [ ] Update social media links in footer (replace `#` placeholders)
- [ ] Test site locally
- [ ] Verify all images load correctly
- [ ] Test on mobile devices

## Deployment Options

### 1. Netlify (Recommended - Easiest)

**Steps:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://www.netlify.com/) and sign up/login
3. Click "New site from Git"
4. Connect your repository
5. Build settings:
   - Build command: (leave empty - no build needed)
   - Publish directory: `/` (root)
6. Click "Deploy site"
7. Your site will be live at `https://[random-name].netlify.app`
8. Add custom domain in Site settings > Domain management

**Form Handling:**
- Netlify automatically handles forms if you add `netlify` attribute
- Update the form tag: `<form class="contact-form card" netlify action="#" method="post">`
- No backend code needed!

**Environment Variables:** (if needed)
- Go to Site settings > Build & deploy > Environment variables

---

### 2. Vercel

**Steps:**
1. Install Vercel CLI: `npm i -g vercel` (or use web interface)
2. Run `vercel` in project directory
3. Follow prompts:
   - Set up and deploy? **Yes**
   - Which scope? (select your account)
   - Link to existing project? **No**
   - Project name? (enter or use default)
   - Directory? **./**
   - Override settings? **No**
4. Your site deploys automatically
5. Add custom domain in Vercel dashboard

**Using Web Interface:**
1. Go to [Vercel](https://vercel.com/)
2. Import your Git repository
3. Configure:
   - Framework Preset: Other
   - Root Directory: `./`
4. Deploy

---

### 3. GitHub Pages

**Steps:**
1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Under "Source", select branch (usually `main` or `master`)
4. Select folder: `/ (root)`
5. Click Save
6. Your site will be at `https://[username].github.io/[repo-name]`

**Custom Domain:**
1. Add `CNAME` file to repository root with your domain
2. Configure DNS (see DNS configuration below)

---

### 4. Traditional Web Hosting (cPanel, FTP, etc.)

**Steps:**
1. Upload all files to your web host's public directory:
   - `public_html/` (cPanel)
   - `www/` or `htdocs/` (other hosts)
2. Ensure `index.html` is in the root
3. Verify file permissions (644 for files, 755 for directories)
4. Access via your domain

**Apache (.htaccess):**
- `.htaccess` file included - should work automatically
- If not, ensure `AllowOverride All` in Apache config

**Nginx Configuration:**
Add to your Nginx config:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /path/to/your/site;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|webp|avif)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

---

### 5. Docker Deployment

**Steps:**
1. Build image: `docker build -t ikamba-foods .`
2. Run container: `docker run -d -p 80:80 --name ikamba-foods ikamba-foods`
3. Access at `http://localhost`

**Production with Docker Compose:**

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
```

Run: `docker-compose up -d`

---

## Post-Deployment Tasks

### 1. Update URLs

Before going live, update these files:

**index.html** - Update these lines:
- Line ~31: `<link rel="canonical" href="https://YOURDOMAIN.com/" />`
- Lines ~17-28: Replace `https://ikambafoods.rw/` with your domain

**sitemap.xml:**
- Replace all `https://ikambafoods.rw/` with your actual domain

**robots.txt:**
- Update sitemap URL if needed

### 2. Configure Form Handling

The contact form needs backend integration. Options:

**A. Netlify Forms** (if using Netlify)
- Add `netlify` attribute to form tag
- Free tier: 100 submissions/month

**B. Formspree**
1. Sign up at [formspree.io](https://formspree.io/)
2. Get your form endpoint
3. Update form action in HTML
4. Free tier: 50 submissions/month

**C. Custom Backend**
- Create API endpoint
- Update JavaScript fetch URL in form handler

### 3. Set Up Analytics (Optional)

**Google Analytics:**
1. Create GA4 property
2. Add tracking code before `</head>` tag:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Alternative:** Plausible, Simple Analytics, or other privacy-friendly options

### 4. SSL/HTTPS

Most hosting platforms provide free SSL:
- **Netlify/Vercel**: Automatic Let's Encrypt
- **cPanel**: Install SSL via Let's Encrypt plugin
- **Cloudflare**: Free SSL with proxy

### 5. DNS Configuration

**For Custom Domain:**

**A-Record:**
```
Type: A
Name: @ (or blank)
Value: [Server IP]
```

**CNAME:**
```
Type: CNAME
Name: www
Value: your-domain.com
```

**For Netlify/Vercel:**
- They provide DNS values in dashboard
- Add CNAME/A records as instructed

### 6. Performance Testing

Test your deployed site:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### 7. Search Engine Submission

Submit to search engines:
- [Google Search Console](https://search.google.com/search-console)
- [Bing Webmaster Tools](https://www.bing.com/webmasters)

---

## Troubleshooting

### Images Not Loading
- Check file paths (should be relative from root)
- Verify file permissions (644)
- Check case sensitivity (Linux servers are case-sensitive)

### 404 Errors
- Ensure `index.html` is in root directory
- Check server configuration for default file handling
- Verify `.htaccess` is working (if Apache)

### Form Not Working
- Check browser console for errors
- Verify form backend is configured
- Test with form validation tools

### Slow Loading
- Enable compression on server
- Check image sizes (use optimized images)
- Verify CDN is enabled (if using)

### HTTPS Issues
- Ensure SSL certificate is installed
- Check for mixed content warnings (HTTP resources on HTTPS page)
- Update all external resources to HTTPS

---

## Maintenance

### Regular Updates
- Update product images seasonally
- Refresh testimonials periodically
- Update copyright year in footer (automatic via JavaScript)
- Monitor form submissions

### Backup
- Keep Git repository backed up
- Download site files periodically
- Export form submissions if using third-party service

---

## Support

For deployment issues:
- Check hosting provider documentation
- Review error logs in hosting dashboard
- Test locally first before deploying

For site-specific questions:
- Contact: info@ikambafoods.rw
- Phone: +250 792 579 878

---

**Last Updated:** January 2025
