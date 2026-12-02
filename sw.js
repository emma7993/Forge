// Forge · service worker: funciona sin internet y manda recordatorios
const CACHE = 'forge-v22';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './vendor/three.min.js', './vendor/GLTFLoader.js', './vendor/RoomEnvironment.js', './models/forge.glb'];
const EXTRA = ["./anim/001.json", "./anim/002.json", "./anim/003.json", "./anim/004.json", "./anim/005.json", "./anim/006.json", "./anim/007.json", "./anim/008.json", "./anim/009.json", "./anim/010.json", "./anim/011.json", "./anim/012.json", "./anim/013.json", "./anim/014.json", "./anim/015.json", "./anim/016.json", "./anim/017.json", "./anim/018.json", "./anim/019.json", "./anim/020.json", "./anim/021.json", "./anim/022.json", "./anim/023.json", "./anim/024.json", "./anim/025.json", "./anim/026.json", "./anim/027.json", "./anim/028.json", "./anim/029.json", "./anim/030.json", "./anim/031.json", "./anim/032.json", "./anim/033.json", "./anim/034.json", "./anim/035.json", "./anim/036.json", "./anim/037.json", "./anim/038.json", "./anim/039.json", "./anim/040.json", "./anim/041.json", "./anim/042.json", "./anim/043.json", "./anim/044.json", "./anim/045.json", "./anim/046.json", "./anim/047.json", "./anim/048.json", "./anim/049.json", "./anim/050.json", "./anim/053.json", "./anim/054.json", "./anim/055.json", "./anim/059.json", "./anim/061.json", "./anim/062.json", "./anim/065.json", "./anim/068.json", "./anim/074.json", "./anim/076.json", "./anim/079.json", "./anim/083.json", "./anim/088.json", "./anim/089.json", "./anim/090.json", "./anim/093.json", "./anim/094.json", "./anim/096.json", "./anim/097.json", "./anim/098.json", "./anim/099.json", "./anim/100.json", "./anim/101.json", "./anim/102.json", "./anim/103.json", "./anim/104.json", "./anim/105.json", "./anim/106.json", "./anim/107.json", "./anim/108.json", "./anim/109.json", "./anim/110.json", "./anim/111.json", "./anim/112.json", "./anim/117.json", "./anim/121.json", "./anim/122.json", "./anim/123.json", "./anim/124.json", "./anim/125.json", "./anim/126.json", "./anim/127.json", "./anim/129.json", "./anim/131.json", "./anim/200.json", "./anim/201.json", "./thumbs/planchaLat.webp", "./thumbs/burpeeSuave.webp", "./thumbs/lagRodillas.webp", "./thumbs/bicycle.webp", "./thumbs/boxPistol.webp", "./thumbs/bridge.webp", "./thumbs/bridge1.webp", "./thumbs/bridge1Box.webp", "./thumbs/bridgeBox.webp", "./thumbs/burpee.webp", "./thumbs/calf.webp", "./thumbs/climbers.webp", "./thumbs/crunch.webp", "./thumbs/dips.webp", "./thumbs/diveBomb.webp", "./thumbs/donkey.webp", "./thumbs/dropSq.webp", "./thumbs/flutter.webp", "./thumbs/frog.webp", "./thumbs/heelSlide.webp", "./thumbs/highKnees.webp", "./thumbs/hipCircles.webp", "./thumbs/hops1.webp", "./thumbs/inchworm.webp", "./thumbs/jacks.webp", "./thumbs/jumpSq.webp", "./thumbs/kneeElbow.webp", "./thumbs/kneePulls.webp", "./thumbs/kneeStrikes.webp", "./thumbs/kneeTuck.webp", "./thumbs/latSqJ.webp", "./thumbs/legCircles.webp", "./thumbs/legLifts.webp", "./thumbs/legOpen.webp", "./thumbs/legRaise.webp", "./thumbs/legSwingsFB.webp", "./thumbs/legSwingsSide.webp", "./thumbs/lunFwd.webp", "./thumbs/lunRev.webp", "./thumbs/lunSide.webp", "./thumbs/neckExt.webp", "./thumbs/neckGlide.webp", "./thumbs/neckRot.webp", "./thumbs/oppTouch.webp", "./thumbs/pike.webp", "./thumbs/pikeBox.webp", "./thumbs/pistol.webp", "./thumbs/plank.webp", "./thumbs/plyoSplit.webp", "./thumbs/proneHeel.webp", "./thumbs/push.webp", "./thumbs/pushArcher.webp", "./thumbs/pushChest.webp", "./thumbs/pushDiamond.webp", "./thumbs/pushExp.webp", "./thumbs/pushHR.webp", "./thumbs/pushKnee.webp", "./thumbs/pushPause.webp", "./thumbs/pushPike.webp", "./thumbs/pushSlow.webp", "./thumbs/pushStagger.webp", "./thumbs/pushTri.webp", "./thumbs/pushWide.webp", "./thumbs/revHyper.webp", "./thumbs/revHyperTuck.webp", "./thumbs/rollSquat.webp", "./thumbs/russian.webp", "./thumbs/scissor.webp", "./thumbs/seatLegRot.webp", "./thumbs/seatTuck.webp", "./thumbs/shTaps.webp", "./thumbs/shrugs.webp", "./thumbs/sideJumps.webp", "./thumbs/sideLeg.webp", "./thumbs/sidePlankLift.webp", "./thumbs/snowboard.webp", "./thumbs/spider.webp", "./thumbs/splitBox.webp", "./thumbs/sq.webp", "./thumbs/sqElevator.webp", "./thumbs/sqHold.webp", "./thumbs/sqJacks.webp", "./thumbs/sqLegRaise.webp", "./thumbs/sqNarrow.webp", "./thumbs/sqPrisoner.webp", "./thumbs/sqPulse.webp", "./thumbs/sqRock.webp", "./thumbs/sqSideStep.webp", "./thumbs/sqStagger.webp", "./thumbs/sqSumo.webp", "./thumbs/sqTouch.webp", "./thumbs/sqWalk.webp", "./thumbs/standTwist.webp", "./thumbs/stepDown.webp", "./thumbs/stepUp.webp", "./thumbs/tuck.webp", "./thumbs/twistJ.webp"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => c.addAll(EXTRA).catch(() => {}))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE && k !== 'forja-state').map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Páginas: red primero, caché si no hay internet
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { caches.open(CACHE).then(c => c.put('./index.html', r.clone())); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Todo lo demás (incluye fuentes): caché primero y se actualiza en segundo plano
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});

// Recordatorio en segundo plano (Android con la app instalada)
const dk = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
async function check() {
  const c = await caches.open('forja-state');
  const r = await c.match('./__state');
  if (!r) return;
  const s = await r.json();
  const now = new Date(), today = dk(now);
  if (!s.on || s.lastDay === today) return;
  const mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  if (s.wk === dk(mon) && s.wkDone >= s.days) return;
  const mins = now.getHours() * 60 + now.getMinutes();
  const first = Math.min(...s.times.map(t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; }));
  if (mins < first || now.getHours() >= 23) return;
  if (s.lastNotify && Date.now() - s.lastNotify < 3 * 3600e3) return;
  s.lastNotify = Date.now();
  await c.put('./__state', new Response(JSON.stringify(s)));
  const body = s.streak > 0 ? `Tu racha de ${s.streak} días está en peligro. Entrena hoy para salvarla.` : 'Hoy es buen día para empezar una racha. Tu sesión ya está lista.';
  return self.registration.showNotification('Forge', { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'forja' });
}
self.addEventListener('periodicsync', e => { if (e.tag === 'forja-recordatorio') e.waitUntil(check()); });

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'notify')
    self.registration.showNotification(e.data.title, { body: e.data.body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'forja' });
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const w of list) if ('focus' in w) return w.focus();
    return self.clients.openWindow('./index.html#hoy');
  }));
});
