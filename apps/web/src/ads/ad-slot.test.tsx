import { act, fireEvent, render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, test, vi } from 'vitest'

import type { AdSize, AdSlot as AdSlotComponent } from './ad-slot'

import { adScript, finishAdScript, showAdSlots } from './ad-script-test-utils'

const html = readFileSync(
    path.resolve(import.meta.dirname, '../root.tsx'),
    'utf8'
)

declare global {
    interface Window {
        adsbygoogle?: unknown[]
    }
}

let AdSlot: typeof AdSlotComponent

beforeEach(async () => {
    vi.resetModules()
    delete window.adsbygoogle
    adScript()?.remove()
    ;({ AdSlot } = await import('./ad-slot'))
})

const renderAt = (
    slot: null | string,
    path = '/movies/easy',
    size: AdSize = 'largeMobileBanner'
) => {
    const router = createMemoryRouter(
        [{ element: <AdSlot placement={{ size, slot }} />, path: '*' }],
        { initialEntries: [path] }
    )

    return { router, ...render(<RouterProvider router={router} />) }
}

const ad = () => document.querySelector('ins.adsbygoogle')

const runAdSense = () => {
    const errors: string[] = []

    const fill = () => {
        const empty = document.querySelector(
            'ins.adsbygoogle:not([data-adsbygoogle-status])'
        )

        if (empty) {
            empty.setAttribute('data-adsbygoogle-status', 'done')
        } else {
            errors.push('no empty ins')
        }

        return 0
    }

    window.adsbygoogle?.forEach(fill)
    window.adsbygoogle = Object.assign([], { push: fill })

    return errors
}

describe('AdSlot', () => {
    test('renders nothing until a slot id is configured', () => {
        const { container } = renderAt(null)

        expect(container.innerHTML).toBe('')
    })

    test.each([
        ['banner', 'w-117 h-15', 468, 60],
        ['largeMobileBanner', 'w-80 h-25', 320, 100],
        ['mobileBanner', 'w-80 h-12.5', 320, 50],
        ['wideSkyscraper', 'w-40 h-150', 160, 600],
    ] as const)(
        'reserves the %s box before anything loads and fills it exactly',
        async (size, classes, width, height) => {
            const { container } = renderAt('1234567890', '/movies/easy', size)
            const box = container.querySelector('[data-ad-box]')

            for (const name of classes.split(' ')) {
                expect(box?.classList).toContain(name)
            }

            fireEvent.keyDown(window)
            await showAdSlots()
            await finishAdScript()
            await vi.waitFor(() => expect(ad()).not.toBeNull())
            expect(ad()?.getAttribute('style')).toContain(`width: ${width}px`)
            expect(ad()?.getAttribute('style')).toContain(`height: ${height}px`)
        }
    )

    test('requests no ad and loads no script before the visitor interacts', async () => {
        renderAt('1234567890')
        await showAdSlots()
        expect(ad()).toBeNull()
        expect(window.adsbygoogle).toBeUndefined()
    })

    test('requests no ad while the slot is off screen', () => {
        renderAt('1234567890')
        act(() => mockAllIsIntersecting(false))
        fireEvent.pointerDown(window)
        expect(ad()).toBeNull()
    })

    test('requests a fixed-size ad once visible and the visitor has interacted', async () => {
        renderAt('1234567890')
        fireEvent.keyDown(window)
        await showAdSlots()
        await finishAdScript()
        await vi.waitFor(() => expect(ad()).not.toBeNull())

        expect(ad()?.getAttribute('data-ad-client')).toBe(
            'ca-pub-5250650495212334'
        )
        expect(ad()?.getAttribute('data-ad-slot')).toBe('1234567890')
        expect(adScript()?.src).toBe(
            'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5250650495212334'
        )
        expect(window.adsbygoogle).toEqual([{}])
    })

    test('requests a new ad for each page of the single-page app', async () => {
        const { router } = renderAt('1234567890')

        fireEvent.scroll(window)
        await showAdSlots()
        await finishAdScript()
        await vi.waitFor(() => expect(ad()).not.toBeNull())
        const first = ad()

        await act(() => router.navigate('/flags/hard'))
        await showAdSlots()
        await vi.waitFor(() => expect(ad()).not.toBe(first))

        expect(ad()).not.toBeNull()
        expect(window.adsbygoogle).toHaveLength(2)
        expect(
            document.querySelectorAll('script[src*="adsbygoogle.js"]')
        ).toHaveLength(1)
    })

    test('leaves no request behind when the visitor moves on before the script loads', async () => {
        const { router } = renderAt('1234567890')

        fireEvent.pointerDown(window)
        await showAdSlots()
        await vi.waitFor(() => expect(adScript()).not.toBeNull())

        await act(() => router.navigate('/flags/hard'))
        await showAdSlots()

        const errors = runAdSense()

        await finishAdScript()
        await vi.waitFor(() =>
            expect(ad()?.getAttribute('data-adsbygoogle-status')).toBe('done')
        )
        expect(errors).toEqual([])
    })

    test('requests no ad when the script is blocked', async () => {
        renderAt('1234567890')
        fireEvent.keyDown(window)
        await showAdSlots()
        await vi.waitFor(() => expect(adScript()).not.toBeNull())

        await act(async () => {
            fireEvent.error(adScript()!)
            await Promise.resolve()
        })

        expect(ad()).toBeNull()
        expect(window.adsbygoogle).toBeUndefined()
    })
})

describe('root layout', () => {
    test('does not put the AdSense code on every page up front', () => {
        expect(html).not.toContain('adsbygoogle')
        expect(html).not.toContain('enable_page_level_ads')
    })
})
