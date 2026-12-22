// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = '38a1d43edb36';
const PRECACHE = ["./","./assets/ActionPad-BT6ibWNz.css","./assets/ActionPad-CSLUcM3c.js","./assets/Board-BV9-MRMV.css","./assets/Board-VrW2ObOM.js","./assets/CardFace-Di9ckMtJ.css","./assets/CardFace-Dn9-2UNe.js","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-BR6uMUIX.js","./assets/Game--VmNjeHZ.js","./assets/Game--goMNbWq.css","./assets/Game-3Scstmaf.js","./assets/Game-3ia6IVBi.css","./assets/Game-4S2uVMzo.css","./assets/Game-9Qj1wRz6.js","./assets/Game-9WQ6SOKj.css","./assets/Game-A17dU7Na.js","./assets/Game-B9naT-N7.css","./assets/Game-BB24FNbk.css","./assets/Game-BCPrRnqx.css","./assets/Game-BCYNlGYl.css","./assets/Game-BF0FydVe.js","./assets/Game-BFpwb-6Z.css","./assets/Game-BG4YvmYw.js","./assets/Game-BGS0p4kr.css","./assets/Game-BQUTzGfa.js","./assets/Game-BVNIHTRk.js","./assets/Game-BY-zsxzV.js","./assets/Game-BY39wXOF.css","./assets/Game-BZxUcsIz.js","./assets/Game-Bb3UA4ah.js","./assets/Game-BcVap6a3.css","./assets/Game-Bc_cKlGV.css","./assets/Game-Bdpym4En.js","./assets/Game-BfVO9uEQ.css","./assets/Game-Bj1isMah.css","./assets/Game-BkAoaeaB.css","./assets/Game-BkVQ4n1o.css","./assets/Game-Bl9u4gh2.js","./assets/Game-BphMHYHv.css","./assets/Game-BpnungzV.js","./assets/Game-BqETmTLz.css","./assets/Game-Bsx4KCnQ.js","./assets/Game-Buzd0GGo.css","./assets/Game-Bw6IM-vh.js","./assets/Game-C32vnfzz.css","./assets/Game-C3LiKlz3.css","./assets/Game-C60Qa_Q0.js","./assets/Game-C6N3b5oi.css","./assets/Game-C9qLjk0V.js","./assets/Game-CALkgmkK.js","./assets/Game-CAszmidR.js","./assets/Game-CEb-kJJl.css","./assets/Game-CFpn7PKe.css","./assets/Game-CG9LJX4F.css","./assets/Game-CGusLF5D.css","./assets/Game-CHVzzSNc.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CK55Vhmc.js","./assets/Game-CMsxWgn5.js","./assets/Game-COkSgFI-.js","./assets/Game-COmZKilP.css","./assets/Game-CQAb64Fl.css","./assets/Game-CRixpNjp.js","./assets/Game-CVZx5RMF.js","./assets/Game-CWfIsAdG.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-CabhUFPd.js","./assets/Game-CfPxW9xZ.js","./assets/Game-ChvpbA1J.css","./assets/Game-CiULlQtK.js","./assets/Game-CmInmwuA.js","./assets/Game-Cp0ikdAM.js","./assets/Game-Cwf3CYpE.js","./assets/Game-D-MYHpv2.css","./assets/Game-D-wWM8pl.js","./assets/Game-D1AzIkFp.css","./assets/Game-D5qPhgoA.css","./assets/Game-D7DKWrRP.js","./assets/Game-D8-LwcHg.js","./assets/Game-DA2NLXRW.css","./assets/Game-DD5JW3UQ.css","./assets/Game-DEwsKQTP.js","./assets/Game-DGPy53id.js","./assets/Game-DKOI8WX6.js","./assets/Game-DKvjyJF_.css","./assets/Game-DM7sEAph.js","./assets/Game-DNrSvoZi.js","./assets/Game-DOo__EAi.js","./assets/Game-DYxBNUeI.js","./assets/Game-D_0nANNN.css","./assets/Game-DbJ0Snri.js","./assets/Game-DdldmQBh.js","./assets/Game-DdxAVS45.js","./assets/Game-DiQ6Qbd8.js","./assets/Game-Djz-cOy3.css","./assets/Game-Dk0xr75z.js","./assets/Game-DpTvg9z2.css","./assets/Game-Dr-3UbYR.css","./assets/Game-DrI2u3te.css","./assets/Game-DsvpxgFk.js","./assets/Game-DuPHhQzn.css","./assets/Game-Dv5rpfaq.css","./assets/Game-DxuJmM3e.js","./assets/Game-GtOIne5W.js","./assets/Game-HK7Qd1dj.css","./assets/Game-K78h2NHM.css","./assets/Game-Lwyx6uOj.css","./assets/Game-M0eClV9t.css","./assets/Game-QYVRpDvz.css","./assets/Game-RHZW1YZY.js","./assets/Game-RSZnLmQd.js","./assets/Game-VFIhAFMM.css","./assets/Game-_-xFdWBf.css","./assets/Game-cN6pqzRc.css","./assets/Game-drQRuSFv.css","./assets/Game-gxy4hQKW.css","./assets/Game-iOz_GceO.js","./assets/Game-iaEGyl5r.js","./assets/Game-jIbCpMkA.js","./assets/Game-jktlsb07.css","./assets/Game-ksyFdYMh.js","./assets/Game-m6v8hEib.js","./assets/Game-nFduabQ5.css","./assets/Game-nhOnK5O_.css","./assets/Game-oNEGUTiH.js","./assets/Game-pLiM5QLx.css","./assets/Game-urG0OhIj.js","./assets/Game-yfjHE9Qb.js","./assets/Game-zN0CE9Dl.js","./assets/GameControls-D7l4fefc.js","./assets/GameFrame-BcATj2QX.js","./assets/Grid-BQceCbH0.js","./assets/LetterGrid-COn_5SpM.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterKeys-BL4_58kq.js","./assets/LetterKeys-C7HIzGPY.css","./assets/Pile-V8gIY2z2.js","./assets/PixelArt-BNFbg1rG.js","./assets/PlayRow-CXcMPgcb.js","./assets/SettingsScreen-COK4l94a.js","./assets/Solitaire-BZEnvgQD.js","./assets/Solitaire-Btp3jgQp.css","./assets/ThemePicker-BMDO3cmM.js","./assets/ThemePicker-CqrsnzUS.css","./assets/Token-Bb7b3Kpo.js","./assets/TrickTable-BB0dJ_82.css","./assets/TrickTable-BrLs3I7t.js","./assets/ai-6RTGQaJ0.js","./assets/ai-BUGWf2Lm.js","./assets/ai-BVGlr6_m.js","./assets/ai-Bb3Fa2lx.js","./assets/ai-Bqgv0Sgt.js","./assets/ai-BxdnwcCB.js","./assets/ai-C7v12PWD.js","./assets/ai-CF03IAAy.js","./assets/ai-CMzSsb7T.js","./assets/ai-CUfKs_2Z.js","./assets/ai-CgHXZcru.js","./assets/ai-CyiqIBP0.js","./assets/ai-DGA0gts2.js","./assets/ai-DjVRKBfx.js","./assets/ai-DsoQIqnZ.js","./assets/ai.worker-BA5Gihra.js","./assets/ai.worker-BK6xLLCN.js","./assets/ai.worker-BxpiZioi.js","./assets/ai.worker-BzKnbV1f.js","./assets/ai.worker-CH4TAcZZ.js","./assets/ai.worker-C_9HrFac.js","./assets/ai.worker-D5aPkgJu.js","./assets/ai.worker-DACvdrO3.js","./assets/ai.worker-DCJyWktz.js","./assets/ai.worker-DRlkO4jK.js","./assets/ai.worker-Dg5SHDsl.js","./assets/ai.worker-DgHvG27v.js","./assets/ai.worker-Fr0_iRJ7.js","./assets/ai.worker-HNID0ljO.js","./assets/ai.worker-m2GV4KPG.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-Dj7P6W1x.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-CffyKhiW.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-D7-U4OBN.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-NxcK7-UK.js","./assets/index-Bf9Rd2Ws.js","./assets/index-BkXE3iRj.css","./assets/keyboard-Ce2PUAyf.js","./assets/kit-BTpsPxfF.js","./assets/level-stats-DSoUgCYN.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-BgT8Qm00.js","./assets/motion-B9XcKIyd.js","./assets/order-DOEgXh40.js","./assets/pieces-D00x8YJF.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-Bw60z_n_.js","./assets/session-BwogzVA1.js","./assets/share-B8KxX6-q.js","./assets/share-BpW4Lymi.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-D9bProGg.css","./assets/useMatch-DLiLGAXg.js","./assets/usePuzzle-D1BLWYi8.css","./assets/usePuzzle-Dbj3dlxt.js","./assets/words-DEM5x9c5.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
