import { describe, expect, it } from 'vitest'

import { moveSelection } from './combobox-selection'

describe('moveSelection', () => {
    it('moves down and stops at the last option', () => {
        expect(moveSelection('ArrowDown', 0, 3)).toBe(1)
        expect(moveSelection('ArrowDown', 2, 3)).toBe(2)
    })

    it('moves up and stops at the first option', () => {
        expect(moveSelection('ArrowUp', 2, 3)).toBe(1)
        expect(moveSelection('ArrowUp', 0, 3)).toBe(0)
    })

    it('keeps the selection for other keys', () => {
        expect(moveSelection('a', 1, 3)).toBe(1)
    })
})
