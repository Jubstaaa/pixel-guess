import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { CharacterSearch } from './character-search'

const characters = [
    { imageUrl: 'movies/avatar.webp', name: 'Avatar' },
    { imageUrl: 'movies/alien.webp', name: 'Alien' },
    { imageUrl: 'movies/heat.webp', name: 'Heat' },
]

function setup(excludeIndices: number[] = []) {
    const onSelect = vi.fn()

    render(
        <CharacterSearch
            characters={characters}
            excludeIndices={excludeIndices}
            onSelect={onSelect}
        />
    )
    const input = screen.getByRole('combobox')

    return { input, onSelect }
}

describe('CharacterSearch', () => {
    it('opens the list on focus and lists matches', () => {
        const { input } = setup()

        expect(screen.queryByRole('listbox')).toBeNull()
        fireEvent.focus(input)
        expect(screen.getAllByRole('option')).toHaveLength(3)
        expect(input.getAttribute('aria-expanded')).toBe('true')
    })

    it('shows names only, never the unpixelated image of a candidate', () => {
        const { input } = setup()

        fireEvent.focus(input)
        expect(screen.getByRole('listbox').querySelector('img')).toBeNull()
    })

    it('filters by input and excludes already guessed characters', () => {
        const { input } = setup([0])

        fireEvent.change(input, { target: { value: 'a' } })
        const names = screen.getAllByRole('option').map(o => o.textContent)

        expect(names).toEqual(['Alien', 'Heat'])
    })

    it('moves the selection with arrows and selects with Enter', () => {
        const { input, onSelect } = setup()

        fireEvent.focus(input)
        fireEvent.keyDown(input, { key: 'ArrowDown' })
        fireEvent.keyDown(input, { key: 'ArrowDown' })
        fireEvent.keyDown(input, { key: 'ArrowDown' })
        expect(
            screen.getAllByRole('option')[2]?.getAttribute('aria-selected')
        ).toBe('true')
        fireEvent.keyDown(input, { key: 'ArrowUp' })
        fireEvent.keyDown(input, { key: 'Enter' })
        expect(onSelect).toHaveBeenCalledWith(characters[1], 1)
        expect(screen.queryByRole('listbox')).toBeNull()
        expect((input as HTMLInputElement).value).toBe('')
    })

    it('selects by click and hover updates the highlighted option', () => {
        const { input, onSelect } = setup()

        fireEvent.focus(input)
        const options = screen.getAllByRole('option')

        fireEvent.pointerMove(options[2]!)
        expect(options[2]?.getAttribute('aria-selected')).toBe('true')
        fireEvent.click(options[2]!)
        expect(onSelect).toHaveBeenCalledWith(characters[2], 2)
    })

    it('closes on Escape and when the input loses focus', () => {
        const { input } = setup()

        fireEvent.focus(input)
        fireEvent.keyDown(input, { key: 'Escape' })
        expect(screen.queryByRole('listbox')).toBeNull()
        fireEvent.focus(input)
        expect(screen.getByRole('listbox')).toBeTruthy()
        fireEvent.blur(input)
        expect(screen.queryByRole('listbox')).toBeNull()
    })

    it('keeps the combobox ARIA state consistent while closed and open', () => {
        const { input } = setup()
        const listId = input.getAttribute('aria-controls')

        expect(listId).toBeTruthy()
        const list = document.getElementById(listId!)

        expect(list?.getAttribute('role')).toBe('listbox')
        expect(list?.hidden).toBe(true)
        expect(input.getAttribute('aria-expanded')).toBe('false')
        expect(input.getAttribute('aria-activedescendant')).toBeNull()

        fireEvent.focus(input)
        expect(document.getElementById(listId!)?.hidden).toBe(false)
        expect(input.getAttribute('aria-expanded')).toBe('true')
        fireEvent.keyDown(input, { key: 'ArrowDown' })
        const selected = screen
            .getAllByRole('option')
            .find(o => o.getAttribute('aria-selected') === 'true')

        expect(input.getAttribute('aria-activedescendant')).toBe(selected?.id)

        fireEvent.keyDown(input, { key: 'Escape' })
        expect(document.getElementById(listId!)?.hidden).toBe(true)
        expect(input.getAttribute('aria-expanded')).toBe('false')
        expect(input.getAttribute('aria-activedescendant')).toBeNull()
    })
})
