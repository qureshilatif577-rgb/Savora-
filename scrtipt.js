
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
});

// Hero Slider
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}, 5000);
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    },
    { threshold: 0.3 }
);

fadeElements.forEach(el => observer.observe(el));
// Filter Menu Items
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.dataset.category;

        menuItems.forEach(item => {
            if (category === 'all' || item.classList.contains(category)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

const form = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Simple validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const guests = form.guests.value;

    if (!name || !email || !phone || !date || !time || !guests) {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.style.color = '#ff4d4d';
        return;
    }

    // Display success message
    formMessage.textContent = `Thank you ${name}! Your table for ${guests} is booked on ${date} at ${time}.`;
    formMessage.style.color = '#c89b3c';

    // Reset form
    form.reset();
});

// Fade-in Animation
const fadeItems = document.querySelectorAll('.fade-in');

const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

fadeItems.forEach(item => obs.observe(item));

const testimonialSwiper = new Swiper('.testimonials-swiper', {
    loop: true,
    spaceBetween: 30,
    slidesPerView: 1,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    breakpoints: {
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});

const gallerySwiper = new Swiper('.gallery-swiper', {
    loop: true,
    spaceBetween: 20,
    slidesPerView: 1,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    breakpoints: {
        640: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        },
        1200: {
            slidesPerView: 4
        }
    }
});



const contactForm = document.getElementById('contactForm');
const contactMessage = document.getElementById('contactMessage');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Simple validation
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const subject = contactForm.subject.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !subject || !message) {
        contactMessage.textContent = 'Please fill in all fields.';
        contactMessage.style.color = '#ff4d4d';
        return;
    }

    // Success message
    contactMessage.textContent = `Thank you ${name}! Your message has been sent successfully.`;
    contactMessage.style.color = '#c89b3c';

    // Reset form
    contactForm.reset();
});

const newsletterForm = document.getElementById('newsletterForm');
const newsletterMessage = document.getElementById('newsletterMessage');

newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = newsletterForm.email.value.trim();

    if (!email) {
        newsletterMessage.textContent = 'Please enter your email.';
        newsletterMessage.style.color = '#ff4d4d';
        return;
    }

    newsletterMessage.textContent = `Thank you! ${email} has been subscribed.`;
    newsletterMessage.style.color = '#c89b3c';

    newsletterForm.reset();
});
