import { act, fireEvent } from '@testing-library/react'
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils'

export const showAdSlots = () =>
    act(async () => {
        mockAllIsIntersecting(true)
        await Promise.resolve()
    })

export const adScript = () =>
    document.querySelector<HTMLScriptElement>('script[src*="adsbygoogle.js"]')

export const finishAdScript = async () => {
    const script = adScript()

    if (!script) {
        throw new Error('expected the AdSense script to be requested')
    }

    await act(async () => {
        fireEvent.load(script)
        await Promise.resolve()
    })
}
