import { charactersByCategory } from '@pixel-guess/shared'
import { useLocalSearchParams } from 'expo-router'
import { View } from 'react-native'

import { Text } from '@/components/ui/text'

import { Game } from './game'

interface GameScreenProps {
    levelType: number
}

export const GameScreen = ({ levelType }: GameScreenProps) => {
    const { categorySlug } = useLocalSearchParams<{ categorySlug: string }>()

    if (!categorySlug || !charactersByCategory[categorySlug]) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <Text className="text-[16px] text-muted-foreground">
                    Category not found.
                </Text>
            </View>
        )
    }

    return <Game categorySlug={categorySlug} levelType={levelType} />
}
