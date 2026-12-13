export const SITE_ORIGIN = 'https://pixelguessgame.com'

export const getImagePath = (key: string): string => `/game-images/${key}`

export const getImageUrl = (key: string): string =>
    `${SITE_ORIGIN}${getImagePath(key)}`
