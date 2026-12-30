// Zapisuje całą grę w telefonie, żeby działała bez internetu
const SCOPE = registration.scope, CACHE = 'korona-heksow-v41-1868b81a ' + SCOPE;
const FILES = ["./", "a/03937477e8.webp", "a/047186c8b1.webp", "a/05af486b5d.webp", "a/0a269b4ba8.webp", "a/0ad2584612.webp", "a/0b3646eaef.webp", "a/0d261d633c.webp", "a/0f6462abd4.webp", "a/163b2522a0.webp", "a/1c96ce9806.webp", "a/22a59c6bde.webp", "a/25343562c3.webp", "a/2834d32dbd.webp", "a/29d985a0d6.webp", "a/2c3fcad828.webp", "a/2d055d5dfe.webp", "a/2eeef21af7.webp", "a/357eb862b4.webp", "a/3632cc7df3.webp", "a/370b8f432d.webp", "a/386d77cfc6.webp", "a/44d7bbb1af.webp", "a/464d26413d.mp3", "a/46d4b01bce.webp", "a/4716b3313d.webp", "a/5430e83054.webp", "a/5fc8a21bb4.webp", "a/61e8ec34f7.webp", "a/66a4123d72.webp", "a/690d14a42e.webp", "a/73656a20d6.webp", "a/742aa33702.webp", "a/7520de069a.webp", "a/780a3a2bdd.webp", "a/78d19f1fa1.webp", "a/7b37fc6d9b.webp", "a/7e70049a33.webp", "a/82a08ab90e.mp3", "a/85774f4d1c.webp", "a/8a02e34c82.webp", "a/8b0c1da91f.webp", "a/8b882bfb59.webp", "a/91ca9bd24d.webp", "a/91ff8566c2.webp", "a/94f31c267f.webp", "a/9aec3ecfad.webp", "a/9bafffa51b.mp3", "a/9fb3fd6965.webp", "a/a1994370cf.webp", "a/a7006e4523.webp", "a/ae0fbf3561.webp", "a/b27594a68b.webp", "a/b3b5ead003.webp", "a/b4139192ac.webp", "a/b58c4373ac.webp", "a/b6624d6069.webp", "a/b6b685f1d1.webp", "a/b8661ab83a.webp", "a/b96389d3b4.webp", "a/ba2efa558d.webp", "a/c1204978d5.webp", "a/c5f997e60c.webp", "a/c9472d3e18.webp", "a/cadd8593ac.webp", "a/d30689cfe0.mp3", "a/d311de9a21.webp", "a/d32ddf57ac.mp3", "a/e1ee9d8346.webp", "a/e2907c5aba.woff", "a/e3ec1caf3e.mp3", "a/e52aee1b11.webp", "a/e55e9e6be0.webp", "a/e5e75b86b4.webp", "a/e611a41d4e.webp", "a/ef73e487cb.webp", "a/f4279305d1.webp", "a/f625491bf5.webp", "a/f648dd26fc.webp", "a/f6d0b2908a.webp", "a/f94ac0294f.webp", "a/f9cca99708.webp", "a/fd79bbc7c0.webp", "a/ffa4197802.webp", "ikony/180.png", "ikony/192.png", "ikony/512-maska.png", "ikony/512.png", "manifest.webmanifest"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('korona-heksow-') && k !== CACHE).map(async k => {
  // Tylko stare wersje spod tego samego adresu; inna kopia gry na tym koncie ma własne pliki
  const [first] = await (await caches.open(k)).keys();
  if (!first || first.url.startsWith(SCOPE)) await caches.delete(k);
 }))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    if (!hit) return fetch(e.request);
    // Safari odtwarza dźwięk tylko z odpowiedzi podzielonej na zakresy
    const range = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range') || '');
    if (!range) return hit;
    const data = await hit.arrayBuffer(), from = +range[1], to = Math.min(range[2] ? +range[2] : Infinity, data.byteLength - 1);
    if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${data.byteLength}` } });
    return new Response(data.slice(from, to + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${from}-${to}/${data.byteLength}`, 'Content-Length': String(to - from + 1), 'Accept-Ranges': 'bytes' } });
  })());
});
