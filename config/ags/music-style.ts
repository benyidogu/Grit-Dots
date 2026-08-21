type T = { fg: string; muted: string; hover: string }
export function musicCss(t: T): string {
    return `
.music-pop { min-width: 260px; padding: 8px; }
.music-title { font-size: 14px; color: ${t.fg}; }
.music-artist { font-size: 12px; color: ${t.muted}; }
.music-btn { border-radius: 999px; min-width: 40px; min-height: 40px; background: transparent; }
.music-btn:hover { background: ${t.hover}; }
.music-play { min-width: 48px; min-height: 48px; background: ${t.hover}; }
`
}
