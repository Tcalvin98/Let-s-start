# Configuration Guide - Ikamba Foods LTD Website

This guide helps you configure optional features and integrations for your website.

## ?? Contact Form Setup (REQUIRED)

### Using FormSpree (Recommended - Free Tier Available)

1. **Sign up at FormSpree:**
   - Go to https://formspree.io
   - Create a free account
   - Click "New Form" 
   - Name it "Ikamba Foods Contact"

2. **Get your Form ID:**
   - After creating, you'll get a form endpoint like: `https://formspree.io/f/xyzabc123`
   - Copy the ID part: `xyzabc123`

3. **Update index.html:**
   - Open `index.html`
   - Find line ~739: `action="https://formspree.io/f/YOUR_FORM_ID"`
   - Replace `YOUR_FORM_ID` with your actual ID
   - Example: `action="https://formspree.io/f/xyzabc123"`

4. **Test the form:**
   - Deploy your site
   - Submit a test message
   - Check your email for the submission
   - Verify it arrives at `info@ikambafoods.rw`

### Alternative: Netlify Forms (If using Netlify)

If you deploy on Netlify, you can use their built-in form handling:

1. **Update form tag in index.html:**
```html
<form
  class="contact-form card"
  name="contact"
  method="POST"
  data-netlify="true"
  aria-label="Contact form"
  id="contactForm"
>
  <!-- Add honeypot field for spam protection -->
  <input type="hidden" name="form-name" value="contact" />
```

2. **Remove Formspree JavaScript:**
   - Delete or comment out the fetch() code in the form submission handler
   - Keep basic HTML form validation

## ?? Google Analytics Setup (Recommended)

### Step 1: Create Google Analytics Account

1. Go to https://analytics.google.com
2. Click "Start measuring"
3. Account name: "Ikamba Foods LTD"
4. Property name: "Ikamba Foods Website"
5. Select Rwanda as location
6. Choose "Web" as platform
7. Enter your website URL: `https://ikambafoods.rw`

### Step 2: Get Tracking Code

After setup, you'll receive a Measurement ID like: `G-XXXXXXXXXX`

### Step 3: Add to Website

Open `index.html` and add this code **before the closing `</head>` tag** (around line 40):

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

Replace `G-XXXXXXXXXX` with your actual Measurement ID.

### Step 4: Verify Installation

1. Deploy updated site
2. Visit your website
3. Check Google Analytics Real-Time reports
4. You should see your visit

## ?? Google Search Console Setup (REQUIRED for SEO)

### Step 1: Add Property

1. Go to https://search.google.com/search-console
2. Click "Add Property"
3. Enter your domain: `ikambafoods.rw`
4. Choose "URL prefix" method

### Step 2: Verify Ownership

**Option A: HTML File Upload (Easiest)**
1. Download verification file from Google
2. Upload to your website root directory
3. Click "Verify" in Search Console

**Option B: HTML Meta Tag**
1. Copy the meta tag from Google
2. Add to `<head>` section of `index.html`
3. Click "Verify"

### Step 3: Submit Sitemap

1. In Search Console, go to "Sitemaps"
2. Enter: `https://ikambafoods.rw/sitemap.xml`
3. Click "Submit"
4. Wait for indexing (may take 24-48 hours)

## ?? Social Media Integration

### Update Social Media Links

Open `index.html` and update these sections:

#### Footer Social Links (Lines ~809-820)

```html
<div class="social-links">
  <a href="https://facebook.com/ikambafoods" aria-label="Follow us on Facebook">
    <i class="fab fa-facebook-f"></i>
  </a>
  <a href="https://twitter.com/ikambafoods" aria-label="Follow us on Twitter">
    <i class="fab fa-twitter"></i>
  </a>
  <a href="https://instagram.com/ikambafoods" aria-label="Follow us on Instagram">
    <i class="fab fa-instagram"></i>
  </a>
  <a href="https://linkedin.com/company/ikambafoods" aria-label="Connect on LinkedIn">
    <i class="fab fa-linkedin-in"></i>
  </a>
</div>
```

Replace with your actual social media URLs.

#### Schema.org Data (Lines ~135-140)

```html
"sameAs": [
  "https://facebook.com/ikambafoods",
  "https://twitter.com/ikambafoods",
  "https://instagram.com/ikambafoods",
  "https://linkedin.com/company/ikambafoods"
]
```

## ?? Facebook Pixel (Optional - For Ads)

If you plan to run Facebook ads:

1. **Create Facebook Business Account:**
   - Go to https://business.facebook.com
   - Create a Business Manager account

2. **Get Pixel Code:**
   - Go to Events Manager
   - Create a Pixel
   - Copy the pixel code

3. **Add to Website:**
   - Add pixel code to `<head>` section of `index.html`
   - Place before closing `</head>` tag

## ?? WhatsApp Business Integration

### Add WhatsApp Chat Button

Add this floating button to your website. Insert before closing `</body>` tag:

```html
<!-- WhatsApp Floating Button -->
<a 
  href="https://wa.me/250792579878?text=Hello%20Ikamba%20Foods,%20I%20would%20like%20to%20inquire%20about" 
  class="whatsapp-float" 
  target="_blank"
  aria-label="Chat on WhatsApp"
>
  <i class="fab fa-whatsapp"></i>
</a>

<style>
.whatsapp-float {
  position: fixed;
  bottom: 90px;
  right: 20px;
  background: #25d366;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  z-index: 998;
  transition: all 0.3s ease;
}

.whatsapp-float:hover {
  background: #128c7e;
  transform: scale(1.1);
}
</style>
```

Replace `250792579878` with your WhatsApp Business number (no + or spaces).

## ?? Email Integration

### Setup Professional Email

For professional communication, use your domain email:

**Option 1: Google Workspace (Recommended)**
- Cost: ~$6/month per user
- Go to https://workspace.google.com
- Get email: info@ikambafoods.rw
- Professional, reliable, good for business

**Option 2: Hosting Email**
- Most hosting providers include email
- Setup through cPanel or hosting dashboard
- Usually free with hosting plan

**Option 3: Zoho Mail (Free tier available)**
- Go to https://www.zoho.com/mail/
- Free for up to 5 users
- Professional features

### Configure Email Forwarding

If using FormSpree, configure email forwarding:
1. Log into FormSpree dashboard
2. Go to your form settings
3. Add `info@ikambafoods.rw` as recipient
4. Enable email notifications

## ?? Facebook & Instagram Shop

If you want to sell products directly on social media:

1. **Setup Facebook Business Page:**
   - Create a Facebook Page for Ikamba Foods
   - Add products to Facebook Shop

2. **Connect Instagram:**
   - Convert to Instagram Business account
   - Link to Facebook Page
   - Tag products in posts

3. **Update Website:**
   - Add "Shop on Facebook" button
   - Link product pages to social media

## ??? Cloudflare Setup (Free CDN & Security)

Improve speed and security with Cloudflare:

1. **Sign up at Cloudflare:**
   - Go to https://www.cloudflare.com
   - Create free account
   - Add your domain

2. **Update Nameservers:**
   - Cloudflare will provide nameservers
   - Update at your domain registrar
   - Wait for DNS propagation (24-48 hours)

3. **Configure Settings:**
   - SSL/TLS: Set to "Full" or "Full (Strict)"
   - Enable "Always Use HTTPS"
   - Enable "Auto Minify" for HTML, CSS, JS
   - Enable "Brotli" compression

4. **Benefits:**
   - Free SSL certificate
   - DDoS protection
   - Faster loading globally
   - Analytics and insights

## ?? Google My Business (Local SEO)

Essential for local visibility:

1. **Create Listing:**
   - Go to https://www.google.com/business
   - Add "Ikamba Foods LTD"
   - Verify business (phone or postcard)

2. **Complete Profile:**
   - Add business hours
   - Upload photos
   - Add services/products
   - Write business description

3. **Collect Reviews:**
   - Ask satisfied customers for reviews
   - Respond to all reviews
   - Share Google review link

## ?? SSL Certificate Setup

### For Traditional Hosting:

**Option 1: Let's Encrypt (Free)**
- Most hosts offer free Let's Encrypt SSL
- Enable in cPanel or hosting dashboard
- Auto-renews every 90 days

**Option 2: Paid SSL**
- Purchase from hosting provider
- Upload certificate files
- Configure in hosting dashboard

### For Netlify/Vercel/GitHub Pages:
- SSL is automatic and free
- No configuration needed

## ?? Conversion Tracking

### Setup Goal Tracking in Google Analytics:

1. Go to Admin ? Goals
2. Create new goal: "Contact Form Submission"
3. Type: Event
4. Configure goal details
5. Track conversions

### Add Event Tracking:

Update form submission code in `index.html`:

```javascript
// After successful form submission
if (response.ok) {
  // Send event to Google Analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', 'form_submission', {
      'event_category': 'Contact',
      'event_label': 'Contact Form'
    });
  }
  alert("Thank you for your message! We will get back to you soon.");
  contactForm.reset();
}
```

## ?? Multi-language Support (Future)

If you want to add Kinyarwanda and French versions:

1. Create separate HTML files:
   - `index.html` (English)
   - `index-rw.html` (Kinyarwanda)
   - `index-fr.html` (French)

2. Add language selector in header
3. Use `hreflang` tags for SEO
4. Consider using a translation service

## ?? Monitoring Tools

### Recommended Free Tools:

1. **UptimeRobot** (https://uptimerobot.com)
   - Monitors if site is down
   - Email alerts
   - Free for 50 monitors

2. **Hotjar** (https://www.hotjar.com)
   - See how users interact with site
   - Heatmaps, recordings
   - Free plan available

3. **Google PageSpeed Insights** (https://pagespeed.web.dev)
   - Check site speed
   - Get optimization tips
   - Test regularly

## ?? Mobile App (Future)

If you want a mobile app later:

1. **Progressive Web App (PWA):**
   - Current site already has manifest
   - Users can "Add to Home Screen"
   - Works like an app

2. **Native App:**
   - Consider React Native or Flutter
   - Development cost: varies
   - Publish to Play Store and App Store

## ?? Branding Assets

### Logo Creation:

If you need a professional logo:

1. **Hire Designer:**
   - Fiverr, Upwork, 99designs
   - Budget: $50-$500

2. **DIY Tools:**
   - Canva (easy, templates available)
   - Adobe Express (free tier)

3. **Use Logo:**
   - Replace placeholder text logo
   - Add to `<header>` in `index.html`
   - Update favicon files

## ?? Content Management

### Easy Content Updates:

**Option 1: Netlify CMS**
- Add CMS to edit content visually
- No coding needed
- Free and open-source

**Option 2: Contentful**
- Headless CMS
- API-based
- Free tier available

**Option 3: WordPress**
- Full CMS with database
- Requires hosting upgrade
- Many plugins available

## ?? Support Contacts

### Technical Support:
- **FormSpree:** support@formspree.io
- **Netlify:** support@netlify.com
- **Google:** https://support.google.com

### Recommended Developers (Rwanda):
- Search "Web developers Rwanda" on Google
- Check Rwanda ICT Chamber member directory
- LinkedIn: Search for web developers in Kigali

---

## ? Configuration Checklist

Before going live, ensure you've completed:

- [ ] Contact form setup (FormSpree or Netlify)
- [ ] Google Analytics tracking code
- [ ] Google Search Console verification
- [ ] Sitemap submission
- [ ] Social media links updated
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] Email forwarding working
- [ ] Test form submissions
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Verify images load
- [ ] Test in all browsers

---

**Last Updated:** November 2024  
**For:** Ikamba Foods LTD  
**Questions?** Contact info@ikambafoods.rw
