// Image Slider Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function showSlide(index) {
    // Pausar video si está reproduciéndose en otra slide
    slides.forEach((slide, i) => {
        if (i !== index) {
            const video = slide.querySelector('video');
            const iframe = slide.querySelector('iframe');
            if (video) {
                video.pause();
            }
            if (iframe) {
                // Pausar video de YouTube cambiando la URL
                const src = iframe.src;
                if (src.includes('youtube.com')) {
                    iframe.src = src.replace('autoplay=1', 'autoplay=0');
                }
            }
        }
    });
    
    // Remover clase active de todas las slides e indicadores
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Agregar clase active a la slide e indicador actual
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    
    // Reproducir video si la slide activa tiene video
    const activeSlide = slides[index];
    const video = activeSlide.querySelector('video');
    const iframe = activeSlide.querySelector('iframe');
    
    if (video) {
        video.play().catch(e => console.log('Error al reproducir video:', e));
    }
    
    if (iframe && iframe.src.includes('youtube.com')) {
        // Asegurar que el video de YouTube se reproduzca
        if (!iframe.src.includes('autoplay=1')) {
            iframe.src = iframe.src.replace('autoplay=0', 'autoplay=1');
        }
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Event listeners para los botones
document.querySelector('.next-btn')?.addEventListener('click', nextSlide);
document.querySelector('.prev-btn')?.addEventListener('click', prevSlide);

// Event listeners para los indicadores
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToSlide(index));
});

// Auto-play del slider (cambia cada 8 segundos para dar tiempo al video)
let slideInterval = setInterval(nextSlide, 8000);

// Pausar auto-play al hacer hover
const slider = document.querySelector('.image-slider');
if (slider) {
    slider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    slider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
}

// Inicializar slider
if (slides.length > 0) {
    showSlide(0);
}

// Smooth scroll para los enlaces de navegación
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

// Animación de entrada para las tarjetas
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

// Aplicar animación a las tarjetas
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.resource-card, .activity-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Efecto de hover mejorado para las tarjetas de recursos
document.querySelectorAll('.resource-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

