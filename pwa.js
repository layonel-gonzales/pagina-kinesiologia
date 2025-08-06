// PWA y UX enhancements
class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.init();
    }

    init() {
        this.registerServiceWorker();
        this.setupInstallPrompt();
        this.setupBackToTop();
        this.setupSmoothScrolling();
        this.setupLazyLoading();
        this.setupAnimations();
        this.setupUpdateNotification();
    }

    // Registrar Service Worker
    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('Service Worker registrado exitosamente:', registration);
                
                // Escuchar actualizaciones del service worker
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.showUpdateNotification();
                        }
                    });
                });
            } catch (error) {
                console.error('Error al registrar Service Worker:', error);
            }
        }
    }

    // Setup para prompt de instalación PWA
    setupInstallPrompt() {
        // Verificar si los elementos existen antes de usarlos
        const installModalElement = document.getElementById('installModal');
        const installButtonElement = document.getElementById('installButton');
        
        if (!installModalElement || !installButtonElement) {
            console.log('Modal de instalación no encontrado en esta página');
            return;
        }
        
        const installModal = new bootstrap.Modal(installModalElement);
        const installButton = installButtonElement;

        // Capturar el evento beforeinstallprompt
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            
            // Mostrar modal después de 10 segundos si no está instalado
            setTimeout(() => {
                if (!this.isInstalled()) {
                    installModal.show();
                }
            }, 10000);
        });

        // Manejar click del botón instalar
        installButton.addEventListener('click', async () => {
            if (!this.deferredPrompt) return;

            this.deferredPrompt.prompt();
            const { outcome } = await this.deferredPrompt.userChoice;
            
            if (outcome === 'accepted') {
                console.log('Usuario aceptó la instalación');
            } else {
                console.log('Usuario rechazó la instalación');
            }
            
            this.deferredPrompt = null;
            installModal.hide();
        });

        // Detectar cuando la app se instala
        window.addEventListener('appinstalled', () => {
            console.log('PWA instalada exitosamente');
            this.deferredPrompt = null;
            installModal.hide();
        });
    }

    // Verificar si la app está instalada
    isInstalled() {
        return window.matchMedia('(display-mode: standalone)').matches ||
               window.navigator.standalone === true;
    }

    // Botón "Volver Arriba"
    setupBackToTop() {
        const backToTopButton = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scrolling para enlaces internos
    setupSmoothScrolling() {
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
    }

    // Lazy loading para imágenes
    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // Animaciones de entrada
    setupAnimations() {
        if ('IntersectionObserver' in window) {
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, {
                threshold: 0.1
            });

            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                animationObserver.observe(el);
            });
        }
    }

    // Notificación de actualización
    showUpdateNotification() {
        const updateToast = new bootstrap.Toast(document.getElementById('updateToast'));
        updateToast.show();
        
        document.getElementById('refreshButton').addEventListener('click', () => {
            window.location.reload();
        });
    }

    setupUpdateNotification() {
        // Escuchar mensajes del service worker
        navigator.serviceWorker.addEventListener('message', event => {
            if (event.data && event.data.type === 'UPDATE_AVAILABLE') {
                this.showUpdateNotification();
            }
        });
    }
}

// Utilidades adicionales de UX
class UXEnhancements {
    constructor() {
        this.init();
    }

    init() {
        this.setupFormValidation();
        this.setupTooltips();
        this.setupPreloader();
        this.setupKeyboardNavigation();
        this.setupReducedMotion();
    }

    // Validación visual mejorada para formularios
    setupFormValidation() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                if (!form.checkValidity()) {
                    e.preventDefault();
                    e.stopPropagation();
                }
                form.classList.add('was-validated');
            });

            // Validación en tiempo real
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    if (input.value && input.checkValidity()) {
                        input.classList.add('is-valid');
                        input.classList.remove('is-invalid');
                    } else if (input.value) {
                        input.classList.add('is-invalid');
                        input.classList.remove('is-valid');
                    }
                });
            });
        });
    }

    // Tooltips de Bootstrap
    setupTooltips() {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // Preloader simple
    setupPreloader() {
        window.addEventListener('load', () => {
            const preloader = document.querySelector('.preloader');
            if (preloader) {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.remove();
                }, 300);
            }
        });
    }

    // Navegación por teclado mejorada
    setupKeyboardNavigation() {
        // Escape para cerrar modales
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openModal = document.querySelector('.modal.show');
                if (openModal) {
                    const modal = bootstrap.Modal.getInstance(openModal);
                    modal.hide();
                }
            }
        });

        // Focus visible solo para navegación por teclado
        document.addEventListener('mousedown', () => {
            document.body.classList.add('using-mouse');
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.remove('using-mouse');
            }
        });
    }

    // Respetar preferencias de movimiento reducido
    setupReducedMotion() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01ms');
            document.documentElement.style.setProperty('--transition-duration', '0.01ms');
        }
    }
}

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        this.measurePageLoad();
        this.setupNavigationTiming();
    }

    measurePageLoad() {
        window.addEventListener('load', () => {
            if ('performance' in window) {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData && perfData.loadEventEnd > 0 && perfData.navigationStart > 0) {
                    const loadTime = perfData.loadEventEnd - perfData.navigationStart;
                    if (loadTime > 0) {
                        console.log('Tiempo de carga de página:', loadTime + 'ms');
                    }
                }
            }
        });
    }

    setupNavigationTiming() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    console.log('Navegación:', entry.name, entry.duration + 'ms');
                }
            });
            observer.observe({ entryTypes: ['navigation'] });
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new PWAManager();
    new UXEnhancements();
    new PerformanceMonitor();
});

// Manejar cambios de estado de red
window.addEventListener('online', () => {
    console.log('Conexión restaurada');
    // Aquí podrías mostrar un toast de "Conexión restaurada"
});

window.addEventListener('offline', () => {
    console.log('Sin conexión - Modo offline activado');
    // Aquí podrías mostrar un toast de "Modo offline"
});
