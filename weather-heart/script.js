script.js// Weather Heart Global Love Experience
// Author: Keturah70
// Email: kiki@aidreamfusion.com, thehubhand@gmail.com

const heartContainer = document.getElementById('heartContainer');
const heart = document.getElementById('heart');
const weatherCursor = document.getElementById('weatherCursor');
const speedDisplay = document.getElementById('speed');
const locationInfo = document.getElementById('locationInfo');
const locationPrompt = document.getElementById('locationPrompt');
const allowLocationBtn = document.getElementById('allowLocation');
const denyLocationBtn = document.getElementById('denyLocation');
const weatherBtns = document.querySelectorAll('.weather-btn');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let heartX = mouseX;
let heartY = mouseY;
let velocityX = 0;
let velocityY = 0;
let lastTime = Date.now();
let speed = 0;
let lastPuffTime = 0;
let currentWeather = 'sunny'; // Default weather

// Weather configurations
const weatherConfig = {
    hot: {
        cursor: '🔥',
        heartColor: '#ff0000',
        elements: ['🔥', '💥', '✨', '💦', '🌶️'],
        infoText: '🔥 Hot Weather! Feel the burn of love! 🔥',
        countries: ['Brazil', 'India', 'Australia', 'Mexico', 'Indonesia', 'Egypt', 'Thailand', 'Philippines']
    },
    cold: {
        cursor: '❄️',
        heartColor: '#00bfff',
        elements: ['❄️', '💙', '🧊', '⛄', '☃️'],
        infoText: '❄️ Cold Weather! Frozen hearts melting with love! ❄️',
        countries: ['Canada', 'Russia', 'Norway', 'Sweden', 'Finland', 'Iceland', 'Netherlands', 'Greenland']
    },
    rainy: {
        cursor: '☔',
        heartColor: '#4169e1',
        elements: ['💧', '☔', '🌧️', '💙', '🌊'],
        infoText: '🌧️ Rainy Weather! Love is in the air! 🌧️',
        countries: ['United Kingdom', 'Ireland', 'Colombia', 'Indonesia', 'Bangladesh', 'Vietnam', 'Malaysia']
    },
    sunny: {
        cursor: '☀️',
        heartColor: '#ffff00',
        elements: ['☀️', '✨', '⭐', '💛', '🌞'],
        infoText: '☀️ Sunny Weather! Basking in the warmth of love! ☀️',
        countries: ['Egypt', 'UAE', 'Saudi Arabia', 'Australia', 'Chile', 'Peru', 'South Africa']
    }
};

// Initialize location prompt
locationPrompt.style.display = 'block';

// Location permission handlers
allowLocationBtn.addEventListener('click', () => {
    locationPrompt.style.display = 'none';
    getLocation();
});

denyLocationBtn.addEventListener('click', () => {
    locationPrompt.style.display = 'none';
    setWeather('sunny'); // Default to sunny
    locationInfo.textContent = 'Location access denied. Using default sunny weather.';
});

// Get user's location
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                getCountryFromCoordinates(latitude, longitude);
            },
            error => {
                console.error('Geolocation error:', error);
                setWeather('sunny'); // Default to sunny
                locationInfo.textContent = 'Unable to get location. Using default sunny weather.';
            }
        );
    } else {
        setWeather('sunny'); // Default to sunny
        locationInfo.textContent = 'Geolocation not supported. Using default sunny weather.';
    }
}

// Get country from coordinates (using a mock function for demo)
function getCountryFromCoordinates(lat, lon) {
    // Mock countries based on coordinates
    if (lat > 60 || lat < -60) {
        setWeatherByCountry('Antarctica');
    } else if (lat > 50 && lon > -10 && lon < 40) {
        setWeatherByCountry('Netherlands');
    } else if (lat > 30 && lat < 40 && lon > -100 && lon < -80) {
        setWeatherByCountry('Mexico');
    } else if (lat > -20 && lat < 10 && lon > -70 && lon < -30) {
        setWeatherByCountry('Brazil');
    } else if (lat > 20 && lat < 30 && lon > 30 && lon < 40) {
        setWeatherByCountry('Egypt');
    } else if (lat > 50 && lon > -130 && lon < -100) {
        setWeatherByCountry('Canada');
    } else if (lat > 50 && lon > 0 && lon < 40) {
        setWeatherByCountry('Russia');
    } else if (lat > 50 && lon > -10 && lon < 2) {
        setWeatherByCountry('United Kingdom');
    } else {
        // Default to sunny for other locations
        setWeatherByCountry('Default');
    }
}

// Set weather based on country
function setWeatherByCountry(country) {
    let weather = 'sunny'; // Default
    
    for (const [weatherType, config] of Object.entries(weatherConfig)) {
        if (config.countries.includes(country)) {
            weather = weatherType;
            break;
        }
    }
    
    setWeather(weather);
    locationInfo.textContent = `Detected location: ${country}. Weather: ${weather.charAt(0).toUpperCase() + weather.slice(1)}`;
}

// Set weather theme
function setWeather(weather) {
    currentWeather = weather;
    const config = weatherConfig[weather];
    
    // Update body class
    document.body.className = weather;
    
    // Update cursor
    weatherCursor.textContent = config.cursor;
    
    // Update heart color
    document.documentElement.style.setProperty('--heart-color', config.heartColor);
    
    // Update info text
    document.querySelector('.info').innerHTML = `<h2>${config.infoText}</h2>`;
    
    // Update active weather button
    weatherBtns.forEach(btn => {
        if (btn.dataset.weather === weather) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Weather selector buttons
weatherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const weather = btn.dataset.weather;
        setWeather(weather);
        locationInfo.textContent = `Manually selected weather: ${weather.charAt(0).toUpperCase() + weather.slice(1)}`;
    });
});

// Mouse tracking
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update weather cursor position
    weatherCursor.style.left = mouseX - 20 + 'px';
    weatherCursor.style.top = mouseY - 20 + 'px';
});

// Create weather element
function createWeatherElement(x, y, burst = false) {
    const element = document.createElement('div');
    element.className = 'weather-element';
    
    // Get random element from current weather config
    const elements = weatherConfig[currentWeather].elements;
    element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    
    // Position at heart location or mouse location
    element.style.left = (burst ? x : heartX) + 'px';
    element.style.top = (burst ? y : heartY) + 'px';
    
    // Add random offset for burst
    if (burst) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 20 + Math.random() * 30;
        element.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
    }
    
    document.body.appendChild(element);
    
    setTimeout(() => {
        element.remove();
    }, 2000);
}

// Click to create burst
document.addEventListener('click', (e) => {
    // Burst of weather elements on click
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createWeatherElement(e.clientX, e.clientY, true);
        }, i * 50);
    }
});

// Animation loop
function animate() {
    const currentTime = Date.now();
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    // Calculate distance to mouse
    const dx = mouseX - heartX;
    const dy = mouseY - heartY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Apply spring physics for smooth following
    const springForce = 0.15;
    const damping = 0.85;
    
    velocityX += dx * springForce;
    velocityY += dy * springForce;
    
    velocityX *= damping;
    velocityY *= damping;
    
    heartX += velocityX;
    heartY += velocityY;

    // Calculate speed
    speed = Math.sqrt(velocityX * velocityX + velocityY * velocityY) / deltaTime;
    speedDisplay.textContent = Math.round(speed);

    // Update heart position
    heartContainer.style.left = heartX - 50 + 'px';
    heartContainer.style.top = heartY - 50 + 'px';

    // Puff out weather elements based on speed
    if (speed > 30 && currentTime - lastPuffTime > 100) {
        createWeatherElement(heartX, heartY);
        lastPuffTime = currentTime;
    }

    // Scale heart based on speed
    const scale = 1 + (speed / 500);
    heart.style.transform = `scale(${Math.min(scale, 1.5)})`;

    // Add slight rotation based on movement
    const rotation = Math.sin(currentTime * 0.001) * 5;
    heartContainer.style.transform = `rotate(${rotation}deg)`;

    requestAnimationFrame(animate);
}

// Start animation
animate();

// Initial position
heartContainer.style.left = heartX - 50 + 'px';
heartContainer.style.top = heartY - 50 + 'px';

// Periodic weather puffs when stationary
setInterval(() => {
    if (speed < 10) {
        createWeatherElement(heartX, heartY);
    }
}, 2000);