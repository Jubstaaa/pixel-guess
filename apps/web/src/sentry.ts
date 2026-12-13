import * as Sentry from '@sentry/react'

export function initSentry(dsn: string | undefined): void {
    if (!dsn) {
        return
    }

    Sentry.init({
        dataCollection: {
            cookies: false,
            databaseQueryData: false,
            genAI: { inputs: false, outputs: false },
            graphQL: { document: false, variables: false },
            httpBodies: [],
            httpHeaders: false,
            queues: false,
            stackFrameVariables: false,
            urlQueryParams: false,
            userInfo: false,
        },
        denyUrls: [
            /^chrome-extension:\/\//,
            /^moz-extension:\/\//,
            /^safari(-web)?-extension:\/\//,
        ],
        dsn,
        environment: import.meta.env.MODE,
        ignoreErrors: [
            'ResizeObserver loop completed with undelivered notifications.',
            'ResizeObserver loop limit exceeded',
            'AbortError',
            'The operation was aborted',
            'The user aborted a request',
            'Non-Error promise rejection captured',
        ],
        integrations: integrations =>
            integrations.filter(({ name }) => name !== 'BrowserSession'),
        maxBreadcrumbs: 0,
        release: import.meta.env.VITE_RELEASE_ID,
        sendClientReports: false,
    })
}
