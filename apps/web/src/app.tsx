import type { ReactNode } from 'react'

import {
    createBrowserRouter,
    Outlet,
    RouterProvider,
    ScrollRestoration,
} from 'react-router'

import { Footer } from './layout/footer'
import { HomePage } from './pages/home/home'

const Shell = ({ children }: { children: ReactNode }) => (
    <div className="flex min-h-dvh flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
    </div>
)

const Layout = () => (
    <>
        <ScrollRestoration />
        <Shell>
            <Outlet />
        </Shell>
    </>
)

const HydrateFallback = () => (
    <Shell>
        <title>Pixel Guess</title>
        <p className="sr-only" role="status">
            Loading…
        </p>
    </Shell>
)

const router = createBrowserRouter([
    {
        children: [
            { element: <HomePage />, path: '/' },
            {
                lazy: async () => ({
                    Component: (await import('./pages/info/about')).AboutPage,
                }),
                path: '/about',
            },
            {
                lazy: async () => ({
                    Component: (await import('./pages/info/how-to-play'))
                        .HowToPlayPage,
                }),
                path: '/how-to-play',
            },
            {
                lazy: async () => ({
                    Component: (await import('./pages/legal/privacy-policy'))
                        .PrivacyPolicyPage,
                }),
                path: '/privacy-policy',
            },
            {
                lazy: async () => ({
                    Component: (await import('./pages/legal/terms-of-service'))
                        .TermsOfServicePage,
                }),
                path: '/terms-of-service',
            },
            {
                lazy: {
                    Component: async () =>
                        (await import('./pages/game/game')).GamePage,
                    loader: async () =>
                        (await import('./pages/game/game-loader')).gameLoader,
                },
                path: '/:categorySlug/:difficulty',
            },
            {
                lazy: async () => ({
                    Component: (await import('./pages/not-found')).NotFoundPage,
                }),
                path: '*',
            },
        ],
        element: <Layout />,
        HydrateFallback,
    },
])

export const App = () => <RouterProvider router={router} />
