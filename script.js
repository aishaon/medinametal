// script.js - Medina Metal Workshop

// Language Toggle System
const langToggle = document.getElementById('lang-toggle');
const htmlElement = document.documentElement;
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Initialize language
let currentLang = localStorage.getItem('medina-metal-lang') || 'en';

function updateLanguage(lang) {
    htmlElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
    htmlElement.classList.toggle('lang-bn', lang === 'bn');
    htmlElement.classList.toggle('lang-en', lang === 'en');

    document.querySelectorAll('[data-en][data-bn]').forEach(el => {
        if (el.tagName !== 'OPTION' && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
            el.textContent = el.getAttribute(`data-${lang}`);
        }
    });

    document.querySelectorAll('select option').forEach(option => {
        if (option.hasAttribute('data-en') && option.hasAttribute('data-bn')) {
            option.textContent = option.getAttribute(`data-${lang}`);
        }
    });

    document.querySelectorAll('[data-en-placeholder][data-bn-placeholder]').forEach(el => {
        el.placeholder = el.getAttribute(`data-${lang}-placeholder`);
    });

    if (langToggle) {
        langToggle.querySelector('span').textContent = lang === 'en' ? 'বাংলা' : 'EN';
    }

    localStorage.setItem('medina-metal-lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    updateLanguage(currentLang);
});

if (langToggle) {
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'bn' : 'en';
        updateLanguage(currentLang);
    });
}

// Mobile menu
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// FAQ Accordion
document.addEventListener('DOMContentLoaded', () => {
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            const icon = toggle.querySelector('svg');
            const isOpen = toggle.classList.contains('active');
            
            // Close all
            faqToggles.forEach(t => {
                t.classList.remove('active');
                t.nextElementSibling.classList.remove('open');
            });
            
            // Toggle current
            if (!isOpen) {
                toggle.classList.add('active');
                content.classList.add('open');
            }
        });
    });
});

// Quote form
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const projectDetails = document.getElementById('project-details')?.value || '';
        const message = document.getElementById('message').value;

        const whatsappMsg = `New Quote Request:%0A%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0AProject Details: ${projectDetails || 'N/A'}%0AMessage: ${message || 'N/A'}`;
        const whatsappUrl = `https://wa.me/8801712345678?text=${whatsappMsg}`;

        window.open(whatsappUrl, '_blank');
        quoteForm.reset();
        alert(currentLang === 'en' ? 'Quote request sent! We will contact you soon.' : 'কোট অনুরোধ পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।');
    });
}

// Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value;
        const phone = document.getElementById('contact-phone').value;
        const email = document.getElementById('contact-email')?.value || '';
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;

        const whatsappMsg = `New Contact Message:%0A%0AName: ${name}%0APhone: ${phone}%0AEmail: ${email || 'N/A'}%0ASubject: ${subject}%0AMessage: ${message || 'N/A'}`;
        const whatsappUrl = `https://wa.me/8801712345678?text=${whatsappMsg}`;

        window.open(whatsappUrl, '_blank');
        contactForm.reset();
        alert(currentLang === 'en' ? 'Message sent! We will contact you soon.' : 'বার্তা পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।');
    });
}

// Portfolio filter
document.addEventListener('DOMContentLoaded', () => {
    const filters = document.querySelectorAll('.portfolio-filter');
    const items = document.querySelectorAll('.portfolio-item');
    
    if (filters.length > 0) {
        filters.forEach(filter => {
            filter.addEventListener('click', () => {
                const category = filter.getAttribute('data-filter');
                
                filters.forEach(f => {
                    f.classList.remove('active', 'bg-amber-500', 'text-white');
                    f.classList.add('bg-slate-100', 'text-slate-700');
                });
                filter.classList.add('active', 'bg-amber-500', 'text-white');
                filter.classList.remove('bg-slate-100', 'text-slate-700');
                
                items.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
});

// Hero Slider
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('hero-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slider-slide');
    const dots = slider.querySelectorAll('.slider-dot');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    let currentSlide = 0;
    let autoSlide;

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function startAuto() { autoSlide = setInterval(nextSlide, 5000); }
    function stopAuto() { clearInterval(autoSlide); }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopAuto(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopAuto(); startAuto(); });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => { goToSlide(i); stopAuto(); startAuto(); });
    });

    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);

    startAuto();
});
