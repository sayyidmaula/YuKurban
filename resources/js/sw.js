import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from 'workbox-precaching';
import { registerRoute, setCatchHandler } from 'workbox-routing';
import { NetworkOnly, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';

self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

// Cache gambar katalog & aset gambar dengan Stale-While-Revalidate (PRD Section 10)
registerRoute(
    ({ request }) => request.destination === 'image',
    new StaleWhileRevalidate({
        cacheName: 'images-cache',
        plugins: [
            new ExpirationPlugin({
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60,
            }),
        ],
    })
);

// Halaman dinamis dan semua transaksi network-only; offline fallback ke /offline.html
registerRoute(
    ({ request }) => request.mode === 'navigate',
    new NetworkOnly()
);

setCatchHandler(async ({ request }) => {
    if (request.destination === 'document' || request.mode === 'navigate') {
        const offlinePage = await matchPrecache('/offline.html');
        if (offlinePage) {
            return offlinePage;
        }
    }
    return Response.error();
});
