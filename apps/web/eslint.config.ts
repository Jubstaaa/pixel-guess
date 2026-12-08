import { react } from '@jubstaa/config/eslint/react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...react({
        generated: ['src/components/ui/**'],
        refresh: 'vite',
        tsconfigRootDir: import.meta.dirname,
    }),
])
