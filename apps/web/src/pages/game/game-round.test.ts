import type { Character } from '@pixel-guess/shared'

import { useGameRound } from '@pixel-guess/shared'
import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'

const characters: Character[] = ['A', 'B', 'C', 'D'].map(name => ({
    imageUrl: `test/${name}.webp`,
    name,
}))

const [answer, b, c] = characters as [Character, Character, Character]

const renderRound = (onCorrect = vi.fn()) => {
    vi.spyOn(Math, 'random').mockReturnValue(0)

    return renderHook(() => useGameRound(characters, { onCorrect }))
}

afterEach(() => {
    vi.restoreAllMocks()
})

describe('useGameRound', () => {
    test('keeps both guesses made before a re-render', () => {
        const { result } = renderRound()

        act(() => {
            result.current.select(b, 1)
            result.current.select(c, 2)
        })

        expect(result.current.guessedIndices).toEqual([1, 2])
        expect(result.current.state.count).toBe(2)
    })

    test('reports a correct guess once', () => {
        const onCorrect = vi.fn()
        const { result } = renderRound(onCorrect)

        act(() => {
            result.current.select(answer, 0)
            result.current.select(answer, 0)
        })

        expect(onCorrect).toHaveBeenCalledTimes(1)
        expect(result.current.isRevealed).toBe(true)
    })
})
