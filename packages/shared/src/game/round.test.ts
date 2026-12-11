import { afterEach, describe, expect, test, vi } from 'vitest'

import type { Character } from '../types'

import { MAX_COUNT } from './config'
import { advanceRound, createRound, guessInRound, skipRound } from './round'

const characters: Character[] = ['A', 'B', 'C'].map(name => ({
    imageUrl: `test/${name}.webp`,
    name,
}))

const [a, b, c] = characters as [Character, Character, Character]

const startRound = () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    return createRound(characters)
}

afterEach(() => {
    vi.spyOn(Math, 'random').mockRestore()
})

describe('createRound', () => {
    test('starts unrevealed on a random character with no guesses', () => {
        const round = startRound()

        expect(round.isRevealed).toBe(false)
        expect(round.guessedIndices).toEqual([])
        expect(round.state.currentCharacter).toEqual(a)
        expect(round.state.count).toBe(0)
    })
})

describe('guessInRound', () => {
    test('a correct guess reveals the answer and records the index', () => {
        const result = guessInRound(startRound(), a, 0)

        expect(result?.isCorrect).toBe(true)
        expect(result?.round.isRevealed).toBe(true)
        expect(result?.round.guessedIndices).toEqual([0])
        expect(result?.round.state.count).toBe(0)
    })

    test('a wrong guess uses an attempt without revealing', () => {
        const result = guessInRound(startRound(), b, 1)

        expect(result?.isCorrect).toBe(false)
        expect(result?.round.isRevealed).toBe(false)
        expect(result?.round.state.count).toBe(1)
        expect(result?.round.guessedIndices).toEqual([1])
    })

    test('the last wrong attempt reveals the answer', () => {
        let round = startRound()
        for (let i = 0; i < MAX_COUNT; i++) {
            const result = guessInRound(round, i % 2 === 0 ? b : c, i)
            expect(result?.round.isRevealed).toBe(i === MAX_COUNT - 1)
            if (result) round = result.round
        }

        expect(round.state.count).toBe(MAX_COUNT)
    })

    test('ignores guesses while the answer is revealed', () => {
        expect(guessInRound(skipRound(startRound()), b, 1)).toBeNull()
    })

    test('ignores guesses when the category has no characters', () => {
        expect(guessInRound(createRound([]), a, 0)).toBeNull()
    })
})

describe('skipRound', () => {
    test('reveals the answer and resets the attempts', () => {
        const wrong = guessInRound(startRound(), b, 1)?.round
        const skipped = skipRound(wrong ?? startRound())

        expect(skipped.isRevealed).toBe(true)
        expect(skipped.state.count).toBe(0)
        expect(skipped.guessedIndices).toEqual([1])
    })

    test('does nothing when already revealed', () => {
        const revealed = skipRound(startRound())

        expect(skipRound(revealed)).toBe(revealed)
    })
})

describe('advanceRound', () => {
    test('moves to an unseen character with a clean slate', () => {
        const revealed = skipRound(startRound())
        const next = advanceRound(characters, revealed)

        expect(next.isRevealed).toBe(false)
        expect(next.guessedIndices).toEqual([])
        expect(next.state.count).toBe(0)
        expect(next.state.currentCharacter).toEqual(b)
        expect(next.state.seenIndices).toEqual([0, 1])
    })

    test('restarts the cycle once every character was seen', () => {
        let round = startRound()
        for (const _ of characters) {
            round = advanceRound(characters, skipRound(round))
        }

        expect(round.state.seenIndices).toHaveLength(1)
        expect(round.state.currentCharacter).toEqual(a)
    })
})
