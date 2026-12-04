/* ==========================================================================
   LUMIÈRE ATELIER FOTOGRÁFICO — INTERACCIONES VANILLA JAVASCRIPT (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initStickyHeaderAndActiveNav();
    initScrollReveal();
    initServicePortfolioHighlight();
    initPortfolioLightbox();
    initBookingModal();
    initNewsletterForm();
    initLegalLinks();
});

/* ==============================
   1. MENÚ DE NAVEGACIÓN MÓVIL
================================== */
function initMobileMenu() {
    const toggleBtn = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (!toggleBtn || !nav) return;

    const toggleIcon = toggleBtn.querySelector('i');
    const navLinks = nav.querySelectorAll('.header__link');

    const closeMenu = () => {
        nav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Abrir menú de navegación');
        if (toggleIcon) {
            toggleIcon.classList.remove('fa-xmark');
            toggleIcon.classList.add('fa-bars');
        }
    };

    toggleBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        if (toggleIcon) {
            toggleIcon.classList.toggle('fa-bars', !isOpen);
            toggleIcon.classList.toggle('fa-xmark', isOpen);
        }
    });

    // Cerrar menú al pulsar un enlace de sección
    navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Cerrar con tecla Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            closeMenu();
        }
    });
}

/* ==============================
   2. HEADER STICKY Y ENLACE ACTIVO EN SCROLL
================================== */
function initStickyHeaderAndActiveNav() {
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.header__link');
    const sections = document.querySelectorAll('main section[id], footer[id]');

    if (!header) return;

    const updateOnScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }

        let currentSectionId = 'inicio';
        const scrollPosition = window.scrollY + 180;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id') || currentSectionId;
            }
        });

        navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('is-active', href === `#${currentSectionId}`);
        });
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();
}

/* ==============================
   3. ANIMACIONES DE APARICIÓN (INTERSECTION OBSERVER)
================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window) || revealElements.length === 0) {
        revealElements.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    revealElements.forEach((el) => observer.observe(el));
}

/* ==============================
   4. CONEXIÓN ENTRE SERVICIOS Y PORTAFOLIO
================================== */
function initServicePortfolioHighlight() {
    const serviceItems = document.querySelectorAll('.services__item');
    const portfolioCards = document.querySelectorAll('.portfolio__card');
    const portfolioSection = document.getElementById('portafolio');

    if (serviceItems.length === 0 || portfolioCards.length === 0) return;

    serviceItems.forEach((item) => {
        item.addEventListener('click', () => {
            const targetCategory = item.getAttribute('data-filter-target');

            serviceItems.forEach((el) => el.classList.remove('is-selected'));
            item.classList.add('is-selected');

            if (portfolioSection) {
                portfolioSection.scrollIntoView({ behavior: 'smooth' });
            }

            portfolioCards.forEach((card) => {
                const cardCategory = card.getAttribute('data-category');
                const matches = cardCategory === targetCategory || (targetCategory === 'moda' && cardCategory === 'retratos');
                card.classList.toggle('is-highlighted', matches);
            });
        });
    });
}

/* ==============================
   5. LIGHTBOX DE PORTAFOLIO
================================== */
function initPortfolioLightbox() {
    const lightbox = document.getElementById('portfolio-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxTitle = document.getElementById('lightbox-title');
    const portfolioCards = document.querySelectorAll('.portfolio__card');
    const closeTriggers = document.querySelectorAll('[data-close-lightbox]');

    if (!lightbox || !lightboxImg || portfolioCards.length === 0) return;

    const openLightbox = (card) => {
        const img = card.querySelector('.portfolio__image');
        const category = card.querySelector('.portfolio__category');
        const title = card.querySelector('.portfolio__title');

        if (!img) return;

        lightboxImg.src = img.getAttribute('src') || '';
        lightboxImg.alt = img.getAttribute('alt') || '';
        if (lightboxCategory && category) lightboxCategory.textContent = category.textContent;
        if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;

        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-locked');
    };

    const closeLightbox = () => {
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-locked');
    };

    portfolioCards.forEach((card) => {
        card.addEventListener('click', () => openLightbox(card));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openLightbox(card);
            }
        });
    });

    closeTriggers.forEach((btn) => btn.addEventListener('click', closeLightbox));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
            closeLightbox();
        }
    });
}

/* ==============================
   6. MODAL DE RESERVA Y SELECCIÓN DE PAQUETES
================================== */
function initBookingModal() {
    const modal = document.getElementById('booking-modal');
    const form = document.getElementById('booking-form');
    const packageSelect = document.getElementById('booking-package');
    const feedback = document.getElementById('booking-feedback');
    const dateInput = document.getElementById('booking-date');
    const openTriggers = document.querySelectorAll('[data-open-booking]');
    const closeTriggers = document.querySelectorAll('[data-close-modal]');

    if (!modal || !form) return;

    // Configurar fecha mínima hoy
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    const openModal = (selectedPackage) => {
        if (packageSelect && selectedPackage) {
            const options = Array.from(packageSelect.options);
            const matchingOption = options.find((opt) =>
                opt.value.toLowerCase().includes(selectedPackage.toLowerCase().slice(0, 8))
            );
            if (matchingOption) {
                packageSelect.value = matchingOption.value;
            }
        }

        if (feedback) {
            feedback.textContent = '';
            feedback.className = 'modal__feedback';
        }

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-locked');
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-locked');
    };

    openTriggers.forEach((btn) => {
        btn.addEventListener('click', (event) => {
            event.preventDefault();
            const pkg = btn.getAttribute('data-package') || '';
            openModal(pkg);
        });
    });

    closeTriggers.forEach((btn) => btn.addEventListener('click', closeModal));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });

    // Validación de formulario de reserva (Preparado para conectar a backend/API)
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!feedback) return;

        const name = form.elements['name']?.value.trim();
        const email = form.elements['email']?.value.trim();
        const phone = form.elements['phone']?.value.trim();
        const date = form.elements['date']?.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || name.length < 3) {
            feedback.textContent = 'Por favor, introduce tu nombre completo.';
            feedback.className = 'modal__feedback is-error';
            return;
        }

        if (!email || !emailRegex.test(email)) {
            feedback.textContent = 'Por favor, introduce un correo electrónico válido.';
            feedback.className = 'modal__feedback is-error';
            return;
        }

        if (!phone || phone.length < 7) {
            feedback.textContent = 'Por favor, introduce un número de teléfono de contacto válido.';
            feedback.className = 'modal__feedback is-error';
            return;
        }

        if (!date) {
            feedback.textContent = 'Por favor, selecciona la fecha estimada para tu sesión.';
            feedback.className = 'modal__feedback is-error';
            return;
        }

        feedback.textContent = '¡Solicitud registrada con éxito! Nuestro equipo se pondrá en contacto contigo en menos de 24 horas.';
        feedback.className = 'modal__feedback is-success';
        form.reset();

        setTimeout(() => {
            closeModal();
        }, 2400);
    });
}

/* ==============================
   7. VALIDACIÓN DEL BOLETÍN EXCLUSIVO (NEWSLETTER)
================================== */
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');

    if (!form || !emailInput || !feedback) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValue || !emailRegex.test(emailValue)) {
            feedback.textContent = 'Por favor, introduce una dirección de correo electrónico válida.';
            feedback.className = 'footer__feedback is-error';
            emailInput.focus();
            return;
        }

        feedback.textContent = '¡Gracias por suscribirte al boletín exclusivo de Lumière Atelier!';
        feedback.className = 'footer__feedback is-success';
        form.reset();
    });
}

/* ==============================
   8. ENLACES LEGALES DEL FOOTER
================================== */
function initLegalLinks() {
    const legalLinks = document.querySelectorAll('[data-legal-modal]');
    const feedback = document.getElementById('newsletter-feedback');

    legalLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const type = link.getAttribute('data-legal-modal');
            if (feedback) {
                feedback.textContent =
                    type === 'terminos'
                        ? 'Términos y Condiciones: Todas las sesiones incluyen contrato de derechos de imagen y entrega digital garantizada.'
                        : 'Política de Privacidad: Tus datos están protegidos conforme al RGPD y solo se emplean para gestionar tu sesión.';
                feedback.className = 'footer__feedback is-success';
            }
        });
    });
}
