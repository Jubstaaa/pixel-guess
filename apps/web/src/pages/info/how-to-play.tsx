import type { ReactNode } from 'react'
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
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { pageMeta } from '@/seo'
import { APP_STORE_URL, GITHUB_URL } from '@/site'

interface Faq {
    answer: ReactNode
    question: string
}

const faqs: Faq[] = [
    {
        answer: 'Yes, completely free! No sign-up required, no in-app purchases. Just open the website and start playing.',
        question: 'Is Pixel Guess free?',
    },
    {
        answer: (
            <>
                Yes! The web version works on any device with a browser. We also
                have a dedicated iOS app available on the{' '}
                <ExternalLink href={APP_STORE_URL}>App Store</ExternalLink>.
            </>
        ),
        question: 'Does it work on mobile?',
    },
    {
        answer: `Over 1,800 unique items across ${categories.length} categories, including game characters, anime heroes, movie posters, football club crests, country flags, brand logos, and more.`,
        question: 'How many characters are there?',
    },
    {
        answer: (
            <>
                Absolutely! Reach out at <MailLink /> or open an issue on our{' '}
                <ExternalLink href={GITHUB_URL}>GitHub repository</ExternalLink>
                .
            </>
        ),
        question: 'Can I suggest a new category?',
    },
]

const DifficultyCard = ({
    children,
    title,
    titleClassName,
}: {
    children: ReactNode
    title: string
    titleClassName: string
}) => (
    <Card className="gap-0 rounded-xl bg-surface p-4">
        <h3 className={`mb-2 font-bold ${titleClassName}`}>{title}</h3>
        <ul className="list-inside list-disc space-y-1 text-[15px] text-muted-foreground">
            {children}
        </ul>
    </Card>
)

const BasicRules = () => (
    <Section title="Basic Rules">
        <ol className="mb-6 list-inside list-decimal space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            <li>
                <Lead>Choose a category</Lead> — Pick from {categories.length}{' '}
                categories including anime characters, game heroes, movie
                posters, football clubs, country flags, and more.
            </li>
            <li>
                <Lead>Select a difficulty</Lead> — Easy mode shows color images
                with moderate pixelation. Hard mode uses grayscale with extreme
                pixelation.
            </li>
            <li>
                <Lead>Guess the image</Lead> — A heavily pixelated image appears
                on screen. Type your guess in the search bar and select from the
                suggestions.
            </li>
            <li>
                <Lead>6 attempts per round</Lead> — Each wrong guess makes the
                image slightly clearer. After 6 attempts, the full image is
                revealed.
            </li>
        </ol>
    </Section>
)

const DifficultyModes = () => (
    <Section title="Difficulty Modes Explained">
        <div className="mb-6 space-y-4">
            <DifficultyCard title="Easy Mode" titleClassName="text-success">
                <li>Full color images</li>
                <li>Moderate starting pixelation</li>
                <li>Larger pixel blocks that reveal more detail quickly</li>
                <li>Recommended for beginners or unfamiliar categories</li>
            </DifficultyCard>

            <DifficultyCard title="Hard Mode" titleClassName="text-warning">
                <li>Grayscale images (no color hints)</li>
                <li>Extreme starting pixelation</li>
                <li>
                    Smaller pixel blocks that keep the image challenging longer
                </li>
                <li>For experts who know their category well</li>
            </DifficultyCard>
        </div>
    </Section>
)

const Tips = () => (
    <Section title="Tips & Strategies">
        <UnorderedList>
            <li>
                <Lead>Look at colors first</Lead> — In Easy mode, distinctive
                colors can give away the character even when heavily pixelated.
                A blue and yellow blur might be Wolverine!
            </li>
            <li>
                <Lead>Pay attention to shapes</Lead> — Even at high pixelation,
                the overall silhouette and proportions can help narrow down your
                guess.
            </li>
            <li>
                <Lead>Use the search wisely</Lead> — The search bar filters
                characters as you type. If you&apos;re not sure, type a partial
                name to browse the options.
            </li>
            <li>
                <Lead>Skip strategically</Lead> — If you&apos;re completely
                stuck, use the skip button to move to the next image and keep
                your momentum going.
            </li>
            <li>
                <Lead>Start with Easy</Lead> — If you&apos;re new to a category,
                play Easy mode first to learn the characters before attempting
                Hard mode.
            </li>
            <li>
                <Lead>Recognize patterns</Lead> — Football crests often have
                distinctive shapes. Flags have unique color combinations. Anime
                characters have recognizable hair colors.
            </li>
        </UnorderedList>
    </Section>
)

const Faq = () => (
    <Section title="Frequently Asked Questions">
        <div className="mb-6 space-y-4">
            {faqs.map(({ answer, question }) => (
                <div key={question}>
                    <h3 className="mb-1 font-bold text-foreground">
                        {question}
                    </h3>
                    <p className="text-[15px] text-muted-foreground">
                        {answer}
                    </p>
                </div>
            ))}
        </div>
    </Section>
)

export const meta = ({ location }: MetaArgs) =>
    pageMeta({
        description:
            'Learn how to play Pixel Guess, the free image guessing game. Understand the rules, scoring, difficulty modes, and get tips to improve your guessing skills.',
        pathname: location.pathname,
        title: 'How to Play Pixel Guess | Rules & Tips',
    })

const HowToPlayPage = () => (
    <ContentPage heading="How to Play">
        <Paragraph>
            Pixel Guess is simple to learn but hard to master. Here&apos;s
            everything you need to know to start playing.
        </Paragraph>

        <BasicRules />

        <DifficultyModes />

        <Tips />

        <Section title="Scoring">
            <Paragraph>
                A correct guess on your first attempt is just as valuable as one
                on your sixth — what matters is getting it right! Every round
                starts fresh with a new image.
            </Paragraph>
        </Section>

        <Faq />

        <div className="mt-8 text-center">
            <Button asChild className="rounded-xl px-8 font-bold" size="lg">
                <Link to="/">Start Playing Now</Link>
            </Button>
        </div>
    </ContentPage>
)

export default HowToPlayPage
