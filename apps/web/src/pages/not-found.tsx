import { Link } from 'react-router'

import { Button } from '@/components/ui/button'

export const NotFoundPage = () => (
    <>
        <title>404 - Page Not Found | Pixel Guess</title>
        <meta content="noindex" name="robots" />

        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
            <h1 className="text-[72px] font-[900] leading-none tracking-[-4px] text-primary">
                404
            </h1>
            <p className="mt-4 text-[18px] font-semibold text-foreground">
                Page not found
            </p>
            <p className="mt-2 text-[14px] text-muted-foreground">
                The page you're looking for doesn't exist or has been moved.
            </p>
            <Button asChild className="mt-8 rounded-xl" size="lg">
                <Link to="/">Back to Home</Link>
            </Button>
        </div>
    </>
)
