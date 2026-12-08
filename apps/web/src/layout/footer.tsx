import { Coffee, Mail } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'

import { APP_STORE_URL, CONTACT_EMAIL } from '../site'

export const Footer = () => (
    <footer className="mt-12 border-t border-border pb-8 pt-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
            <div className="flex flex-col items-center gap-1.5 sm:items-start">
                <div className="flex items-center gap-2">
                    <img
                        alt=""
                        className="h-6 w-6 rounded-md"
                        height={24}
                        src="/logo-72.webp"
                        width={24}
                    />
                    <span className="text-[14px] font-semibold text-foreground">
                        PIXEL GUESS
                    </span>
                    <span className="text-border">|</span>
                    <span className="text-[13px] text-muted-foreground">
                        Made by{' '}
                        <a
                            className="text-foreground underline underline-offset-2"
                            href="https://ilkerbalcilar.com"
                            rel="noopener noreferrer"
                            target="_blank">
                            Jubstaa
                        </a>
                    </span>
                </div>
                <p className="text-[12px] text-muted-foreground">
                    &copy; {new Date().getFullYear()} Pixel Guess. All rights
                    reserved.
                </p>
                <div className="flex items-center gap-3">
                    <Link
                        className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                        to="/about">
                        About
                    </Link>
                    <Link
                        className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                        to="/how-to-play">
                        How to Play
                    </Link>
                    <Link
                        className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                        to="/privacy-policy">
                        Privacy Policy
                    </Link>
                    <Link
                        className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                        to="/terms-of-service">
                        Terms
                    </Link>
                </div>
            </div>

            <div className="flex flex-col items-center gap-3 sm:items-end">
                <a
                    href={APP_STORE_URL}
                    rel="noopener noreferrer"
                    target="_blank">
                    <img
                        alt="Download on the App Store"
                        className="h-[36px] w-auto"
                        height={36}
                        src="/app-store-badge.svg"
                        width={108}
                    />
                </a>
                <div className="flex items-center gap-2">
                    <Button
                        asChild
                        className="rounded-xl bg-surface text-[13px] text-muted-foreground hover:border-primary/50"
                        variant="outline">
                        <a aria-label="Email" href={`mailto:${CONTACT_EMAIL}`}>
                            <Mail aria-hidden="true" />
                        </a>
                    </Button>
                    <Button
                        asChild
                        className="rounded-xl bg-surface text-[13px] text-muted-foreground hover:border-primary/50"
                        variant="outline">
                        <a
                            href="https://buymeacoffee.com/jubstaa"
                            rel="noopener noreferrer"
                            target="_blank">
                            <Coffee aria-hidden="true" />
                            <span>Buy me a coffee</span>
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    </footer>
)
