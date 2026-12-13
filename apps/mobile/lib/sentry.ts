import * as Sentry from '@sentry/react-native'

export function initSentry(dsn: string | undefined): void {
    if (!dsn) {
        return
    }

    Sentry.init({
        dsn,
        enableAutoSessionTracking: false,
        environment: __DEV__ ? 'development' : 'production',
        ignoreErrors: [
            'AbortError',
            'The operation was aborted',
            'The user aborted a request',
            'Non-Error promise rejection captured',
        ],
        maxBreadcrumbs: 0,
        sendClientReports: false,
    })
}
