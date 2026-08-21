type T = { bg: string; fg: string; muted: string; accent: string; hover: string }
export function settingsCss(t: T): string {
    return `
.settings-card {
    background: ${t.bg};
    color: ${t.fg};
    border-radius: 22px;
    padding: 20px 26px 24px;
    min-width: 660px;
    min-height: 480px;
    box-shadow: 0 12px 34px rgba(0,0,0,0.4);
}
.settings-head { padding-bottom: 8px; }
.settings-title { font-size: 16px; color: ${t.fg}; }
.sidebar {
    min-width: 132px;
    padding-right: 12px;
    border-right: 1px solid ${t.hover};
    background: transparent;
}
.side-btn {
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 13px;
    background: transparent;
    background-image: none;
    border: none;
    color: ${t.muted};
}
.side-btn:hover { background: ${t.hover}; }
.side-active { background: ${t.hover}; color: ${t.fg}; }
.page { padding-left: 20px; background: transparent; }

.set-section { color: ${t.muted}; font-size: 10px; letter-spacing: 1px; }
.theme-row {
    border-radius: 11px;
    padding: 8px 12px;
    background: transparent;
    background-image: none;
    border: none;
    color: ${t.fg};
}
.theme-row:hover { background: ${t.hover}; }
.theme-row-active { background: ${t.hover}; }
.theme-preview {
    min-width: 40px;
    min-height: 20px;
    border-radius: 6px;
    border: 1px solid ${t.muted};
}
.check { color: ${t.accent}; font-size: 13px; }
.set-value { color: ${t.muted}; font-size: 12px; min-width: 44px; }
.swatch { border-radius: 999px; min-width: 26px; min-height: 26px; }
.swatch-active { border: 2px solid ${t.fg}; }
.close-btn {
    border-radius: 999px;
    min-width: 28px;
    min-height: 28px;
    background: ${t.hover};
    background-image: none;
    border: none;
}
.close-btn:hover { background: ${t.muted}; }
.sep { background: ${t.hover}; min-height: 1px; margin: 10px 0 14px; }
.ph-text { color: ${t.muted}; font-size: 26px; }
`
}
