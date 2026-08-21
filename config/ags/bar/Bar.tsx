import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import Gdk from "gi://Gdk?version=4.0"
import GLib from "gi://GLib"
import { createComputed, createState, onCleanup } from "ags"
import { autohideBinding, heightBinding, languageBinding, logoBinding, moduleBindings, smoothBinding } from "../lib/theme"
import { t } from "../lib/i18n"
import { execAsync } from "ags/process"
import Workspaces from "./Workspaces"
import Music from "./Music"
import { Clock, Tarih } from "./Clock"
import { Audio, Bluetooth, Network, Battery, Tray } from "./Status"
import { Screenshot } from "./Extras"
import { clearBarWin, setPanelOpen, setBarWin } from "../lib/state"
import { getAutohide, getHeight, getLayout } from "../lib/theme"
import { setNotifOpen } from "../panel/NotificationCenter"

const LOGO_GLYPHS: Record<string, string> = {
    arch: "\uf303", ubuntu: "\uf31b", debian: "\uf306", fedora: "\uf30a", opensuse: "\uf314",
    manjaro: "\uf312", linuxmint: "\uf30e", nixos: "\uf313", gentoo: "\uf30d", kali: "\uf327",
    alpine: "\uf300", void: "\uf32e", popos: "\uf32a", elementary: "\uf309", centos: "\uf304",
    rhel: "\uf316", rocky: "\uf316", oracle: "\uf314", raspberry: "\uf315", parrot: "\uf326",
    endeavour: "\uf30c", garuda: "\uf30d", zorin: "\uf32f",
}

function ArchLogo() {
    return (
        <button
            cssClasses={["arch-btn"]}
            valign={Gtk.Align.CENTER}
            vexpand={false}
            onClicked={() => setPanelOpen((v) => !v)}
        >
            <label label={logoBinding((logo) => LOGO_GLYPHS[logo] ?? LOGO_GLYPHS.arch)} />
        </button>
    )
}

export default function Bar({ gdkmonitor, index }: { gdkmonitor: Gdk.Monitor; index: number }) {
    let win: Astal.Window
    let outer: Gtk.CenterBox
    let hideTimer = 0
    const [revealed, setRevealed] = createState(true)

    const { TOP, BOTTOM, LEFT, RIGHT } = Astal.WindowAnchor
    const anchor = getLayout() === "bottom" ? BOTTOM | LEFT | RIGHT : TOP | LEFT | RIGHT

    const revealState = createComputed([autohideBinding, revealed], (autohide, rev) => {
        if (!autohide) return true
        return rev
    })

    const exclusivityState = createComputed([autohideBinding], (autohide) => {
        return autohide ? Astal.Exclusivity.NORMAL : Astal.Exclusivity.EXCLUSIVE
    })

    const applyHeight = (height: number) => {
        if (outer) {
            outer.set_size_request(-1, height)
            outer.queue_resize()
        }
        if (win) {
            win.set_size_request(-1, -1)
            win.queue_resize()
        }
    }

    const cancelHide = () => {
        if (hideTimer) {
            GLib.source_remove(hideTimer)
            hideTimer = 0
        }
    }

    const reveal = () => {
        cancelHide()
        setRevealed(true)
    }

    const scheduleHide = () => {
        if (!getAutohide()) {
            setRevealed(true)
            return
        }
        cancelHide()
        hideTimer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 500, () => {
            setRevealed(false)
            hideTimer = 0
            return GLib.SOURCE_REMOVE
        })
    }

    const attachMotion = () => {
        const motion = Gtk.EventControllerMotion.new()
        motion.connect("enter", () => reveal())
        motion.connect("leave", () => scheduleHide())
        win.add_controller(motion)
    }

    onCleanup(() => {
        cancelHide()
        clearBarWin(win)
        win.destroy()
    })

    return (
        <window
            $={(self) => {
                win = self
                setBarWin(self)
                attachMotion()
            }}
            visible
            name={`bar-${index}`}
            namespace="bar"
            cssClasses={["barwin"]}
            gdkmonitor={gdkmonitor}
            exclusivity={exclusivityState}
            layer={Astal.Layer.TOP}
            anchor={anchor}
            application={app}
        >
            <revealer
                revealChild={revealState}
                transitionType={getLayout() === "bottom" ? Gtk.RevealerTransitionType.SLIDE_UP : Gtk.RevealerTransitionType.SLIDE_DOWN}
                transitionDuration={smoothBinding((smooth) => smooth ? 280 : 0)}
                valign={Gtk.Align.CENTER}
                vexpand={false}
            >
                <centerbox
                    $={(self) => {
                        outer = self
                        applyHeight(getHeight())
                    }}
                    cssClasses={["bar-outer"]}
                    halign={Gtk.Align.FILL}
                    valign={Gtk.Align.CENTER}
                    hexpand
                    vexpand={false}
                >
                    {/* SOL GRUP: Sadece Workspaces ve Müzik */}
                    <box $type="start" spacing={8} valign={Gtk.Align.CENTER} halign={Gtk.Align.START} vexpand={false}>
                        <box
                            cssClasses={["workspace-shell"]}
                            valign={Gtk.Align.CENTER}
                            hexpand={false}
                            vexpand={false}
                            visible={moduleBindings((m) => !!m.workspaces)}
                        >
                            <Workspaces />
                        </box>

                        <box
                            cssClasses={["pill"]}
                            spacing={6}
                            valign={Gtk.Align.CENTER}
                            vexpand={false}
                            visible={moduleBindings((m) => !!m.music)}
                        >
                            <Music />
                        </box>
                    </box>

                    {/* TAM ORTA: Arch / Dağıtım Logosu */}
                    <box $type="center" valign={Gtk.Align.CENTER} halign={Gtk.Align.CENTER} vexpand={false}>
                        <ArchLogo />
                    </box>

                    {/* SAĞ GRUP: Sistem Kontrolleri + Saat & Tarih (En Sağa Taşındı) */}
                    <box $type="end" spacing={8} valign={Gtk.Align.CENTER} halign={Gtk.Align.END} vexpand={false}>
                        {/* Sistem Kontrolleri ve Butonlar */}
                        <box
                            cssClasses={["pill"]}
                            spacing={4}
                            valign={Gtk.Align.CENTER}
                            vexpand={false}
                        >
                            <box spacing={4} visible={moduleBindings((m) => !!m.system)} valign={Gtk.Align.CENTER} vexpand={false}>
                                <Audio />
                                <Bluetooth />
                                <Network />
                                <Battery />
                                <Tray />
                            </box>
                            <box visible={moduleBindings((m) => !!m.screenshot)} valign={Gtk.Align.CENTER} vexpand={false}>
                                <Screenshot />
                            </box>
                            <button
                                cssClasses={["mod"]}
                                valign={Gtk.Align.CENTER}
                                vexpand={false}
                                visible={moduleBindings((m) => !!m.settings)}
                                onClicked={() => execAsync(["python3", "/home/yigitdogu/.config/ags-settings/app.py"]).catch(console.error)}
                            >
                                <label label={languageBinding((lang) => t("settings", lang))} />
                            </button>
                            <button
                                cssClasses={["mod"]}
                                valign={Gtk.Align.CENTER}
                                vexpand={false}
                                tooltipText="Kontrol & Bildirim Merkezi"
                                onClicked={() => setNotifOpen((v) => !v)}
                            >
                                <label label={"\uf0f3"} />
                            </button>
                        </box>

                        {/* Saat ve Tarih (En Sağda) */}
                        <box
                            cssClasses={["pill"]}
                            spacing={6}
                            valign={Gtk.Align.CENTER}
                            vexpand={false}
                            visible={moduleBindings((m) => !!m.clock)}
                        >
                            <Clock />
                            <Tarih />
                        </box>
                    </box>
                </centerbox>
            </revealer>
        </window>
    )
}