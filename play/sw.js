// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = '562106dab671';
const PRECACHE = ["./","./assets/ActionPad-BT6ibWNz.css","./assets/ActionPad-CAHgHa7U.js","./assets/Board-BV9-MRMV.css","./assets/Board-V_FydXQH.js","./assets/CardFace-BgXCJvY9.js","./assets/CardFace-Di9ckMtJ.css","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-zKdh9Oo0.js","./assets/Game-4S2uVMzo.css","./assets/Game-50Ao9KDR.js","./assets/Game-8_27atO2.css","./assets/Game-9WQ6SOKj.css","./assets/Game-B1VDr5et.js","./assets/Game-B3uiDfLl.css","./assets/Game-B7gT_mOI.js","./assets/Game-B8B6Dinm.js","./assets/Game-B8izCFH5.css","./assets/Game-B9SaW10J.css","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BCYNlGYl.css","./assets/Game-BEM3cPHE.js","./assets/Game-BFXi33sQ.js","./assets/Game-BGCOeCNl.js","./assets/Game-BIPz496E.js","./assets/Game-BPxk5D9y.css","./assets/Game-BTDM-K50.css","./assets/Game-BUlj3w3c.css","./assets/Game-BUyauk5X.css","./assets/Game-BciNIHez.js","./assets/Game-BcptjO3o.css","./assets/Game-Bcu_Isv1.js","./assets/Game-Bj8L0LSb.css","./assets/Game-BkAoaeaB.css","./assets/Game-Bkf5stE9.js","./assets/Game-BphMHYHv.css","./assets/Game-BrVzfF_h.js","./assets/Game-Brb5PQ8b.css","./assets/Game-BsJ92nB3.css","./assets/Game-BuTjWP1A.js","./assets/Game-Buzd0GGo.css","./assets/Game-By-pG7Ai.js","./assets/Game-Bz62Obk6.css","./assets/Game-BzpJzXz1.js","./assets/Game-C-Drhvpz.js","./assets/Game-C-f3cR-n.js","./assets/Game-C1ZxVBf8.css","./assets/Game-C2kLOEJn.css","./assets/Game-C3LiKlz3.css","./assets/Game-C4bNwyn1.js","./assets/Game-C6vpN1vW.js","./assets/Game-C70oNLFw.css","./assets/Game-C7WHgA0n.css","./assets/Game-C9j67HNm.css","./assets/Game-C9zeIVxU.js","./assets/Game-CFHxHpKx.js","./assets/Game-CFxEhmY3.js","./assets/Game-CGOOGHQ1.js","./assets/Game-CGusLF5D.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CIuHYCiY.js","./assets/Game-CSioRtGD.js","./assets/Game-CVXrXn41.js","./assets/Game-CW3PpA-L.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-Cd1w7Vkw.js","./assets/Game-CdNru2HD.js","./assets/Game-CesWd2Lq.css","./assets/Game-CiMhu76B.css","./assets/Game-CkSQwJkr.js","./assets/Game-Cln1Ovkh.css","./assets/Game-CnmJI8J7.css","./assets/Game-CoCpw1VF.css","./assets/Game-CpaF272k.css","./assets/Game-CtvIffxD.js","./assets/Game-CtzccXqf.css","./assets/Game-Cxt_KylW.js","./assets/Game-CySsRQF9.css","./assets/Game-D-MYHpv2.css","./assets/Game-D0E5l6D3.css","./assets/Game-D1ST1L3Z.js","./assets/Game-D3yYudmd.css","./assets/Game-D4dh16q1.js","./assets/Game-D5qPhgoA.css","./assets/Game-DAnv-M1E.js","./assets/Game-DF0e0QR0.js","./assets/Game-DGpJth6W.js","./assets/Game-DIcVwnub.js","./assets/Game-DQHUSUjU.js","./assets/Game-DRpluQdK.js","./assets/Game-DRwYSndK.js","./assets/Game-DXwnzbe2.css","./assets/Game-DY4T2rHn.css","./assets/Game-D_ShKmUX.js","./assets/Game-DcLIZ-XB.js","./assets/Game-DdWDgYwD.js","./assets/Game-Djz-cOy3.css","./assets/Game-Dk5Bvt_K.js","./assets/Game-Dlsvyxcp.js","./assets/Game-Dn0cfZ_G.js","./assets/Game-DuPHhQzn.css","./assets/Game-DxHo5eeG.css","./assets/Game-HK7Qd1dj.css","./assets/Game-HXHDysMV.js","./assets/Game-K7KdpN4w.js","./assets/Game-Lwyx6uOj.css","./assets/Game-Mv1Iho7u.js","./assets/Game-QYVRpDvz.css","./assets/Game-T2DKSqXp.js","./assets/Game-Yn1lc3Ly.js","./assets/Game-ZqaIz_Ab.js","./assets/Game-_ACNiJJ-.js","./assets/Game-_EdR66mb.css","./assets/Game-a2XHNPUd.css","./assets/Game-aa-F9-fp.js","./assets/Game-eHL6CN7B.js","./assets/Game-glY2l5ML.css","./assets/Game-hGLZ4ivW.css","./assets/Game-jktlsb07.css","./assets/Game-jleftpWa.css","./assets/Game-m7IyeLW-.js","./assets/Game-nhOnK5O_.css","./assets/Game-pLiM5QLx.css","./assets/Game-pqw3TX5J.js","./assets/Game-uYsywOrA.js","./assets/Game-vzCuVbKW.js","./assets/Game-x3gu6H60.css","./assets/Game-z39cGjQZ.css","./assets/Game-zH8H9q4_.js","./assets/GameControls-BGEL1RUx.js","./assets/GameFrame-4lBMeaMs.js","./assets/Grid-DULTaO4g.js","./assets/Hand-Dzo380QA.js","./assets/LetterGrid-Citl7Sie.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterKeys-B3OUjZJU.js","./assets/LetterKeys-C7HIzGPY.css","./assets/Pile-SWYOPXJj.js","./assets/PixelArt-Bho7f4U1.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-DEx1Cpy_.js","./assets/Token-usZZoWm-.js","./assets/TrickTable-BPfhF8-y.css","./assets/TrickTable-J4ErGBt1.js","./assets/ai-BbPpnrUh.js","./assets/ai-Be2ObRh0.js","./assets/ai-BgVUg44I.js","./assets/ai-BjLwf-lR.js","./assets/ai-BwF_DTeO.js","./assets/ai-C5N-8ieL.js","./assets/ai-Cnt1YtZm.js","./assets/ai-CtIPesc3.js","./assets/ai-CwY80Hfh.js","./assets/ai-DI2xe6b5.js","./assets/ai-DhbhJUcs.js","./assets/ai-Dy5aHpoV.js","./assets/ai-LRt5sdIb.js","./assets/ai-gyANng_M.js","./assets/ai-mJKfbKmx.js","./assets/ai.worker-BA2GzCUI.js","./assets/ai.worker-BCttB6wR.js","./assets/ai.worker-Bg-CPrgj.js","./assets/ai.worker-Bj7rxgnx.js","./assets/ai.worker-BmnUNxkl.js","./assets/ai.worker-C3Mmccun.js","./assets/ai.worker-C8p1Rm1G.js","./assets/ai.worker-CIfYhD1X.js","./assets/ai.worker-CZktPvTm.js","./assets/ai.worker-D2YfIQkO.js","./assets/ai.worker-DDIJ_r-T.js","./assets/ai.worker-DDnWQB-E.js","./assets/ai.worker-DMWOAIxC.js","./assets/ai.worker-I39_N8fH.js","./assets/ai.worker-dibraw9s.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-Dq0AVJsT.js","./assets/data-anagrams-GWaQ8ttm.js","./assets/data-cryptogram-ClGq6l6s.js","./assets/data-five-letter-DY1N-Gf_.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-SvGgoZff.js","./assets/data-hangman-C_reNfkW.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-OYEBjyiH.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-ssRozDPg.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-DD9yXDpq.js","./assets/data-word-ladder-oW25Rxup.js","./assets/data-word-search-CumiVWOO.js","./assets/data-words-CsGnxcQS.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-mMv6tj3S.js","./assets/index-DqHUcOwN.css","./assets/index-aKwSc38N.js","./assets/kit-BaTMwpeF.js","./assets/level-stats-DMoB1kZZ.js","./assets/lexicon-CGVNI4n0.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-CBaxHHl-.js","./assets/motion-BJ_BA9qt.js","./assets/pieces-DTHZNc2-.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-DIzRlvt4.js","./assets/session-DzNuuGFO.js","./assets/share-CejK9Kyl.js","./assets/share-ClQvpLKW.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-D9bProGg.css","./assets/useMatch-u_ixk7Ut.js","./assets/usePuzzle-D4QZ96t5.css","./assets/usePuzzle-DCAz3wEA.js","./assets/words-BFhHlYro.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
