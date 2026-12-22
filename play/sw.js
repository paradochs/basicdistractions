// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = '9b1abdb25153';
const PRECACHE = ["./","./assets/ActionPad-BT6ibWNz.css","./assets/ActionPad-DNZ5jhKg.js","./assets/Board-BV9-MRMV.css","./assets/Board-eclEqTdc.js","./assets/CardFace-Di9ckMtJ.css","./assets/CardFace-x5DWJWzK.js","./assets/DigitPad-52NKpK3i.js","./assets/DigitPad-BKaIBqUt.css","./assets/Game--goMNbWq.css","./assets/Game-0Yg_S4S0.js","./assets/Game-3ia6IVBi.css","./assets/Game-4S2uVMzo.css","./assets/Game-7nM8TOac.js","./assets/Game-9BKMFJO5.js","./assets/Game-9WQ6SOKj.css","./assets/Game-B37_keQJ.js","./assets/Game-B8eJ080s.js","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BCOZ8M1P.js","./assets/Game-BCPrRnqx.css","./assets/Game-BCYNlGYl.css","./assets/Game-BF-x1C7o.js","./assets/Game-BFpwb-6Z.css","./assets/Game-BGS0p4kr.css","./assets/Game-BOpQsS_h.js","./assets/Game-BUN9EcUF.js","./assets/Game-BVOSEigz.js","./assets/Game-BY39wXOF.css","./assets/Game-BaEF1qGX.js","./assets/Game-BcVap6a3.css","./assets/Game-Bc_cKlGV.css","./assets/Game-BfVO9uEQ.css","./assets/Game-Bj1isMah.css","./assets/Game-BkAoaeaB.css","./assets/Game-BkVQ4n1o.css","./assets/Game-BlQOv817.js","./assets/Game-BmXqrANY.js","./assets/Game-BmbLEZTt.js","./assets/Game-BoACn3ek.js","./assets/Game-BphMHYHv.css","./assets/Game-BqETmTLz.css","./assets/Game-Buzd0GGo.css","./assets/Game-ByZSP7hq.js","./assets/Game-BzvdlTYQ.js","./assets/Game-C32vnfzz.css","./assets/Game-C3LiKlz3.css","./assets/Game-C6N3b5oi.css","./assets/Game-C6qf5ekI.js","./assets/Game-CAFC2yFJ.js","./assets/Game-CAUOwJIk.js","./assets/Game-CDFz2h67.js","./assets/Game-CELZn-Ow.js","./assets/Game-CEb-kJJl.css","./assets/Game-CFpn7PKe.css","./assets/Game-CG9LJX4F.css","./assets/Game-CGusLF5D.css","./assets/Game-CHVzzSNc.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CKoDqUif.js","./assets/Game-COmZKilP.css","./assets/Game-CQAb64Fl.css","./assets/Game-CUXZowPf.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-Cb8KHPtL.js","./assets/Game-CbAKuljR.js","./assets/Game-ChoDJa3w.js","./assets/Game-ChvpbA1J.css","./assets/Game-ClvX_1ey.js","./assets/Game-CnX91HMK.js","./assets/Game-Co4aCksg.js","./assets/Game-CqCbL42R.js","./assets/Game-CwsKuTTR.js","./assets/Game-Cz5VyGj0.js","./assets/Game-D-MYHpv2.css","./assets/Game-D0QBUy8A.js","./assets/Game-D0tSGdSo.js","./assets/Game-D1AzIkFp.css","./assets/Game-D1JJ-aJA.js","./assets/Game-D1VVgsGZ.js","./assets/Game-D2XcqUK1.js","./assets/Game-D3HX4QK5.js","./assets/Game-D5qPhgoA.css","./assets/Game-DA2NLXRW.css","./assets/Game-DB15hDIa.js","./assets/Game-DB7j39f8.js","./assets/Game-DD5JW3UQ.css","./assets/Game-DEyrGFBC.js","./assets/Game-DGnVgA81.js","./assets/Game-DHL7zz7W.js","./assets/Game-DKvjyJF_.css","./assets/Game-DOmLjmdW.js","./assets/Game-DTv0Mwx-.js","./assets/Game-DVGdTxZ9.js","./assets/Game-D_0nANNN.css","./assets/Game-DbIsk7eB.js","./assets/Game-DbpM3MP_.js","./assets/Game-Dhaysnq1.js","./assets/Game-Djz-cOy3.css","./assets/Game-DnD1T0AY.js","./assets/Game-DodEDfU1.js","./assets/Game-DpTvg9z2.css","./assets/Game-Dr-3UbYR.css","./assets/Game-DrI2u3te.css","./assets/Game-DuPHhQzn.css","./assets/Game-Dv5rpfaq.css","./assets/Game-DzFyuV-F.js","./assets/Game-HK7Qd1dj.css","./assets/Game-K78h2NHM.css","./assets/Game-Lwyx6uOj.css","./assets/Game-M0eClV9t.css","./assets/Game-QYVRpDvz.css","./assets/Game-VFIhAFMM.css","./assets/Game-_-xFdWBf.css","./assets/Game-cN6pqzRc.css","./assets/Game-drQRuSFv.css","./assets/Game-gHss2IO5.js","./assets/Game-gxy4hQKW.css","./assets/Game-iSOSQX9F.js","./assets/Game-jktlsb07.css","./assets/Game-jnSJs-OJ.js","./assets/Game-nFduabQ5.css","./assets/Game-nhOnK5O_.css","./assets/Game-pLiM5QLx.css","./assets/Game-qA68WNiT.js","./assets/Game-sNN35y4B.js","./assets/Game-u3Dj5p-2.js","./assets/Game-u8NWkQRB.js","./assets/Game-uQ7E6YFS.js","./assets/GameControls-CWv8UfNd.js","./assets/GameFrame-DXPhjt0B.js","./assets/Grid-emCI6wyc.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterGrid-QTqr_0TF.js","./assets/LetterKeys-C7HIzGPY.css","./assets/LetterKeys-Ct29sBcs.js","./assets/Pile-DCxBdgO0.js","./assets/PixelArt-AFDuS-Qm.js","./assets/PlayRow-B24IwG3U.js","./assets/SettingsScreen-5yeO4nQf.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-vAFfFGYZ.js","./assets/ThemePicker-Cwg0kf9R.css","./assets/ThemePicker-pDqIpYMA.js","./assets/Token-BMQ_1vtP.js","./assets/TrickTable-BB0dJ_82.css","./assets/TrickTable-D6lR26Cj.js","./assets/ai-BDtPHsol.js","./assets/ai-BwoVUdZA.js","./assets/ai-BwosANTY.js","./assets/ai-C0iVFgh5.js","./assets/ai-C9337Bql.js","./assets/ai-CME2lVkY.js","./assets/ai-CS3tJqxx.js","./assets/ai-Cvs7LHRE.js","./assets/ai-D7DjgpWb.js","./assets/ai-DBmv0e0q.js","./assets/ai-DEFs64O5.js","./assets/ai-DqNZ400D.js","./assets/ai-FAQ3udbE.js","./assets/ai-JpxYeTi7.js","./assets/ai-bJ2KN0Jw.js","./assets/ai.worker-BA5Gihra.js","./assets/ai.worker-BK6xLLCN.js","./assets/ai.worker-BxpiZioi.js","./assets/ai.worker-BzKnbV1f.js","./assets/ai.worker-CH4TAcZZ.js","./assets/ai.worker-C_9HrFac.js","./assets/ai.worker-D5aPkgJu.js","./assets/ai.worker-DACvdrO3.js","./assets/ai.worker-DCJyWktz.js","./assets/ai.worker-DRlkO4jK.js","./assets/ai.worker-Dg5SHDsl.js","./assets/ai.worker-DgHvG27v.js","./assets/ai.worker-Fr0_iRJ7.js","./assets/ai.worker-HNID0ljO.js","./assets/ai.worker-m2GV4KPG.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-ByuKbx91.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-CffyKhiW.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-DePao-Tv.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-BZ6B50te.js","./assets/index-CaKGaKbl.js","./assets/index-F5BWj76-.css","./assets/keyboard-Ce2PUAyf.js","./assets/kit-DT_PZ1Vf.js","./assets/level-stats-DSoUgCYN.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-BgT8Qm00.js","./assets/motion-CKp2Eev7.js","./assets/order-CUusP3_s.js","./assets/pieces-oOWBOdXL.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-CsUXwflE.js","./assets/session-BqLSDQ5W.js","./assets/share-BjAfCmPf.js","./assets/share-BpW4Lymi.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-D7i6Ym-9.js","./assets/useMatch-D9bProGg.css","./assets/usePuzzle-D1BLWYi8.css","./assets/usePuzzle-QgL5iJCl.js","./assets/words-eOa47LHw.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
