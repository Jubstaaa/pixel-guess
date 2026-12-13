import { beforeEach, describe, expect, it, jest } from '@jest/globals'
import * as Sentry from '@sentry/react-native'

import { initSentry } from './sentry'

jest.mock('@sentry/react-native', () => ({ init: jest.fn() }))

describe('initSentry', () => {
    beforeEach(() => {
        jest.mocked(Sentry.init).mockClear()
    })

    it.each([undefined, ''])('does not initialise for DSN %p', dsn => {
        initSentry(dsn)
        expect(Sentry.init).not.toHaveBeenCalled()
    })

    it('initialises errors only, without personal data, breadcrumbs or sessions', () => {
        initSentry('https://key@errors.example/1')
        expect(Sentry.init).toHaveBeenCalledWith(
            expect.objectContaining({
                dsn: 'https://key@errors.example/1',
                enableAutoSessionTracking: false,
                maxBreadcrumbs: 0,
                sendClientReports: false,
            })
        )
    })
})
