const BLACK = '#000000'
const WHITE = '#ffffff'
const AMBER = '#f59e0b'
const RED = '#f31260'
const LINE = '#222222'
const RAISED = '#111111'
const HOVER = '#1a1a1a'

export const COLORS = {
    accent: HOVER,
    accentForeground: WHITE,
    background: BLACK,
    border: LINE,
    card: RAISED,
    cardForeground: WHITE,
    danger: RED,
    destructive: RED,
    foreground: WHITE,
    input: LINE,
    muted: HOVER,
    mutedForeground: '#888888',
    popover: RAISED,
    popoverForeground: WHITE,
    primary: AMBER,
    primaryForeground: BLACK,
    ring: AMBER,
    secondary: HOVER,
    secondaryForeground: WHITE,
    success: '#17c964',
    surface: RAISED,
    surfaceHover: HOVER,
    warning: '#f5a524',
} as const

export type ThemeColors = typeof COLORS
