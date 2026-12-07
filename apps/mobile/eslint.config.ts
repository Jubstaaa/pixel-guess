import { react } from '@jubstaa/config/eslint/react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...react({ generated: ['components/ui/**'], refresh: undefined }),
    {
        files: ['**/*.{ts,tsx}'],
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
    {
        files: ['app/_layout.tsx'],
        rules: {
            'react-refresh/only-export-components': [
                'error',
                {
                    allowCompoundComponents: true,
                    allowConstantExport: true,
                    extraHOCs: ['wrap'],
                },
            ],
        },
    },
])
