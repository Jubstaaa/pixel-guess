import * as SeparatorPrimitive from '@rn-primitives/separator'

import { cn } from '@/lib/utils'

function Separator({
    className,
    decorative = true,
    orientation = 'horizontal',
    ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
    return (
        <SeparatorPrimitive.Root
            className={cn(
                'bg-border shrink-0',
                orientation === 'horizontal'
                    ? 'h-[1px] w-full'
                    : 'h-full w-[1px]',
                className
            )}
            decorative={decorative}
            orientation={orientation}
            {...props}
        />
    )
}

export { Separator }
