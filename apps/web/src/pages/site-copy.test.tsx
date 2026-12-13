import type { ComponentType } from 'react'
import type { MetaFunction } from 'react-router'

import { categories } from '@pixel-guess/shared'
import { render } from '@testing-library/react'
import { createRoutesStub, Meta } from 'react-router'
import { describe, expect, test, vi } from 'vitest'

import * as home from './home/home'
import * as about from './info/about'
import * as howToPlay from './info/how-to-play'
import * as terms from './legal/terms-of-service'
import * as notFound from './not-found'

vi.mock('../ads/ad-placements', () => ({
    adPlacements: {
        homeListMobile: { size: 'largeMobileBanner', slot: '1111111111' },
        homeListWide: { size: 'banner', slot: '2222222222' },
    },
}))

interface RouteModule {
    default: ComponentType
    meta: MetaFunction
}

const renderPage = ({ default: Page, meta }: RouteModule) => {
    const Stub = createRoutesStub([
        {
            Component: () => (
                <>
                    <Meta />
                    <Page />
                </>
            ),
            meta,
            path: '/',
        },
    ])

    render(<Stub />)
}

const pageText = () =>
    `${document.body.textContent} ${[...document.head.querySelectorAll('meta[name="description"]')].map(m => m.getAttribute('content')).join(' ')}`

describe.each([
    ['home', home],
    ['about', about],
    ['how to play', howToPlay],
    ['terms', terms],
])('%s copy', (_name, page) => {
    test('states the real number of categories', () => {
        renderPage(page)
        expect(pageText()).not.toMatch(/\d+\+ categories/i)
    })

    test('does not promise streak tracking', () => {
        renderPage(page)
        expect(pageText()).not.toMatch(/streak/i)
    })
})

test.each([
    ['home', home],
    ['about', about],
    ['how to play', howToPlay],
])('%s names the category count from the data', (_name, page) => {
    renderPage(page)
    expect(pageText()).toContain(`${categories.length} categories`)
})

test('the not-found page asks search engines not to index it', () => {
    renderPage(notFound)
    expect(
        document.head
            .querySelector('meta[name="robots"]')
            ?.getAttribute('content')
    ).toBe('noindex')
})
