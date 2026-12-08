import { cleanup } from '@testing-library/react'
import { cleanup as cleanupMedia, matchMedia } from 'mock-match-media'
import {
    resetIntersectionMocking,
    setupIntersectionMocking,
} from 'react-intersection-observer/test-utils'
import { afterEach, beforeEach, vi } from 'vitest'

beforeEach(() => {
    setupIntersectionMocking(vi.fn)
    vi.stubGlobal('matchMedia', matchMedia)
    vi.stubGlobal(
        'ResizeObserver',
        class {
            disconnect = vi.fn()
            observe = vi.fn()
            unobserve = vi.fn()
        }
    )
    Element.prototype.scrollIntoView = vi.fn()
})

afterEach(() => {
    cleanup()
    cleanupMedia()
    resetIntersectionMocking()
})
