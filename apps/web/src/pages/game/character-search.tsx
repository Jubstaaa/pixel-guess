import type { Character } from '@pixel-guess/shared'

import { filterCharacters } from '@pixel-guess/shared'
import { Command as CommandPrimitive } from 'cmdk'
import { Search } from 'lucide-react'
import { useState } from 'react'

import { Command, CommandItem, CommandList } from '@/components/ui/command'

interface CharacterSearchProps {
    characters: Character[]
    disabled?: boolean
    excludeIndices: number[]
    onSelect: (character: Character, index: number) => void
}

export const CharacterSearch = ({
    characters,
    disabled = false,
    excludeIndices,
    onSelect,
}: CharacterSearchProps) => {
    const [input, setInput] = useState('')
    const [isOpen, setIsOpen] = useState(false)

    const matches = filterCharacters(characters, input, excludeIndices)
    const isExpanded = isOpen && !disabled && matches.length > 0

    const pick = (character: Character, index: number) => {
        onSelect(character, index)
        setInput('')
        setIsOpen(false)
    }

    return (
        <Command
            className="relative overflow-visible bg-transparent"
            label="Guess the character"
            shouldFilter={false}>
            <div className="group relative">
                <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
                />
                <CommandPrimitive.Input
                    asChild
                    className="h-14 w-full rounded-2xl border border-input bg-surface pr-4 pl-12 text-[16px] text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-ring focus:ring-4 focus:ring-ring/20 disabled:opacity-50"
                    disabled={disabled}
                    placeholder="Search character..."
                    value={input}
                    onBlur={() => {
                        setIsOpen(false)
                    }}
                    onFocus={() => {
                        setIsOpen(true)
                    }}
                    onKeyDown={event => {
                        if (event.key === 'Escape') {
                            setIsOpen(false)
                        }
                    }}
                    onValueChange={value => {
                        setInput(value)
                        setIsOpen(true)
                    }}>
                    {/* eslint-disable-next-line jsx-a11y/role-supports-aria-props -- cmdk Input gives this element role combobox through Slot */}
                    <input
                        aria-expanded={isExpanded}
                        {...(!isExpanded && {
                            'aria-activedescendant': undefined,
                        })}
                    />
                </CommandPrimitive.Input>
            </div>

            <CommandList
                className="absolute top-full right-0 left-0 z-50 mt-2 max-h-none rounded-2xl border border-border bg-popover/95 p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl"
                hidden={!isExpanded}>
                {isExpanded &&
                    matches.map(({ character, index }) => (
                        <CommandItem
                            key={index}
                            className="gap-3 rounded-xl px-3 py-3 text-[15px] font-medium data-[selected=true]:bg-primary/10 data-[selected=true]:text-primary"
                            value={String(index)}
                            onMouseDown={event => {
                                event.preventDefault()
                            }}
                            onSelect={() => {
                                pick(character, index)
                            }}>
                            <span className="flex-1 truncate">
                                {character.name}
                            </span>
                        </CommandItem>
                    ))}
            </CommandList>
        </Command>
    )
}
