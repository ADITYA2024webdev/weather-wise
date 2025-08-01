# Weather Wise 🌤️

A modern, interactive weather application landing page with stunning visuals and smooth animations.

## Features ✨

- **Modern Weather Dashboard**: Interactive weather dashboard with real-time data display
- **Interactive Design**: Modern UI with smooth animations and transitions
- **Responsive Layout**: Optimized for all devices (desktop, tablet, mobile)
- **Video Background**: Engaging background video with overlay effects
- **PWA Ready**: Progressive Web App capabilities for mobile installation
- **Performance Optimized**: Fast loading with efficient animations
- **Accessibility**: WCAG compliant with keyboard navigation support
- **SEO Optimized**: Meta tags and structured data for better search visibility

### Dashboard Features 🌦️

- **Current Weather Display**: Real-time temperature, conditions, and weather details
- **Location Search**: Search by city name or use current location
- **Temperature Units**: Toggle between Celsius and Fahrenheit
- **24-Hour Forecast**: Hourly weather predictions with icons
- **7-Day Forecast**: Extended daily weather outlook
- **Weather Details**: Humidity, wind speed, pressure, UV index, and more
- **Interactive Map**: Weather map integration (placeholder for real implementation)
- **Glass-morphism Design**: Modern translucent UI elements
- **Smooth Animations**: Engaging transitions and hover effects

### Website Pages 📄

- **Home (index.html)**: Landing page with hero section and dashboard access
- **Features (features.html)**: Comprehensive overview of all website and dashboard features
- **About (about.html)**: Information about the project, development team, and technology stack

### Team 👥

**Created by:**
- **S Aditya** - Full-Stack Developer & Designer
- **Chethan Kumar S.L** - Full-Stack Developer & Designer

Both developers contributed to frontend development, backend integration, and UI/UX design as a collaborative team.

## Technologies Used 🛠️

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript ES6+**: Interactive functionality and smooth user experience
- **Service Worker**: PWA capabilities and offline support
- **Font Awesome**: Beautiful icons
- **Google Fonts**: Poppins font family

## File Structure 📁

```
weather-wise/
├── index.html          # Main landing page
├── features.html       # Detailed features page
├── about.html          # About page with team info
├── styles.css          # Main CSS styles and animations
├── pages.css           # Additional page-specific styles
├── script.js           # JavaScript functionality
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
├── bg.mp4             # Background video
├── package.json        # NPM configuration
├── README.md          # This file
├── DEPLOYMENT.md       # Deployment guide
└── icons/             # PWA icons (to be added)
    ├── icon-72x72.png
    ├── icon-96x96.png
    ├── icon-128x128.png
    ├── icon-144x144.png
    ├── icon-152x152.png
    ├── icon-192x192.png
    ├── icon-384x384.png
    └── icon-512x512.png
```

## Deployment Options 🚀

### 1. Static Hosting (Recommended)

#### Netlify
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Your site will be live instantly!

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

#### GitHub Pages
1. Create a GitHub repository
2. Upload your files
3. Enable GitHub Pages in repository settings

### 2. Traditional Web Hosting

Upload all files to your web hosting provider's public_html or www directory.

### 3. Local Development

Simply open `index.html` in your web browser, or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (with http-server)
npx http-server

# PHP
php -S localhost:8000
```

## Setup Instructions 📋

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- Web server (for full functionality)

### Installation
1. Download or clone the project files
2. Ensure all files are in the same directory
3. Create an `icons` folder and add PWA icons (optional)
4. Deploy to your preferred hosting platform

### PWA Icons (Optional)
Create icons in the following sizes and place them in an `icons` folder:
- 72x72px
- 96x96px
- 128x128px
- 144x144px
- 152x152px
- 192x192px
- 384x384px
- 512x512px

You can use tools like [PWA Icon Generator](https://www.pwabuilder.com/imageGenerator) to create these.

## Customization 🎨

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #4a90e2;
    --secondary-color: #7bb3f0;
    --accent-color: #00c7ba;
    /* ... */
}
```

### Content
- Update text content in `index.html`
- Replace `bg.mp4` with your own background video
- The dashboard currently uses mock data - integrate with real weather APIs

### Weather API Integration
To use real weather data, replace the mock functions in `script.js` with actual API calls:

**Recommended APIs:**
- [OpenWeatherMap](https://openweathermap.org/api) - Free tier available
- [WeatherAPI](https://www.weatherapi.com/) - Free tier with 1M calls/month
- [AccuWeather](https://developer.accuweather.com/) - Professional weather data

**Example integration:**
```javascript
async function loadWeatherDataByLocation(location) {
    const API_KEY = 'your-api-key';
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    displayWeatherData(data);
}
```

### Animations
- Adjust animation durations in `styles.css`
- Modify JavaScript animations in `script.js`

## Performance Tips ⚡

1. **Optimize Video**: Compress `bg.mp4` for faster loading
2. **Image Optimization**: Use WebP format for icons when possible
3. **CDN**: Consider using a CDN for external resources
4. **Caching**: The service worker provides automatic caching

## Browser Support 🌐

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing 🤝

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License 📄

This project is open source and available under the [MIT License](LICENSE).

## Support 💬

For questions or issues, please open an issue on GitHub or contact the development team.

---

**Weather Wise** - Built with ❤️ for the modern web
