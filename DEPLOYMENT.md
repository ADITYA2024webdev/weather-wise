# Deployment Guide for Weather Wise 🚀

## Quick Deployment Options

### 1. Netlify (Easiest - Drag & Drop)
1. Go to [netlify.com](https://netlify.com)
2. Sign up for a free account
3. Drag your project folder to the deploy area
4. Your site is live! ✨

### 2. Vercel (Git Integration)
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your repository
4. Automatic deployments on every push

### 3. GitHub Pages (Free with GitHub)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select source branch (main/master)
5. Your site will be available at `username.github.io/repository-name`

### 4. Firebase Hosting (Google)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### 5. Surge.sh (Command Line)
```bash
npm install -g surge
surge
```

## Pre-Deployment Checklist ✅

### Required Files
- [x] `index.html` - Main page
- [x] `styles.css` - Styling
- [x] `script.js` - Interactivity
- [x] `bg.mp4` - Background video
- [x] `manifest.json` - PWA manifest
- [x] `sw.js` - Service worker

### Optional but Recommended
- [ ] `favicon.ico` - Browser tab icon
- [ ] `icons/` folder with PWA icons
- [ ] `robots.txt` - SEO
- [ ] `sitemap.xml` - SEO

## Creating Missing Assets

### Favicon
1. Create a 32x32px icon
2. Use [favicon.io](https://favicon.io) to generate
3. Save as `favicon.ico` in root directory

### PWA Icons
Create an `icons` folder with these sizes:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

Use [PWA Builder](https://www.pwabuilder.com/imageGenerator) to generate all sizes from one image.

### robots.txt (Optional)
```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

## Environment-Specific Configurations

### Production
- Minify CSS and JS (optional for small sites)
- Optimize images and video
- Enable GZIP compression on server
- Set up HTTPS (most hosts provide this automatically)

### Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Performance Optimization

### Video Optimization
```bash
# Compress video with FFmpeg
ffmpeg -i bg.mp4 -vcodec h264 -acodec mp2 bg-compressed.mp4
```

### Image Optimization
- Use WebP format when possible
- Compress PNG/JPG images
- Consider lazy loading for large images

## Domain Setup

### Custom Domain
1. Purchase domain from registrar
2. Update DNS settings to point to your hosting provider
3. Configure SSL certificate (usually automatic)

### Subdomain
- Create CNAME record pointing to your hosting provider
- Example: `weather.yourdomain.com`

## Monitoring and Analytics

### Google Analytics
Add to `<head>` section:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### Performance Monitoring
- Use Lighthouse for performance audits
- Monitor Core Web Vitals
- Set up uptime monitoring

## Troubleshooting

### Common Issues
1. **Video not playing**: Check file path and format
2. **Fonts not loading**: Verify Google Fonts URL
3. **Icons missing**: Check Font Awesome CDN link
4. **PWA not installing**: Verify manifest.json and HTTPS

### Browser Console Errors
- Check for 404 errors on missing files
- Verify all external CDN links are working
- Test service worker registration

## Security Considerations

### Content Security Policy (Optional)
Add to `<head>`:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline' fonts.googleapis.com cdnjs.cloudflare.com; font-src fonts.gstatic.com cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline';">
```

### HTTPS
- Always use HTTPS in production
- Most modern hosting providers include SSL certificates
- Required for PWA features

## Post-Deployment

### Testing
1. Test on multiple devices and browsers
2. Verify PWA installation works
3. Check loading speed with PageSpeed Insights
4. Test offline functionality

### SEO
1. Submit sitemap to Google Search Console
2. Verify meta tags are correct
3. Test social media sharing previews

---

Your Weather Wise app is now ready for the world! 🌍
