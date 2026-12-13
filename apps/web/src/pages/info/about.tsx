import type { MetaArgs } from 'react-router'

import { categories } from '@pixel-guess/shared'
import { Link } from 'react-router'

import {
    ContentPage,
    ExternalLink,
    Lead,
    MailLink,
    Paragraph,
    Section,
    UnorderedList,
} from '@/components/prose'
import { pageMeta } from '@/seo'
import { APP_STORE_URL, GITHUB_URL } from '@/site'

export const meta = ({ location }: MetaArgs) =>
    pageMeta({
        description: `Learn about Pixel Guess, a free online image guessing game with ${categories.length} categories including anime, games, movies, sports and more. Guess pixelated images in Easy or Hard mode!`,
        pathname: location.pathname,
        title: 'About Pixel Guess | Free Image Guessing Game',
    })

const AboutPage = () => (
    <ContentPage heading="About Pixel Guess">
        <Paragraph>
            Pixel Guess is a free online image guessing game where players try
            to identify characters, logos, flags, and more from their pixelated
            versions. The game progressively reveals the image with each wrong
            guess, giving you up to 6 attempts to figure out what&apos;s hidden
            behind the pixels.
        </Paragraph>

        <Section title="How It Works">
            <Paragraph>
                Each round presents you with a heavily pixelated image. Your
                goal is to guess what the image shows before running out of
                attempts. With each wrong guess, the pixelation decreases and
                the image becomes clearer. On your 6th and final attempt, the
                image is fully revealed.
            </Paragraph>
        </Section>

        <Section title="Game Modes">
            <Paragraph gap="small">
                Pixel Guess offers two difficulty levels for every category:
            </Paragraph>
            <UnorderedList>
                <li>
                    <Lead>Easy Mode</Lead> — Color images with moderate
                    pixelation. Great for casual players and beginners.
                </li>
                <li>
                    <Lead>Hard Mode</Lead> — Grayscale images with extreme
                    pixelation. A real challenge even for experts.
                </li>
            </UnorderedList>
        </Section>

        <Section title={`${categories.length} Categories`}>
            <Paragraph gap="small">
                We have a wide variety of categories to choose from, spanning
                games, anime, movies, sports, and general knowledge:
            </Paragraph>
            <UnorderedList>
                <li>
                    <Lead>Movies & TV</Lead> — Guess popular movies, TV shows,
                    and famous people by their posters and photos.
                </li>
                <li>
                    <Lead>Anime</Lead> — Dragon Ball, Naruto, One Piece, Attack
                    on Titan, Demon Slayer, Jujutsu Kaisen, My Hero Academia,
                    Death Note, Hunter x Hunter, Fullmetal Alchemist, and a Top
                    Anime Series poster category.
                </li>
                <li>
                    <Lead>Games</Lead> — League of Legends, Valorant, Dota 2,
                    Overwatch, Fortnite, and Genshin Impact character guessing.
                </li>
                <li>
                    <Lead>Sports & General</Lead> — Football club crests,
                    country flags, world brands, Pok&eacute;mon, Harry Potter,
                    and Rick &amp; Morty.
                </li>
            </UnorderedList>
        </Section>

        <Section title="Play Anywhere">
            <Paragraph>
                Pixel Guess is completely free and works on any device with a
                browser. No downloads, no sign-ups, no ads blocking your
                gameplay. We also have a native iOS app available on the{' '}
                <ExternalLink href={APP_STORE_URL}>App Store</ExternalLink>.
            </Paragraph>
        </Section>

        <Section title="Open Source">
            <Paragraph>
                Pixel Guess is open source and built with React, Vite, Tailwind
                CSS, and Expo for mobile. The entire codebase is available on{' '}
                <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>.
                Contributions and feedback are welcome!
            </Paragraph>
        </Section>

        <Section title="Contact">
            <Paragraph>
                Have feedback, suggestions, or found a bug? Reach out at{' '}
                <MailLink /> or visit the{' '}
                <Link className="text-primary underline" to="/">
                    homepage
                </Link>{' '}
                to start playing.
            </Paragraph>
        </Section>
    </ContentPage>
)

export default AboutPage
