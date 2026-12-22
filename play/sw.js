// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = '33ae8a8d1348';
const PRECACHE = ["./","./assets/ActionPad-BT6ibWNz.css","./assets/ActionPad-DLHl31R-.js","./assets/Board-BV9-MRMV.css","./assets/Board-JCAUoPIb.js","./assets/CardFace-Di9ckMtJ.css","./assets/CardFace-z7Y5bq2N.js","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-fufdPOgf.js","./assets/Game--goMNbWq.css","./assets/Game-1HhNYQgO.js","./assets/Game-3ia6IVBi.css","./assets/Game-4S2uVMzo.css","./assets/Game-7b0OCY6U.js","./assets/Game-9WQ6SOKj.css","./assets/Game-B1cmFE2a.js","./assets/Game-B2cmMFaB.js","./assets/Game-B3TYheWC.js","./assets/Game-B7xEiaof.js","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BBPFC-1p.js","./assets/Game-BCPrRnqx.css","./assets/Game-BCYNlGYl.css","./assets/Game-BFpwb-6Z.css","./assets/Game-BGBiuLtO.js","./assets/Game-BGS0p4kr.css","./assets/Game-BKTlVkSX.js","./assets/Game-BLBWGa-_.js","./assets/Game-BQgg5suy.js","./assets/Game-BY39wXOF.css","./assets/Game-BYyRanld.js","./assets/Game-BbnpPKvt.js","./assets/Game-BcVap6a3.css","./assets/Game-Bc_cKlGV.css","./assets/Game-BcqaVsFu.js","./assets/Game-BfJqRY1Z.js","./assets/Game-BfVO9uEQ.css","./assets/Game-BfYYniYf.js","./assets/Game-BgK-9tRA.js","./assets/Game-Bj1isMah.css","./assets/Game-BkAoaeaB.css","./assets/Game-BkVQ4n1o.css","./assets/Game-BkelTsZC.js","./assets/Game-Bl4XOZy4.js","./assets/Game-Bp1iQot3.js","./assets/Game-Bp1z26Oc.js","./assets/Game-BphMHYHv.css","./assets/Game-BqETmTLz.css","./assets/Game-Buzd0GGo.css","./assets/Game-BwOgwC2N.js","./assets/Game-C--h022r.js","./assets/Game-C32vnfzz.css","./assets/Game-C3LiKlz3.css","./assets/Game-C4cq4inX.js","./assets/Game-C5rnTd1n.js","./assets/Game-C6N3b5oi.css","./assets/Game-C7epwBO3.js","./assets/Game-CEb-kJJl.css","./assets/Game-CFpn7PKe.css","./assets/Game-CG9LJX4F.css","./assets/Game-CGPRHsy8.js","./assets/Game-CGusLF5D.css","./assets/Game-CHVzzSNc.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CMA7naFQ.js","./assets/Game-COmZKilP.css","./assets/Game-CQAb64Fl.css","./assets/Game-CST0fF8P.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-CdeJO3Ix.js","./assets/Game-Cds_RvJp.js","./assets/Game-CeeCFFkC.js","./assets/Game-ChvpbA1J.css","./assets/Game-CnDLhVFV.js","./assets/Game-CoqEjit6.js","./assets/Game-Cp42W6Q6.js","./assets/Game-CtWrcUpi.js","./assets/Game-CuNfvlLA.js","./assets/Game-CypgXuwK.js","./assets/Game-D-MYHpv2.css","./assets/Game-D1AzIkFp.css","./assets/Game-D5qPhgoA.css","./assets/Game-D9-r5BB9.js","./assets/Game-DA2NLXRW.css","./assets/Game-DD3p6jvN.js","./assets/Game-DD5JW3UQ.css","./assets/Game-DDjtY0wB.js","./assets/Game-DJALH78i.js","./assets/Game-DKvjyJF_.css","./assets/Game-DU-grjal.js","./assets/Game-DUyEeRFz.js","./assets/Game-D_0nANNN.css","./assets/Game-Dbi0e-Fo.js","./assets/Game-DcTflU4C.js","./assets/Game-DfhQZac_.js","./assets/Game-Dhax9Tgc.js","./assets/Game-Djz-cOy3.css","./assets/Game-Dp9OH5mg.js","./assets/Game-DpTvg9z2.css","./assets/Game-Dr-3UbYR.css","./assets/Game-DrI2u3te.css","./assets/Game-DuPHhQzn.css","./assets/Game-Dv5rpfaq.css","./assets/Game-DxaV02lb.js","./assets/Game-HK7Qd1dj.css","./assets/Game-K78h2NHM.css","./assets/Game-K7it4y7G.js","./assets/Game-Lwyx6uOj.css","./assets/Game-M0eClV9t.css","./assets/Game-QYVRpDvz.css","./assets/Game-SMMzexic.js","./assets/Game-VFIhAFMM.css","./assets/Game-Xm_DxP2Z.js","./assets/Game-_-xFdWBf.css","./assets/Game-_AFTUjpu.js","./assets/Game-bGH7GR0s.js","./assets/Game-cN6pqzRc.css","./assets/Game-drQRuSFv.css","./assets/Game-eZX0wvDx.js","./assets/Game-gxy4hQKW.css","./assets/Game-hHctBH9P.js","./assets/Game-jIdKy8yT.js","./assets/Game-jktlsb07.css","./assets/Game-kIMxZ7uM.js","./assets/Game-nFduabQ5.css","./assets/Game-nhOnK5O_.css","./assets/Game-pLiM5QLx.css","./assets/Game-w0eQSHIX.js","./assets/Game-xJLsVhdQ.js","./assets/GameControls-1LmvUjwK.js","./assets/GameFrame-RvkXy1hi.js","./assets/Grid-CVVPy7Dz.js","./assets/Hand-06QPZ-Nl.js","./assets/LetterGrid-BwbxovCq.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterKeys-B3BS2jt4.js","./assets/LetterKeys-C7HIzGPY.css","./assets/Pile-CrMHehz3.js","./assets/PixelArt-CVmIJMba.js","./assets/PlayRow-DeDm4Wxp.js","./assets/SettingsScreen-qZGF4v3i.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-CK3ot6zI.js","./assets/ThemePicker-Cwg0kf9R.css","./assets/ThemePicker-DK5_6hIK.js","./assets/Token-Bj93IwiD.js","./assets/TrickTable-BB0dJ_82.css","./assets/TrickTable-BeC-BVxy.js","./assets/ai-19cuPp9X.js","./assets/ai-B7AD4P4t.js","./assets/ai-BQB01GVf.js","./assets/ai-Bv_AN2iu.js","./assets/ai-C9TRei2I.js","./assets/ai-CDZ9uhvd.js","./assets/ai-COR4maCF.js","./assets/ai-CXU1IP4S.js","./assets/ai-CjfDQ0jY.js","./assets/ai-D2QD1Shg.js","./assets/ai-D3GkHEkq.js","./assets/ai-Da-5IlyQ.js","./assets/ai-IXQNly8Q.js","./assets/ai-MmISvg55.js","./assets/ai-rFiuNrnO.js","./assets/ai.worker-BA2GzCUI.js","./assets/ai.worker-BCttB6wR.js","./assets/ai.worker-Bg-CPrgj.js","./assets/ai.worker-Bj7rxgnx.js","./assets/ai.worker-BmnUNxkl.js","./assets/ai.worker-C3Mmccun.js","./assets/ai.worker-C8p1Rm1G.js","./assets/ai.worker-CIfYhD1X.js","./assets/ai.worker-CZktPvTm.js","./assets/ai.worker-D2YfIQkO.js","./assets/ai.worker-DDIJ_r-T.js","./assets/ai.worker-DDnWQB-E.js","./assets/ai.worker-DMWOAIxC.js","./assets/ai.worker-I39_N8fH.js","./assets/ai.worker-dibraw9s.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-Bl40qiLr.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-SvGgoZff.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-ByCxCGy7.js","./assets/index-BLpJDoX4.css","./assets/index-Cok3vUWe.js","./assets/kit-DhUiOH4-.js","./assets/level-stats-DMoB1kZZ.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-CBaxHHl-.js","./assets/motion-Cf5YC-mu.js","./assets/pieces-DKmQKku8.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-DNIseR-d.js","./assets/session-Bfq5jqWJ.js","./assets/share-BlVt7MaP.js","./assets/share-BpW4Lymi.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-D9bProGg.css","./assets/useMatch-DyxG8Niy.js","./assets/usePuzzle-D1BLWYi8.css","./assets/usePuzzle-Df8vkBfs.js","./assets/words-DDSFsL-L.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
