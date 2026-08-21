import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import AstalWp from "gi://AstalWp"
import { createState, createComputed, With } from "ags"
import GLib from "gi://GLib"

export default function VolumeOSD() {
    const wp = AstalWp.get_default()
    const speaker = wp?.defaultSpeaker

    const [visible, setVisible] = createState(false)
    const [volume, setVolume] = createState(speaker ? Math.round((speaker.volume ?? 0) * 100) : 0)
    const [muted, setMuted] = createState(speaker ? !!speaker.mute : false)

    let timeoutId: number | null = null

    const show = () => {
        if (!speaker) return
        const vol = Math.round((speaker.volume ?? 0) * 100)
        const isMute = !!speaker.mute
        setVolume(vol)
        setMuted(isMute)
        setVisible(true)

        if (timeoutId) {
            GLib.source_remove(timeoutId)
            timeoutId = null
        }

        timeoutId = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 1800, () => {
            setVisible(false)
            timeoutId = null
            return GLib.SOURCE_REMOVE
        })
    }

    if (speaker) {
        speaker.connect("notify::volume", show)
        speaker.connect("notify::mute", show)
    }

    const isVisible = createComputed([visible], (v) => v)
    const { BOTTOM, RIGHT } = Astal.WindowAnchor

    const getIcon = (vol: number, isMuted: boolean) => {
        if (isMuted || vol <= 0) return "\uf026" // volume-mute / volume-off
        if (vol < 40) return "\uf027"            // volume-low
        return "\uf028"                          // volume-high
    }

    return (
        <window
            $={(self) => {
                createComputed([isVisible], (v) => {
                    if (v) {
                        self.show()
                    } else {
                        self.hide()
                    }
                })
            }}
            visible={isVisible}
            application={app}
            name="volume-osd-window"
            namespace="volume-osd-window"
            layer={Astal.Layer.OVERLAY}
            anchor={BOTTOM | RIGHT}
            exclusivity={Astal.Exclusivity.IGNORE}
        >
            <box orientation={Gtk.Orientation.VERTICAL} cssClasses={["osd-container"]}>
                <With value={visible}>
                    {(v) =>
                        v ? (
                            <box cssClasses={["osd-card"]} orientation={Gtk.Orientation.VERTICAL} spacing={8}>
                                <box spacing={10} valign={Gtk.Align.CENTER}>
                                    <label
                                        cssClasses={createComputed([muted, volume], (m, v) => (m || v <= 0) ? ["osd-icon", "muted"] : ["osd-icon"])}
                                        label={createComputed([volume, muted], (vol, m) => getIcon(vol, m))}
                                    />
                                    <label
                                        cssClasses={["osd-title"]}
                                        hexpand
                                        xalign={0}
                                        label={createComputed([muted, volume], (m, v) => (m || v <= 0) ? "Sessiz (Muted)" : "Ses Seviyesi")}
                                    />
                                    <label
                                        cssClasses={["osd-percent"]}
                                        xalign={1}
                                        label={createComputed([volume, muted], (vol, m) => m ? "0%" : `${vol}%`)}
                                    />
                                </box>
                                <box cssClasses={["osd-bar-track"]}>
                                    <box
                                        cssClasses={createComputed([muted, volume], (m, v) => (m || v <= 0) ? ["osd-bar-fill", "muted"] : ["osd-bar-fill"])}
                                        widthRequest={createComputed([volume, muted], (vol, m) => m ? 0 : Math.min(220, Math.max(6, Math.round(vol * 2.2))))}
                                    />
                                </box>
                            </box>
                        ) : null
                    }
                </With>
            </box>
        </window>
    )
}
