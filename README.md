# 🏥 Dr. Diego Martínez - Kinesiólogo Profesional

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://TU_USUARIO.github.io/dr-diego-martinez/)
[![PWA](https://img.shields.io/badge/PWA-Ready-blue)](https://web.dev/progressive-web-apps/)
[![Security](https://img.shields.io/badge/Security-Hardened-green)](./security.js)

> Sitio web profesional para servicios de kinesiología y rehabilitación física

## 🌟 Características

- **📱 Progressive Web App (PWA)** - Instalable y funciona offline
- **🔒 Seguridad Avanzada** - Headers CSP y protecciones implementadas
- **⚡ Rendimiento Optimizado** - Service Worker con caché inteligente
- **🎨 Diseño Responsivo** - Bootstrap 5.3 con diseño mobile-first
- **♿ Accesibilidad** - Cumple estándares WCAG
- **🌐 SEO Optimizado** - Meta tags y estructura semántica

## 🚀 Demo en Vivo

Visita el sitio web: **https://TU_USUARIO.github.io/dr-diego-martinez/**

## 📁 Estructura del Proyecto

```
diego/
├── index.html                 # Página principal
├── sobre-mi.html             # Página "Sobre Mí"
├── tratamientos.html         # Página de tratamientos
├── contacto.html             # Página de contacto (con EmailJS)
├── contacto-formspree.html   # Versión alternativa con Formspree
├── style.css                 # Estilos personalizados
├── CONFIGURACION_EMAIL.md    # Guía de configuración de EmailJS
└── README.md                 # Este archivo
```

## ✨ Características Principales

### 🎨 Diseño
- ✅ **Responsivo**: Funciona perfecto en móviles, tablets y desktop
- ✅ **Moderno**: Diseño profesional con gradientes y animaciones
- ✅ **Accesible**: Navegación clara y semántica HTML5
- ✅ **Bootstrap 5.3**: Framework CSS para diseño consistente

### 📧 Sistema de Correos
- ✅ **EmailJS**: Envío gratuito de correos (200/mes)
- ✅ **Formspree**: Alternativa de respaldo disponible
- ✅ **Validación**: Formulario con validación en tiempo real
- ✅ **UX**: Estados de carga y mensajes de confirmación

### 🖼️ Imágenes
- ✅ **Alta calidad**: Imágenes profesionales de Unsplash
- ✅ **Optimizadas**: URLs con parámetros de optimización
- ✅ **Relevantes**: Fotos reales de fisioterapia y consultorios

### 📱 Páginas Incluidas

#### 🏠 Página Principal (index.html)
- Sección héroe con llamada a la acción
- Presentación del profesional
- Tratamientos populares destacados
- Footer con información de contacto

#### 👨‍⚕️ Sobre Mí (sobre-mi.html)
- Biografía detallada del kinesiólogo
- Filosofía de trabajo
- Certificaciones y logros
- Galería del consultorio

#### 🩺 Tratamientos (tratamientos.html)
- 9 tratamientos especializados
- Descripción detallada de cada servicio
- Información del proceso de tratamiento
- Cards responsivas con imágenes

#### 📞 Contacto (contacto.html)
- Formulario completo con validación
- Información de contacto detallada
- Mapa de Google Maps
- Horarios y servicios adicionales

## 🚀 Cómo Usar

### Instalación Rápida
1. Descarga todos los archivos
2. Abre `index.html` en tu navegador
3. ¡Listo! El sitio funciona completamente

### Personalización Básica

#### 📝 Cambiar Información Personal
En todos los archivos HTML, buscar y reemplazar:
- `Dr. Diego Martínez` → Tu nombre
- `contacto@diegomartinez.cl` → Tu email
- `+56 9 1234 5678` → Tu teléfono
- `Av. Principal 123, Centro, Ciudad` → Tu dirección

#### 🎨 Cambiar Colores
En `style.css`, modificar las variables CSS:
```css
:root {
    --primary-color: #0d6efd;    /* Color principal */
    --secondary-color: #6c757d;  /* Color secundario */
    --warning-color: #ffc107;    /* Color de botones de acción */
}
```

#### 🖼️ Cambiar Imágenes
Reemplazar las URLs de Unsplash con tus propias imágenes o buscar nuevas en:
- [Unsplash](https://unsplash.com/s/photos/physiotherapy)
- [Pexels](https://www.pexels.com/search/physiotherapy/)
- [Pixabay](https://pixabay.com/images/search/physiotherapy/)

### Configuración del Sistema de Correos

#### Opción 1: EmailJS (Recomendado)
1. Seguir la guía en `CONFIGURACION_EMAIL.md`
2. Crear cuenta gratuita en [EmailJS](https://www.emailjs.com/)
3. Configurar servicio y plantilla
4. Actualizar las claves en `contacto.html`

#### Opción 2: Formspree (Alternativa)
1. Crear cuenta en [Formspree](https://formspree.io/)
2. Crear un nuevo form
3. Reemplazar `contacto.html` con `contacto-formspree.html`
4. Actualizar `YOUR_FORM_ID` con tu ID de Formspree

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con variables y animaciones
- **Bootstrap 5.3**: Framework responsivo
- **Bootstrap Icons**: Iconografía consistente
- **EmailJS**: Servicio de envío de correos
- **JavaScript**: Interactividad y validación de formularios

## 📊 Características SEO

- ✅ **Meta tags**: Título y descripción optimizados
- ✅ **Estructura semántica**: HTML5 con tags apropiados
- ✅ **Alt text**: Todas las imágenes tienen texto alternativo
- ✅ **URLs amigables**: Navegación clara y estructura lógica
- ✅ **Schema markup**: Preparado para datos estructurados

## 🔧 Personalización Avanzada

### Agregar Más Tratamientos
En `tratamientos.html`, copiar la estructura de una card existente:
```html
<div class="col-lg-6 col-xl-4">
    <div class="card treatment-detail-card h-100">
        <!-- Contenido de la card -->
    </div>
</div>
```

### Agregar Nuevas Páginas
1. Copiar la estructura de cualquier página existente
2. Actualizar el `<title>` y contenido principal
3. Agregar enlace en la navegación de todas las páginas

### Integrar Google Analytics
Agregar antes del `</head>` en todas las páginas:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 🌐 Hosting Recomendado

### Opciones Gratuitas
- **Netlify**: Deploy automático desde GitHub
- **Vercel**: Excelente para sitios estáticos
- **GitHub Pages**: Hosting gratuito con GitHub
- **Firebase Hosting**: Google Cloud gratuito

### Opciones Premium
- **Webflow**: Hosting profesional
- **AWS S3**: Hosting escalable
- **DigitalOcean**: VPS para más control

## 📱 Responsive Breakpoints

```css
/* Mobile: 576px y menor */
/* Tablet: 768px y menor */
/* Desktop: 992px y mayor */
/* Large Desktop: 1200px y mayor */
```

## 🎯 Próximas Mejoras Sugeridas

- [ ] Sistema de citas online
- [ ] Blog de artículos de salud
- [ ] Integración con redes sociales
- [ ] Chat en vivo
- [ ] Sistema de testimonios
- [ ] Galería de antes/después
- [ ] Múltiples idiomas
- [ ] Modo oscuro

## 📞 Soporte

Para dudas sobre la implementación:
1. Revisar `CONFIGURACION_EMAIL.md` para problemas de correos
2. Verificar la consola del navegador para errores de JavaScript
3. Comprobar que todas las URLs de imágenes funcionan
4. Validar HTML en [W3C Validator](https://validator.w3.org/)

## 📄 Licencia

Este proyecto está bajo una licencia de uso libre para fines comerciales y personales. Las imágenes de Unsplash tienen sus propias licencias de uso.

---

**Desarrollado con ❤️ para profesionales de la salud**
