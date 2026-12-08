/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

import { preloadGameChunk } from './preload-game-chunk'

export default defineConfig({
    plugins: [react(), tailwindcss(), preloadGameChunk()],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        },
        dedupe: ['react', 'react-dom'],
    },
    test: {
        deps: {
            optimizer: {
                client: {
                    enabled: true,
                    include: [
                        '@ctrl/react-adsense',
                        '@testing-library/react',
                        'cmdk',
                        'lucide-react',
                        'react-intersection-observer',
                        'radix-ui',
                        'react-router',
                    ],
                },
            },
        },
        environment: 'jsdom',
        restoreMocks: true,
        setupFiles: ['./src/test-setup.ts'],
        unstubGlobals: true,
    },
})
