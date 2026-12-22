// Service worker template. scripts/build/pwa-plugin.ts fills in VERSION and PRECACHE at build time.
// Strategy: precache every built file on install, serve cache-first, and wait to take over until the
// app asks. The app asks while it is starting up or idle on the home screen, never under a game in
// progress (src/pwa/register.ts), so a running game never loses its code mid-play.
const VERSION = 'f5c85703683f';
const PRECACHE = ["./","./assets/ActionPad-B9MfIR8M.js","./assets/ActionPad-BT6ibWNz.css","./assets/Board-BV9-MRMV.css","./assets/Board-C75TTymJ.js","./assets/CardFace-Di9ckMtJ.css","./assets/CardFace-Dn_H32wC.js","./assets/DigitPad-BKaIBqUt.css","./assets/DigitPad-D41B_Zwr.js","./assets/Game--goMNbWq.css","./assets/Game-1CSFNha3.js","./assets/Game-3foTV6b6.js","./assets/Game-3ia6IVBi.css","./assets/Game-4S2uVMzo.css","./assets/Game-5KTLiaPQ.js","./assets/Game-6OtsFgoQ.js","./assets/Game-9WQ6SOKj.css","./assets/Game-B1msBE9T.js","./assets/Game-B6jOgP1G.js","./assets/Game-B8by8Yo6.js","./assets/Game-B9naT-N7.css","./assets/Game-BAIRnjOh.js","./assets/Game-BB24FNbk.css","./assets/Game-BCPrRnqx.css","./assets/Game-BCYNlGYl.css","./assets/Game-BFpwb-6Z.css","./assets/Game-BGS0p4kr.css","./assets/Game-BOKpGqAg.js","./assets/Game-BPjEFDD8.js","./assets/Game-BW5gSa2I.js","./assets/Game-BY39wXOF.css","./assets/Game-BZ6LT4Aq.js","./assets/Game-BcVap6a3.css","./assets/Game-Bc_cKlGV.css","./assets/Game-BeHkAz5Q.js","./assets/Game-BfVO9uEQ.css","./assets/Game-BgSX0wsJ.js","./assets/Game-BhFrBqw_.js","./assets/Game-Bj1isMah.css","./assets/Game-BjK4nIBJ.js","./assets/Game-BkAoaeaB.css","./assets/Game-BkVQ4n1o.css","./assets/Game-BoD2gFgy.js","./assets/Game-BphMHYHv.css","./assets/Game-BqETmTLz.css","./assets/Game-BtcsDZ0M.js","./assets/Game-Buzd0GGo.css","./assets/Game-BvDsT7zg.js","./assets/Game-Bxq8bViL.js","./assets/Game-By53QlNc.js","./assets/Game-C-xCu901.js","./assets/Game-C1wLiKo3.js","./assets/Game-C32vnfzz.css","./assets/Game-C3CCZLq5.js","./assets/Game-C3LiKlz3.css","./assets/Game-C5Mc-UQM.js","./assets/Game-C6N3b5oi.css","./assets/Game-C9bVGKRt.js","./assets/Game-CCVDC5qh.js","./assets/Game-CDkpr9L-.js","./assets/Game-CEb-kJJl.css","./assets/Game-CFZOmH76.js","./assets/Game-CFpn7PKe.css","./assets/Game-CG9LJX4F.css","./assets/Game-CGs9Hiay.js","./assets/Game-CGusLF5D.css","./assets/Game-CHVzzSNc.css","./assets/Game-CHWfUtRy.css","./assets/Game-CIehtvio.css","./assets/Game-CJDqhx_w.js","./assets/Game-CLbN1iHd.js","./assets/Game-COmZKilP.css","./assets/Game-CQAb64Fl.css","./assets/Game-CV-umk0i.js","./assets/Game-CVGAYFba.js","./assets/Game-CZ1Kt0Os.css","./assets/Game-CaiPminm.js","./assets/Game-CgCnoCYz.js","./assets/Game-ChvpbA1J.css","./assets/Game-Cl5MDmkI.js","./assets/Game-CsZ8cmey.js","./assets/Game-CtwexFOh.js","./assets/Game-D-MYHpv2.css","./assets/Game-D1AzIkFp.css","./assets/Game-D5qPhgoA.css","./assets/Game-D7KiuV63.js","./assets/Game-DA2NLXRW.css","./assets/Game-DA3wKEtj.js","./assets/Game-DD5JW3UQ.css","./assets/Game-DHp4Pg14.js","./assets/Game-DI7ZJNB_.js","./assets/Game-DKvjyJF_.css","./assets/Game-DLiBPGCt.js","./assets/Game-DU6L-rhS.js","./assets/Game-DU8DWm6K.js","./assets/Game-D_0nANNN.css","./assets/Game-DdOytdc0.js","./assets/Game-Djz-cOy3.css","./assets/Game-DpTvg9z2.css","./assets/Game-Dr-3UbYR.css","./assets/Game-DrI2u3te.css","./assets/Game-Dsc5yTbU.js","./assets/Game-DuPHhQzn.css","./assets/Game-Duh-X1-V.js","./assets/Game-Dv5rpfaq.css","./assets/Game-Dva2WJ_Q.js","./assets/Game-Dw7PX-cv.js","./assets/Game-DwTJv38b.js","./assets/Game-DxyTFj2_.js","./assets/Game-HK7Qd1dj.css","./assets/Game-JndoXyXl.js","./assets/Game-K78h2NHM.css","./assets/Game-Lwyx6uOj.css","./assets/Game-M0eClV9t.css","./assets/Game-N9zSVZFQ.js","./assets/Game-QYVRpDvz.css","./assets/Game-VFIhAFMM.css","./assets/Game-_-xFdWBf.css","./assets/Game-bDXDXhdK.js","./assets/Game-cN6pqzRc.css","./assets/Game-drQRuSFv.css","./assets/Game-gimBY3KP.js","./assets/Game-gxy4hQKW.css","./assets/Game-jktlsb07.css","./assets/Game-nFduabQ5.css","./assets/Game-nhOnK5O_.css","./assets/Game-oxnl8iVc.js","./assets/Game-pLiM5QLx.css","./assets/Game-w_XrFXyU.js","./assets/Game-wr_sM_A7.js","./assets/Game-yVs40ddV.js","./assets/GameControls-CFfC1ux2.js","./assets/GameFrame-B9Vo01nP.js","./assets/Grid-DMCpxGMG.js","./assets/LetterGrid-DpjXskBP.css","./assets/LetterGrid-DqW1tjwQ.js","./assets/LetterKeys-C7HIzGPY.css","./assets/LetterKeys-hYvsz0FH.js","./assets/Pile-DMQSH2f5.js","./assets/PixelArt-wTRZDq-W.js","./assets/PlayRow-C-LDCv6t.js","./assets/SettingsScreen-DF09LDlv.js","./assets/Solitaire-Btp3jgQp.css","./assets/Solitaire-DK51qLgx.js","./assets/ThemePicker-8zwLLbs8.js","./assets/ThemePicker-CqrsnzUS.css","./assets/Token-CrOROtON.js","./assets/TrickTable-BB0dJ_82.css","./assets/TrickTable-Dc3WRElf.js","./assets/ai-2IYTcU2t.js","./assets/ai-Bte4eGyR.js","./assets/ai-C0HYhUzf.js","./assets/ai-C0bLjYJf.js","./assets/ai-CQpZYcWd.js","./assets/ai-CV5yc5KK.js","./assets/ai-CcdCCBRZ.js","./assets/ai-CoTC9Awi.js","./assets/ai-DG0xO33g.js","./assets/ai-DIMlkTXM.js","./assets/ai-DK5T81N2.js","./assets/ai-DLYIFTCh.js","./assets/ai-Dcq02V4m.js","./assets/ai-DuFkqNmV.js","./assets/ai-kNxfn3J8.js","./assets/ai.worker-BA5Gihra.js","./assets/ai.worker-BK6xLLCN.js","./assets/ai.worker-BxpiZioi.js","./assets/ai.worker-BzKnbV1f.js","./assets/ai.worker-CH4TAcZZ.js","./assets/ai.worker-C_9HrFac.js","./assets/ai.worker-D5aPkgJu.js","./assets/ai.worker-DACvdrO3.js","./assets/ai.worker-DCJyWktz.js","./assets/ai.worker-DRlkO4jK.js","./assets/ai.worker-Dg5SHDsl.js","./assets/ai.worker-DgHvG27v.js","./assets/ai.worker-Fr0_iRJ7.js","./assets/ai.worker-HNID0ljO.js","./assets/ai.worker-m2GV4KPG.js","./assets/board-Cmu1jqA1.css","./assets/bridge-CzKpIzF-.js","./assets/cat-acts-HNMqp6bQ.js","./assets/data-anagrams-D23TGuvd.js","./assets/data-cryptogram-DMmIZRnu.js","./assets/data-five-letter-CElP281o.js","./assets/data-freecell-CbQdP0f3.js","./assets/data-golf-4iLM0JJW.js","./assets/data-groups-CffyKhiW.js","./assets/data-hangman-DhhMDzM3.js","./assets/data-klondike-C-NGs4Cp.js","./assets/data-letter-box-C1EiqdXa.js","./assets/data-letter-paths-DgEfuOZz.js","./assets/data-mini-crossword-DAwD8eO3.js","./assets/data-pyramid-C7u0cawP.js","./assets/data-spelling-hive-aLei9Pdt.js","./assets/data-spider-BOGjIPi1.js","./assets/data-swap-grid-in4MPpBr.js","./assets/data-theme-strands-D-wbc-Hz.js","./assets/data-tripeaks-DzGC8d21.js","./assets/data-word-grid-hGj5OO7b.js","./assets/data-word-ladder-CINv7AXE.js","./assets/data-word-search-BfHmHo_3.js","./assets/data-words-BWQEkZLo.js","./assets/deal-C7tu8w4O.js","./assets/deal-bank-D3O7Gfop.js","./assets/drag-CKgM_1M-.js","./assets/index-BkXE3iRj.css","./assets/index-Cf-at3y5.js","./assets/keyboard-Ce2PUAyf.js","./assets/kit-BGiQzJox.js","./assets/level-stats-DSoUgCYN.js","./assets/lexicon-1dcHlaDS.js","./assets/meta-Bk8q0nVA.js","./assets/meta-BnOXTXkY.js","./assets/meta-C18kWaq5.js","./assets/meta-C6tP4L4C.js","./assets/meta-CYZmHrx5.js","./assets/meta-CheTlvTM.js","./assets/meta-Ck__rvYT.js","./assets/meta-Cro3kLia.js","./assets/meta-CylaKRiK.js","./assets/meta-DBBU4rX8.js","./assets/meta-DEOCxP5e.js","./assets/meta-DOZf1WOk.js","./assets/meta-Do3OdS7W.js","./assets/meta-DySDOpHo.js","./assets/meta-UC0nuxaE.js","./assets/meta-WLU9DNiq.js","./assets/meta-aou2j_Lf.js","./assets/meta-lgveuDvZ.js","./assets/metas-BgT8Qm00.js","./assets/motion-DvJlfckv.js","./assets/order-Cx3XBN-h.js","./assets/pieces-DHP4QsmY.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/search-Cu2uZGL9.js","./assets/session-9cqTcPMp.js","./assets/share-Ba4wPI1J.js","./assets/share-BpW4Lymi.css","./assets/token--k6OM2eZ.css","./assets/updates-BgtGYvq9.js","./assets/useMatch-C6hYH5iu.js","./assets/useMatch-D9bProGg.css","./assets/usePuzzle-2auiLX4u.js","./assets/usePuzzle-D1BLWYi8.css","./assets/words-CPwZAK0v.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
