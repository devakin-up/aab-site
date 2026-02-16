// Version simplifiée pour le menu mobile
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const header = document.querySelector('header');
    
    // Afficher la page après le chargement
    setTimeout(() => {
        document.querySelector('.page-loader').classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Initialiser les fonctionnalités après le chargement
        initHeroSlider();
        initScrollAnimations();
        initTestimonialsSlider();
    }, 1500);

    // Menu mobile
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Changer l'icône
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Gestion des liens actifs
    function setActiveLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    }

    // Fermer le menu en cliquant sur un lien (mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            
            // Mettre à jour le lien actif
            document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Gestion du changement de couleur du header au scroll
    function handleScroll() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        setActiveLink();
    }

    // Écouter l'événement de scroll
    window.addEventListener('scroll', handleScroll);
    
    // Appeler une fois au chargement pour l'état initial
    handleScroll();

    // Fonctionnalité WhatsApp pour les commandes
    setupWhatsAppOrders();

    // Gestion du formulaire de contact
    setupContactForm();
});

// Configuration des commandes WhatsApp
function setupWhatsAppOrders() {
    const orderButtons = document.querySelectorAll('.product-card .btn[data-product]');
    
    orderButtons.forEach(button => {
        // Remplacer le lien existant par un gestionnaire d'événement
        const originalHref = button.getAttribute('href');
        button.setAttribute('href', '#');
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productName = this.getAttribute('data-product');
            const phoneNumber = '33123456789'; // Remplacez par votre vrai numéro
            
            // Message personnalisé avec le produit
            const message = `Bonjour AgriPro, je suis intéressé par vos ${productName} et je souhaiterais passer commande. Pouvez-vous me renseigner sur la disponibilité et les modalités de livraison ?`;
            
            // Encoder le message pour URL
            const encodedMessage = encodeURIComponent(message);
            
            // Redirection vers WhatsApp
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    });
}

// Animation WhatsApp au scroll
window.addEventListener('scroll', () => {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
        if (window.scrollY > 300) {
            whatsappBtn.style.opacity = '1';
            whatsappBtn.style.transform = 'scale(1)';
        } else {
            whatsappBtn.style.opacity = '0.8';
            whatsappBtn.style.transform = 'scale(0.9)';
        }
    }
});

// Filtrage de la galerie
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Initialisation du slider hero
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Événements des boutons
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Événements des dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });

    // Auto-slide
    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    startInterval();

    // Pause au survol
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slider.addEventListener('mouseleave', startInterval);
    }
}

// Animations au scroll
function initScrollAnimations() {
    const fadeSections = document.querySelectorAll('.fade-in-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeSections.forEach(section => {
        observer.observe(section);
    });
}

// Gestion du formulaire de contact
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des données du formulaire
            const formData = {
                name: this.querySelector('input[type="text"]').value,
                email: this.querySelector('input[type="email"]').value,
                subject: this.querySelector('input[placeholder="Sujet"]').value,
                message: this.querySelector('textarea').value,
                date: new Date().toISOString(),
                status: 'pending' // pending, published, rejected
            };

            // Sauvegarder dans le localStorage
            saveContactMessage(formData);
            
            // Afficher un message de confirmation
            alert('Merci pour votre message! Nous vous répondrons dans les plus brefs délais.');
            contactForm.reset();
        });
    }
}

// Sauvegarder le message de contact
function saveContactMessage(messageData) {
    let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    messageData.id = Date.now().toString(); // ID unique
    messages.push(messageData);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
}

// Initialisation du slider des témoignages
function initTestimonialsSlider() {
    const container = document.querySelector('.testimonials-container');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentTestimonial = 0;
    let testimonialInterval;

    if (!container || dots.length === 0) return;

    const testimonials = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const publishedTestimonials = testimonials.filter(t => t.status === 'published');

    if (publishedTestimonials.length === 0) {
        document.querySelector('.testimonials').style.display = 'none';
        return;
    }

    function showTestimonial(n) {
        dots.forEach(dot => dot.classList.remove('active'));
        container.style.transform = `translateX(-${n * 100}%)`;
        dots[n].classList.add('active');
        currentTestimonial = n;
    }

    function nextTestimonial() {
        const next = (currentTestimonial + 1) % publishedTestimonials.length;
        showTestimonial(next);
    }

    // Événements des dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
            resetTestimonialInterval();
        });
    });

    // Auto-slide des témoignages
    function startTestimonialInterval() {
        testimonialInterval = setInterval(nextTestimonial, 4000);
    }

    function resetTestimonialInterval() {
        clearInterval(testimonialInterval);
        startTestimonialInterval();
    }

    showTestimonial(0);
    startTestimonialInterval();
}


// Gestion de l'authentification
function setupAdminAuth() {
    const loginForm = document.getElementById('adminLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const password = this.querySelector('input[type="password"]').value;
            const savedPassword = localStorage.getItem('adminPassword') || '1234';
            
            if (password === savedPassword) {
                localStorage.setItem('adminAuthenticated', 'true');
                window.location.href = 'admin.html';
            } else {
                alert('Mot de passe incorrect !');
            }
        });
    }
}


// Vérifier l'authentification pour la page admin
function checkAdminAuth() {
    if (window.location.pathname.includes('dashboard.html')) {
        const isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true';
        if (!isAuthenticated) {
            window.location.href = 'admin.html';
        }
    }
}

// Initialisation de l'authentification
document.addEventListener('DOMContentLoaded', function() {
    setupAdminAuth();
    checkAdminAuth();
});

// Fonction améliorée pour charger les témoignages
function loadTestimonials() {
    const container = document.querySelector('.testimonials-container');
    const dotsContainer = document.querySelector('.testimonial-controls');
    
    if (!container) return;
    
    const testimonials = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const publishedTestimonials = testimonials.filter(t => t.status === 'published');
    
    // Masquer la section si aucun témoignage publié
    const testimonialsSection = document.querySelector('.testimonials');
    if (publishedTestimonials.length === 0) {
        if (testimonialsSection) {
            testimonialsSection.style.display = 'none';
        }
        return;
    } else {
        if (testimonialsSection) {
            testimonialsSection.style.display = 'block';
        }
    }
    
    // Vider les conteneurs
    container.innerHTML = '';
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
    }
    
    // Créer les slides des témoignages
    publishedTestimonials.forEach((testimonial, index) => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        slide.innerHTML = `
            <div class="testimonial-content">
                <p>"${testimonial.message}"</p>
                <div class="testimonial-author">- ${testimonial.name}</div>
            </div>
        `;
        container.appendChild(slide);
        
        // Créer les dots de navigation
        if (dotsContainer) {
            const dot = document.createElement('span');
            dot.className = `testimonial-dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => showTestimonial(index));
            dotsContainer.appendChild(dot);
        }
    });
    
    // Réinitialiser le slider
    initTestimonialsSlider();
}

// Fonction améliorée pour le slider des témoignages
function initTestimonialsSlider() {
    const container = document.querySelector('.testimonials-container');
    const dots = document.querySelectorAll('.testimonial-dot');
    const slides = document.querySelectorAll('.testimonial-slide');
    
    if (!container || slides.length === 0) return;
    
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(n) {
        if (slides.length === 0) return;
        
        currentTestimonial = (n + slides.length) % slides.length;
        container.style.transform = `translateX(-${currentTestimonial * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentTestimonial);
        });
    }

    function nextTestimonial() {
        showTestimonial(currentTestimonial + 1);
    }

    // Auto-slide des témoignages
    function startTestimonialInterval() {
        testimonialInterval = setInterval(nextTestimonial, 5000);
    }

    function resetTestimonialInterval() {
        clearInterval(testimonialInterval);
        startTestimonialInterval();
    }

    // Redémarrer l'intervalle
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
    }
    
    showTestimonial(0);
    startTestimonialInterval();
}

// Charger les témoignages au démarrage
document.addEventListener('DOMContentLoaded', function() {
    // ... code existant ...
    
    // Charger les témoignages
    setTimeout(() => {
        loadTestimonials();
    }, 2000);
});