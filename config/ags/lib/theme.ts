import { createState } from "ags"
import Gtk from "gi://Gtk?version=4.0"
import Gdk from "gi://Gdk?version=4.0"
import GLib from "gi://GLib"
import { execAsync } from "ags/process"
import { baseCss } from "../style"
import { weatherCss } from "../weather-style"
import { musicCss } from "../music-style"
import { wifiCss } from "../wifi-style"
import { settingsCss } from "../settings-style"
import jelly from "../jelly"
import { barWins } from "./state"

export type Theme = {
    id: string
    name: string
    bg: string
    fg: string
    muted: string
    accent: string
    hover: string
}

export const themes: Theme[] = [
    { id: "graydark", name: "Koyu Gri", bg: "#2f3330", fg: "#e6e6e6", muted: "#9aa09b", accent: "#e6e6e6", hover: "#3a403b" },
    { id: "light", name: "Açık Gri", bg: "#e4e4e4", fg: "#111111", muted: "#9a9a9a", accent: "#111111", hover: "#cfcfcf" },
    { id: "dark", name: "Siyah", bg: "#141414", fg: "#eeeeee", muted: "#7a7a7a", accent: "#eeeeee", hover: "#2a2a2a" },
    { id: "transdark", name: "Saydam Siyah", bg: "#121212", fg: "#eeeeee", muted: "#8a8a8a", accent: "#ffffff", hover: "#2a2a2a" },
    { id: "translight", name: "Saydam Açık", bg: "#eeeeee", fg: "#141414", muted: "#6a6a6a", accent: "#141414", hover: "#d0d0d0" },
]

export const ACCENTS = ["", "#e74c3c", "#2ecc71", "#3498db", "#9b59b6", "#f39c12", "#1abc9c"]

const CONF = "/home/yigitdogu/.config/ags/settings.json"

type Saved = {
    theme?: string | Partial<Theme>
    opacity?: number
    accent?: string
    height?: number
    layout?: string
    smooth?: boolean
    autohide?: boolean
    language?: string
    city?: string
    wallpaper?: string
    logo?: string
    dock?: boolean
    dockAutohide?: boolean
    dockPinned?: boolean
    dockHeight?: number
    dockIconSize?: number
    pinnedApps?: string[]
    modules?: Partial<Record<ModuleName, boolean>>
}

export type ModuleName = "workspaces" | "music" | "clock" | "system" | "screenshot" | "settings"

function loadSaved(): Saved {
    try {
        const [ok, bytes] = GLib.file_get_contents(CONF)
        if (ok) {
            const decoder = new TextDecoder("utf-8")
            const s = decoder.decode(bytes)
            return JSON.parse(s) as Saved
        }
    } catch {
        /* yok say */
    }
    return {}
}

export function normalizeTheme(t: string | Partial<Theme>): Theme {
    if (typeof t === "string") return themes.find((x) => x.id === t) ?? themes[0]
    const base = themes.find((x) => x.id === t.id) ?? themes[0]
    return { ...base, ...t } as Theme
}

const saved = loadSaved()

let active: Theme = normalizeTheme(saved.theme ?? "graydark")
let op: number = typeof saved.opacity === "number" ? saved.opacity : 1
let acc: string = saved.accent ?? ""
let height: number = typeof saved.height === "number" ? saved.height : 36
let layout: string = saved.layout === "bottom" ? "bottom" : "top"
let smooth: boolean = saved.smooth !== false
let autohide: boolean = saved.autohide === true
let language = typeof saved.language === "string" ? saved.language : "tr"
let city = typeof saved.city === "string" ? saved.city : "Niğde"
let wallpaper = typeof saved.wallpaper === "string" ? saved.wallpaper : ""
// Auto-detect distro from /etc/os-release
function detectDistro(): string {
    try {
        const content = GLib.file_get_contents("/etc/os-release")[1]
        const text = new TextDecoder().decode(content)
        const match = text.match(/^ID=(.*)$/m)
        if (match) {
            const id = match[1].replace(/"/g, "").trim().toLowerCase()
            // Map common distro IDs to our logo keys
            const map: Record<string, string> = {
                "arch": "arch", "cachyos": "cachyos", "endeavouros": "endeavour",
                "garuda": "garuda", "artix": "artix", "arcolinux": "arcolinux",
                "manjaro": "manjaro", "fedora": "fedora", "nobara": "nobara",
                "ubuntu": "ubuntu", "kubuntu": "kubuntu", "debian": "debian",
                "linuxmint": "linuxmint", "pop": "popos", "zorin": "zorin",
                "elementary": "elementary", "deepin": "deepin", "mx": "mxlinux",
                "devuan": "devuan", "nixos": "nixos", "gentoo": "gentoo",
                "opensuse-tumbleweed": "opensuse", "opensuse-leap": "opensuse",
                "void": "void", "alpine": "alpine", "solus": "solus",
                "slackware": "slackware", "mageia": "mageia",
                "rhel": "redhat", "centos": "centos", "rocky": "rocky",
                "almalinux": "almalinux", "raspbian": "raspberry",
                "kali": "kali", "parrot": "parrot", "freebsd": "freebsd",
                "openbsd": "openbsd", "neon": "kdeneon",
            }
            return map[id] ?? "tux"
        }
    } catch (_) {}
    return "tux"
}

const autoLogo = detectDistro()
let logo = typeof saved.logo === "string" ? saved.logo : autoLogo
let dock = saved.dock !== false
let dockAutohide = saved.dockAutohide === true
let dockPinned = saved.dockPinned !== false
let dockHeight = typeof saved.dockHeight === "number" ? saved.dockHeight : 44
let dockIconSize = typeof saved.dockIconSize === "number" ? saved.dockIconSize : 36
const defaultPinned = ["firefox", "org.kde.dolphin", "kitty", "code", "com.yigitdogu.AgsSettings", "wofi"]
let pinnedApps = Array.isArray(saved.pinnedApps) ? saved.pinnedApps : defaultPinned
const moduleDefaults: Record<ModuleName, boolean> = {
    workspaces: true,
    music: true,
    clock: true,
    system: true,
    screenshot: true,
    settings: true,
}
let modules = { ...moduleDefaults, ...(saved.modules ?? {}) }

export const [themeBinding, setThemeBinding] = createState(active)
export const [opacityBinding, setOpacityBinding] = createState(op)
export const [accentBinding, setAccentBinding] = createState(acc)
export const [heightBinding, setHeightBinding] = createState(height)
export const [autohideBinding, setAutohideBinding] = createState(autohide)
export const [smoothBinding, setSmoothBinding] = createState(smooth)
export const [logoBinding, setLogoBinding] = createState(logo)
export const [wallpaperBinding, setWallpaperBinding] = createState(wallpaper)
export const [languageBinding, setLanguageBinding] = createState(language)
export const [moduleBindings, setModuleBindings] = createState(modules)
export const [dockEnabledBinding, setDockEnabledBinding] = createState(dock)
export const [dockAutohideBinding, setDockAutohideBinding] = createState(dockAutohide)
export const [dockPinnedBinding, setDockPinnedBinding] = createState(dockPinned)
export const [dockHeightBinding, setDockHeightBinding] = createState(dockHeight)
export const [dockIconSizeBinding, setDockIconSizeBinding] = createState(dockIconSize)
export const [pinnedAppsBinding, setPinnedAppsBinding] = createState(pinnedApps)

export function getTheme(): Theme {
    return active
}
export function getCity(): string {
    return city
}
export function setCity(c: string) {
    city = c
    persist()
}
export function getLayout(): string {
    return layout
}
export function getAutohide(): boolean {
    return autohide
}
export function getHeight(): number {
    return height
}
export function getLanguage(): string {
    return language
}
export function moduleEnabled(name: ModuleName): boolean {
    return modules[name]
}
export function getDockEnabled(): boolean {
    return dock
}
export function setDockEnabled(v: boolean) {
    dock = v
    applyAll()
}
export function getDockAutohide(): boolean {
    return dockAutohide
}
export function setDockAutohide(v: boolean) {
    dockAutohide = v
    applyAll()
}
export function getDockPinned(): boolean {
    return dockPinned
}
export function setDockPinned(v: boolean) {
    dockPinned = v
    applyAll()
}
export function getDockHeight(): number {
    return dockHeight
}
export function setDockHeight(v: number) {
    dockHeight = v
    applyAll()
}
export function getDockIconSize(): number {
    return dockIconSize
}
export function setDockIconSize(v: number) {
    dockIconSize = v
    applyAll()
}
export function getPinnedApps(): string[] {
    return pinnedApps
}
export function setPinnedApps(list: string[]) {
    pinnedApps = list
    applyAll()
}
export function togglePinApp(appClass: string) {
    const norm = appClass.toLowerCase()
    if (pinnedApps.some(p => p.toLowerCase() === norm)) {
        pinnedApps = pinnedApps.filter(p => p.toLowerCase() !== norm)
    } else {
        pinnedApps = [...pinnedApps, appClass]
    }
    applyAll()
}

function hexToRgba(hex: string, a: number): string {
    const h = hex.replace("#", "")
    const r = parseInt(h.slice(0, 2), 16)
    const g = parseInt(h.slice(2, 4), 16)
    const b = parseInt(h.slice(4, 6), 16)
    return `rgba(${r},${g},${b},${a})`
}

export function buildCss(t: Theme, opacity: number, accent: string, h: number, anim: boolean): string {
    const bg = opacity >= 1 ? t.bg : hexToRgba(t.bg, opacity)
    const themed = { ...t, bg, accent: accent || t.accent }
    return baseCss(themed, h) + (anim ? jelly : "") + weatherCss(themed) + musicCss(themed) + wifiCss(themed) + settingsCss(themed)
}

const provider = new Gtk.CssProvider()
let added = false

let lastBlur: boolean | null = null
function setBlur(on: boolean) {
    if (lastBlur === on) return
    lastBlur = on
    for (const ns of ["bar", "syspanel", "settings"]) {
        execAsync(["hyprctl", "keyword", "layerrule", `${on ? "blur" : "noblur"}, ${ns}`]).catch(() => {})
    }
}

function persist() {
    try {
        const encoder = new TextEncoder()
        const data = JSON.stringify({ theme: active, opacity: op, accent: acc, height, layout, smooth, autohide, language, wallpaper, logo, city, dock, dockAutohide, dockPinned, dockHeight, dockIconSize, pinnedApps, modules }, null, 2)
        GLib.file_set_contents(CONF, encoder.encode(data))
    } catch {
        /* yok say */
    }
}

export function applyAll() {
    setThemeBinding(active)
    setOpacityBinding(op)
    setAccentBinding(acc)
    setHeightBinding(height)
    setAutohideBinding(autohide)
    setSmoothBinding(smooth)
    setLogoBinding(logo)
    setWallpaperBinding(wallpaper)
    setLanguageBinding(language)
    setModuleBindings(modules)
    setDockEnabledBinding(dock)
    setDockAutohideBinding(dockAutohide)
    setDockPinnedBinding(dockPinned)
    setDockHeightBinding(dockHeight)
    setDockIconSizeBinding(dockIconSize)
    setPinnedAppsBinding(pinnedApps)
    provider.load_from_string(buildCss(active, op, acc, height, smooth))
    for (const barWin of barWins) barWin.queue_resize()
    if (!added) {
        Gtk.StyleContext.add_provider_for_display(Gdk.Display.get_default(), provider, Gtk.STYLE_PROVIDER_PRIORITY_USER)
        added = true
    }
    setBlur(op < 1)
    persist()
}

export function reloadFromDisk() {
    const s = loadSaved()
    if (s.theme) active = normalizeTheme(s.theme)
    if (typeof s.opacity === "number") op = Math.min(1, Math.max(0.15, s.opacity))
    if (typeof s.accent === "string") acc = s.accent
    if (typeof s.height === "number") height = Math.min(96, Math.max(24, s.height))
    if (typeof s.layout === "string") layout = s.layout === "bottom" ? "bottom" : "top"
    if (typeof s.smooth === "boolean") smooth = s.smooth
    if (typeof s.autohide === "boolean") autohide = s.autohide
    if (typeof s.language === "string") language = s.language
    if (typeof s.city === "string") city = s.city
    if (typeof s.wallpaper === "string") wallpaper = s.wallpaper
    if (typeof s.logo === "string") logo = s.logo
    if (s.modules) modules = { ...moduleDefaults, ...s.modules }
    if (typeof s.dock === "boolean") dock = s.dock
    if (typeof s.dockAutohide === "boolean") dockAutohide = s.dockAutohide
    if (typeof s.dockPinned === "boolean") dockPinned = s.dockPinned
    if (typeof s.dockHeight === "number") dockHeight = s.dockHeight
    if (typeof s.dockIconSize === "number") dockIconSize = s.dockIconSize
    if (Array.isArray(s.pinnedApps)) pinnedApps = s.pinnedApps
    applyAll()
}

export function selectTheme(t: Theme) {
    active = t
    applyAll()
}
export function setOpacity(v: number) {
    op = Math.min(1, Math.max(0.15, v))
    applyAll()
}
export function setAccent(c: string) {
    acc = c
    applyAll()
}
