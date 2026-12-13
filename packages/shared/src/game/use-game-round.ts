import { useCallback, useEffect, useEffectEvent, useState } from 'react'

import type { Character, GameState } from '../types'

import { MAX_COUNT } from './config'
import { advanceRound, createRound, guessInRound, skipRound } from './round'

const REVEAL_DURATION_MS = 2000

interface GameRoundControls {
    displayCount: number
    guessedIndices: number[]
    isRevealed: boolean
    select: (character: Character, index: number) => boolean
    skip: () => void
    state: GameState
}

interface UseGameRoundOptions {
    onCorrect?: () => void
    onRoundEnd?: () => void
}

export const useGameRound = (
    characters: Character[],
    { onCorrect, onRoundEnd }: UseGameRoundOptions = {}
): GameRoundControls => {
    const [round, setRound] = useState(() => createRound(characters))
    const handleRoundEnd = useEffectEvent(() => {
        onRoundEnd?.()
    })
    const handleCorrect = useEffectEvent(() => {
        onCorrect?.()
    })

    const { guessedIndices, isCorrect, isRevealed, state } = round

    useEffect(() => {
        if (isCorrect) {
            handleCorrect()
        }
    }, [isCorrect])

    useEffect(() => {
        if (!isRevealed) {
            return
        }

        const timeout = setTimeout(() => {
            setRound(current => advanceRound(characters, current))
            handleRoundEnd()
        }, REVEAL_DURATION_MS)

        return () => {
            clearTimeout(timeout)
        }
    }, [isRevealed, characters])

    const select = useCallback(
        (character: Character, index: number) => {
            if (!guessInRound(round, character, index)) {
                return false
            }

            setRound(
                current => guessInRound(current, character, index) ?? current
            )

            return true
        },
        [round]
    )

    const skip = useCallback(() => {
        setRound(skipRound)
    }, [])

    return {
        displayCount: isRevealed ? MAX_COUNT : state.count,
        guessedIndices,
        isRevealed,
        select,
        skip,
        state,
    }
}
