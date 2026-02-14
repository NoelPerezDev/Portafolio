
   
        // Dark Mode Toggle
        const themeToggle = document.getElementById('themeToggle');
        const themeToggleMobile = document.getElementById('themeToggleMobile');
        const html = document.documentElement;
        
        // Check for saved theme preference or default to light mode
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            html.classList.add('dark');
        }
        
        function toggleTheme() {
            html.classList.toggle('dark');
            const newTheme = html.classList.contains('dark') ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
        }
        
        themeToggle.addEventListener('click', toggleTheme);
        themeToggleMobile.addEventListener('click', toggleTheme);
        
        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
        
        // Contact Form Handler con EmailJS
        // IMPORTANTE: Sustituye estos valores por los tuyos de https://www.emailjs.com
        const EMAILJS_PUBLIC_KEY = 'TU_PUBLIC_KEY';
        const EMAILJS_SERVICE_ID = 'TU_SERVICE_ID';
        const EMAILJS_TEMPLATE_ID = 'TU_TEMPLATE_ID';

        emailjs.init(EMAILJS_PUBLIC_KEY);

        const contactForm = document.getElementById('contactForm');
        const submitBtn = document.getElementById('submitBtn');
        const formMessage = document.getElementById('formMessage');

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            formMessage.classList.add('hidden');

            emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
                .then(function() {
                    formMessage.textContent = 'Mensaje enviado correctamente!';
                    formMessage.className = 'mt-4 text-center text-sm font-medium text-green-500';
                    contactForm.reset();
                })
                .catch(function() {
                    formMessage.textContent = 'Error al enviar el mensaje. Inténtalo de nuevo.';
                    formMessage.className = 'mt-4 text-center text-sm font-medium text-red-500';
                })
                .finally(function() {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Enviar Mensaje';
                });
        });
        
        
        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.animate-fade-in-up').forEach(el => {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });


// Weather App para El Vendrell con carrusel
let currentWeatherSlide = 0;

async function loadWeather() {
    const weatherLoading = document.getElementById('weatherLoading');
    const weatherData = document.getElementById('weatherData');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const weatherIcon = document.getElementById('weatherIcon');
    const wind = document.getElementById('wind');
    const humidity = document.getElementById('humidity');
    const forecastContainer = document.getElementById('forecast');
    
    try {
        // Coordenadas de El Vendrell, Tarragona
        const lat = 41.2167;
        const lon = 1.5333;
        
        // Crear un timeout de 5 segundos
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        // API con datos actuales y predicción de 7 días
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe/Madrid&forecast_days=6`,
            { signal: controller.signal }
        );
        
        clearTimeout(timeoutId);
        
        if (!response.ok) throw new Error('Error al obtener datos');
        
        const data = await response.json();
        const current = data.current;
        const daily = data.daily;
        
        // Función para obtener info del clima
        function getWeatherInfo(code) {
            const weatherCodes = {
                0: { desc: 'Despejado', icon: 'fa-sun' },
                1: { desc: 'Principalmente despejado', icon: 'fa-sun' },
                2: { desc: 'Parcialmente nublado', icon: 'fa-cloud-sun' },
                3: { desc: 'Nublado', icon: 'fa-cloud' },
                45: { desc: 'Niebla', icon: 'fa-smog' },
                48: { desc: 'Niebla con escarcha', icon: 'fa-smog' },
                51: { desc: 'Llovizna ligera', icon: 'fa-cloud-rain' },
                53: { desc: 'Llovizna moderada', icon: 'fa-cloud-rain' },
                55: { desc: 'Llovizna intensa', icon: 'fa-cloud-showers-heavy' },
                61: { desc: 'Lluvia ligera', icon: 'fa-cloud-rain' },
                63: { desc: 'Lluvia moderada', icon: 'fa-cloud-rain' },
                65: { desc: 'Lluvia intensa', icon: 'fa-cloud-showers-heavy' },
                71: { desc: 'Nevada ligera', icon: 'fa-snowflake' },
                73: { desc: 'Nevada moderada', icon: 'fa-snowflake' },
                75: { desc: 'Nevada intensa', icon: 'fa-snowflake' },
                77: { desc: 'Granizo', icon: 'fa-icicles' },
                80: { desc: 'Chubascos ligeros', icon: 'fa-cloud-rain' },
                81: { desc: 'Chubascos moderados', icon: 'fa-cloud-showers-heavy' },
                82: { desc: 'Chubascos violentos', icon: 'fa-cloud-showers-heavy' },
                85: { desc: 'Chubascos de nieve ligeros', icon: 'fa-snowflake' },
                86: { desc: 'Chubascos de nieve intensos', icon: 'fa-snowflake' },
                95: { desc: 'Tormenta', icon: 'fa-bolt' },
                96: { desc: 'Tormenta con granizo ligero', icon: 'fa-bolt' },
                99: { desc: 'Tormenta con granizo intenso', icon: 'fa-bolt' }
            };
            return weatherCodes[code] || { desc: 'Despejado', icon: 'fa-sun' };
        }
        
        // Actualizar clima actual
        temperature.textContent = Math.round(current.temperature_2m);
        wind.textContent = Math.round(current.wind_speed_10m);
        humidity.textContent = current.relative_humidity_2m;
        
        const currentWeather = getWeatherInfo(current.weather_code);
        description.textContent = currentWeather.desc;
        weatherIcon.className = `fas ${currentWeather.icon} text-5xl`;
        
        // Crear predicción de 5 días
        forecastContainer.innerHTML = '';
        const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        
        for (let i = 1; i <= 5; i++) {
            const fecha = new Date(daily.time[i]);
            const diaSemana = diasSemana[fecha.getDay()];
            const tempMax = Math.round(daily.temperature_2m_max[i]);
            const tempMin = Math.round(daily.temperature_2m_min[i]);
            const weatherInfo = getWeatherInfo(daily.weather_code[i]);
            
            const dayCard = document.createElement('div');
            dayCard.className = 'bg-white/10 rounded-lg p-2 backdrop-blur-sm text-center';
            dayCard.innerHTML = `
                <div class="text-xs font-semibold mb-1">${diaSemana}</div>
                <i class="fas ${weatherInfo.icon} text-xl mb-1"></i>
                <div class="text-xs">
                    <div class="font-bold">${tempMax}°</div>
                    <div class="opacity-70">${tempMin}°</div>
                </div>
            `;
            forecastContainer.appendChild(dayCard);
        }
        
        // Mostrar datos y ocultar loading
        weatherLoading.classList.add('hidden');
        weatherData.classList.remove('hidden');
        
    } catch (error) {
        console.error('Error al cargar el clima:', error);
        weatherLoading.innerHTML = `
            <i class="fas fa-exclamation-triangle text-3xl mb-2"></i>
            <p class="text-sm">No se pudo cargar</p>
        `;
    }
}

// Función para mover el carrusel del clima
function moveWeatherCarousel(direction) {
    const carousel = document.getElementById('weatherCarousel');
    const prevBtn = document.getElementById('weatherPrev');
    const nextBtn = document.getElementById('weatherNext');
    const indicators = document.querySelectorAll('.weather-indicator');
    
    if (direction === 'next' && currentWeatherSlide < 1) {
        currentWeatherSlide++;
    } else if (direction === 'prev' && currentWeatherSlide > 0) {
        currentWeatherSlide--;
    }
    
    carousel.style.transform = `translateX(-${currentWeatherSlide * 50}%)`;
    
    // Actualizar botones
    prevBtn.classList.toggle('hidden', currentWeatherSlide === 0);
    nextBtn.classList.toggle('hidden', currentWeatherSlide === 1);
    
    // Actualizar indicadores
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentWeatherSlide);
    });
}

// Event listeners para el carrusel del clima
document.addEventListener('DOMContentLoaded', function() {
    loadWeather();
    
    document.getElementById('weatherNext').addEventListener('click', () => moveWeatherCarousel('next'));
    document.getElementById('weatherPrev').addEventListener('click', () => moveWeatherCarousel('prev'));
    
    // Click en indicadores
    document.querySelectorAll('.weather-indicator').forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentWeatherSlide = index;
            moveWeatherCarousel();
        });
    });
});

// Actualizar cada 10 minutos
setInterval(loadWeather, 600000);