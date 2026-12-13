import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import PQueue from 'p-queue'
import pRetry, { AbortError } from 'p-retry'
import sharp from 'sharp'

import type { CategoryModuleEntry } from './data-modules'
import type { CategoryResult } from './sources/category'

import { orderCategories } from './category-order'
import {
    renderCategoriesModule,
    renderCharacterLoadersModule,
    renderCharactersByCategoryModule,
    serializeCharacters,
} from './data-modules'
import { type DownloadTask, type ImagePlan, planImages } from './image-plan'
import {
    type CategoryOutcome,
    requireAllCategories,
} from './require-all-categories'
import { fetchBrands } from './sources/brands'
import { fetchDota2 } from './sources/dota-2'
import { fetchDragonBall } from './sources/dragon-ball'
import { fetchOrNetworkError } from './sources/fetch-json'
import { fetchFlags } from './sources/flags'
import { fetchFootball } from './sources/football'
import { fetchGenshinImpact } from './sources/genshin-impact'
import { fetchHarryPotter } from './sources/harry-potter'
import { fetchJikanCategory, JIKAN_CATEGORIES } from './sources/jikan'
import { fetchLeagueOfLegends } from './sources/league-of-legends'
import { fetchNaruto } from './sources/naruto'
import { fetchOverwatch } from './sources/overwatch'
import { fetchPokemon } from './sources/pokemon'
import { fetchRickAndMorty } from './sources/rick-and-morty'
import {
    fetchAnimeSeries,
    fetchMovies,
    fetchPeople,
    fetchTvShows,
} from './sources/tmdb'
import { fetchValorant } from './sources/valorant'

const OUT_DIR = join(import.meta.dir, '../src/data/characters')

const IMAGES_DIR = join(import.meta.dir, '../../../apps/web/public/game-images')
const FRESH = process.argv.includes('--fresh')

const MAX_IMAGE_SIZE = 400
const IMAGE_QUALITY = 80

const JIKAN_DELAY_MS = 1000

async function downloadBatch(tasks: DownloadTask[]): Promise<DownloadTask[]> {
    const failed: DownloadTask[] = []
    let completed = 0
    const queue = new PQueue({ concurrency: 30 })

    const jobs = tasks.map(task =>
        queue.add(async () => {
            try {
                await pRetry(
                    async () => {
                        const res = await fetchOrNetworkError(
                            new URL(task.url),
                            task.url,
                            {
                                headers: {
                                    'User-Agent':
                                        'Mozilla/5.0 (compatible; PixelGuess/1.0)',
                                },
                            }
                        )

                        if (res.status === 429) {
                            throw new Error('rate limited')
                        }

                        if (!res.ok) {
                            throw new AbortError(`HTTP ${res.status}`)
                        }

                        const buf = Buffer.from(await res.arrayBuffer())

                        await sharp(buf)
                            .resize(MAX_IMAGE_SIZE, MAX_IMAGE_SIZE, {
                                fit: 'inside',
                                withoutEnlargement: true,
                            })
                            .webp({ quality: IMAGE_QUALITY })
                            .toFile(task.outPath)
                    },
                    { factor: 2, minTimeout: 1000, retries: 3 }
                )
            } catch {
                failed.push(task)
            }

            completed++

            if (completed % 200 === 0 || completed === tasks.length) {
                process.stdout.write(`\r  ${completed}/${tasks.length}`)
            }
        })
    )

    await Promise.all(jobs)
    console.log('')

    return failed
}

async function fetchCategory(
    label: string,
    fn: () => Promise<CategoryResult>
): Promise<CategoryOutcome> {
    try {
        const result = await pRetry(fn, {
            factor: 2,
            minTimeout: 3000,
            onFailedAttempt: ({ attemptNumber, error }) => {
                console.warn(
                    `  ↻ ${label} attempt ${attemptNumber} failed: ${error.message}`
                )
            },
            retries: 2,
        })

        return { label, result }
    } catch (e) {
        console.error(
            `✗ ${label} failed: ${e instanceof Error ? e.message : String(e)}`
        )

        return { label, result: null }
    }
}

const MAX_RETRY_ROUNDS = 3

async function downloadAll(tasks: DownloadTask[]): Promise<Set<string>> {
    let remaining = await downloadBatch(tasks)

    for (
        let round = 1;
        round <= MAX_RETRY_ROUNDS && remaining.length > 0;
        round++
    ) {
        console.log(
            `\n⚠ ${remaining.length} failed — retry round ${round}/${MAX_RETRY_ROUNDS}...`
        )
        remaining = await downloadBatch(remaining)
    }

    if (remaining.length > 0) {
        console.warn(
            `\n⚠ ${remaining.length} images permanently failed (will be excluded):`
        )

        for (const t of remaining) {
            console.warn(`  - ${t.localKey} (${t.url})`)
        }
    }

    return new Set(remaining.map(t => t.localKey))
}

async function downloadImages(tasks: DownloadTask[]): Promise<Set<string>> {
    const tasksToDownload = FRESH
        ? tasks
        : tasks.filter(t => !existsSync(t.outPath))
    const cached = tasks.length - tasksToDownload.length

    console.log(
        `\nDownloading ${tasksToDownload.length} images${cached > 0 ? ` (${cached} cached)` : ''}...`
    )

    return tasksToDownload.length > 0
        ? downloadAll(tasksToDownload)
        : new Set<string>()
}

async function fetchAllCategories(): Promise<CategoryResult[]> {
    const tmdbApiKey = requireEnv('TMDB_API_KEY')
    const footballApiKey = requireEnv('FOOTBALL_DATA_API_KEY')

    console.log('Fetching character data...\n')

    const parallelOutcomes = await Promise.all([
        fetchCategory('LoL', fetchLeagueOfLegends),
        fetchCategory('Dota 2', fetchDota2),
        fetchCategory('Valorant', fetchValorant),
        fetchCategory('Flags', fetchFlags),
        fetchCategory('Pokémon', fetchPokemon),
        fetchCategory('Genshin', fetchGenshinImpact),
        fetchCategory('Rick & Morty', fetchRickAndMorty),
        fetchCategory('Overwatch', fetchOverwatch),
        fetchCategory('Dragon Ball', fetchDragonBall),
        fetchCategory('Naruto', fetchNaruto),
        fetchCategory('Movies', () => fetchMovies(tmdbApiKey)),
        fetchCategory('TV Shows', () => fetchTvShows(tmdbApiKey)),
        fetchCategory('People', () => fetchPeople(tmdbApiKey)),
        fetchCategory('Brands', fetchBrands),
        fetchCategory('Football', () => fetchFootball(footballApiKey)),
        fetchCategory('Anime Series', () => fetchAnimeSeries(tmdbApiKey)),
        fetchCategory('Harry Potter', fetchHarryPotter),
    ])
    const jikanOutcomes = await fetchJikanOutcomes()

    return orderCategories(
        requireAllCategories([...parallelOutcomes, ...jikanOutcomes])
    )
}

async function fetchJikanOutcomes(): Promise<CategoryOutcome[]> {
    const outcomes: CategoryOutcome[] = []

    for (const category of JIKAN_CATEGORIES) {
        outcomes.push(
            await fetchCategory(category.label, () =>
                fetchJikanCategory(category)
            )
        )
        await Bun.sleep(JIKAN_DELAY_MS)
    }

    return outcomes
}

async function main() {
    const allResults = await fetchAllCategories()

    console.log(`\n${allResults.length} categories fetched successfully`)

    console.log('\nPreparing image downloads...')
    prepareImageDirs(allResults)
    const { keyedCharacters, tasks } = planImages(allResults, IMAGES_DIR)
    const failed = await downloadImages(tasks)

    console.log('\nWriting data files...')
    const moduleEntries = writeCharacterModules(
        allResults,
        keyedCharacters,
        failed
    )

    writeCharactersIndex(allResults)
    writeCategoryModules(moduleEntries)

    console.log('\nDone!')
}

function prepareImageDirs(results: CategoryResult[]) {
    if (FRESH && existsSync(IMAGES_DIR)) {
        rmSync(IMAGES_DIR, { recursive: true })
    }

    mkdirSync(IMAGES_DIR, { recursive: true })

    for (const { meta } of results) {
        mkdirSync(join(IMAGES_DIR, meta.slug), { recursive: true })
    }

    mkdirSync(join(IMAGES_DIR, 'categories'), { recursive: true })
}

function requireEnv(name: string): string {
    const value = process.env[name]

    if (!value) {
        throw new Error(`${name} env variable is required`)
    }

    return value
}

function writeCategoryModules(entries: CategoryModuleEntry[]) {
    const dataDir = join(import.meta.dir, '../src/data')

    writeFileSync(
        join(dataDir, 'categories.ts'),
        renderCategoriesModule(entries)
    )
    writeFileSync(
        join(dataDir, 'characters-by-category.ts'),
        renderCharactersByCategoryModule(entries)
    )
    writeFileSync(
        join(dataDir, 'character-loaders.ts'),
        renderCharacterLoadersModule(entries)
    )
    console.log(
        'Written: src/data/categories.ts, src/data/characters-by-category.ts, src/data/character-loaders.ts'
    )
}

function writeCharacterModules(
    results: CategoryResult[],
    keyedCharacters: ImagePlan['keyedCharacters'],
    failed: Set<string>
): CategoryModuleEntry[] {
    if (existsSync(OUT_DIR)) {
        rmSync(OUT_DIR, { recursive: true })
    }

    mkdirSync(OUT_DIR, { recursive: true })

    return results.map(result => {
        const chars = (keyedCharacters.get(result) ?? []).filter(
            c => !failed.has(c.localKey)
        )
        const content = serializeCharacters(result.meta.exportName, chars)

        writeFileSync(join(OUT_DIR, `${result.meta.slug}.ts`), content)

        return { characterCount: chars.length, meta: result.meta }
    })
}

function writeCharactersIndex(results: CategoryResult[]) {
    const sorted = [...results].sort((a, b) =>
        a.meta.slug.localeCompare(b.meta.slug)
    )
    const exports = sorted
        .map(r => `export { ${r.meta.exportName} } from './${r.meta.slug}'`)
        .join('\n')

    const content = `${exports}\n`

    writeFileSync(join(OUT_DIR, 'index.ts'), content)
    console.log('Written: src/data/characters/index.ts')
}

main().catch((err: unknown) => {
    console.error(err)
    process.exit(1)
})
