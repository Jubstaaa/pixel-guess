import type { Category, Character, Difficulty } from '@pixel-guess/shared'
import type { LoaderFunctionArgs } from 'react-router'

import {
    categories,
    characterLoaders,
    getImagePath,
    getImageUrl,
    useGameRound,
} from '@pixel-guess/shared'
import { ChevronLeft, SkipForward } from 'lucide-react'
import { Fragment } from 'react'
import { Link, Navigate } from 'react-router'

import { adPlacements } from '@/ads/ad-placements'
import { AdSlot } from '@/ads/ad-slot'
import { useMediaQuery } from '@/ads/use-media-query'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { pageMeta } from '@/seo'

import type { Route } from './+types/game'

import { CharacterSearch } from './character-search'
import { triggerConfetti } from './confetti'
import { PixelatedCanvas } from './pixelated-canvas'

const SIDEBAR_ADS_QUERY = '(min-width: 1280px)'

interface GameContentProps {
    category: Category
    characters: Character[]
    difficulty: Difficulty
}

const findCategory = (slug: string) => categories.find(c => c.slug === slug)

const difficultyLabel = (difficulty: string) =>
    difficulty === 'easy' ? 'Easy' : 'Hard'

export const meta = ({ location, params }: Route.MetaArgs) => {
    const category = findCategory(params.categorySlug)

    if (!category) {
        return []
    }

    return pageMeta({
        description: `${category.name} Category: Test your skills in guessing hidden images pixel by pixel in the ${category.name} category. Choose your challenge and start guessing!`,
        image: { alt: category.name, url: getImageUrl(category.icon) },
        pathname: location.pathname,
        title: `Pixel Guess: ${category.name} Category | ${difficultyLabel(params.difficulty)} Mode`,
    })
}

export const clientLoader = async ({
    params,
}: LoaderFunctionArgs): Promise<Character[] | null> => {
    const load = params.categorySlug
        ? characterLoaders[params.categorySlug]
        : undefined

    return load ? await load() : null
}

const GamePage = ({ loaderData: characters, params }: Route.ComponentProps) => {
    const { categorySlug, difficulty } = params
    const category = findCategory(categorySlug)

    if (
        !category ||
        !characters ||
        (difficulty !== 'easy' && difficulty !== 'hard')
    ) {
        return <Navigate replace to="/" />
    }

    return (
        <GameContent
            category={category}
            characters={characters}
            difficulty={difficulty}
        />
    )
}

const GameContent = ({
    category,
    characters,
    difficulty,
}: GameContentProps) => {
    const { displayCount, guessedIndices, isRevealed, select, skip, state } =
        useGameRound(characters, { onCorrect: triggerConfetti })

    const hasSidebarAds = useMediaQuery(SIDEBAR_ADS_QUERY)

    return (
        <div className={hasSidebarAds ? 'relative min-h-168' : undefined}>
            <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 pt-4 pb-8">
                <CategoryHeader category={category} />

                <div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-border shadow-lg">
                    <PixelatedCanvas
                        count={displayCount}
                        difficulty={difficulty}
                        imageType={category.imageType}
                        imageUrl={state.currentCharacter?.imageUrl ?? null}
                    />
                    <Button
                        className="absolute top-2 right-2 rounded-xl border-border/50 bg-background/80 text-xs text-muted-foreground backdrop-blur-sm"
                        disabled={isRevealed}
                        size="sm"
                        type="button"
                        variant="outline"
                        onClick={skip}>
                        <SkipForward aria-hidden="true" />
                        Skip
                    </Button>
                </div>

                <div className="w-full">
                    <CharacterSearch
                        characters={characters}
                        disabled={isRevealed}
                        excludeIndices={guessedIndices}
                        onSelect={select}
                    />
                </div>

                {!hasSidebarAds && (
                    <AdSlot
                        className="mt-8"
                        placement={adPlacements.gameMobile}
                    />
                )}
            </div>
            {hasSidebarAds && <SidebarAds />}
        </div>
    )
}

const CategoryHeader = ({ category }: { category: Category }) => (
    <Card className="w-full flex-row items-center gap-3 rounded-2xl bg-surface p-3">
        <Button
            asChild
            className="rounded-xl bg-surface-hover"
            size="icon"
            variant="outline">
            <Link aria-label="Back to categories" to="/">
                <ChevronLeft aria-hidden="true" className="size-[18px]" />
            </Link>
        </Button>
        <img
            alt=""
            className="h-[22px] w-[22px] rounded-lg object-contain"
            height={22}
            src={getImagePath(category.icon)}
            width={22}
        />
        <span className="flex-1 truncate text-[14px] font-semibold text-foreground">
            {category.name}
        </span>
    </Card>
)

const SidebarAds = () => (
    <Fragment>
        <AdSlot
            className="absolute top-4 left-[calc(25%-12rem)]"
            placement={adPlacements.gameSidebar}
        />
        <AdSlot
            className="absolute top-4 right-[calc(25%-12rem)]"
            placement={adPlacements.gameSidebar}
        />
    </Fragment>
)

export default GamePage
