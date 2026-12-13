import { join } from 'node:path'

import type { CategoryResult } from './sources/category'

import { toFileName } from './to-file-name'

export interface DownloadTask {
    localKey: string
    outPath: string
    url: string
}

export interface ImagePlan {
    keyedCharacters: Map<CategoryResult, KeyedCharacter[]>
    tasks: DownloadTask[]
}

interface KeyedCharacter {
    localKey: string
    name: string
}

export function planImages(
    results: CategoryResult[],
    imagesDir: string
): ImagePlan {
    const tasks: DownloadTask[] = []
    const keyedCharacters = new Map<CategoryResult, KeyedCharacter[]>()

    for (const result of results) {
        const usedNames = new Map<string, number>()
        const keyed: KeyedCharacter[] = []

        for (const char of result.characters) {
            const baseName = toFileName(char.name)
            const count = usedNames.get(baseName) ?? 0
            const fileName = count > 0 ? `${baseName}-${count}` : baseName

            usedNames.set(baseName, count + 1)

            const localKey = `${result.meta.slug}/${fileName}.webp`

            keyed.push({ localKey, name: char.name })
            tasks.push({
                localKey,
                outPath: join(imagesDir, localKey),
                url: char.remoteUrl,
            })
        }

        keyedCharacters.set(result, keyed)
    }

    for (const { meta } of results) {
        const iconKey = `categories/${meta.slug}.webp`

        tasks.push({
            localKey: iconKey,
            outPath: join(imagesDir, iconKey),
            url: meta.iconUrl,
        })
    }

    return { keyedCharacters, tasks }
}
