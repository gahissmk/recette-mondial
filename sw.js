const CACHE = "recettes-v1";
const FILES = [
  "index.html",
  "recipe.html",
  "style.css",
  "script.js",
  "manifest.json",
  "data/recipes.json"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

