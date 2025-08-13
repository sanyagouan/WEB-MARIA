// MIT Interior Design - Main JavaScript
// Optimized for performance and modern user experience

class MITWebsite {
    constructor() {
        this.isLoading = true;
        this.currentSection = 0;
        this.projects = [];
        this.init();
    }

    init() {
        this.setupLoader();
        this.setupEventListeners();
        this.loadProjects();
        this.setupAnimations();
        this.setupSmoothScrolling();
        this.setupFormHandling();
        this.setupMobileMenu();
        this.setupIntersectionObserver();
    }

    // Loader setup with progress simulation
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
                        this.isLoading = false;
                        this.animateHeroContent();
                    }, 500);
                }, 300);
            }
            progressBar.style.width = `${progress}%`;
        }, 100);

        // Fallback: hide loader after 3 seconds
        setTimeout(() => {
            if (this.isLoading) {
                loader.classList.add('hidden');
                setTimeout(() => {
                    loader.style.display = 'none';
                    this.isLoading = false;
                    this.animateHeroContent();
                }, 500);
            }
        }, 3000);
    }

    // Animate hero content elements
    animateHeroContent() {
        const elements = [
            '.hero-subtitle',
            '.hero-title',
            '.hero-description',
            '.btn'
        ];

        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Navbar scroll effect
        window.addEventListener('scroll', this.handleScroll.bind(this));
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', this.handleSmoothScroll.bind(this));
        });

        // Form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
        }

        // Keyboard navigation
        document.addEventListener('keydown', this.handleKeyboard.bind(this));
    }

    // Handle scroll events
    handleScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Update current section for navigation highlighting
        this.updateCurrentSection();
    }

    // Update current section for navigation
    updateCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-menu a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Smooth scrolling implementation
    handleSmoothScroll(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Load projects dynamically
    async loadProjects() {
        try {
            // Load projects data from JSON file
            const response = await fetch('js/projects-data.json');
            this.projects = await response.json();
            this.renderProjects();
        } catch (error) {
            console.warn('Could not load projects data, using fallback:', error);
            this.loadFallbackProjects();
        }
    }

    // Fallback projects data
    loadFallbackProjects() {
        this.projects = [
            {
                id: 'merendero-lapuebla',
                title: 'Merendero en Lapuebla',
                description: 'Reforma integral de un merendero creando un espacio social acogedor y funcional.',
                image: 'images/optimized/MERENDERO-LAPUEBLA-images-2-optimized.jpg',
                category: 'Espacios Sociales',
                location: 'Lapuebla de Labarca, Álava'
            },
            {
                id: 'txoko-kripan',
                title: 'Txoko en Kripan',
                description: 'Transformación integral de un txoko tradicional combinando funcionalidad y estética moderna.',
                image: 'images/placeholder-project.jpg',
                category: 'Espacios Sociales',
                location: 'Kripan, Álava'
            },
            {
                id: 'apartamentos-labastida',
                title: 'Apartamentos en Labastida',
                description: 'Renovación integral de apartamentos vacacionales con diseño contemporáneo.',
                image: 'images/placeholder-project.jpg',
                category: 'Residencial',
                location: 'Labastida, Álava'
            }
        ];
        this.renderProjects();
    }

    // Render projects in the grid
    renderProjects() {
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = this.projects.map(project => `
            <div class="project-card" data-category="${project.category.toLowerCase()}">
                <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-meta">
                        <span class="project-category">${project.category}</span>
                        <span class="project-location">${project.location}</span>
                    </div>
                    <a href="#" class="project-link" onclick="mitWebsite.openProjectModal('${project.id}')">
                        Ver Proyecto <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `).join('');

        // Add animation classes
        setTimeout(() => {
            const projectCards = projectsGrid.querySelectorAll('.project-card');
            projectCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }

    // Open project modal
    openProjectModal(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        // Create modal HTML
        const modalHTML = `
            <div class="project-modal" id="projectModal">
                <div class="modal-overlay"></div>
                <div class="modal-content">
                    <button class="modal-close" onclick="mitWebsite.closeProjectModal()">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="modal-header">
                        <h2>${project.title}</h2>
                        <p class="project-location">${project.location}</p>
                    </div>
                    <div class="modal-body">
                        <img src="${project.image}" alt="${project.title}" class="modal-image">
                        <div class="project-details">
                            <p>${project.description}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Show modal with animation
        setTimeout(() => {
            const modal = document.getElementById('projectModal');
            modal.classList.add('active');
        }, 10);

        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    // Close project modal
    closeProjectModal() {
        const modal = document.getElementById('projectModal');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }

    // Setup animations
    setupAnimations() {
        // Add animation classes to elements when they come into view
        const animatedElements = document.querySelectorAll('.service-card, .project-card, .section-header');
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
        });
    }

    // Setup intersection observer for animations
    setupIntersectionObserver() {
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements for animation
        document.querySelectorAll('.service-card, .project-card, .section-header').forEach(el => {
            observer.observe(el);
        });
    }

    // Setup smooth scrolling
    setupSmoothScrolling() {
        // Add smooth scrolling behavior
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    // Setup form handling
    setupFormHandling() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        // Add form validation
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', this.validateField.bind(this));
            input.addEventListener('input', this.clearFieldError.bind(this));
        });
    }

    // Validate form field
    validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error
        this.clearFieldError(e);

        // Validation rules
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Este campo es obligatorio';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Por favor, introduce un email válido';
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    // Show field error
    showFieldError(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 0.875rem; margin-top: 0.25rem;';
        
        field.parentNode.appendChild(errorDiv);
        field.classList.add('error');
    }

    // Clear field error
    clearFieldError(e) {
        const field = e.target;
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
        field.classList.remove('error');
    }

    // Handle form submission
    async handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        // Validate all fields
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField({ target: input })) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Show loading state
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        try {
            // Simulate form submission (replace with actual endpoint)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success message
            this.showFormMessage('¡Mensaje enviado con éxito! Te responderemos pronto.', 'success');
            form.reset();
            
        } catch (error) {
            this.showFormMessage('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.', 'error');
        } finally {
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    }

    // Show form message
    showFormMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            padding: 1rem;
            margin: 1rem 0;
            border-radius: 8px;
            text-align: center;
            font-weight: 500;
            ${type === 'success' ? 'background: #d4edda; color: #155724; border: 1px solid #c3e6cb;' : 'background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;'}
        `;

        const form = document.getElementById('contactForm');
        form.appendChild(messageDiv);

        // Remove message after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }

    // Setup mobile menu
    setupMobileMenu() {
        // Add mobile menu toggle button
        const navbar = document.querySelector('.navbar-container');
        if (navbar) {
            const mobileToggle = document.createElement('button');
            mobileToggle.className = 'mobile-menu-toggle';
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            mobileToggle.addEventListener('click', this.toggleMobileMenu.bind(this));
            
            navbar.appendChild(mobileToggle);
        }
    }

    // Toggle mobile menu
    toggleMobileMenu() {
        const menu = document.querySelector('.navbar-menu');
        const toggle = document.querySelector('.mobile-menu-toggle i');
        
        if (menu.classList.contains('active')) {
            menu.classList.remove('active');
            toggle.className = 'fas fa-bars';
        } else {
            menu.classList.add('active');
            toggle.className = 'fas fa-times';
        }
    }

    // Handle keyboard navigation
    handleKeyboard(e) {
        // Close modal with Escape key
        if (e.key === 'Escape') {
            this.closeProjectModal();
        }

        // Navigate sections with arrow keys
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            this.navigateSections(e.key === 'ArrowDown' ? 1 : -1);
        }
    }

    // Navigate between sections
    navigateSections(direction) {
        const sections = document.querySelectorAll('section[id]');
        const currentIndex = this.currentSection;
        
        let newIndex = currentIndex + direction;
        if (newIndex < 0) newIndex = sections.length - 1;
        if (newIndex >= sections.length) newIndex = 0;
        
        this.currentSection = newIndex;
        const targetSection = sections[newIndex];
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Performance optimization: Debounce scroll events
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

    // Lazy load images
    setupLazyLoading() {
        if (!('IntersectionObserver' in window)) return;

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.mitWebsite = new MITWebsite();
});

// Performance optimization: Preload critical resources
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    });
}

// Add CSS for project modal
const modalStyles = `
<style>
.project-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.project-modal.active {
    opacity: 1;
    visibility: visible;
}

.modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(10px);
}

.modal-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    background: white;
    border-radius: 20px;
    padding: 2rem;
    max-width: 90vw;
    max-height: 90vh;
    overflow-y: auto;
    transition: transform 0.3s ease;
}

.project-modal.active .modal-content {
    transform: translate(-50%, -50%) scale(1);
}

.modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: var(--text);
    transition: color 0.3s ease;
}

.modal-close:hover {
    color: var(--accent);
}

.modal-header {
    margin-bottom: 1.5rem;
    text-align: center;
}

.modal-header h2 {
    color: var(--primary);
    margin-bottom: 0.5rem;
}

.project-location {
    color: var(--accent);
    font-size: 0.9rem;
}

.modal-image {
    width: 100%;
    height: auto;
    border-radius: 10px;
    margin-bottom: 1.5rem;
}

.project-details p {
    line-height: 1.6;
    color: var(--text-light);
}

@media (max-width: 768px) {
    .modal-content {
        padding: 1rem;
        margin: 1rem;
        max-width: calc(100vw - 2rem);
        max-height: calc(100vh - 2rem);
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', modalStyles);