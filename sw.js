// Service Worker para funcionalidad PWA
const CACHE_NAME = 'dr-martinez-v1.4.0';
const VERSION = '1.4.0';

// Detectar si estamos en GitHub Pages
const isGitHubPages = location.hostname.includes('github.io');
const basePath = isGitHubPages ? '/dr-diego-martinez' : '';

const CACHE_URLS = [
    basePath + '/',
    basePath + '/index.html',
    basePath + '/sobre-mi.html',
    basePath + '/tratamientos.html',
    basePath + '/contacto.html',
    basePath + '/politica-privacidad.html',
    basePath + '/style.css',
    basePath + '/ux-enhancements.css',
    basePath + '/security.js',
    basePath + '/pwa.js',
    basePath + '/favicon.svg',
    basePath + '/assets/css/bootstrap.min.css',
    basePath + '/assets/css/bootstrap-icons.css',
    basePath + '/assets/js/bootstrap.bundle.min.js',
    basePath + '/assets/fonts/fonts.css',
    basePath + '/manifest.json'
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
    console.log('Service Worker: Instalando versión', VERSION);
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Service Worker: Cachéando archivos');
                return cache.addAll(CACHE_URLS).catch((error) => {
                    console.error('Service Worker: Error cachéando archivos:', error);
                    // Intentar cachear archivos uno por uno para identificar cuál falla
                    return Promise.allSettled(
                        CACHE_URLS.map(url => 
                            cache.add(url).catch(err => {
                                console.error(`Service Worker: Error cachéando ${url}:`, err);
                                return Promise.reject(err);
                            })
                        )
                    );
                });
            })
            .then(() => {
                console.log('Service Worker: Instalación completa');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('Service Worker: Error durante la instalación', error);
            })
    );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Activando...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: Eliminando caché antiguo', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('Service Worker: Activación completa');
            return self.clients.claim();
        })
    );
});

// Interceptar requests (estrategia Cache First para recursos estáticos)
self.addEventListener('fetch', (event) => {
    // Solo cachear requests GET
    if (event.request.method !== 'GET') return;
    
    // Ignorar requests externos (como Google Fonts, Unsplash, etc.)
    if (!event.request.url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                // Si está en caché, devolverlo
                if (cachedResponse) {
                    console.log('Service Worker: Sirviendo desde caché', event.request.url);
                    return cachedResponse;
                }
                
                // Si no está en caché, hacer fetch y cachear
                return fetch(event.request)
                    .then((response) => {
                        // Verificar que es una respuesta válida
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Clonar la respuesta
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        console.log('Service Worker: Cachéando nuevo recurso', event.request.url);
                        return response;
                    })
                    .catch(() => {
                        // Si falla el fetch y no está en caché, mostrar página offline
                        if (event.request.destination === 'document') {
                            return caches.match('/index.html');
                        }
                    });
            })
    );
});

// Manejar notificaciones push (para futuras implementaciones)
self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : 'Nueva notificación',
        icon: '/assets/images/icon-192.png',
        badge: '/assets/images/icon-72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        }
    };
    
    event.waitUntil(
        self.registration.showNotification('Dr. Diego Martínez', options)
    );
});

// Manejar clicks en notificaciones
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    
    event.waitUntil(
        clients.openWindow('/')
    );
});
