import { glitchtipOptions } from '@jubstaa/glitchtip'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const sentry = vi.hoisted(() => ({ init: vi.fn() }))

vi.mock('@sentry/react', () => sentry)

const { initGlitchtip } = await import('./glitchtip')

beforeEach(() => {
    vi.clearAllMocks()
})

describe('initGlitchtip', () => {
    it.each([undefined, ''])('does not initialise for DSN %s', dsn => {
        initGlitchtip(dsn)
        expect(sentry.init).not.toHaveBeenCalled()
    })

    it('initialises with the shared privacy options', () => {
        initGlitchtip('https://key@errors.example/1')
        expect(sentry.init).toHaveBeenCalledWith(
            expect.objectContaining({
                ...glitchtipOptions,
                dsn: 'https://key@errors.example/1',
            })
        )
    })
})
