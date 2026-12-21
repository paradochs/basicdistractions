// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = '8fe803858ff1';
const PRECACHE = ["./","./assets/ActionPad-79GQKXzY.js","./assets/ActionPad-BT6ibWNz.css","./assets/Board-BV9-MRMV.css","./assets/Board-DI8MORs6.js","./assets/CardFace-D8P3hvkx.js","./assets/CardFace-Di9ckMtJ.css","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-BXUQs2j_.js","./assets/Game-373m6t5s.js","./assets/Game-4S2uVMzo.css","./assets/Game-8_27atO2.css","./assets/Game-9WQ6SOKj.css","./assets/Game-AVnVK4H4.js","./assets/Game-B33oLk62.js","./assets/Game-B3uiDfLl.css","./assets/Game-B4AYN14w.js","./assets/Game-B6tC6-Yo.js","./assets/Game-B8izCFH5.css","./assets/Game-B9SaW10J.css","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BCYNlGYl.css","./assets/Game-BIvjB2-o.js","./assets/Game-BJdQUxiW.js","./assets/Game-BPpasTuK.js","./assets/Game-BPxk5D9y.css","./assets/Game-BQfUWTD9.js","./assets/Game-BTDM-K50.css","./assets/Game-BUlj3w3c.css","./assets/Game-BUyauk5X.css","./assets/Game-BYAeO2nT.js","./assets/Game-BaYCsO0l.js","./assets/Game-Bb8bZ4Jg.js","./assets/Game-BcptjO3o.css","./assets/Game-Bj8L0LSb.css","./assets/Game-BkAoaeaB.css","./assets/Game-BphMHYHv.css","./assets/Game-Brb5PQ8b.css","./assets/Game-BsJ92nB3.css","./assets/Game-BukSBRQm.js","./assets/Game-Buzd0GGo.css","./assets/Game-Bv4tGDbk.js","./assets/Game-BvQPEyIz.js","./assets/Game-Bz62Obk6.css","./assets/Game-C1ZxVBf8.css","./assets/Game-C2kLOEJn.css","./assets/Game-C3LiKlz3.css","./assets/Game-C3QJkReU.js","./assets/Game-C3_-9GD4.js","./assets/Game-C4TXKCtv.js","./assets/Game-C4TZXAoP.js","./assets/Game-C70oNLFw.css","./assets/Game-C7WHgA0n.css","./assets/Game-C7xJFM6Y.js","./assets/Game-C9j67HNm.css","./assets/Game-CCQLsu18.js","./assets/Game-CGbiYWqq.js","./assets/Game-CGusLF5D.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CJ7QirAO.js","./assets/Game-CK1mwpXw.js","./assets/Game-CLT-uRid.js","./assets/Game-CN49wEQ4.js","./assets/Game-CRim94tc.js","./assets/Game-CTqKBiHy.js","./assets/Game-CU0AIppn.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-Cb8c23yW.js","./assets/Game-CbHCnyHv.js","./assets/Game-CesWd2Lq.css","./assets/Game-CiMhu76B.css","./assets/Game-Cln1Ovkh.css","./assets/Game-CnmJI8J7.css","./assets/Game-CoCpw1VF.css","./assets/Game-CpaF272k.css","./assets/Game-Cq0XyZnS.js","./assets/Game-CtzccXqf.css","./assets/Game-CySsRQF9.css","./assets/Game-D-6t2leU.js","./assets/Game-D-MYHpv2.css","./assets/Game-D0E5l6D3.css","./assets/Game-D3yYudmd.css","./assets/Game-D5g0Bmqf.js","./assets/Game-D5qPhgoA.css","./assets/Game-D7k7yXEl.js","./assets/Game-D8Sf1nQN.js","./assets/Game-D8gpryYD.js","./assets/Game-DArwiIhs.js","./assets/Game-DB_IKWD9.js","./assets/Game-DHTxOZUn.js","./assets/Game-DSEhZUsk.js","./assets/Game-DW4YzmJ9.js","./assets/Game-DXa0Lf53.js","./assets/Game-DXwnzbe2.css","./assets/Game-DY4T2rHn.css","./assets/Game-Dcr69nRg.js","./assets/Game-Dcr7ErBE.js","./assets/Game-Djz-cOy3.css","./assets/Game-Dpnoagd5.js","./assets/Game-Dq-3Aty9.js","./assets/Game-DuPHhQzn.css","./assets/Game-DuwWoaaZ.js","./assets/Game-DwVL8dtG.js","./assets/Game-DxHo5eeG.css","./assets/Game-DzWFJvK-.js","./assets/Game-HK7Qd1dj.css","./assets/Game-Lwyx6uOj.css","./assets/Game-Om9uB8tG.js","./assets/Game-QYVRpDvz.css","./assets/Game-VCsDdwve.js","./assets/Game-VxZDM9W5.js","./assets/Game-WdhPtJVk.js","./assets/Game-Wkv18zev.js","./assets/Game-_EdR66mb.css","./assets/Game-a2XHNPUd.css","./assets/Game-cn9uRUZx.js","./assets/Game-glY2l5ML.css","./assets/Game-hGLZ4ivW.css","./assets/Game-iW-EGdkS.js","./assets/Game-iuk4z5or.js","./assets/Game-jktlsb07.css","./assets/Game-jleftpWa.css","./assets/Game-nhOnK5O_.css","./assets/Game-pLiM5QLx.css","./assets/Game-qVpCqIZP.js","./assets/Game-sG99wIYq.js","./assets/Game-x3gu6H60.css","./assets/Game-yYZFwwnp.js","./assets/Game-z39cGjQZ.css","./assets/GameControls-DUs4Mj-m.js","./assets/GameFrame-BIRjt3Qf.js","./assets/Grid-CmJjLOzD.js","./assets/Hand-BoI-ma5O.js","./assets/LetterGrid-BMmvVr2s.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterKeys-C7HIzGPY.css","./assets/LetterKeys-CJI919zE.js","./assets/Pile-ByDh1myG.js","./assets/PixelArt-DaVKQOp4.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-CooARpni.js","./assets/Token-C2GgHOAQ.js","./assets/TrickTable-BPfhF8-y.css","./assets/TrickTable-BSyYzx8w.js","./assets/ai-B0wE8kJY.js","./assets/ai-BAsVez1p.js","./assets/ai-BxC0IHkt.js","./assets/ai-CJdVjFAu.js","./assets/ai-CujN7ZeH.js","./assets/ai-DEefAKHc.js","./assets/ai-DOFtCZVe.js","./assets/ai-DOgqfydb.js","./assets/ai-DREa9C6M.js","./assets/ai-DSRZSTe5.js","./assets/ai-OuOWiWYk.js","./assets/ai-T5i6Us11.js","./assets/ai-TJObo_SW.js","./assets/ai-tVZRCHph.js","./assets/ai-w7uhSqW0.js","./assets/ai.worker-BA2GzCUI.js","./assets/ai.worker-BCttB6wR.js","./assets/ai.worker-Bg-CPrgj.js","./assets/ai.worker-Bj7rxgnx.js","./assets/ai.worker-BmnUNxkl.js","./assets/ai.worker-C3Mmccun.js","./assets/ai.worker-C8p1Rm1G.js","./assets/ai.worker-CIfYhD1X.js","./assets/ai.worker-CZktPvTm.js","./assets/ai.worker-D2YfIQkO.js","./assets/ai.worker-DDIJ_r-T.js","./assets/ai.worker-DDnWQB-E.js","./assets/ai.worker-DMWOAIxC.js","./assets/ai.worker-I39_N8fH.js","./assets/ai.worker-dibraw9s.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-Cc5yacAg.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-SvGgoZff.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-BkGq3u5_.js","./assets/index-DERECg_x.js","./assets/index-DqHUcOwN.css","./assets/kit-BaPan-tJ.js","./assets/level-stats-DMoB1kZZ.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-CBaxHHl-.js","./assets/motion-B3XNiDzP.js","./assets/pieces-BIVRYwSR.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-D0kc7UsJ.js","./assets/session-BsG_Kc64.js","./assets/share-BTQ1hdei.js","./assets/share-ClQvpLKW.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-CyehTb_W.js","./assets/useMatch-D9bProGg.css","./assets/usePuzzle-5DwumuWJ.js","./assets/usePuzzle-D4QZ96t5.css","./assets/words-T2xFF6tf.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
const CACHE = `bd-${VERSION}`;

self.addEventListener('install', (event) => {
  // Straight from the network: a host may let browsers reuse a page for minutes (GitHub Pages: 10), and a cached
  // copy of the previous version's page would name scripts its deploy deleted.
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('bd-') && k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(
      caches
        .open(CACHE)
        .then(async (cache) => (await cache.match('./')) || (await cache.match('./index.html')) || fetch(request)),
    );
    return;
  }
  // ignoreVary: module scripts are requested with an Origin header the precache request lacked.
  event.respondWith(
    caches.match(request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(request)),
  );
});
