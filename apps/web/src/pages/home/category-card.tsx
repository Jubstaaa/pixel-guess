import type { Category } from '@pixel-guess/shared'

import { getImagePath } from '@pixel-guess/shared'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface CategoryCardProps {
    item: Category
}

export const CategoryCard = ({ item }: CategoryCardProps) => (
    <Card className="gap-0 overflow-hidden rounded-2xl bg-surface py-0">
        <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-xl bg-primary/10 p-3">
                <img
                    alt=""
                    className="h-11 w-11 rounded-lg object-contain"
                    height={44}
                    src={getImagePath(item.icon)}
                    width={44}
                />
            </div>
            <div className="flex flex-1 flex-col gap-2.5">
                <span className="text-[17px] font-bold text-foreground">
                    {item.name}
                </span>
                <div className="flex gap-2">
                    <Button
                        asChild
                        className="border-success/25 bg-success/10 px-4 text-[12px] font-semibold text-success hover:bg-success/20 hover:text-success"
                        size="sm"
                        variant="outline">
                        <Link to={`/${item.slug}/easy`}>Easy</Link>
                    </Button>
                    <Button
                        asChild
                        className="border-warning/25 bg-warning/10 px-4 text-[12px] font-semibold text-warning hover:bg-warning/20 hover:text-warning"
                        size="sm"
                        variant="outline">
                        <Link to={`/${item.slug}/hard`}>Hard</Link>
                    </Button>
                </div>
            </div>
            <span className="text-[13px] text-muted-foreground">
                {item.characterCount}
            </span>
        </CardContent>
    </Card>
)
