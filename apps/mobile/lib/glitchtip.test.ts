import { beforeEach, describe, expect, it, jest } from '@jest/globals'
import { glitchtipOptions } from '@jubstaa/glitchtip'
import * as Sentry from '@sentry/react-native'

import { initGlitchtip } from './glitchtip'

jest.mock('@sentry/react-native', () => ({ init: jest.fn() }))

describe('initGlitchtip', () => {
    beforeEach(() => {
        jest.mocked(Sentry.init).mockClear()
    })

    it.each([undefined, ''])('does not initialise for DSN %p', dsn => {
        initGlitchtip(dsn)
        expect(Sentry.init).not.toHaveBeenCalled()
    })

    it('initialises with the shared privacy options and no sessions', () => {
        initGlitchtip('https://key@errors.example/1')
        expect(Sentry.init).toHaveBeenCalledWith(
            expect.objectContaining({
                ...glitchtipOptions,
                dsn: 'https://key@errors.example/1',
                enableAutoSessionTracking: false,
            })
        )
    })
})
