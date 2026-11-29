// Ancien service worker de la racine : l'application CIVIS est maintenant dans civis/.
// Ce fichier efface l'ancien cache et se retire, pour que la page d'accueil et Enforce s'ouvrent normalement.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('civis-proto')).map(x => caches.delete(x))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => cs.forEach(c => c.navigate(c.url))));
});
