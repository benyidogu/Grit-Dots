type T = { bg: string; fg: string; muted: string; accent: string; hover: string }

export function baseCss(t: T, h: number): string {
    const fsize = Math.max(10, Math.min(13, Math.round(h * 0.36)))
    const wsBtnSize = Math.max(18, h - 4)
    const wsFsize = Math.max(9, Math.min(12, Math.round(h * 0.35)))
    const pillPad = Math.max(6, Math.min(12, Math.round(h * 0.3)))
    const dotSize = Math.max(3, Math.min(4, Math.round(h * 0.1)))
    const logoSize = Math.max(20, h)
    const logoFsize = Math.max(13, Math.min(18, Math.round(h * 0.48)))

    return `
window.barwin, window.panelwin {
    background: transparent;
    color: ${t.fg};
    font-family: "JetBrainsMono Nerd Font", "Symbols Nerd Font", "Noto Sans CJK JP", "Noto Sans CJK KR", "Noto Sans CJK SC", "Noto Sans CJK", "Noto Color Emoji", "Noto Sans", sans-serif, monospace;
    font-weight: bold;
    font-size: ${fsize}px;
}

.bar-outer {
    margin: 3px 6px;
    min-height: ${h}px;
}
.bar-helper { min-width: 0; min-height: 0; }
.workspace-shell {
    min-width: 0;
}
.bar-outer.bar-hidden { min-height: 0px; opacity: 0; }

.pill {
    background: ${t.bg};
    border: 1px solid ${t.hover};
    border-radius: 999px;
    min-height: ${h}px;
    min-width: 0;
    padding: 0 ${pillPad}px;
    box-shadow: 0 4px 14px rgba(0,0,0,0.25);
}

.arch-btn {
    background: ${t.bg};
    border: 1px solid ${t.hover};
    border-radius: 999px;
    min-width: ${logoSize}px;
    min-height: ${logoSize}px;
    padding: 0 8px;
    color: ${t.accent};
    font-size: ${logoFsize}px;
    box-shadow: 0 4px 14px rgba(0,0,0,0.25);
}
.arch-btn:hover {
    background: ${t.hover};
}

.ws-btn {
    background: ${t.bg};
    background-image: none;
    border: none;
    border-radius: 999px;
    min-width: ${wsBtnSize}px;
    min-height: ${wsBtnSize}px;
    padding: 0;
    margin: 0;
    color: ${t.fg};
    font-size: ${wsFsize}px;
}
.ws-btn:hover { background: ${t.hover}; }

.ws-dot {
    background: transparent;
    border-radius: 999px;
    min-width: ${dotSize}px;
    min-height: ${dotSize}px;
    margin-top: 1px;
}
.ws-dot.on { background: ${t.accent}; }

.mod {
    padding: 1px 6px;
    border-radius: 999px;
    color: ${t.accent};
    background: transparent;
    background-image: none;
}
.mod:hover { background: ${t.hover}; }
.mod image { color: ${t.accent}; }
.mod > button {
    background: transparent;
    background-image: none;
    border: none;
    border-radius: 999px;
    padding: 0 6px;
    min-height: 0;
    color: ${t.accent};
}
.mod > button:hover { background: ${t.hover}; }


.music-capsule {
    min-width: 140px;
    padding: 2px 14px;
}

.capsule {
    background: ${t.hover};
    background-image: none;
    border-radius: 999px;
    border: 1px solid ${t.muted};
    padding: 1px 8px;
    color: ${t.fg};
}

.muted { color: ${t.muted}; }

popover { background: transparent; border: none; }
popover > contents {
    background: transparent;
    border: none;
    padding: 0;
}
.pop-btn {
    border-radius: 8px;
    padding: 4px 8px;
    background: transparent;
    background-image: none;
    border: none;
    color: ${t.fg};
}
.pop-btn:hover { background: ${t.hover}; }

.pop-card {
    background: alpha(${t.bg}, 0.98);
    border: 1px solid alpha(${t.accent}, 0.22);
    border-radius: 16px;
    padding: 14px 16px;
    min-width: 260px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.6);
}
.pop-sep {
    background: alpha(${t.muted}, 0.2);
    min-height: 1px;
    margin: 2px 0;
}
.pop-label {
    font-size: 13px;
    font-weight: 700;
    color: ${t.fg};
}
.pop-value {
    font-size: 12px;
    color: ${t.accent};
    font-weight: 700;
}
.pop-icon {
    font-size: 18px;
    color: ${t.accent};
}
.pop-section {
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${t.muted};
}
.pop-muted {
    font-size: 12px;
    color: ${t.muted};
    padding: 8px;
}
.pop-toggle {
    background: alpha(${t.muted}, 0.15);
    border: 1px solid alpha(${t.muted}, 0.3);
    border-radius: 8px;
    padding: 4px 12px;
    color: ${t.fg};
    font-size: 12px;
    font-weight: 600;
}
.pop-toggle:hover { background: ${t.hover}; }
.pop-toggle.active {
    background: alpha(${t.accent}, 0.2);
    border-color: alpha(${t.accent}, 0.5);
    color: ${t.accent};
}
.pop-device {
    border-radius: 10px;
    padding: 8px 10px;
    background: transparent;
    background-image: none;
    border: none;
    color: ${t.fg};
}
.pop-device:hover { background: ${t.hover}; }
.pop-slider { min-width: 240px; }
.pop-active-icon { color: ${t.accent}; }
.bt-status { font-size: 11px; color: ${t.muted}; }
.bt-status.connected { color: ${t.accent}; }
.dim { opacity: 0.45; }

.music-pop {
    min-width: 280px;
    padding: 4px;
    background: alpha(${t.bg}, 0.98);
    border: 1px solid alpha(${t.accent}, 0.22);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.6);
}
.music-title {
    font-size: 14px;
    font-weight: 700;
    color: ${t.fg};
}
.music-artist { font-size: 12px; color: ${t.muted}; }
.music-info { padding: 10px 12px 4px; }
.music-controls { padding: 4px 12px 12px; }
.music-btn {
    border-radius: 999px;
    min-width: 38px;
    min-height: 38px;
    background: alpha(${t.muted}, 0.12);
    background-image: none;
    border: none;
}
.music-btn:hover { background: ${t.hover}; }
.music-play {
    min-width: 50px;
    min-height: 50px;
    background: alpha(${t.accent}, 0.15);
    border: 1px solid alpha(${t.accent}, 0.35);
}
.music-play:hover { background: alpha(${t.accent}, 0.25); }
.music-cover-wrap {
    border-radius: 16px;
    margin: 10px 10px 0;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}
.music-cover { border-radius: 16px; }

.panel {
    background: ${t.bg};
    border-radius: 24px;
    margin-top: 10px;
    padding: 20px 36px 28px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.tab {
    border-radius: 12px;
    padding: 6px 28px;
    font-size: 14px;
    background: transparent;
    background-image: none;
    border: none;
    color: ${t.muted};
}
.tab:hover { background: ${t.hover}; }
.tab-active { background: ${t.hover}; color: ${t.accent}; }

.panel-head { padding-bottom: 4px; }
.panel-brand { color: ${t.accent}; font-size: 22px; min-width: 30px; }
.panel-title { color: ${t.fg}; font-size: 16px; }
.panel-subtitle { color: ${t.muted}; font-size: 11px; }
.summary-kicker { color: ${t.accent}; font-size: 11px; letter-spacing: 1px; }
.summary-tile {
    background: ${t.hover};
    border: 1px solid ${t.muted};
    border-radius: 14px;
    padding: 16px;
    min-width: 150px;
}
.summary-icon { color: ${t.accent}; font-size: 22px; }

.sep { background: ${t.hover}; min-height: 1px; margin: 12px 0 20px; }
.tabcontent { min-height: 210px; }

.stat-label { color: ${t.muted}; font-size: 12px; }
.stat-icon { font-size: 15px; color: ${t.accent}; }
.stat-value { color: ${t.fg}; font-size: 16px; }
.gauge-text { color: ${t.fg}; font-size: 18px; }
.ph-text { color: ${t.muted}; font-size: 42px; }

.close-btn {
    border-radius: 999px;
    min-width: 34px;
    min-height: 34px;
    background: ${t.hover};
    background-image: none;
    border: none;
}
.close-btn:hover { background: ${t.muted}; }




.notif-trigger-window {
    background: transparent;
    border: none;
    box-shadow: none;
}

.invisible-hotspot-btn {
    min-width: 50px;
    min-height: 50px;
    background: transparent;
    background-image: none;
    border: none;
    box-shadow: none;
    opacity: 0.01;
    padding: 0;
    margin: 0;
}

/* old trigger window */
.old-trigger-win2 {
    background: transparent;
    border: none;
    box-shadow: none;
}

.invisible-corner-hotspot {
    min-width: 48px;
    min-height: 48px;
    background: transparent;
    border: none;
    box-shadow: none;
}

/* old trigger window */
.old-trigger-win {
    background: transparent;
}

.corner-trigger-box {
    margin: 0 16px 14px 0;
    padding: 0;
}

.corner-trigger-btn {
    border-radius: 999px;
    min-width: 44px;
    min-height: 44px;
    background: ${t.bg};
    background-image: none;
    border: 1.5px solid ${t.accent};
    color: ${t.accent};
    font-size: 16px;
    padding: 0;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
    transition: 180ms ease;
}

.corner-trigger-btn:hover {
    background: ${t.accent};
    color: ${t.bg};
    border-color: ${t.accent};
    box-shadow: 0 0 18px ${t.accent};
}

/* old trigger */
.old-trigger {
    margin: 0 12px 10px 0;
}

.corner-trigger-btn {
    border-radius: 999px;
    min-width: 38px;
    min-height: 38px;
    background: ${t.bg};
    background-image: none;
    border: 1px solid ${t.hover};
    color: ${t.accent};
    font-size: 15px;
    padding: 0;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
    transition: 180ms ease;
}

.corner-trigger-btn:hover {
    background: ${t.accent};
    color: ${t.bg};
    border-color: ${t.accent};
}

.sidebar-control-panel {
    background: ${t.bg};
    border: 1px solid ${t.hover};
    border-radius: 24px;
    padding: 24px 22px;
    margin: 10px 10px 10px 0;
    min-width: 380px;
    min-height: 440px;
    box-shadow: -8px 0 36px rgba(0, 0, 0, 0.55);
}

.sidebar-head {
    padding-bottom: 2px;
}

.sidebar-title {
    color: ${t.fg};
    font-size: 18px;
    font-weight: bold;
}

.sidebar-subtitle {
    color: ${t.muted};
    font-size: 12px;
}


window.notifpanel {
    background: transparent;
}

.notif-panel {
    background: ${t.bg};
    border: 1px solid ${t.hover};
    border-radius: 20px;
    padding: 18px 20px;
    margin: 8px 12px;
    min-width: 360px;
    
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
}

.notif-head {
    padding-bottom: 6px;
}

.notif-title {
    color: ${t.fg};
    font-size: 15px;
    font-weight: bold;
}

.quick-actions-box {
    margin: 10px 0 6px;
}

.circle-btn {
    border-radius: 999px;
    min-width: 44px;
    min-height: 44px;
    background: ${t.hover};
    background-image: none;
    border: 1px solid ${t.muted};
    color: ${t.fg};
    font-size: 17px;
    padding: 0;
    transition: 150ms ease;
}

.circle-btn:hover {
    background: ${t.accent};
    color: ${t.bg};
    border-color: ${t.accent};
}

.circle-btn.active {
    background: ${t.accent};
    color: ${t.bg};
    border-color: ${t.accent};
}

.notif-list {
    min-height: 120px;
    
}

.notif-card {
    background: ${t.hover};
    border: 1px solid ${t.muted};
    border-radius: 12px;
    padding: 10px 14px;
    margin-bottom: 6px;
}

.notif-card-title {
    color: ${t.fg};
    font-size: 13px;
    font-weight: bold;
}

.notif-card-body {
    color: ${t.muted};
    font-size: 12px;
}


.dock-window {
    background: transparent;
}


.dock-sep {
    min-width: 1.5px;
    min-height: 26px;
    background: ${t.muted};
    opacity: 0.35;
    margin: 4px 6px;
    border-radius: 999px;
}

.dock-capsule {
    background: ${t.bg};
    border: 1px solid ${t.hover};
    border-radius: 20px;
    padding: 6px 14px;
    margin: 0 0 10px 0;
    box-shadow: 0 10px 32px rgba(0, 0, 0, 0.55);
}

.dock-item {
    background: transparent;
    background-image: none;
    border: none;
    border-radius: 14px;
    padding: 4px 6px;
    transition: 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.dock-item:hover {
    background: ${t.hover};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.dock-font-icon {
    font-size: 24px;
    color: ${t.fg};
    padding: 4px;
}

.dock-dot {
    min-width: 4px;
    min-height: 4px;
    border-radius: 999px;
    background: transparent;
    transition: 180ms ease;
}

.dock-dot.active {
    background: #00e5ff;
    box-shadow: 0 0 6px #00e5ff;
}

.notif-empty {
    padding: 24px 0;
    color: ${t.muted};
}

.notif-empty-icon {
    font-size: 28px;
    color: ${t.muted};
    margin-bottom: 6px;
}


.corner-trigger-bar {
    min-width: 70px;
    min-height: 16px;
    padding: 2px 8px 4px;
    margin: 0 14px 4px 0;
}

.corner-trigger-pill {
    background: alpha(${t.muted}, 0.35);
    border-radius: 999px;
    min-width: 42px;
    min-height: 4px;
    transition: 200ms ease;
}

.corner-trigger-bar:hover .corner-trigger-pill {
    background: ${t.accent};
    min-width: 52px;
    min-height: 5px;
}

.trigger-zone {
    min-width: 20px;
    min-height: 20px;
    background: transparent;
}


.weather-city { font-size: 15px; font-weight: bold; }
.weather-icon { font-size: 38px; color: ${t.accent}; }
.weather-temp { font-size: 36px; font-weight: bold; }
.weather-cond { font-size: 13px; color: ${t.muted}; }
.weather-det  { font-size: 12px; color: ${t.muted}; }
.weather-src  { font-size: 9px; color: ${t.muted}; margin-top: 6px; }



window.notifications-popups,
window#notifications-popups,
.notifications-popups {
    background: transparent;
    background-color: transparent;
}

.toast-container {
    margin-top: 50px;
    margin-right: 18px;
}

.toast-card {
    background: alpha(${t.bg}, 0.92);
    border: 1px solid alpha(${t.accent}, 0.35);
    border-radius: 14px;
    padding: 14px 18px;
    min-width: 320px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    transition: all 200ms ease;
}

.toast-card:hover {
    border-color: ${t.accent};
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.65);
}

.toast-icon {
    min-width: 24px;
    min-height: 24px;
}

.toast-appname {
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: ${t.accent};
}

.toast-summary {
    font-size: 14px;
    font-weight: bold;
    color: ${t.fg};
}

.toast-body {
    font-size: 12px;
    color: ${t.muted};
}

.toast-close-btn {
    background: transparent;
    border: none;
    border-radius: 999px;
    min-width: 22px;
    min-height: 22px;
    color: ${t.muted};
    font-size: 11px;
    padding: 0;
}

.toast-close-btn:hover {
    background: alpha(#ff5555, 0.25);
    color: #ff5555;
}

.dnd-active {
    background: alpha(#ff5555, 0.25);
    color: #ff5555;
    border-color: #ff5555;
}

.notif-badge {
    font-size: 10px;
    font-weight: bold;
    background: ${t.accent};
    color: ${t.bg};
    border-radius: 999px;
    padding: 0 5px;
}

window.volume-osd-window,
window#volume-osd-window,
.volume-osd-window {
    background: transparent;
    background-color: transparent;
}

.osd-container {
    margin-bottom: 28px;
    margin-right: 28px;
}

.osd-card {
    min-width: 260px;
    background: alpha(${t.bg}, 0.92);
    border: 1px solid alpha(${t.accent}, 0.40);
    border-radius: 16px;
    padding: 14px 20px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
}

.osd-icon {
    font-size: 20px;
    color: ${t.accent};
}

.osd-icon.muted {
    color: #ff5555;
}

.osd-title {
    font-size: 12px;
    font-weight: 700;
    color: ${t.fg};
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

.osd-percent {
    font-size: 14px;
    font-weight: 800;
    color: ${t.accent};
}

.osd-bar-track {
    min-height: 8px;
    border-radius: 999px;
    background: alpha(${t.muted}, 0.25);
}

.osd-bar-fill {
    min-height: 8px;
    border-radius: 999px;
    background: ${t.accent};
}

.osd-bar-fill.muted {
    background: #ff5555;
}

.action-card {
    background: alpha(${t.muted}, 0.12);
    border: 1px solid alpha(${t.muted}, 0.25);
    border-radius: 16px;
    padding: 20px 14px;
    transition: all 180ms ease;
}

.action-card:hover {
    background: alpha(${t.accent}, 0.18);
    border-color: ${t.accent};
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.4);
}

.action-icon {
    font-size: 26px;
    color: ${t.accent};
}

.action-label {
    font-size: 13px;
    font-weight: 700;
    color: ${t.fg};
}

.power-bar {
    margin-top: 10px;
}

.power-btn {
    border-radius: 12px;
    padding: 12px 16px;
    font-weight: 700;
    font-size: 13px;
    transition: all 180ms ease;
}

.p-sleep {
    background: alpha(#f1c40f, 0.15);
    border: 1px solid alpha(#f1c40f, 0.35);
    color: #f1c40f;
}

.p-sleep:hover {
    background: alpha(#f1c40f, 0.3);
}

.p-restart {
    background: alpha(#3498db, 0.15);
    border: 1px solid alpha(#3498db, 0.35);
    color: #3498db;
}

.p-restart:hover {
    background: alpha(#3498db, 0.3);
}

.p-shutdown {
    background: alpha(#e74c3c, 0.15);
    border: 1px solid alpha(#e74c3c, 0.35);
    color: #e74c3c;
}

.p-shutdown:hover {
    background: alpha(#e74c3c, 0.3);
}

.ws-secret-btn {
    background: alpha(#ff79c6, 0.2);
    border: 1px solid #ff79c6;
    border-radius: 999px;
    padding: 2px 12px;
    color: #ff79c6;
    font-weight: 800;
    transition: all 180ms ease;
    box-shadow: 0 0 12px alpha(#ff79c6, 0.4);
}

.ws-secret-btn:hover {
    background: alpha(#ff79c6, 0.35);
    box-shadow: 0 0 18px alpha(#ff79c6, 0.6);
}

.secret-dot {
    font-size: 8px;
    color: #ff79c6;
}

.secret-label {
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 0.8px;
}
`
}
