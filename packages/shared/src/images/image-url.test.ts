import { expect, test } from 'bun:test'

import { getImagePath, getImageUrl } from './image-url'

test('builds the site-relative path from the stored key', () => {
    expect(getImagePath('dota-2/abaddon.webp')).toBe(
        '/game-images/dota-2/abaddon.webp'
    )
})

test('builds the absolute URL on the website origin from the stored key', () => {
    expect(getImageUrl('dota-2/abaddon.webp')).toBe(
        'https://pixelguessgame.com/game-images/dota-2/abaddon.webp'
    )
})
