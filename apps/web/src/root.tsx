import './global.css'

import type { ReactNode } from 'react'

import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import { Footer } from './layout/footer'

export const meta = () => [{ title: 'Pixel Guess' }]

export const Layout = ({ children }: { children: ReactNode }) => (
    <html lang="en">
        <head>
            <meta charSet="UTF-8" />
            <meta
                content="width=device-width, initial-scale=1"
                name="viewport"
            />
            <meta
                content="object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests"
                httpEquiv="Content-Security-Policy"
            />
            <meta content="strict-origin-when-cross-origin" name="referrer" />
            <meta content="Pixel Guess" name="author" />
            <meta content="app-id=6760237625" name="apple-itunes-app" />
            <meta content="Pixel Guess" property="og:site_name" />
            <meta content="en_US" property="og:locale" />
            <meta content="website" property="og:type" />
            <meta content="summary_large_image" name="twitter:card" />
            <link
                href="/favicon-32x32.png"
                rel="icon"
                sizes="32x32"
                type="image/png"
            />
            <link
                href="/favicon-16x16.png"
                rel="icon"
                sizes="16x16"
                type="image/png"
            />
            <link
                href="/apple-touch-icon.png"
                rel="apple-touch-icon"
                sizes="180x180"
            />
            <link href="/site.webmanifest" rel="manifest" />
            <Meta />
            <Links />
        </head>
        <body>
            {children}
            <ScrollRestoration />
            <Scripts />
        </body>
    </html>
)

const Shell = ({ children }: { children: ReactNode }) => (
    <div className="flex min-h-dvh flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
    </div>
)

export const HydrateFallback = () => (
    <Shell>
        <p className="sr-only" role="status">
            Loading…
        </p>
    </Shell>
)

const App = () => (
    <Shell>
        <Outlet />
    </Shell>
)

export default App
