import type { Config } from '@react-router/dev/config'

import { categories, DIFFICULTY_CONFIG } from '@pixel-guess/shared'

export default {
    appDirectory: 'src',
    buildDirectory: 'dist',
    prerender: ({ getStaticPaths }) => [
        ...getStaticPaths(),
        ...categories.flatMap(({ slug }) =>
            Object.keys(DIFFICULTY_CONFIG).map(
                difficulty => `/${slug}/${difficulty}`
            )
        ),
    ],
    ssr: false,
} satisfies Config
