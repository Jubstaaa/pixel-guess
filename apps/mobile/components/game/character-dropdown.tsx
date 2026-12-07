import type { Character } from '@pixel-guess/shared'

import { getImageUrl } from '@pixel-guess/shared'
import React from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Text } from '@/components/ui/text'
import { Image } from '@/lib/image'

interface CharacterDropdownProps {
    characters: { character: Character; index: number }[]
    onSelect: (character: Character, index: number) => void
}

export const CharacterDropdown = ({
    characters,
    onSelect,
}: CharacterDropdownProps) => {
    if (characters.length === 0) return null

    return (
        <Card
            className="absolute bottom-full left-0 right-0 z-20 mb-2 gap-0 overflow-hidden rounded-2xl py-0"
            style={{
                elevation: 8,
                shadowColor: '#000',
                shadowOffset: { height: -4, width: 0 },
                shadowOpacity: 0.4,
                shadowRadius: 12,
            }}>
            {characters.map(({ character, index }, i) => (
                <React.Fragment key={index}>
                    <Button
                        className="h-auto justify-start gap-3 rounded-none px-4 py-3.5"
                        onPress={() => {
                            onSelect(character, index)
                        }}
                        variant="ghost">
                        <Image
                            contentFit="cover"
                            source={getImageUrl(character.imageUrl)}
                            style={{ borderRadius: 8, height: 40, width: 40 }}
                        />
                        <Text className="text-[15px] font-medium text-foreground">
                            {character.name}
                        </Text>
                    </Button>
                    {i < characters.length - 1 && (
                        <Separator className="bg-border/50" />
                    )}
                </React.Fragment>
            ))}
        </Card>
    )
}
