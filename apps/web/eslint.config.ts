import { react } from '@jubstaa/config/eslint/react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...react({
        generated: ['src/components/ui/**'],
        refresh: 'react-router',
        tsconfigRootDir: import.meta.dirname,
    }),
])
