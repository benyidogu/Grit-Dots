type T = { fg: string; muted: string }
export function weatherCss(t: T): string {
    return `
.weather-icon { font-size: 56px; color: ${t.fg}; }
.weather-temp { font-size: 64px; color: ${t.fg}; }
.weather-city { color: ${t.accent}; font-size: 14px; font-weight: bold; }
.weather-cond { font-size: 18px; color: ${t.muted}; }
.weather-det { font-size: 14px; color: ${t.muted}; }
`
}
