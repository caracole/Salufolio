/* ══════════════════════════════════════════════════════════════════════
   Versión 2026.12.11-13:22:17
   SW.JS — le service-worker du Protocolo móvil
   (P-H + Claude, 08/09/2026)

   PROBLÈME QUE MATTIEU A REMONTÉ : la première fois tout va bien — on se
   connecte, on installe l'icône. Les fois suivantes, sans internet, rien
   ne marche.

   La cause : le Protocolo n'avait AUCUN service-worker. Le navigateur
   proposait de l'installer (le manifeste est dans le HTML), mais sans
   cache il redemandait tout au réseau à chaque ouverture.

   Ce fichier garde le Protocolo au premier chargement et le sert ensuite
   depuis le cache. Après ça, l'icône marche dans le train, à la campagne,
   partout — ce qui est le propre d'un carnet de soins.

   11/12/2026 (P-H : « il est long à démarrer ») — LA COPIE D'ABORD.
   Avant, c'était « le réseau d'abord » : chaque ouverture attendait
   internet pour ~700 Ko avant d'afficher quoi que ce soit. Désormais :
   · le carnet s'ouvre IMMÉDIATEMENT depuis sa copie locale ;
   · en même temps, s'il y a du réseau, la version fraîche se télécharge
     EN SILENCE et remplace la copie — elle servira à l'ouverture
     suivante (la nouveauté arrive donc avec un train de retard) ;
   · sans réseau, rien ne change : la copie sert, comme toujours.
   Un carnet de chevet s'ouvre d'abord ; internet attend son tour.

   POUR METTRE À JOUR : changez le numéro de VERSION ci-dessous. Les
   anciens caches sont effacés et le Protocolo se recharge.
   ══════════════════════════════════════════════════════════════════════ */

/* 14/10 (P-H) — la aplicación es protocolo.html ; index.html no es más que la
   puerta corta. El PDF ya no se guarda : la aplicación no lo llama, y pesa
   2,3 Mo. Un número NUEVO borra la memoria vieja de los teléfonos. */
const VERSION = 'protocolo-2026.12.11.1322';
const GUARDAR = [
  './',
  './index.html',
  './protocolo.html',
  './demo.json',
  /* 19/11 (P-H, punto 36) : el manifiesto y sus iconos, para instalar la aplicación */
  './manifest.webmanifest',
  './icono-192.png',
  './icono-512.png',
  './icono-512-mascara.png'
];

/* ── à l'installation : on met le Protocolo en cache ── */
self.addEventListener('install', function(ev){
  ev.waitUntil(
    caches.open(VERSION)
      .then(function(c){ return c.addAll(GUARDAR); })
      /* si un fichier manque, on garde au moins le programme */
      .catch(function(){ return caches.open(VERSION).then(function(c){
        return c.addAll(['./index.html', './protocolo.html']); }); })
      .then(function(){ return self.skipWaiting(); })
  );
});

/* ── à l'activation : on efface les vieux caches ── */
self.addEventListener('activate', function(ev){
  ev.waitUntil(
    caches.keys().then(function(nombres){
      return Promise.all(nombres.filter(function(n){ return n !== VERSION; })
                                .map(function(n){ return caches.delete(n); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

/* ── à chaque demande : LA COPIE D'ABORD, le réseau en silence ──
   On répond tout de suite avec ce qu'on garde ; pendant ce temps, la
   version fraîche se télécharge et prend la place pour la prochaine
   fois. Une page qu'on n'a pas encore vient du réseau comme avant. */
self.addEventListener('fetch', function(ev){
  if(ev.request.method !== 'GET') return;

  /* le rafraîchissement silencieux : il va au bout même une fois la
     réponse déjà rendue (waitUntil le protège), et ne se plaint jamais */
  var fresco = fetch(ev.request)
    .then(function(r){
      if(r && r.status === 200 && r.type === 'basic'){
        var copia = r.clone();
        caches.open(VERSION).then(function(c){ c.put(ev.request, copia); });
      }
      return r;
    })
    .catch(function(){ return null; });
  ev.waitUntil(fresco.then(function(){}, function(){}));

  ev.respondWith(
    caches.match(ev.request).then(function(guardado){
      /* on a la copie : on la sert SANS attendre personne */
      if(guardado) return guardado;
      /* on ne l'a pas : le réseau décide, comme avant */
      return fresco.then(function(r){
        if(r) return r;
        /* ni copie ni réseau : on rend le Protocolo lui-même */
        if(ev.request.mode === 'navigate') return caches.match('./protocolo.html');
      });
    })
  );
});
