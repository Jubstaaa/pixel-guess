import { glitchtipOptions } from '@jubstaa/glitchtip'
import * as Sentry from '@sentry/react'

export function initGlitchtip(dsn: string | undefined): void {
    if (!dsn) return
    Sentry.init({
        ...glitchtipOptions,
        dsn,
        environment: import.meta.env.MODE,
        release: import.meta.env.VITE_RELEASE_ID,
    })
}
