import { describe, expect, test } from 'bun:test'

import { stripDiacritics } from './strip-diacritics'

describe('stripDiacritics', () => {
    test('removes combining marks', () => {
        expect(stripDiacritics('Åland Pokémon Çağlar')).toBe(
            'Aland Pokemon Caglar'
        )
    })

    test('leaves plain text untouched', () => {
        expect(stripDiacritics('naruto-uzumaki 7')).toBe('naruto-uzumaki 7')
    })

    test('keeps letters without a decomposition', () => {
        expect(stripDiacritics('Łódź ı')).toBe('Łodz ı')
    })
})
