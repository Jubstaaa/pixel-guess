import type { Character } from '../types'

export const characterLoaders: Record<string, () => Promise<Character[]>> = {
    'anime-series': async () =>
        (await import('./characters/anime-series')).animeSeriesCharacters,
    'attack-on-titan': async () =>
        (await import('./characters/attack-on-titan')).attackOnTitanCharacters,
    'brands': async () => (await import('./characters/brands')).brandCharacters,
    'death-note': async () =>
        (await import('./characters/death-note')).deathNoteCharacters,
    'demon-slayer': async () =>
        (await import('./characters/demon-slayer')).demonSlayerCharacters,
    'dota-2': async () => (await import('./characters/dota-2')).dota2Characters,
    'dragon-ball': async () =>
        (await import('./characters/dragon-ball')).dragonBallCharacters,
    'flags': async () => (await import('./characters/flags')).flagCharacters,
    'football': async () =>
        (await import('./characters/football')).footballCharacters,
    'fullmetal-alchemist': async () =>
        (await import('./characters/fullmetal-alchemist'))
            .fullmetalAlchemistCharacters,
    'genshin-impact': async () =>
        (await import('./characters/genshin-impact')).genshinCharacters,
    'harry-potter': async () =>
        (await import('./characters/harry-potter')).harryPotterCharacters,
    'hunter-x-hunter': async () =>
        (await import('./characters/hunter-x-hunter')).hunterXHunterCharacters,
    'jujutsu-kaisen': async () =>
        (await import('./characters/jujutsu-kaisen')).jujutsuKaisenCharacters,
    'league-of-legends': async () =>
        (await import('./characters/league-of-legends'))
            .leagueOfLegendsCharacters,
    'movies': async () => (await import('./characters/movies')).movieCharacters,
    'my-hero-academia': async () =>
        (await import('./characters/my-hero-academia'))
            .myHeroAcademiaCharacters,
    'naruto': async () =>
        (await import('./characters/naruto')).narutoCharacters,
    'one-piece': async () =>
        (await import('./characters/one-piece')).onePieceCharacters,
    'overwatch': async () =>
        (await import('./characters/overwatch')).overwatchCharacters,
    'people': async () =>
        (await import('./characters/people')).peopleCharacters,
    'pokemon': async () =>
        (await import('./characters/pokemon')).pokemonCharacters,
    'rick-and-morty': async () =>
        (await import('./characters/rick-and-morty')).rickAndMortyCharacters,
    'tv-shows': async () =>
        (await import('./characters/tv-shows')).tvShowCharacters,
    'valorant': async () =>
        (await import('./characters/valorant')).valorantCharacters,
}
