import type { Character } from '@pixel-guess/shared'

import {
    categories,
    charactersByCategory,
    COLORS,
    filterCharacters,
    useGameRound,
} from '@pixel-guess/shared'
import { SkipForward } from 'lucide-react-native'
import {
    type ComponentProps,
    type RefObject,
    useCallback,
    useMemo,
    useRef,
    useState,
} from 'react'
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    View,
} from 'react-native'
import ConfettiCannon from 'react-native-confetti-cannon'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Text } from '@/components/ui/text'
import { useInterstitialAd } from '@/hooks/use-interstitial-ad'

import { PixelatedImage } from '../pixelated-image/pixelated-image'
import { CharacterDropdown } from './character-dropdown'

interface GameProps {
    categorySlug: string
    levelType: number
}

const CONFETTI_COLORS = [COLORS.primary, '#a855f7', '#10b981', '#f43f5e']

interface ImagePanelProps {
    displayCount: number
    imageType: ComponentProps<typeof PixelatedImage>['imageType']
    imageUrl: string
    isRevealed: boolean
    levelType: number
    onSkip: () => void
}

interface SearchFieldProps {
    editable: boolean
    onChangeText: (value: string) => void
    onFocus: () => void
    value: string
}

function ConfettiLayer({
    cannonRef,
}: {
    cannonRef: RefObject<ConfettiCannon | null>
}) {
    return (
        <View className="pointer-events-none absolute inset-0 z-50">
            <ConfettiCannon
                ref={cannonRef}
                autoStart={false}
                colors={CONFETTI_COLORS}
                count={80}
                fadeOut
                origin={{ x: 0, y: 0 }}
            />
        </View>
    )
}

function DismissOverlay({ onPress }: { onPress: () => void }) {
    return (
        <Pressable
            style={{
                bottom: 0,
                left: 0,
                position: 'absolute',
                right: 0,
                top: 0,
                zIndex: 9,
            }}
            onPress={onPress}
        />
    )
}

function ImagePanel({
    displayCount,
    imageType,
    imageUrl,
    isRevealed,
    levelType,
    onSkip,
}: ImagePanelProps) {
    return (
        <Card className="relative gap-0 overflow-hidden rounded-3xl py-0 shadow-2xl">
            <PixelatedImage
                key={imageUrl}
                count={displayCount}
                imageType={imageType}
                imageUrl={imageUrl}
                levelType={levelType}
                size={320}
            />
            <Button
                className="absolute right-3 top-3 h-auto gap-1.5 rounded-xl border border-border/50 bg-background/80 px-3 py-1.5 opacity-100"
                disabled={isRevealed}
                variant="ghost"
                onPress={onSkip}>
                <SkipForward color={COLORS.mutedForeground} size={14} />
                <Text className="text-xs font-medium text-muted-foreground">
                    Skip
                </Text>
            </Button>
        </Card>
    )
}

function SearchField({
    editable,
    onChangeText,
    onFocus,
    value,
}: SearchFieldProps) {
    return (
        <Input
            autoCapitalize="none"
            autoCorrect={false}
            className="h-[56px] rounded-2xl border-border bg-surface px-5 text-[16px] opacity-100 shadow-none"
            editable={editable}
            placeholder="Search character..."
            placeholderTextColor={COLORS.mutedForeground}
            value={value}
            onChangeText={onChangeText}
            onFocus={onFocus}
        />
    )
}

export const Game = ({ categorySlug, levelType }: GameProps) => {
    const confettiRef = useRef<ConfettiCannon>(null)

    const { onCorrectGuess, onRoundEnd } = useInterstitialAd()
    const [input, setInput] = useState('')
    const [showDropdown, setShowDropdown] = useState(false)

    const handleCorrect = useCallback(() => {
        confettiRef.current?.start()
        onCorrectGuess()
    }, [onCorrectGuess])

    const handleRoundEnd = useCallback(() => {
        setInput('')
        onRoundEnd()
    }, [onRoundEnd])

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
            if (!select(character, index)) {
                return
            }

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
            {showDropdown && <DismissOverlay onPress={handleDismissDropdown} />}

            <ConfettiLayer cannonRef={confettiRef} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                className="flex-1 bg-background"
                keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
                <View className="flex-1 items-center gap-4 px-4 pt-4">
                    <ImagePanel
                        displayCount={displayCount}
                        imageType={category?.imageType}
                        imageUrl={state.currentCharacter.imageUrl}
                        isRevealed={isRevealed}
                        levelType={levelType}
                        onSkip={skip}
                    />

                    <View className="w-full" style={{ zIndex: 10 }}>
                        <SearchField
                            editable={!isRevealed}
                            value={input}
                            onChangeText={v => {
                                setInput(v)
                                setShowDropdown(true)
                            }}
                            onFocus={() => {
                                setShowDropdown(true)
                            }}
                        />

                        {showDropdown && (
                            <CharacterDropdown
                                characters={filteredCharacters}
                                onSelect={handleSelect}
                            />
                        )}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </>
    )
}
