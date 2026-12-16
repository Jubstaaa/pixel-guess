import { Adsense } from '@ctrl/react-adsense'
import { Suspense, use } from 'react'
import { useInView } from 'react-intersection-observer'
import { useLocation } from 'react-router'

import { AD_CLIENT, loadAdScript } from './ad-script'
import { useFirstInteraction } from './use-first-interaction'

const adSizes = {
    banner: { box: 'w-117 h-15', height: 60, width: 468 },
    largeMobileBanner: { box: 'w-80 h-25', height: 100, width: 320 },
    mobileBanner: { box: 'w-80 h-12.5', height: 50, width: 320 },
    wideSkyscraper: { box: 'w-40 h-150', height: 600, width: 160 },
}

export interface AdPlacement {
    size: AdSize
    slot: null | string
}

export type AdSize = keyof typeof adSizes

interface AdSlotProps {
    className?: string
    placement: AdPlacement
}

export const AdSlot = ({
    className = '',
    placement: { size, slot },
}: AdSlotProps) => {
    const { pathname } = useLocation()

    if (!slot) {
        return null
    }

    return (
        <aside
            aria-label="Advertisement"
            className={`flex flex-col items-center justify-center gap-1 ${className}`}>
            <span className="text-[11px] leading-none uppercase tracking-wide text-muted-foreground">
                Advertisement
            </span>
            {}
            <AdBox key={pathname} size={size} slot={slot} />
        </aside>
    )
}

const AdBox = ({ size, slot }: { size: AdSize; slot: string }) => {
    const { box, height, width } = adSizes[size]
    const interacted = useFirstInteraction()
    const { inView, ref } = useInView({
        rootMargin: '200px',
        triggerOnce: true,
    })

    return (
        <div ref={ref} className={box} data-ad-box>
            {interacted && inView && (
                <Suspense fallback={null}>
                    <Ad height={height} slot={slot} width={width} />
                </Suspense>
            )}
        </div>
    )
}

const Ad = ({
    height,
    slot,
    width,
}: {
    height: number
    slot: string
    width: number
}) =>
    use(loadAdScript()) && (
        <Adsense
            client={AD_CLIENT}
            format=""
            slot={slot}
            style={{ display: 'inline-block', height, width }}
        />
    )
