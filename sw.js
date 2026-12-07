// Day 1 Fitness service worker: lets the installed app open and work offline.
// Bump VERSION whenever you change the site so phones pick up the new files.
// Code (pages, scripts, styles) always comes fresh from the server when online, so a phone
// can never mix old and new files. Photos and icons come from the saved copy for speed.
const VERSION = "day1-v20";

const APP_FILES = [
  "./",
  "index.html",
  "styles.css",
  "script.js",
  "equipment.js",
  "guide.js",
  "howto.js",
  "workout.js",
  "config.js",
  "account.js",
  "body.js",
  "history.js",
  "vendor/supabase.js",
  "photos.js",
  "photos-class.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "images/class/calf-raise.jpg",
  "images/class/hip-abductor.jpg",
  "images/class/pec-deck.jpg",
  "images/class/chest-press.jpg",
  "images/class/cable-row.jpg",
  "images/class/lat-pulldown.jpg",
  "images/class/cable-crossover.jpg",
  "images/class/dip-station.jpg",
  "images/class/smith.jpg",
  "images/class/adjustable-bench.jpg",
  "images/class/flat-bench.jpg",
  "images/adjustable-bench.jpg",
  "images/barbell.jpg",
  "images/cable-crossover.jpg",
  "images/cable-row.jpg",
  "images/calf-raise.jpg",
  "images/chest-press.jpg",
  "images/dip-station.jpg",
  "images/dumbbells.jpg",
  "images/ez-bar.jpg",
  "images/flat-bench.jpg",
  "images/hip-abductor.jpg",
  "images/kettlebell.jpg",
  "images/lat-pulldown.jpg",
  "images/leg-extension.jpg",
  "images/leg-press.jpg",
  "images/pec-deck.jpg",
  "images/plates.jpg",
  "images/power-rack.jpg",
  "images/shoulder-press-machine.jpg",
  "images/smith.jpg",
];

self.addEventListener("install", (event) => {
  // cache: "reload" skips the browser's own short-term cache, so every file saved is the newest one
  event.waitUntil(caches.open(VERSION).then((cache) =>
    cache.addAll(APP_FILES.map((file) => new Request(file, { cache: "reload" })))));
  self.skipWaiting();
});

// Remove caches from older versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isMedia = (url) => /\.(jpg|jpeg|png|svg|webp)$/i.test(url.pathname);

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Only our own files. Other sites (Supabase, the photo AI model) are left alone.
  if (event.request.method !== "GET" || url.origin !== location.origin) return;

  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(event.request, { ignoreSearch: true });

      // Photos and icons: saved copy first (they never change), refreshed in the background
      if (isMedia(url) && cached) {
        fetch(event.request).then((r) => r.ok && cache.put(event.request, r)).catch(() => {});
        return cached;
      }

      // Everything else: newest from the server; the saved copy only when offline
      try {
        const response = await fetch(event.request, { cache: "no-cache" });
        if (response.ok) cache.put(event.request, response.clone());
        return response;
      } catch (e) {
        return cached || (event.request.mode === "navigate" ? cache.match("index.html") : Response.error());
      }
    })
  );
});
