export const stripDiacritics = (value: string): string =>
    value.normalize('NFD').replaceAll(/[̀-ͯ]/g, '')
