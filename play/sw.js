// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = 'ce0d76f04fcc';
const PRECACHE = ["./","./assets/ActionPad-BT6ibWNz.css","./assets/ActionPad-Dc00aCSV.js","./assets/Board-BV9-MRMV.css","./assets/Board-CPRfYaV4.js","./assets/CardFace-B2gIc_x7.js","./assets/CardFace-Di9ckMtJ.css","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-DZkANIzk.js","./assets/Game-2gtex08v.js","./assets/Game-4S2uVMzo.css","./assets/Game-8_27atO2.css","./assets/Game-9WQ6SOKj.css","./assets/Game-B3uiDfLl.css","./assets/Game-B8izCFH5.css","./assets/Game-B9SaW10J.css","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BCYNlGYl.css","./assets/Game-BFAwvQRI.js","./assets/Game-BGCsOnCy.js","./assets/Game-BOl_7cTS.js","./assets/Game-BPxk5D9y.css","./assets/Game-BRG6QGDa.js","./assets/Game-BRLo5gxX.js","./assets/Game-BTDM-K50.css","./assets/Game-BUlj3w3c.css","./assets/Game-BUyauk5X.css","./assets/Game-BZrYCPA7.js","./assets/Game-BcptjO3o.css","./assets/Game-Be8wTvyw.js","./assets/Game-BhpVht1E.js","./assets/Game-Bj8L0LSb.css","./assets/Game-BkAoaeaB.css","./assets/Game-BkYMlxka.js","./assets/Game-BphMHYHv.css","./assets/Game-Brb5PQ8b.css","./assets/Game-BsJ92nB3.css","./assets/Game-BuwJ4EcE.js","./assets/Game-Buzd0GGo.css","./assets/Game-BwTdO7wQ.js","./assets/Game-Bz62Obk6.css","./assets/Game-C1ZxVBf8.css","./assets/Game-C2kLOEJn.css","./assets/Game-C3LiKlz3.css","./assets/Game-C4ZZxKqv.js","./assets/Game-C5knkPdM.js","./assets/Game-C6FwLrxg.js","./assets/Game-C6HM5YPa.js","./assets/Game-C70oNLFw.css","./assets/Game-C7WHgA0n.css","./assets/Game-C9j67HNm.css","./assets/Game-CAU30eJ3.js","./assets/Game-CB1sjCOi.js","./assets/Game-CDqGZ4U8.js","./assets/Game-CEeojJvy.js","./assets/Game-CEtGkiu_.js","./assets/Game-CGusLF5D.css","./assets/Game-CHWfUtRy.css","./assets/Game-CI6FG4BQ.js","./assets/Game-CIehtvio.css","./assets/Game-CL-fMeAR.js","./assets/Game-CMReRhvg.js","./assets/Game-CRYB7SRw.js","./assets/Game-CReJ6A2o.js","./assets/Game-CUyBAjj_.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-C_RukF4C.js","./assets/Game-CbAXvxQa.js","./assets/Game-CbKd6e8D.js","./assets/Game-CesWd2Lq.css","./assets/Game-CiMhu76B.css","./assets/Game-Ckd4Y-Ge.js","./assets/Game-Cl9JQq7b.js","./assets/Game-Cln1Ovkh.css","./assets/Game-CnmJI8J7.css","./assets/Game-CoCpw1VF.css","./assets/Game-CpaF272k.css","./assets/Game-CpbbU2qv.js","./assets/Game-CqNN9A7h.js","./assets/Game-CtHrk6LR.js","./assets/Game-CtzccXqf.css","./assets/Game-Cu4Zc6eV.js","./assets/Game-CwnB8fqa.js","./assets/Game-CySsRQF9.css","./assets/Game-Cz46YCY_.js","./assets/Game-D-MYHpv2.css","./assets/Game-D0E5l6D3.css","./assets/Game-D3yYudmd.css","./assets/Game-D5qPhgoA.css","./assets/Game-DGguiRP3.js","./assets/Game-DH8M35cD.js","./assets/Game-DLioCmUX.js","./assets/Game-DTYY3_KR.js","./assets/Game-DXR31FLK.js","./assets/Game-DXwnzbe2.css","./assets/Game-DY4T2rHn.css","./assets/Game-DaDUOYd4.js","./assets/Game-Db0qNjja.js","./assets/Game-DdnwkSKW.js","./assets/Game-Dh8AbvEs.js","./assets/Game-Djz-cOy3.css","./assets/Game-DkfRqMSL.js","./assets/Game-DuPHhQzn.css","./assets/Game-DxHo5eeG.css","./assets/Game-EXgErNlD.js","./assets/Game-HK7Qd1dj.css","./assets/Game-IipiQm9N.js","./assets/Game-IwI7GpUR.js","./assets/Game-KkTLcGNR.js","./assets/Game-Lwyx6uOj.css","./assets/Game-OMj9FzFz.js","./assets/Game-ObNlM_j5.js","./assets/Game-Pue7FUcS.js","./assets/Game-QYVRpDvz.css","./assets/Game-TAdrWsj1.js","./assets/Game-XkFoLwHd.js","./assets/Game-_EdR66mb.css","./assets/Game-a2XHNPUd.css","./assets/Game-bUhukvWh.js","./assets/Game-glY2l5ML.css","./assets/Game-hGLZ4ivW.css","./assets/Game-jktlsb07.css","./assets/Game-jleftpWa.css","./assets/Game-kLK0eFB6.js","./assets/Game-kvUnPNQw.js","./assets/Game-nhOnK5O_.css","./assets/Game-pLiM5QLx.css","./assets/Game-uZ5nW3G6.js","./assets/Game-x3gu6H60.css","./assets/Game-z39cGjQZ.css","./assets/GameControls-wehgHfjO.js","./assets/GameFrame-VTRNDZiL.js","./assets/Grid-DbUEcVdj.js","./assets/Hand-MftbaTAL.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterGrid-h36MV3DB.js","./assets/LetterKeys-C7HIzGPY.css","./assets/LetterKeys-D1sYHbGM.js","./assets/Pile-BskKoxRg.js","./assets/PixelArt-CXRZU54x.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-ex9RlFnq.js","./assets/Token-Bj8Ku352.js","./assets/TrickTable-BPfhF8-y.css","./assets/TrickTable-CPw9WoWU.js","./assets/ai-BczFzZZT.js","./assets/ai-BpQqnhc9.js","./assets/ai-C-Es_PVM.js","./assets/ai-C-ccXFym.js","./assets/ai-C4t4x7DA.js","./assets/ai-CH1nmKjU.js","./assets/ai-COqtS_5s.js","./assets/ai-CYFS511j.js","./assets/ai-Dg7DQ9kF.js","./assets/ai-DjXREVri.js","./assets/ai-DtqSHRbC.js","./assets/ai-Dz1ZkZqG.js","./assets/ai-Eii255p0.js","./assets/ai-QkFc0lYA.js","./assets/ai-_ZrNolKw.js","./assets/ai.worker-BA2GzCUI.js","./assets/ai.worker-BCttB6wR.js","./assets/ai.worker-Bg-CPrgj.js","./assets/ai.worker-Bj7rxgnx.js","./assets/ai.worker-BmnUNxkl.js","./assets/ai.worker-C3Mmccun.js","./assets/ai.worker-C8p1Rm1G.js","./assets/ai.worker-CIfYhD1X.js","./assets/ai.worker-CZktPvTm.js","./assets/ai.worker-D2YfIQkO.js","./assets/ai.worker-DDIJ_r-T.js","./assets/ai.worker-DDnWQB-E.js","./assets/ai.worker-DMWOAIxC.js","./assets/ai.worker-I39_N8fH.js","./assets/ai.worker-dibraw9s.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-DIeht2z8.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-SvGgoZff.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-IrVB6zeS.js","./assets/index-DgatLJm3.js","./assets/index-DqHUcOwN.css","./assets/kit-CT0Of4SY.js","./assets/level-stats-DMoB1kZZ.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-CBaxHHl-.js","./assets/motion-Bw8KrZvR.js","./assets/pieces-nm0IdSYb.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-WhIUTrE9.js","./assets/session-XwqrNytc.js","./assets/share-ClQvpLKW.css","./assets/share-Cln3FDa3.js","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-D9bProGg.css","./assets/useMatch-DXJWJ3PG.js","./assets/usePuzzle-D4QZ96t5.css","./assets/usePuzzle-SeBT8xDr.js","./assets/words-DiG7rXUE.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
