import type { Category } from '@pixel-guess/shared'

import { COLORS, getImageUrl } from '@pixel-guess/shared'
import { useRouter } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import { useCallback } from 'react'
import { View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Text } from '@/components/ui/text'
import { Image } from '@/lib/image'

interface HeaderProps {
    category: Category
}

export const Header = ({ category }: HeaderProps) => {
    const router = useRouter()
    const handleBack = useCallback(() => {
        router.back()
    }, [router])

    return (
        <Card className="flex-row items-center justify-between gap-0 rounded-2xl px-3 py-3 shadow-none">
            <View className="flex-1 flex-row items-center gap-3">
                <Button
                    accessibilityLabel="Back"
                    className="h-auto w-auto rounded-xl border border-border bg-surface-hover p-2"
                    onPress={handleBack}
                    size="icon"
                    variant="ghost">
                    <ChevronLeft color={COLORS.foreground} size={18} />
                </Button>
                <View className="rounded-xl bg-primary/10 p-2">
                    <Image
                        contentFit="contain"
                        source={getImageUrl(category.icon)}
                        style={{ height: 22, width: 22 }}
                    />
                </View>
                <Text
                    className="flex-1 text-[14px] font-semibold text-foreground"
                    numberOfLines={1}>
                    {category.name}
                </Text>
            </View>
        </Card>
    )
}
