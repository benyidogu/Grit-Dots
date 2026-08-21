type T = { fg: string; hover: string }
export function wifiCss(t: T): string {
    return `
.wifi-pass { margin-top: 4px; }
.wifi-entry { background: ${t.hover}; border-radius: 8px; padding: 4px 8px; color: ${t.fg}; min-height: 0; }
`
}
