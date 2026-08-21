import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import { createComputed, onCleanup, With } from "ags"
import { panelOpen, setPanelOpen, activeTab, setActiveTab } from "../lib/state"
import CpuTab from "./CpuTab"
import WeatherTab from "./WeatherTab"
import { getLayout, languageBinding, smoothBinding, logoBinding } from "../lib/theme"
import { setPanelWin } from "../lib/state"
import { execAsync } from "ags/process"
import GLib from "gi://GLib"

const LOGO_GLYPHS: Record<string, string> = {
    arch: "\uf303", ubuntu: "\uf31b", debian: "\uf306", fedora: "\uf30a", opensuse: "\uf314",
    manjaro: "\uf312", linuxmint: "\uf30e", nixos: "\uf313", gentoo: "\uf30d", kali: "\uf327",
    alpine: "\uf300", void: "\uf32e", popos: "\uf32a", elementary: "\uf309", centos: "\uf304",
    rhel: "\uf316", rocky: "\uf316", oracle: "\uf314", raspberry: "\uf315", parrot: "\uf326",
    endeavour: "\uf30c", garuda: "\uf30d", zorin: "\uf32f",
}

function QuickActionsTab() {
    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={16} cssClasses={["tabcontent", "quick-tab"]}>
            <box spacing={12} homogeneous>
                <button
                    cssClasses={["action-card"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["kitty"]).catch(() => {})
                    }}
                >
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={8} halign={Gtk.Align.CENTER}>
                        <label cssClasses={["action-icon"]} label={"\uf120"} />
                        <label cssClasses={["action-label"]} label={"Terminal"} />
                    </box>
                </button>

                <button
                    cssClasses={["action-card"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["dolphin"]).catch(() => {})
                    }}
                >
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={8} halign={Gtk.Align.CENTER}>
                        <label cssClasses={["action-icon"]} label={"\uf07b"} />
                        <label cssClasses={["action-label"]} label={"Dosyalar"} />
                    </box>
                </button>

                <button
                    cssClasses={["action-card"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["python3", "/home/yigitdogu/.config/ags-settings/app.py"]).catch(() => {})
                    }}
                >
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={8} halign={Gtk.Align.CENTER}>
                        <label cssClasses={["action-icon"]} label={"\uf013"} />
                        <label cssClasses={["action-label"]} label={"Ayarlar"} />
                    </box>
                </button>

                <button
                    cssClasses={["action-card"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["hyprlock"]).catch(() => {})
                    }}
                >
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={8} halign={Gtk.Align.CENTER}>
                        <label cssClasses={["action-icon"]} label={"\uf023"} />
                        <label cssClasses={["action-label"]} label={"Kilitle"} />
                    </box>
                </button>
            </box>

            <box cssClasses={["power-bar"]} spacing={12} homogeneous>
                <button
                    cssClasses={["power-btn", "p-sleep"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["systemctl", "suspend"]).catch(() => {})
                    }}
                >
                    <box spacing={8} halign={Gtk.Align.CENTER}>
                        <label label={"\uf186"} />
                        <label label={"Uyku"} />
                    </box>
                </button>
                <button
                    cssClasses={["power-btn", "p-restart"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["systemctl", "reboot"]).catch(() => {})
                    }}
                >
                    <box spacing={8} halign={Gtk.Align.CENTER}>
                        <label label={"\uf021"} />
                        <label label={"Yeniden Başlat"} />
                    </box>
                </button>
                <button
                    cssClasses={["power-btn", "p-shutdown"]}
                    onClicked={() => {
                        setPanelOpen(false)
                        execAsync(["systemctl", "poweroff"]).catch(() => {})
                    }}
                >
                    <box spacing={8} halign={Gtk.Align.CENTER}>
                        <label label={"\uf011"} />
                        <label label={"Kapat"} />
                    </box>
                </button>
            </box>
        </box>
    )
}

function Tabs() {
    const names = ["cpu", "weather", "actions"]
    const text: Record<string, Record<string, string>> = {
        tr: { cpu: "Sistem", weather: "Hava Durumu", actions: "Hızlı Eylemler" },
        en: { cpu: "System", weather: "Weather", actions: "Quick Actions" },
        de: { cpu: "System", weather: "Wetter", actions: "Schnellaktionen" },
    }
    return (
        <box spacing={6} halign={Gtk.Align.CENTER} hexpand>
            {names.map((n, i) => (
                <button
                    cssClasses={createComputed([activeTab], (t) => (t === i ? ["tab", "tab-active"] : ["tab"]))}
                    onClicked={() => setActiveTab(i)}
                >
                    <label label={languageBinding((language) => text[language]?.[n] ?? text.en[n])} />
                </button>
            ))}
        </box>
    )
}

export default function SysPanel() {
    let win: Astal.Window
    const { TOP, BOTTOM } = Astal.WindowAnchor
    const anchor = getLayout() === "bottom" ? BOTTOM : TOP

    onCleanup(() => {
        setPanelWin(null)
        win?.destroy()
    })

    return (
        <window
            $={(self) => {
                win = self
                setPanelWin(self)
            }}
            name="syspanel"
            namespace="syspanel"
            cssClasses={["panelwin"]}
            visible={panelOpen}
            exclusivity={Astal.Exclusivity.NONE}
            anchor={anchor}
            application={app}
        >
            <revealer
                revealChild={panelOpen}
                transitionType={getLayout() === "bottom" ? Gtk.RevealerTransitionType.SLIDE_UP : Gtk.RevealerTransitionType.SLIDE_DOWN}
                transitionDuration={smoothBinding((smooth) => smooth ? 280 : 0)}
            >
                <box
                    orientation={Gtk.Orientation.VERTICAL}
                    cssClasses={["panel", "panel-open"]}
                    spacing={0}
                >
                    <box cssClasses={["panel-head"]} spacing={14} valign={Gtk.Align.CENTER}>
                        <label
                            cssClasses={["panel-brand"]}
                            label={logoBinding((logo) => LOGO_GLYPHS[logo] ?? LOGO_GLYPHS.arch)}
                        />
                        <box orientation={Gtk.Orientation.VERTICAL} spacing={1} hexpand>
                            <label cssClasses={["panel-title"]} xalign={0} label={languageBinding((language) =>
                                language === "tr" ? "Grit Sistem Merkezi" : language === "de" ? "Grit Systemzentrale" : "Grit System Center"
                            )} />
                            <label cssClasses={["panel-subtitle"]} xalign={0} label={languageBinding((language) =>
                                language === "tr" ? "Donanım, Hava & Hızlı Kontroller" : language === "de" ? "Hardware, Wetter & Schnellkontrollen" : "Hardware, Weather & Quick Controls"
                            )} />
                        </box>
                        <Tabs />
                        <button
                            cssClasses={["close-btn"]}
                            tooltipText="Kapat"
                            valign={Gtk.Align.CENTER}
                            onClicked={() => setPanelOpen(false)}
                        >
                            <label label={"✕"} />
                        </button>
                    </box>

                    <box cssClasses={["sep"]} />

                    <With value={activeTab}>
                        {(t) => (t === 0 ? <CpuTab /> : t === 1 ? <WeatherTab /> : <QuickActionsTab />)}
                    </With>
                </box>
            </revealer>
        </window>
    )
}
