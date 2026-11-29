import type { Character, GameState } from '../types'

import { MAX_COUNT } from './config'
import {
    advanceToNextCharacter,
    createInitialState,
    getNextState,
    getSkipState,
} from './game-engine'
import { checkGuess } from './search'

export interface GameRound {
    guessedIndices: number[]
    isRevealed: boolean
    state: GameState
}

export interface GuessResult {
    isCorrect: boolean
    round: GameRound
}

export const advanceRound = (
    characters: Character[],
    round: GameRound
): GameRound => ({
    guessedIndices: [],
    isRevealed: false,
    state: advanceToNextCharacter(characters, getSkipState(round.state)),
})

export const createRound = (characters: Character[]): GameRound => ({
    guessedIndices: [],
    isRevealed: false,
    state: createInitialState(characters),
})

export const guessInRound = (
    round: GameRound,
    guessed: Character,
    index: number
): GuessResult | null => {
    const { currentCharacter } = round.state
    if (!currentCharacter || round.isRevealed) return null

    const isCorrect = checkGuess(guessed.name, currentCharacter.name)
    const state = getNextState(round.state, isCorrect)

    return {
        isCorrect,
        round: {
            guessedIndices: [...round.guessedIndices, index],
            isRevealed: isCorrect || state.count >= MAX_COUNT,
            state,
        },
    }
}

export const skipRound = (round: GameRound): GameRound =>
    round.isRevealed
        ? round
        : { ...round, isRevealed: true, state: getSkipState(round.state) }
