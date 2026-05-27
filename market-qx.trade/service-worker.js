if (!self.define) {
    let e, r = {};
    const a = (a, o) => (a = new URL(a + ".js", o).href, r[a] || new Promise((r => {
        if ("document" in self) {
            const e = document.createElement("script");
            e.src = a, e.onload = r, document.head.appendChild(e)
        } else e = a, importScripts(a), r()
    })).then((() => {
        let e = r[a];
        if (!e) throw new Error(`Module ${a} didn’t register its module`);
        return e
    })));
    self.define = (o, s) => {
        const c = e || ("document" in self ? document.currentScript.src : "") || location.href;
        if (r[c]) return;
        let n = {};
        const t = e => a(e, c),
            l = {
                module: {
                    uri: c
                },
                exports: n,
                require: t
            };
        r[c] = Promise.all(o.map((e => l[e] || t(e)))).then((e => (s(...e), n)))
    }
}
define(["./workbox-8d12a542"], (function(e) {
    "use strict";
    importScripts("/js/sw-pwa-redirect.js"), self.skipWaiting(), e.clientsClaim(), e.precacheAndRoute([{
        url: "/trade-room/react/101.83e77ee348027f211ba5.js",
        revision: null
    }, {
        url: "/trade-room/react/149.9b9a185737d3910746bf.js",
        revision: null
    }, {
        url: "/trade-room/react/176.3dce45485e63d6665897.css",
        revision: null
    }, {
        url: "/trade-room/react/176.a1bd8e877be82282b57f.js",
        revision: null
    }, {
        url: "/trade-room/react/218.67f3bcd673ff94cf7869.css",
        revision: null
    }, {
        url: "/trade-room/react/293.02506c9a41e9c3657c3d.js",
        revision: null
    }, {
        url: "/trade-room/react/301.2fafd96738e61b3b1d5e.css",
        revision: null
    }, {
        url: "/trade-room/react/301.9cde346472c73c23187e.js",
        revision: null
    }, {
        url: "/trade-room/react/313.715fd515040ab40dc56d.js",
        revision: null
    }, {
        url: "/trade-room/react/313.a7391968d8cd5edbafb8.css",
        revision: null
    }, {
        url: "/trade-room/react/397.6930c6ea61443eb1e335.js",
        revision: null
    }, {
        url: "/trade-room/react/420.1e7e6145eb0bedde9471.css",
        revision: null
    }, {
        url: "/trade-room/react/420.244cdc34ca951352bc55.js",
        revision: null
    }, {
        url: "/trade-room/react/499.a866555795694c76d354.js",
        revision: null
    }, {
        url: "/trade-room/react/548.38c4eb578552348498b0.js",
        revision: null
    }, {
        url: "/trade-room/react/560.f572bb4cb045e6f6203c.js",
        revision: null
    }, {
        url: "/trade-room/react/609.16276c4c12b350f2d129.css",
        revision: null
    }, {
        url: "/trade-room/react/609.6d08ae73a04e301decb7.js",
        revision: null
    }, {
        url: "/trade-room/react/637.c73e8e72fff97984d691.js",
        revision: null
    }, {
        url: "/trade-room/react/752.2980f97df24c95ddd5a5.css",
        revision: null
    }, {
        url: "/trade-room/react/752.38af497e49a25ffb43f3.js",
        revision: null
    }, {
        url: "/trade-room/react/902.15974601489fccaeb466.css",
        revision: null
    }, {
        url: "/trade-room/react/902.1903b1ef50b3a5b1a0af.js",
        revision: null
    }, {
        url: "/trade-room/react/950.147d119e0bc905228d54.js",
        revision: null
    }, {
        url: "/trade-room/react/account.27c24a47e53472e530e4.js",
        revision: null
    }, {
        url: "/trade-room/react/account.cf114c9c15dd40d1d890.css",
        revision: null
    }, {
        url: "/trade-room/react/analytics.1cee67059eee7dc9bc3c.js",
        revision: null
    }, {
        url: "/trade-room/react/analytics.e74bc53350c0d8aabb80.css",
        revision: null
    }, {
        url: "/trade-room/react/app.9599cecd05f242681951.css",
        revision: null
    }, {
        url: "/trade-room/react/app.dfae168522d6811836ca.js",
        revision: null
    }, {
        url: "/trade-room/react/chart.6cbcd10e20c0f3994692.js",
        revision: null
    }, {
        url: "/trade-room/react/chart.e700836e9b9a26dc0d07.css",
        revision: null
    }, {
        url: "/trade-room/react/contacts.a773924e56fe0a149e3c.js",
        revision: null
    }, {
        url: "/trade-room/react/deposit.077c63159ad55b76811d.js",
        revision: null
    }, {
        url: "/trade-room/react/images/10e8cf40c997fb81732d.svg",
        revision: null
    }, {
        url: "/trade-room/react/images/1adb0b3c38ca980691ee.png",
        revision: null
    }, {
        url: "/trade-room/react/images/37a977ea195d6573ec75.png",
        revision: null
    }, {
        url: "/trade-room/react/images/3a20a8698ffcab53ee22.png",
        revision: null
    }, {
        url: "/trade-room/react/images/4b111b3b62569f3f77d0.png",
        revision: null
    }, {
        url: "/trade-room/react/images/701f8b64b2a60a602fd0.png",
        revision: null
    }, {
        url: "/trade-room/react/images/86b3169cdc38f0881176.svg",
        revision: null
    }, {
        url: "/trade-room/react/market.332a763d7d0369f154bc.js",
        revision: null
    }, {
        url: "/trade-room/react/market.69dfc53ff98df279b70e.css",
        revision: null
    }, {
        url: "/trade-room/react/page.bdcfd36e4c15966c1684.js",
        revision: null
    }, {
        url: "/trade-room/react/pendingTrades.451cbe05a4e21af2db33.js",
        revision: null
    }, {
        url: "/trade-room/react/pendingTrades.96140cd66e9818827662.css",
        revision: null
    }, {
        url: "/trade-room/react/runtime.01fb823c8910bc3c0c10.js",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaCreateRequest.0197634ba57bfd61d39c.js",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaCreateRequest.f9f3c843243ccaa5cbd3.css",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaFaq.62d467c33dc2e6aa541d.js",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaFaq.7432e1fb929e0f8b24b0.css",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaRequest.08232cd9569f49ac7c88.js",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaRequest.edc6a3f4303a21070189.css",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaRequests.c511f7e078c1bc6b84b5.css",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaRequests.fbce5e96a0e16631d90f.js",
        revision: null
    }, {
        url: "/trade-room/react/supportSpaViewFile.e85b95c116703699e746.js",
        revision: null
    }, {
        url: "/trade-room/react/tournament.003b6c0912b196a1384a.css",
        revision: null
    }, {
        url: "/trade-room/react/tournament.7a19efa01a2abf0c957b.js",
        revision: null
    }, {
        url: "/trade-room/react/tournaments.003b6c0912b196a1384a.css",
        revision: null
    }, {
        url: "/trade-room/react/tournaments.4e75212af05c34139237.js",
        revision: null
    }, {
        url: "/trade-room/react/trades.0557573a8ffd98737b14.js",
        revision: null
    }, {
        url: "/trade-room/react/trades.d37524de4655c499e076.css",
        revision: null
    }, {
        url: "/trade-room/react/transactions.5836c897aad720d23ae1.css",
        revision: null
    }, {
        url: "/trade-room/react/transactions.cfd417e53117582859cf.js",
        revision: null
    }, {
        url: "/trade-room/react/uikit.7484aed9db530231c5e4.js",
        revision: null
    }, {
        url: "/trade-room/react/uikit.7ce0183c24d1cb172628.css",
        revision: null
    }, {
        url: "/trade-room/react/vendor.6bf69a7e2be3aaeb7c11.js.LICENSE.txt",
        revision: "9430a22d391bfcb4f2619a7736018ba2"
    }, {
        url: "/trade-room/react/videos/0de9aeb362a5562ed418.mp4",
        revision: null
    }, {
        url: "/trade-room/react/videos/22a3395453d04c27ef9c.mp4",
        revision: null
    }, {
        url: "/trade-room/react/withdrawal.ecdba94d556815bae19b.js",
        revision: null
    }], {}), e.cleanupOutdatedCaches(), e.registerRoute((({
        request: e,
        url: r
    }) => "navigate" === e.mode && !/^\/(manage|backend|color-admin|admin_theme)\//.test(r.pathname)), new e.NetworkFirst({
        cacheName: "pages",
        networkTimeoutSeconds: 3,
        plugins: []
    }), "GET"), e.registerRoute((({
        url: e
    }) => /\.(?:js|css)$/i.test(e.pathname) && /[?&]h=/.test(e.search) && !/^\/(manage|backend|color-admin|admin_theme)\//.test(e.pathname)), new e.CacheFirst({
        cacheName: "hashed-assets",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 2592e3
        })]
    }), "GET"), e.registerRoute((({
        url: e
    }) => /\.(?:js|css)$/i.test(e.pathname) && !/^\/(manage|backend|color-admin|admin_theme)\//.test(e.pathname)), new e.StaleWhileRevalidate({
        cacheName: "non-hashed-assets",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 50,
            maxAgeSeconds: 86400
        })]
    }), "GET"), e.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new e.StaleWhileRevalidate({
        cacheName: "google-fonts-stylesheets",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 10,
            maxAgeSeconds: 604800
        })]
    }), "GET"), e.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new e.CacheFirst({
        cacheName: "google-fonts-webfonts",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 30,
            maxAgeSeconds: 31536e3
        })]
    }), "GET"), e.registerRoute((({
        url: e
    }) => /\.(?:woff2?|eot|ttf|otf)/i.test(e.pathname) && !/^\/(manage|backend|color-admin|admin_theme)\//.test(e.pathname)), new e.StaleWhileRevalidate({
        cacheName: "fonts",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 80,
            maxAgeSeconds: 2592e3
        })]
    }), "GET"), e.registerRoute((({
        url: e
    }) => /\.(?:png|jpe?g|svg|gif|webp|avif|ico)$/i.test(e.pathname) && /\/trade-room\/react\/images\//.test(e.pathname)), new e.CacheFirst({
        cacheName: "hashed-images",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 50,
            maxAgeSeconds: 31536e3
        })]
    }), "GET"), e.registerRoute((({
        url: e
    }) => /\.(?:png|jpe?g|svg|gif|webp|avif|ico)$/i.test(e.pathname) && !/^\/(manage|backend|color-admin|admin_theme)\//.test(e.pathname)), new e.StaleWhileRevalidate({
        cacheName: "images",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 300,
            maxAgeSeconds: 604800
        })]
    }), "GET")
}));
//# sourceMappingURL=service-worker.js.map