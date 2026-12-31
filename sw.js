// Legt beim ersten Besuch alle Dateien der App ab, damit sie danach ohne Internet läuft. Eine neue Version
// wird im Hintergrund geladen und gilt, sobald die App einmal ganz geschlossen war.
// Stand und Dateiliste setzt web/bau.ts ein.

// Unter einer Adresse wie name.github.io teilen sich alle Seiten die Ablage, darum der eigene Vorsatz.
const VORSATZ = 'kennzeichen-';
const ABLAGE = `${VORSATZ}04b7970af35b`;
const DATEIEN = ["./","./assets/andika-latin-400-normal-Bs46L4ED.woff2","./assets/andika-latin-700-normal-CDCG7he-.woff2","./assets/android-CJvtxk3M.js","./assets/barlow-semi-condensed-latin-700-normal-XJr_vWpf.woff2","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/index-C7pXL3ZT.js","./assets/index-zg3jGJXK.css","./assets/preload-helper-Tajvzt7p.js","./assets/web-BxJEzdkN.js","./assets/web-CE5Tce2H.js","./assets/web-Dq80gX5n.js","./assets/web-u6nmiJpT.js","./icon.svg","./index.html","./lizenzen.txt","./manifest.webmanifest","./symbol-180.png","./symbol-192.png","./symbol-512.png","./symbol-maskable-512.png"];

self.addEventListener('install', (e) => {
  // `reload` umgeht den Zwischenspeicher des Browsers, sonst kämen nach einem Update alte Dateien.
  e.waitUntil(
    caches.open(ABLAGE).then((a) => a.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((namen) =>
      Promise.all(namen.filter((n) => n.startsWith(VORSATZ) && n !== ABLAGE).map((n) => caches.delete(n))),
    ),
  );
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(ABLAGE).then(async (a) => (await a.match(e.request, { ignoreSearch: true })) ?? fetch(e.request)),
  );
});
