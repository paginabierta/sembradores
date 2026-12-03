/* Guarda la plataforma en el celular para abrirla sin señal. Cambia la versión al publicar cambios. */
const VERSION = 'sembradores-v5';
const ARCHIVOS = [
  './', 'index.html', 'css/estilos.css', 'manifest.json', 'img/icono.svg',
  'js/config.js', 'js/datos.js', 'js/app.js',
  'js/contenido/escuela-de-jesus.js', 'js/contenido/etapa-basica.js', 'js/contenido/biblica.js', 'js/contenido/teologia.js',
  'js/contenido/digital.js', 'js/contenido/catequesis.js', 'js/contenido/liturgia.js',
  'js/contenido/escucha.js', 'js/contenido/familia.js', 'js/contenido/jovenes.js', 'js/contenido/clero.js', 'js/contenido/bautismo.js'
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      if (r.ok) caches.open(VERSION).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
