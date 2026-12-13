/// <reference types="vitest/config" />
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

const isTest = Boolean(process.env.VITEST)

export default defineConfig({
    build: {
        sourcemap: true,
    },
    plugins: [tailwindcss(), isTest ? react() : reactRouter()],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        },
        dedupe: ['react', 'react-dom'],
    },
    ...(isTest
        ? {}
        : { ssr: { external: ['react', 'react-dom'], noExternal: true } }),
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
