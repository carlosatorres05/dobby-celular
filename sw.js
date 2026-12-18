// DOBBY en el celular · tu propia app (0.1.114). Primero internet (así cada versión nueva llega sola);
// sin señal, la última copia. Lo que viene de Google (tus datos) nunca se guarda aquí.
var CACHE = "dobby-0.1.114";
var SHELL = ["./", "index.html", "manifest.webmanifest", "iconos/dobby-180.png", "iconos/dobby-192.png", "iconos/dobby-512.png"];
self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).then(function (response) {
    if (response.ok) { var copy = response.clone(); caches.open(CACHE).then(function (cache) { cache.put(request, copy); }); }
    return response;
  }).catch(function () {
    return caches.match(request).then(function (hit) { return hit || caches.match("index.html"); });
  }));
});
