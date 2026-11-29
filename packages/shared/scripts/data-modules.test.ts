import { describe, expect, test } from 'bun:test'

import {
    renderCategoriesModule,
    renderCharactersByCategoryModule,
    serializeCharacters,
} from './data-modules'

const movies = {
    characterCount: 3,
    meta: {
        exportName: 'movieCharacters',
        imageType: 'poster' as const,
        name: 'Movies',
        slug: 'movies',
    },
}
const tvShows = {
    characterCount: 2,
    meta: {
        exportName: 'tvShowCharacters',
        imageType: 'poster' as const,
        name: 'TV Shows',
        slug: 'tv-shows',
    },
}

describe('renderCategoriesModule', () => {
    test('writes the counts as literals and imports no character data', () => {
        const source = renderCategoriesModule([movies, tvShows])
        expect(source).toContain('characterCount: 3,')
        expect(source).toContain('characterCount: 2,')
        expect(source).not.toContain('./characters')
    })
})

describe('renderCharactersByCategoryModule', () => {
    test('maps each slug to its character array', () => {
        const source = renderCharactersByCategoryModule([movies, tvShows])
        expect(source).toContain("} from './characters'")
        expect(source).toContain('    movies: movieCharacters,')
        expect(source).toContain("    'tv-shows': tvShowCharacters,")
    })
})

describe('serializeCharacters', () => {
    test('writes short entries on one line', () => {
        const source = serializeCharacters('movieCharacters', [
            { localKey: 'movies/avatar.webp', name: 'Avatar' },
        ])
        expect(source).toContain(
            "    { imageUrl: 'movies/avatar.webp', name: 'Avatar' },\n"
        )
    })

    test('expands entries that exceed the print width', () => {
        const name = 'A very long character name that cannot fit on one line'
        const source = serializeCharacters('movieCharacters', [
            { localKey: 'movies/long.webp', name },
        ])
        expect(source).toContain(
            `    {\n        imageUrl: 'movies/long.webp',\n        name: '${name}',\n    },\n`
        )
    })

    test('quotes names containing apostrophes with double quotes', () => {
        const source = serializeCharacters('movieCharacters', [
            { localKey: 'movies/a.webp', name: "Ocean's Eleven" },
        ])
        expect(source).toContain('name: "Ocean\'s Eleven"')
    })

    test('renders an empty list', () => {
        expect(serializeCharacters('movieCharacters', [])).toContain(
            'export const movieCharacters: Character[] = []'
        )
    })
})
