export const stripDiacritics = (value: string): string =>
    value.normalize('NFD').replaceAll(/\p{M}/gu, '')
