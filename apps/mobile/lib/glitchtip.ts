import { glitchtipOptions } from '@jubstaa/glitchtip'
import * as Sentry from '@sentry/react-native'

export function initGlitchtip(dsn: string | undefined): void {
    if (!dsn) return
    Sentry.init({
        ...glitchtipOptions,
        dsn,
        enableAutoSessionTracking: false,
        environment: __DEV__ ? 'development' : 'production',
    })
}
