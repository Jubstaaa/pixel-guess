import type { CategoryMeta } from './sources/category'

export interface CategoryModuleEntry {
    characterCount: number
    meta: Pick<CategoryMeta, 'exportName' | 'imageType' | 'name' | 'slug'>
}

const PRINT_WIDTH = 80

export function renderCategoriesModule(entries: CategoryModuleEntry[]): string {
    const items = entries
        .map(({ characterCount, meta }) => {
            const iconKey = serializeString(`categories/${meta.slug}.webp`)

            return `    {
        slug: '${meta.slug}',
        name: ${serializeString(meta.name)},
        icon: ${iconKey},
        characterCount: ${characterCount},
        imageType: '${meta.imageType}',
    }`
        })
        .join(',\n')

    return `import type { Category } from '../types'

export const categories: Category[] = [
${items},
]
`
}

export function renderCharacterLoadersModule(
    entries: CategoryModuleEntry[]
): string {
    const pairs = entries.map(
        ({ meta }) =>
            `    ${objectKey(meta.slug)}: async () =>\n        (await import('./characters/${meta.slug}')).${meta.exportName},`
    )

    return `import type { Character } from '../types'

export const characterLoaders: Record<string, () => Promise<Character[]>> = {
${pairs.join('\n')}
}
`
}

export function renderCharactersByCategoryModule(
    entries: CategoryModuleEntry[]
): string {
    const imports = entries.map(({ meta }) => `    ${meta.exportName},`)

    const pairs = entries.map(
        ({ meta }) => `    ${objectKey(meta.slug)}: ${meta.exportName},`
    )

    return `import type { Character } from '../types'

import {
${imports.join('\n')}
} from './characters'

export const charactersByCategory: Record<string, Character[]> = {
${pairs.join('\n')}
}
`
}

export function serializeCharacters(
    exportName: string,
    chars: { localKey: string; name: string }[]
): string {
    const header = `import type { Character } from '#types'

`
    const items = chars.map(({ localKey, name }) =>
        serializeCharacter(localKey, name)
    )
    const array = items.length === 0 ? '[]' : `[\n${items.join(',\n')},\n]`

    return header + `export const ${exportName}: Character[] = ${array}\n`
}

function objectKey(slug: string): string {
    return /^[a-z_$][\w$]*$/i.test(slug) ? slug : `'${slug}'`
}

function serializeCharacter(localKey: string, name: string): string {
    const nameStr = serializeString(name)
    const urlStr = serializeString(localKey)
    const compact = `    { imageUrl: ${urlStr}, name: ${nameStr} }`

    if (compact.length + 1 <= PRINT_WIDTH) {
        return compact
    }

    const urlLine = `        imageUrl: ${urlStr},`
    const urlFormatted =
        urlLine.length > PRINT_WIDTH
            ? `        imageUrl:\n            ${urlStr},`
            : urlLine

    return `    {\n${urlFormatted}\n        name: ${nameStr},\n    }`
}

function serializeString(s: string): string {
    if (s.includes("'")) {
        return `"${s.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`
    }

    return `'${s.replaceAll('\\', '\\\\')}'`
}
