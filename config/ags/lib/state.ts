import { createState } from "ags"
import type { Astal } from "ags/gtk4"

export const [panelOpen, setPanelOpen] = createState(false)
export const [activeTab, setActiveTab] = createState(0)
export const [settingsOpen, setSettingsOpen] = createState(false)
export const [activePage, setActivePage] = createState("gorunum")

export const barWins = new Set<Astal.Window>()
export function setBarWin(w: Astal.Window | null) {
    if (w) barWins.add(w)
}
export function clearBarWin(w: Astal.Window | null) {
    if (w) barWins.delete(w)
}

export let panelWin: Astal.Window | null = null
export function setPanelWin(w: Astal.Window | null) {
    panelWin = w
}
