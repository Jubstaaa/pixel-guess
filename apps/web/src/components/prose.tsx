import type { ReactNode } from 'react'

import { Fragment } from 'react'

import { CONTACT_EMAIL } from '../site'

interface ContentPageProps {
    children: ReactNode
    description: string
    heading: string
    title: string
}

interface ParagraphProps {
    children: ReactNode
    gap?: 'normal' | 'small'
}

interface SectionProps {
    children: ReactNode
    title: ReactNode
}

export const ContentPage = ({
    children,
    description,
    heading,
    title,
}: ContentPageProps) => (
    <Fragment>
        <title>{title}</title>
        <meta content={description} name="description" />

        <div className="mx-auto max-w-2xl px-4 py-12">
            <h1 className="mb-6 text-3xl font-black text-foreground">
                {heading}
            </h1>
            {children}
        </div>
    </Fragment>
)

export const ExternalLink = ({
    children,
    href,
}: {
    children: ReactNode
    href: string
}) => (
    <a
        className="text-primary underline"
        href={href}
        rel="noopener noreferrer"
        target="_blank">
        {children}
    </a>
)

export const Lead = ({ children }: { children: ReactNode }) => (
    <strong className="text-foreground">{children}</strong>
)

export const MailLink = () => (
    <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL}
    </a>
)

export const Paragraph = ({ children, gap = 'normal' }: ParagraphProps) => (
    <p
        className={`${gap === 'small' ? 'mb-4' : 'mb-6'} text-[15px] leading-relaxed text-muted-foreground`}>
        {children}
    </p>
)

export const Section = ({ children, title }: SectionProps) => (
    <Fragment>
        <h2 className="mb-3 mt-8 text-xl font-bold text-foreground">{title}</h2>
        {children}
    </Fragment>
)

export const UnorderedList = ({ children }: { children: ReactNode }) => (
    <ul className="mb-6 list-inside list-disc space-y-2 text-[15px] leading-relaxed text-muted-foreground">
        {children}
    </ul>
)
