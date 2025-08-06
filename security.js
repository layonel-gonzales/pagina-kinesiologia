/**
 * FUNCIONES DE SEGURIDAD PARA EL SITIO WEB
 * 
 * Este archivo contiene funciones para proteger datos sensibles
 * y mejorar la seguridad del sitio web del kinesiólogo.
 */

// Función para ofuscar email y prevenir scraping automático
function protectEmail() {
    // Partes del email separadas para dificultar scraping
    const emailParts = {
        user: 'contacto',
        domain: 'diegomartinez', 
        tld: 'cl'
    };
    
    // Construir email de forma segura
    const email = emailParts.user + '@' + emailParts.domain + '.' + emailParts.tld;
    
    // Buscar todos los elementos con la clase email-protected
    const emailElements = document.querySelectorAll('.email-protected');
    
    emailElements.forEach(element => {
        if (element.tagName.toLowerCase() === 'a') {
            element.href = 'mailto:' + email;
            element.textContent = email;
        } else {
            element.textContent = email;
        }
    });
}

// Función para detectar intentos de scraping automático
function detectScraping() {
    let rapidClicks = 0;
    let lastClickTime = 0;
    
    document.addEventListener('click', function() {
        const currentTime = Date.now();
        
        if (currentTime - lastClickTime < 100) { // Menos de 100ms entre clicks
            rapidClicks++;
            if (rapidClicks > 10) {
                console.warn('Possible automated scraping detected');
                // Opcional: Bloquear temporalmente o registrar evento
            }
        } else {
            rapidClicks = 0;
        }
        
        lastClickTime = currentTime;
    });
}

// Función para validar formularios contra ataques comunes
function validateSecureForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        const value = input.value;
        
        // Detectar intentos de XSS
        const xssPatterns = [
            /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
            /javascript:/i,
            /on\w+\s*=/i,
            /<iframe/i,
            /<object/i,
            /<embed/i
        ];
        
        const hasXSS = xssPatterns.some(pattern => pattern.test(value));
        
        if (hasXSS) {
            console.warn('Possible XSS attempt detected in form');
            input.value = ''; // Limpiar campo
            input.classList.add('is-invalid');
            isValid = false;
        }
        
        // Detectar intentos de SQL injection (aunque no aplique directamente)
        const sqlPatterns = [
            /(\bselect\b|\binsert\b|\bupdate\b|\bdelete\b|\bdrop\b|\bunion\b)/i,
            /('|\"|;|--|\/\*|\*\/)/g
        ];
        
        const hasSQL = sqlPatterns.some(pattern => pattern.test(value));
        
        if (hasSQL && input.type !== 'email') { // Permitir algunos caracteres en emails
            console.warn('Possible SQL injection attempt detected');
            isValid = false;
        }
    });
    
    return isValid;
}

// Función para limitar rate de envío de formularios
function createRateLimit(maxAttempts = 3, timeWindow = 300000) { // 5 minutos
    let attempts = 0;
    let lastAttempt = 0;
    
    return function() {
        const now = Date.now();
        
        if (now - lastAttempt > timeWindow) {
            attempts = 0; // Reset contador si ha pasado el tiempo
        }
        
        if (attempts >= maxAttempts) {
            const timeLeft = Math.ceil((timeWindow - (now - lastAttempt)) / 1000 / 60);
            throw new Error(`Demasiados intentos. Intenta nuevamente en ${timeLeft} minutos.`);
        }
        
        attempts++;
        lastAttempt = now;
        return true;
    };
}

// Crear instancia del rate limiter para formularios
const formRateLimit = createRateLimit(3, 300000); // 3 intentos cada 5 minutos

// Función para sanitizar entrada de usuario
function sanitizeInput(input) {
    return input
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
}

// Función para detectar bots mediante análisis de comportamiento
function createBotDetection() {
    let mouseMovements = 0;
    let keyboardEvents = 0;
    let touchEvents = 0;
    let formFillTime = 0;
    let formStartTime = 0;
    
    // Detectar movimientos de ratón
    document.addEventListener('mousemove', () => mouseMovements++);
    
    // Detectar eventos de teclado
    document.addEventListener('keydown', () => keyboardEvents++);
    
    // Detectar eventos táctiles
    document.addEventListener('touchstart', () => touchEvents++);
    
    // Detectar inicio de llenado de formulario
    document.addEventListener('focus', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            if (formStartTime === 0) {
                formStartTime = Date.now();
            }
        }
    });
    
    return {
        isLikelyBot: function() {
            formFillTime = Date.now() - formStartTime;
            
            // Criterios para detectar bots
            const criteria = {
                noMouseMovement: mouseMovements < 5,
                noKeyboard: keyboardEvents < 10,
                tooFast: formFillTime < 2000 && formFillTime > 0, // Menos de 2 segundos
                noInteraction: mouseMovements === 0 && keyboardEvents === 0 && touchEvents === 0
            };
            
            const botScore = Object.values(criteria).filter(Boolean).length;
            
            return {
                isBot: botScore >= 2,
                score: botScore,
                details: criteria
            };
        }
    };
}

// Función para configurar CSRF protection básico
function createCSRFToken() {
    const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
    sessionStorage.setItem('csrfToken', token);
    return token;
}

function validateCSRFToken(token) {
    const storedToken = sessionStorage.getItem('csrfToken');
    return token === storedToken;
}

// Inicializar funciones de seguridad cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    protectEmail();
    detectScraping();
    
    // Crear instancia de detección de bots
    const botDetector = createBotDetection();
    
    // Agregar validación adicional a formularios existentes
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            try {
                // Verificar rate limit
                formRateLimit();
                
                // Verificar si es un bot
                const botCheck = botDetector.isLikelyBot();
                if (botCheck.isBot) {
                    console.warn('Possible bot detected:', botCheck.details);
                    e.preventDefault();
                    alert('Error de validación. Si eres humano, intenta llenar el formulario más despacio.');
                    return false;
                }
                
                // Validar contra ataques
                if (!validateSecureForm(form)) {
                    e.preventDefault();
                    alert('Se detectó contenido no válido en el formulario.');
                    return false;
                }
                
            } catch (error) {
                e.preventDefault();
                alert(error.message);
                return false;
            }
        });
    });
    
    console.log('✅ Sistema de seguridad web activado');
});

// Función para registrar eventos de seguridad (opcional)
function logSecurityEvent(type, details) {
    const event = {
        type: type,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
        details: details
    };
    
    // En producción, podrías enviar esto a un servicio de logging
    console.log('Security Event:', event);
    
    // Opcional: Almacenar en localStorage para debugging
    const logs = JSON.parse(localStorage.getItem('securityLogs') || '[]');
    logs.push(event);
    
    // Mantener solo los últimos 50 eventos
    if (logs.length > 50) {
        logs.splice(0, logs.length - 50);
    }
    
    localStorage.setItem('securityLogs', JSON.stringify(logs));
}
