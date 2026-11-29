import { stripDiacritics } from '../src/text/strip-diacritics'

export function toFileName(name: string): string {
    return (
        stripDiacritics(name.toLowerCase())
            .replaceAll(/[^a-z0-9]+/g, '-')
            .replaceAll(/^-+|-+$/g, '') || 'unnamed'
    )
}
