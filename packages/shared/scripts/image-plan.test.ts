import { describe, expect, test } from 'bun:test'

import type { CategoryResult } from './sources/category'

import { planImages } from './image-plan'

const category = (slug: string, names: string[]): CategoryResult => ({
    characters: names.map(name => ({
        name,
        remoteUrl: `https://example.com/${slug}/${name}.png`,
    })),
    meta: {
        exportName: `${slug}Characters`,
        iconUrl: `https://example.com/${slug}.png`,
        imageType: 'character',
        name: slug,
        slug,
    },
})

describe('planImages', () => {
    test('keys characters by slug and file name, then adds category icons', () => {
        const flags = category('flags', ['Åland', 'Chad'])
        const { keyedCharacters, tasks } = planImages([flags], '/img')

        expect(keyedCharacters.get(flags)).toEqual([
            { localKey: 'flags/aland.webp', name: 'Åland' },
            { localKey: 'flags/chad.webp', name: 'Chad' },
        ])
        expect(tasks.map(t => [t.localKey, t.outPath, t.url])).toEqual([
            [
                'flags/aland.webp',
                '/img/flags/aland.webp',
                'https://example.com/flags/Åland.png',
            ],
            [
                'flags/chad.webp',
                '/img/flags/chad.webp',
                'https://example.com/flags/Chad.png',
            ],
            [
                'categories/flags.webp',
                '/img/categories/flags.webp',
                'https://example.com/flags.png',
            ],
        ])
    })

    test('suffixes names that collapse to the same file name', () => {
        const movies = category('movies', ['Dune!', 'Dune?', 'dune'])
        const { keyedCharacters } = planImages([movies], '/img')

        expect(keyedCharacters.get(movies)?.map(c => c.localKey)).toEqual([
            'movies/dune.webp',
            'movies/dune-1.webp',
            'movies/dune-2.webp',
        ])
    })

    test('restarts the numbering for each category', () => {
        const a = category('a', ['X', 'X'])
        const b = category('b', ['X'])
        const { tasks } = planImages([a, b], '/img')

        expect(tasks.slice(0, 3).map(t => t.localKey)).toEqual([
            'a/x.webp',
            'a/x-1.webp',
            'b/x.webp',
        ])
        expect(tasks.slice(3).map(t => t.localKey)).toEqual([
            'categories/a.webp',
            'categories/b.webp',
        ])
    })
})
