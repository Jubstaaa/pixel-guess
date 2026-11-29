export function moveSelection(key: string, current: number, count: number) {
    if (key === 'ArrowDown') return Math.min(current + 1, count - 1)
    if (key === 'ArrowUp') return Math.max(current - 1, 0)
    return current
}
