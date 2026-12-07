import type { Character } from '@pixel-guess/shared'

import { filterCharacters, getImageUrl } from '@pixel-guess/shared'
import { Search } from 'lucide-react'
import {
    type RefObject,
    useCallback,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react'

interface CharacterListboxProps {
    inputId: string
    items: { character: Character; index: number }[]
    listboxId: string
    onHover: (position: number) => void
    onPick: (position: number) => void
    optionId: (position: number) => string
    selectedIndex: number
}

import { moveSelection } from './combobox-selection'

interface CharacterOptionProps {
    character: Character
    id: string
    onHover: () => void
    onPick: () => void
    selected: boolean
}

interface CharacterSearchProps {
    characters: Character[]
    disabled?: boolean
    excludeIndices: number[]
    onSelect: (character: Character, index: number) => void
}

interface SearchInputProps {
    activeId: string | undefined
    disabled: boolean
    expanded: boolean
    inputId: string
    listboxId: string
    onChange: (value: string) => void
    onFocus: () => void
    onKeyDown: (e: React.KeyboardEvent) => void
    value: string
}

function CharacterListbox({
    inputId,
    items,
    listboxId,
    onHover,
    onPick,
    optionId,
    selectedIndex,
}: CharacterListboxProps) {
    return (
        <ul
            aria-labelledby={inputId}
            className="absolute top-full left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface/95 p-1.5 backdrop-blur-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]"
            id={listboxId}
            role="listbox">
            {items.map(({ character, index }, i) => (
                <CharacterOption
                    character={character}
                    id={optionId(i)}
                    key={index}
                    onHover={() => {
                        onHover(i)
                    }}
                    onPick={() => {
                        onPick(i)
                    }}
                    selected={i === selectedIndex}
                />
            ))}
        </ul>
    )
}

function CharacterOption({
    character,
    id,
    onHover,
    onPick,
    selected,
}: CharacterOptionProps) {
    return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- options are driven by the focused combobox input via aria-activedescendant, so they are never focused themselves
        <li
            aria-selected={selected}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 transition-colors ${
                selected
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-surface-hover'
            }`}
            id={id}
            onClick={onPick}

            onMouseDown={e => {
                e.preventDefault()
            }}
            onMouseEnter={onHover}
            role="option">
            <div className="flex h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border/50 bg-background">
                <img
                    alt=""
                    className="h-full w-full object-cover"
                    height={40}
                    loading="lazy"
                    src={getImageUrl(character.imageUrl)}
                    width={40}
                />
            </div>
            <span className="flex-1 truncate text-left text-[15px] font-medium">
                {character.name}
            </span>
        </li>
    )
}

function SearchInput({
    activeId,
    disabled,
    expanded,
    inputId,
    listboxId,
    onChange,
    onFocus,
    onKeyDown,
    value,
}: SearchInputProps) {
    return (
        <input
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-expanded={expanded}
            autoComplete="off"
            className="h-14 w-full rounded-2xl border border-border bg-surface pl-12 pr-4 text-[16px] text-foreground placeholder-muted-foreground focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all outline-none disabled:opacity-50"
            disabled={disabled}
            id={inputId}
            onChange={e => {
                onChange(e.target.value)
            }}
            onFocus={onFocus}
            onKeyDown={onKeyDown}
            placeholder="Search character..."
            role="combobox"
            type="text"
            value={value}
        />
    )
}

function useDismissOnOutsideClick(
    containerRef: RefObject<HTMLElement | null>,
    onDismiss: () => void
) {
    useEffect(() => {
        const onClickOutside = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                onDismiss()
            }
        }
        document.addEventListener('mousedown', onClickOutside)
        return () => {
            document.removeEventListener('mousedown', onClickOutside)
        }
    }, [containerRef, onDismiss])
}

export const CharacterSearch = ({
    characters,
    disabled = false,
    excludeIndices,
    onSelect,
}: CharacterSearchProps) => {
    const [input, setInput] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const [selectedIndex, setSelectedIndex] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)
    const id = useId()
    const inputId = `${id}-input`
    const listboxId = `${id}-listbox`
    const optionId = (i: number) => `${id}-option-${i}`

    const filteredCharacters = filterCharacters(
        characters,
        input,
        excludeIndices
    )
    const isExpanded = isOpen && !disabled && filteredCharacters.length > 0

    const handleSelect = useCallback(
        (index: number) => {
            const item = filteredCharacters[index]
            if (!item) return
            onSelect(item.character, item.index)
            setInput('')
            setIsOpen(false)
        },
        [filteredCharacters, onSelect]
    )

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (!isExpanded) return
            switch (e.key) {
                case 'ArrowDown':
                case 'ArrowUp':
                    e.preventDefault()
                    setSelectedIndex(prev =>
                        moveSelection(e.key, prev, filteredCharacters.length)
                    )
                    break
                case 'Enter':
                    e.preventDefault()
                    handleSelect(selectedIndex)
                    break
                case 'Escape':
                    setIsOpen(false)
                    break
            }
        },
        [isExpanded, filteredCharacters.length, selectedIndex, handleSelect]
    )

    const openList = useCallback(() => {
        setIsOpen(true)
    }, [])

    const closeList = useCallback(() => {
        setIsOpen(false)
    }, [])

    useDismissOnOutsideClick(containerRef, closeList)

    return (
        <div className="relative w-full" ref={containerRef}>
            <label className="sr-only" htmlFor={inputId}>
                Guess the character
            </label>
            <div className="relative group">
                <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary">
                    <Search aria-hidden="true" className="h-5 w-5" />
                </div>
                <SearchInput
                    activeId={isExpanded ? optionId(selectedIndex) : undefined}
                    disabled={disabled}
                    expanded={isExpanded}
                    inputId={inputId}
                    listboxId={listboxId}
                    onChange={value => {
                        setInput(value)
                        setSelectedIndex(0)
                        setIsOpen(true)
                    }}
                    onFocus={openList}
                    onKeyDown={handleKeyDown}
                    value={input}
                />
            </div>

            {isExpanded && (
                <CharacterListbox
                    inputId={inputId}
                    items={filteredCharacters}
                    listboxId={listboxId}
                    onHover={setSelectedIndex}
                    onPick={handleSelect}
                    optionId={optionId}
                    selectedIndex={selectedIndex}
                />
            )}
        </div>
    )
}
