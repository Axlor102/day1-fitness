// Day 1 Fitness service worker: lets the installed app open and work offline.
// Bump VERSION whenever you change the site so phones pick up the new files.
const VERSION = "day1-v7";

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
  "history.js",
  "vendor/supabase.js",
  "photos.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "images/ab-crunch.jpg",
  "images/ab-roller.jpg",
  "images/adj-dumbbells.jpg",
  "images/adjustable-bench.jpg",
  "images/agility-ladder.jpg",
  "images/air-bike.jpg",
  "images/ankle-weights.jpg",
  "images/back-extension.jpg",
  "images/balance-board.jpg",
  "images/bands.jpg",
  "images/barbell.jpg",
  "images/battle-ropes.jpg",
  "images/bicep-curl-machine.jpg",
  "images/bodyweight.jpg",
  "images/bumper-plates.jpg",
  "images/cable-crossover.jpg",
  "images/cable-row.jpg",
  "images/calf-raise.jpg",
  "images/chest-press.jpg",
  "images/climbing-rope.jpg",
  "images/clubbell.jpg",
  "images/cones.jpg",
  "images/decline-bench.jpg",
  "images/dip-station.jpg",
  "images/dumbbells.jpg",
  "images/elliptical.jpg",
  "images/exercise-bike.jpg",
  "images/ez-bar.jpg",
  "images/flat-bench.jpg",
  "images/foam-roller.jpg",
  "images/functional-trainer.jpg",
  "images/ghd.jpg",
  "images/grip.jpg",
  "images/hack-squat.jpg",
  "images/hip-abductor.jpg",
  "images/jump-rope.jpg",
  "images/kettlebell.jpg",
  "images/landmine.jpg",
  "images/lat-pulldown.jpg",
  "images/leg-curl.jpg",
  "images/leg-extension.jpg",
  "images/leg-press.jpg",
  "images/lifting-belt.jpg",
  "images/massage-gun.jpg",
  "images/mat.jpg",
  "images/medicine-ball.jpg",
  "images/parallettes.jpg",
  "images/pec-deck.jpg",
  "images/plate-tree.jpg",
  "images/plates.jpg",
  "images/power-rack.jpg",
  "images/preacher.jpg",
  "images/pullup-bar.jpg",
  "images/punching-bag.jpg",
  "images/pushup-handles.jpg",
  "images/rings.jpg",
  "images/rower.jpg",
  "images/sandbag.jpg",
  "images/shoulder-press-machine.jpg",
  "images/ski-erg.jpg",
  "images/smith.jpg",
  "images/spin-bike.jpg",
  "images/stability-ball.jpg",
  "images/step.jpg",
  "images/t-bar-row.jpg",
  "images/trap-bar.jpg",
  "images/treadmill.jpg",
  "images/tricep-machine.jpg",
  "images/trx.jpg",
  "images/weight-vest.jpg",
  "images/yoga-blocks.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(APP_FILES)));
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

// Our own files: show the saved copy right away, and refresh it in the background.
// Other sites (like the photo AI model) are left alone.
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin) return;

  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(event.request, { ignoreSearch: true });
      const fresh = fetch(event.request)
        .then((response) => {
          if (response.ok) cache.put(event.request, response.clone());
          return response;
        })
        .catch(() => cached || (event.request.mode === "navigate" ? cache.match("index.html") : undefined));
      return cached || fresh;
    })
  );
});
