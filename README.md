# Salesforce Developer Portfolio

A modern, professional portfolio website for Salesforce developers showcasing projects, certifications, and expertise. Built with HTML5, CSS3 (Tailwind), and vanilla JavaScript. Fully responsive and optimized for GitHub Pages deployment.

## 🌟 Features

- **Modern Design**: Clean, professional dark/light mode design with Salesforce-inspired color scheme
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Dark Mode**: Toggle between light and dark themes (preference persists)
- **Dynamic Content**: Projects and certifications loaded from JSON data files
- **Contact Form**: Integrated contact form with validation (Formspree ready)
- **Project Filtering**: Filter projects by technology (LWC, Apex, Automation, Integration)
- **Performance Optimized**: Minimal dependencies, fast page load times
- **SEO Friendly**: Meta tags, semantic HTML, and structured data
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support

## 📁 Project Structure

```
salesforce-portfolio/
├── index.html                          # Homepage
├── pages/
│   ├── about.html                     # About me page
│   ├── projects.html                  # Projects showcase
│   ├── certifications.html            # Certifications display
│   └── contact.html                   # Contact form
├── css/
│   ├── input.css                      # Tailwind input (compiles to tailwind.css)
│   ├── tailwind.css                   # Generated Tailwind CSS
│   ├── animations.css                 # Custom animations
│   └── custom.css                     # Additional custom styles (if needed)
├── js/
│   ├── main.js                        # Core functionality & navigation
│   ├── theme.js                       # Dark mode toggle
│   ├── contact.js                     # Contact form handler
│   ├── projects.js                    # Projects loading & filtering
│   └── certifications.js              # Certifications loading
├── data/
│   ├── projects.json                  # Projects data
│   └── certifications.json            # Certifications data
├── assets/
│   │── images/
│   │   ├── hero/                      # Hero section images
│   │   ├── projects/                  # Project screenshots
│   │   └── certifications/            # Certification badges
│   └── icons/                         # SVG icons
├── .github/
│   └── workflows/
│       └── deploy.yml                 # GitHub Actions CI/CD
├── package.json                       # Node.js dependencies & scripts
├── tailwind.config.js                 # Tailwind configuration
├── postcss.config.js                  # PostCSS configuration
├── .gitignore                         # Git ignore rules
├── README.md                          # This file
└── DEPLOYMENT.md                      # Deployment guide
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ (for development)
- npm or yarn
- Git

### Installation

1. **Clone or create the project**
```bash
cd salesforce-portfolio
npm install
```

2. **Develop with watch mode**
```bash
npm run dev
```
This starts watching for CSS changes and rebuilds Tailwind CSS automatically.

3. **Build for production**
```bash
npm run build:css
```

4. **View in browser**
Open `index.html` in your browser or use a local server:
```bash
python -m http.server 8000
# Visit http://localhost:8000
```

## 📝 Customization

### Update Your Information

1. **Homepage (index.html)**
   - Update hero text and profile
   - Customize social media links
   - Modify statistics and CTAs

2. **About Page (pages/about.html)**
   - Add your professional summary
   - Update experience timeline
   - Customize skills list
   - Add education details

3. **Projects (pages/projects.html)**
   - Edit `js/projects.js` to add/modify project data
   - Update project descriptions, technologies, and metrics
   - Add project categories and filtering

4. **Certifications (pages/certifications.html)**
   - Edit `js/certifications.js` to add/modify certifications
   - Update credential IDs and verification URLs
   - Modify renewal dates

5. **Contact (pages/contact.html)**
   - Update email and phone
   - Configure form submission service (see Deployment guide)
   - Add social media links

### Customize Colors & Theme

Edit `tailwind.config.js` to modify:
- Primary color (Salesforce Navy): `#0B385B`
- Accent color (Salesforce Cyan): `#00A1DE`
- Additional colors and font families

Example:
```javascript
colors: {
  primary: {
    500: '#0B385B', // Change to your brand color
    // ... other shades
  },
  accent: {
    500: '#00A1DE', // Change to your accent color
    // ... other shades
  }
}
```

### Add Custom Styles

Create `css/custom.css` and import in HTML files:
```html
<link rel="stylesheet" href="../css/custom.css">
```

## 🔧 Using the Contact Form

The portfolio includes a contact form with validation. To enable email submissions:

### Option 1: Formspree (Recommended - No Backend Required)

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Copy your form endpoint
4. Update `contactform` action in `pages/contact.html`:
```html
<form id="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 2: EmailJS (Client-Side)

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Add EmailJS SDK to `pages/contact.html`:
```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js"></script>
```

3. Update `js/contact.js` with your EmailJS credentials

### Option 3: Netlify Functions

If deploying to Netlify instead of GitHub Pages, use Netlify Functions for serverless form handling.

## 📊 Performance Optimization

- **CSS**: Tailwind purges unused styles (~40KB gzipped)
- **JavaScript**: Vanilla JS only, no framework overhead
- **Images**: Optimize and compress before uploading
- **Fonts**: Uses system fonts by default (faster loading)

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Alt text on all images
- Skip-to-content links

## 🧪 Testing

### Lighthouse Audit
1. Open Chrome DevTools (F12)
2. Go to Lighthouse tab
3. Click "Analyze page load"
4. Target scores: >90 across all metrics

### Cross-Browser Testing
- Chrome/Edge
- Firefox
- Safari
- Mobile browsers

### Responsive Design
Test at breakpoints:
- Mobile: 375px
- Tablet: 768px
- Desktop: 1024px+

## 📱 Mobile Optimization

- Responsive grid layouts
- Touch-friendly buttons and forms
- Mobile hamburger menu
- Optimized font sizes
- Fast page load on low-speed connections

## 🌐 SEO Optimization

- Page titles and meta descriptions
- Open Graph tags for social sharing
- Semantic HTML headings
- Mobile-friendly design
- Fast page speed
- XML sitemap (optional)

## 🔐 Security

- HTTPS enabled on GitHub Pages
- No sensitive data in code
- Form validation on client and server
- CSRF protection via Formspree
- Content Security Policy ready

## 📋 Deployed Checklist

Before deploying to production:

- [ ] Update all personal information
- [ ] Add project details and screenshots
- [ ] Update certifications
- [ ] Configure contact form
- [ ] Test all links and forms
- [ ] Run Lighthouse audit
- [ ] Test on mobile devices
- [ ] Check accessibility (axe DevTools)
- [ ] Update meta descriptions
- [ ] Add Google Analytics (optional)

## 📚 Resources

- [Tailwind CSS Docs](https://tailwindcss.com)
- [Salesforce Developer Docs](https://developer.salesforce.com)
- [MDN Web Docs](https://developer.mozilla.org)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/)

## 📞 Support

For issues or questions:
1. Check the [DEPLOYMENT.md](./DEPLOYMENT.md) guide
2. Review [Troubleshooting](./DEPLOYMENT.md#troubleshooting) section
3. Check browser console for errors (F12)
4. Verify file paths are correct

## 📄 License

This portfolio template is provided as-is for personal use. Feel free to customize and deploy.

## 🎯 Next Steps

1. **Customize content** - Update all personal information
2. **Add images** - Add project screenshots and your photo
3. **Set up contact form** - Choose a form service and configure
4. **Deploy to GitHub Pages** - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
5. **Configure custom domain** - Point your domain to GitHub Pages
6. **Monitor SEO** - Set up Google Search Console
7. **Track analytics** - Add Google Analytics

---

Built with ❤️ for Salesforce Developers
