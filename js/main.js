// MIT Interior Design - Main JavaScript
// Optimized for performance and modern user experience

class MITWebsite {
    constructor() {
        this.currentSection = 0;
        this.isScrolling = false;
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.setupLoader();
        this.setupEventListeners();
        this.setupAnimations();
        this.setupParallaxEffects();
        this.setupMouseEffects();
        this.setupScrollAnimations();
        this.loadProjects();
        this.setupMobileMenu();
        this.setupFormHandling();
        this.setupKeyboardNavigation();
        this.setupLazyLoading();
    }

    setupLoader() {
        const loader = document.getElementById('loader');
        const progressBar = document.getElementById('loaderProgress');
        
        if (!loader || !progressBar) return;

        // Simulate loading progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                // Hide loader with animation
                setTimeout(() => {
                    loader.classList.add('hidden');
                    setTimeout(() => {
                        loader.style.display = 'none';
                        this.animateHeroContent();
                    }, 800);
                }, 500);
            }
            progressBar.style.width = progress + '%';
        }, 100);
    }

    animateHeroContent() {
        // Animate hero elements with staggered timing
        const heroElements = document.querySelectorAll('.hero-subtitle, .hero-title, .hero-description, .hero-btn');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.animation = 'none';
                element.offsetHeight; // Trigger reflow
                element.style.animation = `slideInUp 1s ease-out ${index * 0.2}s forwards`;
            }, index * 100);
        });

        // Animate floating cards with 3D effects
        const floatingCards = document.querySelectorAll('.floating-card');
        floatingCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(50px) rotateZ(0deg) rotateX(0deg) rotateY(0deg)';
                card.style.transition = 'all 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = `rotateZ(${-5 + index * 6}deg) rotateX(${10 - index * 9}deg) rotateY(${5 - index * 8}deg)`;
                }, 100);
            }, 1000 + index * 200);
        });
    }

    setupEventListeners() {
        // Scroll events
        window.addEventListener('scroll', this.debounce(this.handleScroll.bind(this), 10));
        
        // Smooth scroll for anchor links
        document.addEventListener('click', this.handleSmoothScroll.bind(this));
        
        // Form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
        }

        // Keyboard navigation
        document.addEventListener('keydown', this.handleKeyboard.bind(this));

        // Mouse movement for parallax effects
        document.addEventListener('mousemove', this.handleMouseMove.bind(this));

        // Window resize
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 100));
    }

    handleScroll() {
        const nav = document.getElementById('nav');
        if (nav) {
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }

        this.updateCurrentSection();
        this.triggerScrollAnimations();
    }

    updateCurrentSection() {
        const sections = ['inicio', 'proyectos', 'servicios', 'contacto'];
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        sections.forEach((sectionId, index) => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                const sectionTop = rect.top + window.scrollY;
                const sectionBottom = sectionTop + rect.height;

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    this.currentSection = index;
                    this.highlightNavigation(index);
                }
            }
        });
    }

    highlightNavigation(activeIndex) {
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach((link, index) => {
            if (index === activeIndex) {
                link.style.color = 'var(--accent-coral)';
                link.style.transform = 'scale(1.1)';
            } else {
                link.style.color = 'var(--charcoal)';
                link.style.transform = 'scale(1)';
            }
        });
    }

    triggerScrollAnimations() {
        const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right, .scale-in');
        
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible && !element.classList.contains('visible')) {
                element.classList.add('visible');
                
                // Add staggered animation for multiple elements
                const siblings = element.parentNode.children;
                Array.from(siblings).forEach((sibling, index) => {
                    if (sibling.classList.contains('fade-in-up') || 
                        sibling.classList.contains('slide-in-left') || 
                        sibling.classList.contains('slide-in-right') || 
                        sibling.classList.contains('scale-in')) {
                        setTimeout(() => {
                            sibling.classList.add('visible');
                        }, index * 150);
                    }
                });
            }
        });
    }

    setupParallaxEffects() {
        // Parallax effect for hero sections
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-left::before, .hero-right::before');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });

        // Parallax for background patterns
        const sections = document.querySelectorAll('.projects, .services, .contact');
        sections.forEach(section => {
            const beforeElement = section.querySelector('::before');
            if (beforeElement) {
                window.addEventListener('scroll', () => {
                    const scrolled = window.pageYOffset;
                    const rect = section.getBoundingClientRect();
                    const speed = 0.3;
                    
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const yPos = -(scrolled * speed);
                        beforeElement.style.transform = `translateY(${yPos}px)`;
                    }
                });
            }
        });
    }

    setupMouseEffects() {
        // Mouse movement effects for interactive elements
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            
            // 3D tilt effect for cards
            const cards = document.querySelectorAll('.project-card, .service-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const rotateX = (this.mouseY - centerY) / 20;
                const rotateY = (this.mouseX - centerX) / 20;
                
                if (card.matches(':hover')) {
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                }
            });

            // Floating cards follow mouse slightly
            const floatingCards = document.querySelectorAll('.floating-card');
            floatingCards.forEach((card, index) => {
                const moveX = (this.mouseX - window.innerWidth / 2) * 0.01 * (index + 1);
                const moveY = (this.mouseY - window.innerHeight / 2) * 0.01 * (index + 1);
                
                card.style.transform += ` translateX(${moveX}px) translateY(${moveY}px)`;
            });
        });
    }

    setupScrollAnimations() {
        // Enhanced scroll animations with 3D effects
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Add random rotation for dynamic effect
                    const randomRotate = Math.random() * 10 - 5;
                    element.style.transform = `rotateZ(${randomRotate}deg)`;
                    
                    // Staggered animation for child elements
                    const children = element.querySelectorAll('.project-card, .service-card');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.style.opacity = '0';
                            child.style.transform = 'translateY(50px) rotateZ(0deg)';
                            child.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                            
                            setTimeout(() => {
                                child.style.opacity = '1';
                                child.style.transform = 'translateY(0) rotateZ(0deg)';
                            }, 100);
                        }, index * 200);
                    });
                }
            });
        }, observerOptions);

        // Observe sections for enhanced animations
        const sections = document.querySelectorAll('.projects, .services, .contact');
        sections.forEach(section => observer.observe(section));
    }

    handleSmoothScroll(e) {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const targetId = e.target.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    }

    loadProjects() {
        fetch('js/projects-data.json')
            .then(response => response.json())
            .then(data => this.renderProjects(data))
            .catch(() => this.loadFallbackProjects());
    }

    loadFallbackProjects() {
        const fallbackData = [
            {
                title: "Casa Moderna en Vitoria",
                description: "Diseño minimalista con espacios abiertos y luz natural abundante.",
                image: "images/project1.jpg",
                category: "Residencial",
                location: "Vitoria-Gasteiz"
            },
            {
                title: "Oficina Corporativa",
                description: "Espacio de trabajo colaborativo con diseño ergonómico y tecnología integrada.",
                image: "images/project2.jpg",
                category: "Comercial",
                location: "Bilbao"
            },
            {
                title: "Loft Contemporáneo",
                description: "Transformación de espacio industrial en vivienda moderna y funcional.",
                image: "images/project3.jpg",
                category: "Residencial",
                location: "San Sebastián"
            }
        ];
        
        this.renderProjects(fallbackData);
    }

    renderProjects(projects) {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;

        grid.innerHTML = '';
        
        projects.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = 'project-card fade-in-up';
            card.style.animationDelay = `${index * 0.2}s`;
            
            card.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-meta">
                        <span class="project-category">${project.category}</span>
                        <span class="project-location">${project.location}</span>
                    </div>
                    <a href="#" class="project-link">Ver Proyecto <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
            
            // Add 3D hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-20px) rotateY(8deg) rotateX(5deg) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) rotateY(0deg) rotateX(0deg) scale(1)';
            });
            
            grid.appendChild(card);
        });
    }

    setupMobileMenu() {
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-toggle';
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        mobileToggle.style.display = 'none';
        
        const nav = document.querySelector('.nav-content');
        if (nav) {
            nav.appendChild(mobileToggle);
            
            mobileToggle.addEventListener('click', () => {
                const navMenu = document.querySelector('.nav-menu');
                navMenu.classList.toggle('active');
                mobileToggle.innerHTML = navMenu.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });
        }

        // Show mobile toggle on small screens
        if (window.innerWidth <= 768) {
            mobileToggle.style.display = 'block';
            document.querySelector('.nav-menu').style.display = 'none';
        }
    }

    setupFormHandling() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
                input.style.transform = 'translateY(-3px) scale(1.02)';
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
                input.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        // Loading state
        submitBtn.textContent = 'Enviando...';
        submitBtn.style.transform = 'scale(0.95)';
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = '¡Enviado!';
            submitBtn.style.background = 'linear-gradient(135deg, var(--accent-teal), var(--accent-lavender))';
            submitBtn.style.transform = 'scale(1.05)';
            
            // Reset form
            setTimeout(() => {
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(135deg, var(--soft-gold), var(--deep-gold))';
                submitBtn.style.transform = 'scale(1)';
            }, 2000);
        }, 1500);
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'PageDown') {
                e.preventDefault();
                this.navigateSections(1);
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
                e.preventDefault();
                this.navigateSections(-1);
            }
        });
    }

    navigateSections(direction) {
        const sections = ['inicio', 'proyectos', 'servicios', 'contacto'];
        const newIndex = Math.max(0, Math.min(sections.length - 1, this.currentSection + direction));
        
        if (newIndex !== this.currentSection) {
            this.currentSection = newIndex;
            const targetSection = document.getElementById(sections[newIndex]);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }

    setupLazyLoading() {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    handleResize() {
        // Adjust animations for mobile
        if (window.innerWidth <= 768) {
            document.documentElement.style.setProperty('--transition-bounce', 'all 0.4s ease');
        } else {
            document.documentElement.style.setProperty('--transition-bounce', 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)');
        }
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MITWebsite();
});

// Add CSS for project modal
const modalCSS = `
    .project-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        opacity: 0;
        visibility: hidden;
        transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .project-modal.active {
        opacity: 1;
        visibility: visible;
    }
    
    .modal-content {
        background: var(--warm-white);
        border-radius: 25px;
        padding: 3rem;
        max-width: 800px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        transform: scale(0.8) rotateY(-15deg);
        transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .project-modal.active .modal-content {
        transform: scale(1) rotateY(0deg);
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: var(--soft-gold);
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        color: var(--warm-white);
        font-size: 1.2rem;
        cursor: pointer;
        transition: var(--transition-bounce);
    }
    
    .modal-close:hover {
        transform: scale(1.1) rotate(90deg);
        background: var(--accent-coral);
    }
`;

// Inject modal CSS
const style = document.createElement('style');
style.textContent = modalCSS;
document.head.appendChild(style);