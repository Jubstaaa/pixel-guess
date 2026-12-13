import { react } from '@jubstaa/config/eslint/react'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['.react-router/**']),
    ...react({
        generated: ['src/components/ui/**'],
        refresh: 'vite',
        tsconfigRootDir: import.meta.dirname,
    }),
    {
        files: ['src/root.tsx', 'src/pages/**/*.tsx'],
        rules: {
            'react-refresh/only-export-components': [
                'error',
                {
                    allowConstantExport: true,
                    allowExportNames: [
                        'clientLoader',
                        'HydrateFallback',
                        'Layout',
                        'meta',
                    ],
                },
            ],
        },
    },
])
