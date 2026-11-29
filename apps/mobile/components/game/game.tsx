import type { Character } from '@pixel-guess/shared'

import {
    categories,
    charactersByCategory,
    COLORS,
    filterCharacters,
    getImageUrl,
    useGameRound,
} from '@pixel-guess/shared'
import { SkipForward } from 'lucide-react-native'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native'
import ConfettiCannon from 'react-native-confetti-cannon'

import { useInterstitialAd } from '@/hooks/use-interstitial-ad'
import { Image } from '@/lib/image'

import { PixelatedImage } from '../pixelated-image/pixelated-image'

interface GameProps {
    categorySlug: string
    levelType: number
}

const CONFETTI_COLORS = [COLORS.primary, '#a855f7', '#10b981', '#f43f5e']

export const Game = ({ categorySlug, levelType }: GameProps) => {
    const confettiRef = useRef<ConfettiCannon>(null)

    const { onCorrectGuess } = useInterstitialAd()
    const [input, setInput] = useState('')
    const [showDropdown, setShowDropdown] = useState(false)

    const handleCorrect = useCallback(() => {
        confettiRef.current?.start()
        onCorrectGuess()
    }, [onCorrectGuess])

    const handleRoundEnd = useCallback(() => {
        setInput('')
    }, [])

    const category = useMemo(
        () => categories.find(c => c.slug === categorySlug),
        [categorySlug]
    )

    const characters = useMemo(
        () => charactersByCategory[categorySlug] ?? [],
        [categorySlug]
    )

    const { displayCount, guessedIndices, isRevealed, select, skip, state } =
        useGameRound(characters, {
            onCorrect: handleCorrect,
            onRoundEnd: handleRoundEnd,
        })

    const handleDismissDropdown = useCallback(() => {
        setShowDropdown(false)
        Keyboard.dismiss()
    }, [])

    const handleSelect = useCallback(
        (character: Character, index: number) => {
            if (!select(character, index)) return
            Keyboard.dismiss()
            setShowDropdown(false)
        },
        [select]
    )

    const filteredCharacters = useMemo(
        () => filterCharacters(characters, input, guessedIndices),
        [characters, input, guessedIndices]
    )

    if (!state.currentCharacter) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <ActivityIndicator color={COLORS.primary} />
            </View>
        )
    }

    return (
        <>
            {showDropdown && (
                <Pressable
                    onPress={handleDismissDropdown}
                    style={{
                        bottom: 0,
                        left: 0,
                        position: 'absolute',
                        right: 0,
                        top: 0,
                        zIndex: 9,
                    }}
                />
            )}

            <View className="pointer-events-none absolute inset-0 z-50">
                <ConfettiCannon
                    autoStart={false}
                    colors={CONFETTI_COLORS}
                    count={80}
                    fadeOut
                    origin={{ x: 0, y: 0 }}
                    ref={confettiRef}
                />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                className="flex-1 bg-background"
                keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
                <View className="flex-1 items-center gap-4 px-4 pt-4">
                    <View className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl">
                        <PixelatedImage
                            count={displayCount}
                            imageType={category?.imageType}
                            imageUrl={state.currentCharacter.imageUrl}
                            key={state.currentCharacter.imageUrl}
                            levelType={levelType}
                            size={320}
                        />
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className="absolute right-3 top-3 flex-row items-center gap-1.5 rounded-xl border border-border/50 bg-background/80 px-3 py-1.5"
                            disabled={isRevealed}
                            onPress={skip}>
                            <SkipForward color={COLORS.muted} size={14} />
                            <Text className="text-xs font-medium text-muted">
                                Skip
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View className="w-full" style={{ zIndex: 10 }}>
                        <TextInput
                            autoCapitalize="none"
                            autoCorrect={false}
                            className="h-[56px] w-full rounded-2xl border border-border bg-surface px-5 text-[16px] text-foreground"
                            editable={!isRevealed}
                            onChangeText={v => {
                                setInput(v)
                                setShowDropdown(true)
                            }}
                            onFocus={() => {
                                setShowDropdown(true)
                            }}
                            placeholder="Search character..."
                            placeholderTextColor={COLORS.muted}
                            value={input}
                        />

                        {showDropdown && filteredCharacters.length > 0 && (
                            <View
                                className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-2xl border border-border bg-surface"
                                style={{
                                    elevation: 8,
                                    shadowColor: '#000',
                                    shadowOffset: { height: -4, width: 0 },
                                    shadowOpacity: 0.4,
                                    shadowRadius: 12,
                                }}>
                                {filteredCharacters.map(
                                    ({ character, index }, i) => (
                                        <React.Fragment key={index}>
                                            <TouchableOpacity
                                                className="flex-row items-center gap-3 px-4 py-3.5"
                                                onPress={() => {
                                                    handleSelect(
                                                        character,
                                                        index
                                                    )
                                                }}>
                                                <Image
                                                    contentFit="cover"
                                                    source={getImageUrl(
                                                        character.imageUrl
                                                    )}
                                                    style={{
                                                        borderRadius: 8,
                                                        height: 40,
                                                        width: 40,
                                                    }}
                                                />
                                                <Text className="text-[15px] font-medium text-foreground">
                                                    {character.name}
                                                </Text>
                                            </TouchableOpacity>
                                            {i <
                                                filteredCharacters.length -
                                                    1 && (
                                                <View className="border-b border-border/50" />
                                            )}
                                        </React.Fragment>
                                    )
                                )}
                            </View>
                        )}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </>
    )
}
