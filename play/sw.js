// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = '3c9a8c6edd2d';
const PRECACHE = ["./","./assets/ActionPad-BT6ibWNz.css","./assets/ActionPad-o9XMn2qn.js","./assets/Board-BV9-MRMV.css","./assets/Board-Ck145OLq.js","./assets/CardFace-D9iIEo-L.js","./assets/CardFace-Di9ckMtJ.css","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-D-e-6v3C.js","./assets/Game--goMNbWq.css","./assets/Game-3ia6IVBi.css","./assets/Game-4S2uVMzo.css","./assets/Game-6XnPCG3Z.js","./assets/Game-6yLHQgY5.js","./assets/Game-9WQ6SOKj.css","./assets/Game-ALoU0hcs.js","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BCN_U27l.js","./assets/Game-BCPrRnqx.css","./assets/Game-BCYNlGYl.css","./assets/Game-BEm2_Xh1.js","./assets/Game-BFpGDUBh.js","./assets/Game-BFpwb-6Z.css","./assets/Game-BG7UO3b6.js","./assets/Game-BGS0p4kr.css","./assets/Game-BKvGPPTO.js","./assets/Game-BPxYj2Ll.js","./assets/Game-BY39wXOF.css","./assets/Game-Bag5cERO.js","./assets/Game-BcVap6a3.css","./assets/Game-Bc_cKlGV.css","./assets/Game-Be0yEBz2.js","./assets/Game-BfVO9uEQ.css","./assets/Game-Bi9VOt1K.js","./assets/Game-BiXKRLSf.js","./assets/Game-Bj1isMah.css","./assets/Game-BkAoaeaB.css","./assets/Game-BkVQ4n1o.css","./assets/Game-BoJHRz5H.js","./assets/Game-BphMHYHv.css","./assets/Game-BqETmTLz.css","./assets/Game-BqhspWzL.js","./assets/Game-Bs-TWeHh.js","./assets/Game-BuHDHnWz.js","./assets/Game-BuvlqPu2.js","./assets/Game-Buzd0GGo.css","./assets/Game-Bx63Tx3V.js","./assets/Game-C-4JBKxM.js","./assets/Game-C08CkRdf.js","./assets/Game-C32vnfzz.css","./assets/Game-C3LiKlz3.css","./assets/Game-C6N3b5oi.css","./assets/Game-C8HNGncS.js","./assets/Game-CA8cC5RH.js","./assets/Game-CDuR1vNZ.js","./assets/Game-CEb-kJJl.css","./assets/Game-CFiSNx7e.js","./assets/Game-CFpn7PKe.css","./assets/Game-CG9LJX4F.css","./assets/Game-CGusLF5D.css","./assets/Game-CHVzzSNc.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CNoePGeE.js","./assets/Game-COmZKilP.css","./assets/Game-CQAb64Fl.css","./assets/Game-CRi4SaX4.js","./assets/Game-CVUjxs7a.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-C_u9NMm4.js","./assets/Game-C_vJ1eDp.js","./assets/Game-Chd5JFSI.js","./assets/Game-ChvpbA1J.css","./assets/Game-CvnN41aK.js","./assets/Game-D-MYHpv2.css","./assets/Game-D1AzIkFp.css","./assets/Game-D2VMlJfy.js","./assets/Game-D5MAwbEj.js","./assets/Game-D5qPhgoA.css","./assets/Game-D8R--Rhz.js","./assets/Game-D9AhxZ-F.js","./assets/Game-D9aQsDbZ.js","./assets/Game-DA2NLXRW.css","./assets/Game-DCxdYqeP.js","./assets/Game-DD5JW3UQ.css","./assets/Game-DKvjyJF_.css","./assets/Game-DL_vFjPo.js","./assets/Game-DRWtmoAB.js","./assets/Game-DYn2lB3g.js","./assets/Game-D_0nANNN.css","./assets/Game-Dch3BxMN.js","./assets/Game-DdNZGAF0.js","./assets/Game-Djz-cOy3.css","./assets/Game-Docouci6.js","./assets/Game-DpTvg9z2.css","./assets/Game-Dr-3UbYR.css","./assets/Game-DrI2u3te.css","./assets/Game-DraBgXBh.js","./assets/Game-DuO-ZnAg.js","./assets/Game-DuPHhQzn.css","./assets/Game-DupQeR0H.js","./assets/Game-Dv5rpfaq.css","./assets/Game-Dx86LIwf.js","./assets/Game-Dxm28TzP.js","./assets/Game-DzqGGOvE.js","./assets/Game-HK7Qd1dj.css","./assets/Game-K78h2NHM.css","./assets/Game-LE0QTLr9.js","./assets/Game-Lwyx6uOj.css","./assets/Game-M0eClV9t.css","./assets/Game-QYVRpDvz.css","./assets/Game-TocAlrt-.js","./assets/Game-VFIhAFMM.css","./assets/Game-Zn_fChfr.js","./assets/Game-_-xFdWBf.css","./assets/Game-_LQJ9gZA.js","./assets/Game-cN6pqzRc.css","./assets/Game-c_x2bX2B.js","./assets/Game-d9ovMX75.js","./assets/Game-dmN4VUkR.js","./assets/Game-drQRuSFv.css","./assets/Game-gxy4hQKW.css","./assets/Game-hmPm_Rqx.js","./assets/Game-jktlsb07.css","./assets/Game-mUJqNEJq.js","./assets/Game-nFduabQ5.css","./assets/Game-nhOnK5O_.css","./assets/Game-oImiNec1.js","./assets/Game-pLiM5QLx.css","./assets/Game-sPQUG-Ey.js","./assets/GameControls-1Xghaaq5.js","./assets/GameFrame-Crlya1z-.js","./assets/Grid-rXBgpvoK.js","./assets/Hand-DNIgJCsA.js","./assets/LetterGrid-CNcxKzNP.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterKeys-C7HIzGPY.css","./assets/LetterKeys-OWsJe-HB.js","./assets/Pile-Ct9TJ83B.js","./assets/PixelArt-C-80m_Oq.js","./assets/PlayRow-DwZhebv8.js","./assets/SettingsScreen-CHpe07uu.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-DQRu5xfE.js","./assets/ThemePicker-Cwg0kf9R.css","./assets/ThemePicker-VB_ooreP.js","./assets/Token-DX_sDZwU.js","./assets/TrickTable-BB0dJ_82.css","./assets/TrickTable-h9Mq-3Nd.js","./assets/ai-B1ccTGvr.js","./assets/ai-B55eF3k2.js","./assets/ai-B5EaELCF.js","./assets/ai-BASWs-Y5.js","./assets/ai-BDgzwHkX.js","./assets/ai-BEebmQem.js","./assets/ai-BQ5fkCUH.js","./assets/ai-CUrutJYn.js","./assets/ai-CVZtSRRO.js","./assets/ai-DH4oxEnp.js","./assets/ai-DkayrMzs.js","./assets/ai-DxFIrNUC.js","./assets/ai-Ek3yBKSB.js","./assets/ai-nLsCv9BW.js","./assets/ai-t_WAB7w3.js","./assets/ai.worker-BA2GzCUI.js","./assets/ai.worker-BCttB6wR.js","./assets/ai.worker-Bg-CPrgj.js","./assets/ai.worker-Bj7rxgnx.js","./assets/ai.worker-BmnUNxkl.js","./assets/ai.worker-C3Mmccun.js","./assets/ai.worker-C8p1Rm1G.js","./assets/ai.worker-CIfYhD1X.js","./assets/ai.worker-CZktPvTm.js","./assets/ai.worker-D2YfIQkO.js","./assets/ai.worker-DDIJ_r-T.js","./assets/ai.worker-DDnWQB-E.js","./assets/ai.worker-DMWOAIxC.js","./assets/ai.worker-I39_N8fH.js","./assets/ai.worker-dibraw9s.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-DV3cHcfd.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-CffyKhiW.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-Blff947x.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-DaXG6zPS.js","./assets/index-DPbSe3lT.js","./assets/index-F5BWj76-.css","./assets/keyboard-Ce2PUAyf.js","./assets/kit-CP0-nrWK.js","./assets/level-stats-DMoB1kZZ.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-CBaxHHl-.js","./assets/motion-B2I12BZp.js","./assets/pieces-W44-MxzQ.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-BNdNqpiM.js","./assets/session-Dmm6w-U2.js","./assets/share-B2PqpRFn.js","./assets/share-BpW4Lymi.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-D9bProGg.css","./assets/useMatch-DECSZls7.js","./assets/usePuzzle-A1apI6ya.js","./assets/usePuzzle-D1BLWYi8.css","./assets/words-DXXPbVh5.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
