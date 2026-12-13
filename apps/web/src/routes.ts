import type { RouteConfig } from '@react-router/dev/routes'

import { index, route } from '@react-router/dev/routes'

export default [
    index('pages/home/home.tsx'),
    route('about', 'pages/info/about.tsx'),
    route('how-to-play', 'pages/info/how-to-play.tsx'),
    route('privacy-policy', 'pages/legal/privacy-policy.tsx'),
    route('terms-of-service', 'pages/legal/terms-of-service.tsx'),
    route(':categorySlug/:difficulty', 'pages/game/game.tsx'),
    route('*', 'pages/not-found.tsx'),
] satisfies RouteConfig
