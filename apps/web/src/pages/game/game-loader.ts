import type { Character } from '@pixel-guess/shared'
import type { LoaderFunctionArgs } from 'react-router'

import { characterLoaders } from '@pixel-guess/shared'

export const gameLoader = async ({
    params,
}: LoaderFunctionArgs): Promise<Character[] | null> => {
    const load = params.categorySlug
        ? characterLoaders[params.categorySlug]
        : undefined
    return load ? await load() : null
}
