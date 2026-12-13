import { useCallback, useEffect, useState } from 'react'
import { Alert } from 'react-native'

import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'
import { initializeAds, showPrivacyOptions } from '@/lib/ads'

export const PrivacyOptionsLink = () => {
    const [isRequired, setIsRequired] = useState(false)

    useEffect(() => {
        let isMounted = true

        void initializeAds().then(consent => {
            if (isMounted) {
                setIsRequired(consent.isPrivacyOptionsRequired)
            }
        })

        return () => {
            isMounted = false
        }
    }, [])

    const handlePress = useCallback(() => {
        showPrivacyOptions().catch(() => {
            Alert.alert(
                'Privacy options unavailable',
                'Please try again later.'
            )
        })
    }, [])

    if (!isRequired) {
        return null
    }

    return (
        <Button
            className="mt-8 h-auto self-center px-4 py-3"
            variant="link"
            onPress={handlePress}>
            <Text className="text-[13px] text-muted-foreground underline">
                Privacy options
            </Text>
        </Button>
    )
}
