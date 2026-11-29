import type { Character } from '@pixel-guess/shared'

import { getImageUrl } from '@pixel-guess/shared'
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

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
        <View
            className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-2xl border border-border bg-surface"
            style={{
                elevation: 8,
                shadowColor: '#000',
                shadowOffset: { height: -4, width: 0 },
                shadowOpacity: 0.4,
                shadowRadius: 12,
            }}>
            {characters.map(({ character, index }, i) => (
                <React.Fragment key={index}>
                    <TouchableOpacity
                        className="flex-row items-center gap-3 px-4 py-3.5"
                        onPress={() => {
                            onSelect(character, index)
                        }}>
                        <Image
                            contentFit="cover"
                            source={getImageUrl(character.imageUrl)}
                            style={{ borderRadius: 8, height: 40, width: 40 }}
                        />
                        <Text className="text-[15px] font-medium text-foreground">
                            {character.name}
                        </Text>
                    </TouchableOpacity>
                    {i < characters.length - 1 && (
                        <View className="border-b border-border/50" />
                    )}
                </React.Fragment>
            ))}
        </View>
    )
}
