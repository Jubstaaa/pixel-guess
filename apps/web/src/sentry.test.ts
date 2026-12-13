import { beforeEach, describe, expect, it, vi } from 'vitest'

const sentry = vi.hoisted(() => ({ init: vi.fn() }))

vi.mock('@sentry/react', () => sentry)

const { initSentry } = await import('./sentry')

beforeEach(() => {
    vi.clearAllMocks()
})

describe('initSentry', () => {
    it.each([undefined, ''])('does not initialise for DSN %s', dsn => {
        initSentry(dsn)
        expect(sentry.init).not.toHaveBeenCalled()
    })

    it('initialises errors only, without personal data, breadcrumbs or sessions', () => {
        initSentry('https://key@errors.example/1')
        const [options] = sentry.init.mock.calls[0] ?? []

        expect(options).toMatchObject({
            dataCollection: {
                cookies: false,
                httpHeaders: false,
                urlQueryParams: false,
                userInfo: false,
            },
            dsn: 'https://key@errors.example/1',
            maxBreadcrumbs: 0,
            sendClientReports: false,
        })
        expect(options).not.toHaveProperty('tracesSampleRate')
        expect(
            options.integrations([
                { name: 'BrowserSession' },
                { name: 'Dedupe' },
            ])
        ).toEqual([{ name: 'Dedupe' }])
    })
})
