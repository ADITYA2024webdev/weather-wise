// Weather Wise - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Loading screen functionality
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContent = document.getElementById('mainContent');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        mainContent.classList.add('visible');
    }, 2500);

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide navbar on scroll down, show on scroll up
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
    });

    // Smooth scrolling for navigation links (only for anchor links)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            // Only prevent default for anchor links (starting with #)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }

                // Update active nav link for anchor navigation
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
            // For regular page links (features.html, about.html), let them navigate normally
        });
    });

    // Dashboard functionality
    const showDashboardBtn = document.getElementById('showDashboard');
    const dashboardOverlay = document.getElementById('dashboardOverlay');
    const closeDashboardBtn = document.getElementById('closeDashboard');
    const getCurrentLocationBtn = document.getElementById('getCurrentLocation');
    const locationInput = document.getElementById('locationInput');

    // Show dashboard
    showDashboardBtn.addEventListener('click', function(e) {
        // Button ripple effect
        const ripple = this.querySelector('.button-ripple');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.transform = 'scale(0)';

        // Trigger animation
        setTimeout(() => {
            ripple.style.transform = 'scale(4)';
            ripple.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            ripple.style.transform = 'scale(0)';
            ripple.style.opacity = '1';
        }, 600);

        // Show dashboard
        dashboardOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Load initial weather data
        loadWeatherData();
    });

    // Close dashboard
    closeDashboardBtn.addEventListener('click', function() {
        dashboardOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close dashboard when clicking outside
    dashboardOverlay.addEventListener('click', function(e) {
        if (e.target === dashboardOverlay) {
            dashboardOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Get current location
    getCurrentLocationBtn.addEventListener('click', function() {
        if (navigator.geolocation) {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    loadWeatherDataByCoords(lat, lon);
                    this.innerHTML = '<i class="fas fa-crosshairs"></i>';
                },
                (error) => {
                    console.error('Error getting location:', error);
                    this.innerHTML = '<i class="fas fa-crosshairs"></i>';
                    showNotification('Unable to get your location. Please enter a city name.', 'error');
                }
            );
        } else {
            showNotification('Geolocation is not supported by this browser.', 'error');
        }
    });

    // Search location on Enter key
    locationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const location = this.value.trim();
            if (location) {
                loadWeatherDataByLocation(location);
            }
        }
    });

    // Temperature unit toggle
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('unit-toggle')) {
            document.querySelectorAll('.unit-toggle').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const unit = e.target.dataset.unit;
            updateTemperatureUnit(unit);
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Parallax effect for video background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const video = document.querySelector('video');
        if (video) {
            video.style.transform = `translate(-50%, -50%) translateY(${scrolled * 0.5}px)`;
        }
    });

    // Dynamic weather icons animation
    const weatherIcons = document.querySelectorAll('.weather-icon i, .feature-icon i');
    weatherIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.5}s`;
    });

    // Mouse move parallax effect
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            card.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Add floating particles effect
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: 0;
            animation: float-particle 15s linear infinite;
        `;
        
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDelay = Math.random() * 15 + 's';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 15000);
    }

    // Create particles periodically
    setInterval(createParticle, 2000);

    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Performance optimization: Throttle scroll events
    let ticking = false;
    function updateOnScroll() {
        // Scroll-based animations here
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('cta-button')) {
                focusedElement.click();
            }
        }
    });

    // Weather data functions
    let currentWeatherData = null;
    let currentUnit = 'C';

    function loadWeatherData() {
        // Load default location (New York)
        loadWeatherDataByLocation('New York');
    }

    function loadWeatherDataByLocation(location) {
        showLoadingState();

        // Simulate API call with mock data
        setTimeout(() => {
            const mockData = generateMockWeatherData(location);
            displayWeatherData(mockData);
            hideLoadingState();
        }, 1000);
    }

    function loadWeatherDataByCoords(lat, lon) {
        showLoadingState();

        // Simulate reverse geocoding and weather data fetch
        setTimeout(() => {
            const mockData = generateMockWeatherData('Your Location');
            displayWeatherData(mockData);
            hideLoadingState();
        }, 1000);
    }

    function generateMockWeatherData(location) {
        const weatherConditions = [
            { icon: 'fas fa-sun', desc: 'Sunny', temp: 24 },
            { icon: 'fas fa-cloud-sun', desc: 'Partly Cloudy', temp: 22 },
            { icon: 'fas fa-cloud', desc: 'Cloudy', temp: 18 },
            { icon: 'fas fa-cloud-rain', desc: 'Rainy', temp: 16 },
            { icon: 'fas fa-snowflake', desc: 'Snow', temp: -2 }
        ];

        const current = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];

        return {
            location: location,
            current: {
                temp: current.temp,
                feelsLike: current.temp + Math.floor(Math.random() * 4) - 2,
                description: current.desc,
                icon: current.icon,
                humidity: Math.floor(Math.random() * 40) + 40,
                windSpeed: Math.floor(Math.random() * 20) + 5,
                pressure: Math.floor(Math.random() * 50) + 1000,
                visibility: Math.floor(Math.random() * 10) + 5,
                uvIndex: Math.floor(Math.random() * 11)
            },
            hourly: generateHourlyForecast(),
            daily: generateDailyForecast()
        };
    }

    function generateHourlyForecast() {
        const hours = [];
        const now = new Date();

        for (let i = 0; i < 24; i++) {
            const time = new Date(now.getTime() + i * 60 * 60 * 1000);
            const temp = Math.floor(Math.random() * 15) + 15;
            const conditions = ['sun', 'cloud-sun', 'cloud', 'cloud-rain'];
            const condition = conditions[Math.floor(Math.random() * conditions.length)];

            hours.push({
                time: time.getHours() + ':00',
                temp: temp,
                icon: `fas fa-${condition}`,
                desc: condition.replace('-', ' ')
            });
        }

        return hours;
    }

    function generateDailyForecast() {
        const days = [];
        const dayNames = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

        for (let i = 0; i < 7; i++) {
            const high = Math.floor(Math.random() * 10) + 20;
            const low = high - Math.floor(Math.random() * 8) - 5;
            const conditions = ['sun', 'cloud-sun', 'cloud', 'cloud-rain'];
            const condition = conditions[Math.floor(Math.random() * conditions.length)];

            days.push({
                day: dayNames[i],
                high: high,
                low: low,
                icon: `fas fa-${condition}`,
                desc: condition.replace('-', ' ')
            });
        }

        return days;
    }

    function displayWeatherData(data) {
        currentWeatherData = data;

        // Update current weather
        document.getElementById('currentLocation').textContent = data.location;
        document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        updateTemperatureDisplay(data.current.temp, 'currentTemp');
        updateTemperatureDisplay(data.current.feelsLike, 'feelsLike');

        document.getElementById('weatherDescription').textContent = data.current.description;
        document.getElementById('currentWeatherIcon').innerHTML = `<i class="${data.current.icon}"></i>`;

        // Update weather details
        document.getElementById('humidity').textContent = data.current.humidity + '%';
        document.getElementById('windSpeed').textContent = data.current.windSpeed + ' km/h';
        document.getElementById('pressure').textContent = data.current.pressure + ' hPa';
        document.getElementById('visibility').textContent = data.current.visibility + ' km';
        document.getElementById('uvIndex').textContent = data.current.uvIndex;

        // Update hourly forecast
        displayHourlyForecast(data.hourly);

        // Update daily forecast
        displayDailyForecast(data.daily);
    }

    function displayHourlyForecast(hourlyData) {
        const container = document.getElementById('hourlyForecast');
        container.innerHTML = '';

        hourlyData.forEach(hour => {
            const hourElement = document.createElement('div');
            hourElement.className = 'hourly-item';
            hourElement.innerHTML = `
                <div class="time">${hour.time}</div>
                <div class="icon"><i class="${hour.icon}"></i></div>
                <div class="temp">${convertTemperature(hour.temp)}°</div>
                <div class="desc">${hour.desc}</div>
            `;
            container.appendChild(hourElement);
        });
    }

    function displayDailyForecast(dailyData) {
        const container = document.getElementById('dailyForecast');
        container.innerHTML = '';

        dailyData.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'daily-item';
            dayElement.innerHTML = `
                <div class="day">${day.day}</div>
                <div class="icon"><i class="${day.icon}"></i></div>
                <div class="desc">${day.desc}</div>
                <div class="high-temp">${convertTemperature(day.high)}°</div>
                <div class="low-temp">${convertTemperature(day.low)}°</div>
            `;
            container.appendChild(dayElement);
        });
    }

    function updateTemperatureUnit(unit) {
        currentUnit = unit;
        if (currentWeatherData) {
            displayWeatherData(currentWeatherData);
        }
    }

    function convertTemperature(celsius) {
        if (currentUnit === 'F') {
            return Math.round((celsius * 9/5) + 32);
        }
        return celsius;
    }

    function updateTemperatureDisplay(temp, elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = convertTemperature(temp) + '°';
        }
    }

    function showLoadingState() {
        // Add loading skeletons
        const elements = ['currentTemp', 'weatherDescription', 'humidity', 'windSpeed'];
        elements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.innerHTML = '<div class="loading-skeleton"></div>';
            }
        });
    }

    function hideLoadingState() {
        // Loading state is hidden when data is displayed
    }

    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff4757' : '#00c7ba'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            z-index: 10001;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Add notification animation
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(notificationStyle);

    // Console welcome message
    console.log(`
    🌤️ Welcome to Weather Wise!
    Built with modern web technologies for the best user experience.

    Features:
    ✨ Interactive animations
    🎨 Modern design
    📱 Responsive layout
    ♿ Accessibility support
    🚀 Optimized performance
    🌦️ Modern Weather Dashboard
    `);
});

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
