import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import GLib from "gi://GLib"
import Pango from "gi://Pango"
import AstalNotifd from "gi://AstalNotifd"
import { createBinding, createComputed, createState, onCleanup, With } from "ags"
import { execAsync } from "ags/process"
import { languageBinding, smoothBinding } from "../lib/theme"

export const [notifOpen, setNotifOpen] = createState(false)
export const [nightLightActive, setNightLightActive] = createState(false)
export const [audioMuted, setAudioMuted] = createState(false)
export const [micMuted, setMicMuted] = createState(false)

export default function NotificationCenter() {
    let win: Astal.Window
    let hideTimer = 0
    const notifd = AstalNotifd.get_default()
    const notifs = createBinding(notifd, "notifications")
    const dnd = createBinding(notifd, "dontDisturb")

    const cancelHide = () => {
        if (hideTimer) {
            GLib.source_remove(hideTimer)
            hideTimer = 0
        }
    }

    const scheduleHide = () => {
        cancelHide()
        hideTimer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 500, () => {
            setNotifOpen(false)
            hideTimer = 0
            return GLib.SOURCE_REMOVE
        })
    }

    const toggleDnd = () => {
        notifd.dontDisturb = !notifd.dontDisturb
    }

    const toggleNightLight = () => {
        setNightLightActive((v) => {
            const next = !v
            if (next) {
                execAsync(["bash", "-c", "hyprsunset -t 4000 || gammastep -O 4000 &"]).catch(() => {})
            } else {
                execAsync(["bash", "-c", "killall hyprsunset gammastep wlsunset 2>/dev/null || true"]).catch(() => {})
            }
            return next
        })
    }

    const toggleMuteAudio = () => {
        setAudioMuted((v) => {
            const next = !v
            execAsync(["wpctl", "set-mute", "@DEFAULT_AUDIO_SINK@", "toggle"]).catch(() => {})
            
            return next
        })
    }

    const toggleMuteMic = () => {
        setMicMuted((v) => {
            const next = !v
            execAsync(["wpctl", "set-mute", "@DEFAULT_AUDIO_SOURCE@", "toggle"]).catch(() => {})
            return next
        })
    }

    const lockScreen = () => {
        setNotifOpen(false)
        execAsync(["bash", "-c", "hyprlock || swaylock || loginctl lock-session"]).catch(() => {})
    }

    const takeScreenshot = () => {
        setNotifOpen(false)
        execAsync(["bash", "-c", 'grim -g "$(slurp)" - | wl-copy && notify-send "Ekran Alıntısı" "Seçilen alan panoya kopyalandı."']).catch(() => {})
    }

    const openSettings = () => {
        setNotifOpen(false)
        execAsync(["bash", "-c", "python3 /home/yigitdogu/.config/ags-settings/app.py &"]).catch(console.error)
    }

    const clearAll = () => {
        const list = notifd.get_notifications()
        for (const n of list) {
            n.dismiss()
        }
    }

    const { TOP, BOTTOM, RIGHT } = Astal.WindowAnchor

    onCleanup(() => {
        cancelHide()
        win?.destroy()
    })

    return (
        <window
            $={(self) => {
                win = self
                const motion = Gtk.EventControllerMotion.new()
                motion.connect("enter", () => cancelHide())
                motion.connect("leave", () => scheduleHide())
                self.add_controller(motion)
            }}
            name="notifpanel"
            namespace="notifpanel"
            cssClasses={["notif-window"]}
            visible={notifOpen}
            exclusivity={Astal.Exclusivity.NONE}
            layer={Astal.Layer.TOP}
            anchor={TOP | BOTTOM | RIGHT}
            application={app}
        >
            <revealer
                revealChild={notifOpen}
                transitionType={Gtk.RevealerTransitionType.SLIDE_LEFT}
                transitionDuration={smoothBinding((smooth) => smooth ? 280 : 0)}
                valign={Gtk.Align.FILL}
                vexpand={true}
            >
                <box
                    orientation={Gtk.Orientation.VERTICAL}
                    cssClasses={["sidebar-control-panel"]}
                    spacing={14}
                    vexpand={true}
                    hexpand={false}
                    valign={Gtk.Align.FILL}
                >
                    {/* Header */}
                    <box cssClasses={["sidebar-head"]} spacing={12} valign={Gtk.Align.CENTER}>
                        <label cssClasses={["summary-icon"]} label={"\uf0f3"} />
                        <box orientation={Gtk.Orientation.VERTICAL} spacing={2} hexpand>
                            <label
                                cssClasses={["sidebar-title"]}
                                xalign={0}
                                label={languageBinding((lang) => lang === "tr" ? "Kontrol Merkezi" : "Control Center")}
                            />
                            <label
                                cssClasses={["sidebar-subtitle"]}
                                xalign={0}
                                label={notifs((ns) =>
                                    ns.length > 0
                                        ? `${ns.length} bildirim mevcut`
                                        : "Tüm bildirimler okundu"
                                )}
                            />
                        </box>
                        <button
                            cssClasses={["pop-btn"]}
                            tooltipText="Bildirimleri Temizle"
                            onClicked={clearAll}
                        >
                            <label label={"\uf2ed"} />
                        </button>
                        <button
                            cssClasses={["close-btn"]}
                            tooltipText="Kapat"
                            onClicked={() => setNotifOpen(false)}
                        >
                            <image iconName="window-close-symbolic" />
                        </button>
                    </box>

                    {/* 7 Yuvarlak Hızlı Kontrol Butonu */}
                    <box cssClasses={["quick-actions-box"]} spacing={10} halign={Gtk.Align.CENTER} homogeneous>
                        {/* 1. Rahatsız Etme */}
                        <button
                            cssClasses={dnd((isDnd) => isDnd ? ["circle-btn", "active"] : ["circle-btn"])}
                            tooltipText="Rahatsız Etme Modu"
                            onClicked={toggleDnd}
                        >
                            <label label={dnd((isDnd) => isDnd ? "\uf1f6" : "\uf0f3")} />
                        </button>

                        {/* 2. Ayarlar */}
                        <button
                            cssClasses={["circle-btn"]}
                            tooltipText="Ayarları Aç"
                            onClicked={openSettings}
                        >
                            <label label={"\uf013"} />
                        </button>

                        {/* 3. Gece Işığı */}
                        <button
                            cssClasses={createComputed([nightLightActive], (n) => n ? ["circle-btn", "active"] : ["circle-btn"])}
                            tooltipText="Gece Işığı (Sarı Ekran)"
                            onClicked={toggleNightLight}
                        >
                            <label label={"\uf186"} />
                        </button>

                        {/* 4. Ekran Alıntısı */}
                        <button
                            cssClasses={["circle-btn"]}
                            tooltipText="Ekran Alıntısı Al"
                            onClicked={takeScreenshot}
                        >
                            <label label={"\uf030"} />
                        </button>

                        {/* 5. Hoparlör */}
                        <button
                            cssClasses={createComputed([audioMuted], (m) => m ? ["circle-btn", "active"] : ["circle-btn"])}
                            tooltipText="Hoparlör Sesini Aç/Kapat"
                            onClicked={toggleMuteAudio}
                        >
                            <label label={createComputed([audioMuted], (m) => m ? "\uf6a9" : "\uf028")} />
                        </button>

                        {/* 6. Mikrofon */}
                        <button
                            cssClasses={createComputed([micMuted], (m) => m ? ["circle-btn", "active"] : ["circle-btn"])}
                            tooltipText="Mikrofonu Aç/Kapat"
                            onClicked={toggleMuteMic}
                        >
                            <label label={createComputed([micMuted], (m) => m ? "\uf131" : "\uf130")} />
                        </button>

                        {/* 7. Kilit */}
                        <button
                            cssClasses={["circle-btn"]}
                            tooltipText="Ekranı Kilitle"
                            onClicked={lockScreen}
                        >
                            <label label={"\uf023"} />
                        </button>
                    </box>

                    <box cssClasses={["sep"]} />

                    {/* Sistem Durum Kartları */}
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={8}>
                        <label cssClasses={["summary-kicker"]} xalign={0} label={languageBinding((lang) => lang === "tr" ? "SİSTEM DURUMU" : "SYSTEM STATUS")} />
                        <box spacing={10} homogeneous>
                            <box cssClasses={["summary-tile"]} orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                                <label cssClasses={["summary-icon"]} label={"\uf085"} />
                                <label label={languageBinding((lang) => lang === "tr" ? "Masaüstü" : "Desktop")} />
                                <label cssClasses={["stat-label"]} label={"Hyprland"} />
                            </box>
                            <box cssClasses={["summary-tile"]} orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                                <label cssClasses={["summary-icon"]} label={"\uf0e7"} />
                                <label label={languageBinding((lang) => lang === "tr" ? "Bildirimler" : "Notifications")} />
                                <label cssClasses={["stat-label"]} label={dnd((d) => d ? "Sessizde" : "Aktif")} />
                            </box>
                        </box>
                    </box>

                    <box cssClasses={["sep"]} />

                    {/* Canlı Bildirimler Listesi */}
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={8} vexpand>
                        <label cssClasses={["summary-kicker"]} xalign={0} label={languageBinding((lang) => lang === "tr" ? "BİLDİRİMLER" : "NOTIFICATIONS")} />

                        <scrolledwindow
                            cssClasses={["notif-scroll"]}
                            vexpand
                            hscrollbarPolicy={Gtk.PolicyType.NEVER}
                            vscrollbarPolicy={Gtk.PolicyType.AUTOMATIC}
                        >
                            <With value={notifs}>
                                {(list) =>
                                    list.length === 0 ? (
                                        <box
                                            orientation={Gtk.Orientation.VERTICAL}
                                            cssClasses={["notif-empty"]}
                                            halign={Gtk.Align.CENTER}
                                            valign={Gtk.Align.CENTER}
                                            vexpand
                                        >
                                            <label cssClasses={["notif-empty-icon"]} label={"\uf05a"} />
                                            <label
                                                cssClasses={["stat-label"]}
                                                label={languageBinding((lang) =>
                                                    lang === "tr"
                                                        ? "Henüz yeni bir bildirim yok"
                                                        : "No new notifications"
                                                )}
                                            />
                                        </box>
                                    ) : (
                                        <box orientation={Gtk.Orientation.VERTICAL} spacing={8}>
                                            {list.map((n) => (
                                                <box cssClasses={["notif-card"]} orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                                                    <box spacing={8} valign={Gtk.Align.CENTER}>
                                                        <label cssClasses={["notif-appname"]} hexpand xalign={0} label={n.appName || "Sistem"} />
                                                        <button
                                                            cssClasses={["notif-close-btn"]}
                                                            tooltipText="Bildirimi Sil"
                                                            onClicked={() => n.dismiss()}
                                                        >
                                                            <image iconName="window-close-symbolic" />
                                                        </button>
                                                    </box>
                                                    {n.summary ? (
                                                        <label
                                                            cssClasses={["notif-summary"]}
                                                            xalign={0}
                                                            wrap
                                                            wrapMode={Pango.WrapMode.WORD_CHAR}
                                                            label={n.summary}
                                                        />
                                                    ) : null}
                                                    {n.body ? (
                                                        <label
                                                            cssClasses={["notif-body"]}
                                                            xalign={0}
                                                            wrap
                                                            wrapMode={Pango.WrapMode.WORD_CHAR}
                                                            label={n.body.replace(/<[^>]*>?/gm, "")}
                                                        />
                                                    ) : null}
                                                </box>
                                            ))}
                                        </box>
                                    )
                                }
                            </With>
                        </scrolledwindow>
                    </box>
                </box>
            </revealer>
        </window>
    )
}
