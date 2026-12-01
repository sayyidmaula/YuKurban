import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
        VitePWA({
            strategies: 'injectManifest',
            srcDir: 'resources/js',
            filename: 'sw.js',
            registerType: 'autoUpdate',
            injectRegister: false,
            scope: '/',
            manifest: {
                id: '/',
                name: 'YuKurban',
                short_name: 'YuKurban',
                description: 'Platform Tabungan dan Pembelian Hewan Kurban Amanah & Transparan',
                start_url: '/beranda',
                scope: '/',
                display: 'standalone',
                theme_color: '#14704D',
                background_color: '#FAFAF6',
                icons: [
                    {
                        src: '/icons/icon-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                        purpose: 'any',
                    },
                    {
                        src: '/icons/icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'any',
                    },
                    {
                        src: '/icons/icon-maskable-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'maskable',
                    },
                ],
            },
            injectManifest: {
                rollupFormat: 'iife',
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
                modifyURLPrefix: {
                    '': '/build/',
                },
                additionalManifestEntries: [
                    { url: '/offline.html', revision: '2' },
                    { url: '/favicon.ico', revision: '2' },
                    { url: '/icons/logo.png', revision: '2' },
                    { url: '/icons/icon-192x192.png', revision: '2' },
                    { url: '/icons/icon-512x512.png', revision: '2' },
                    { url: '/icons/icon-maskable-512x512.png', revision: '2' },
                ],
            },
        }),
    ],
});
