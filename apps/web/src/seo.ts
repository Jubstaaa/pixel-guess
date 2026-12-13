import type { MetaDescriptor } from 'react-router'

import { SITE_ORIGIN } from '@pixel-guess/shared'

interface PageMeta {
    description: string
    image?: { alt: string; url: string }
    pathname: string
    title: string
}

const logo = {
    alt: 'Pixel Guess: Fun Image Guessing Game',
    url: `${SITE_ORIGIN}/images/pixel_guess_logo.webp`,
}

export const pageMeta = ({
    description,
    image = logo,
    pathname,
    title,
}: PageMeta): MetaDescriptor[] => [
    { title },
    { content: description, name: 'description' },
    { content: title, property: 'og:title' },
    { content: description, property: 'og:description' },
    {
        content: `${SITE_ORIGIN}${pathname.replace(/\/+$/, '')}`,
        property: 'og:url',
    },
    { content: image.url, property: 'og:image' },
    { content: image.alt, property: 'og:image:alt' },
    { content: title, name: 'twitter:title' },
    { content: description, name: 'twitter:description' },
    { content: image.url, name: 'twitter:image' },
    {
        'script:ld+json': {
            '@context': 'https://schema.org',
            '@type': 'VideoGame',
            'description':
                'Join Pixel Guess and challenge yourself to guess hidden images, pixel by pixel.',
            'gamePlatform': 'Web',
            'genre': 'Puzzle',
            'name': 'Pixel Guess',
            'offers': {
                '@type': 'Offer',
                'price': '0.00',
                'priceCurrency': 'USD',
            },
        },
    },
]
