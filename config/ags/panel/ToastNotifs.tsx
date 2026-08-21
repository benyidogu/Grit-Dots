import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import AstalNotifd from "gi://AstalNotifd"
import { createComputed, createState, With } from "ags"
import GLib from "gi://GLib"
import Pango from "gi://Pango"

export default function ToastNotifs() {
    const notifd = AstalNotifd.get_default()
    const [popups, setPopups] = createState<AstalNotifd.Notification[]>([])

    const dismissPopup = (id: number) => {
        setPopups((list) => list.filter((n) => n.id !== id))
    }

    notifd.connect("notified", (_, id) => {
        if (notifd.dontDisturb) return
        const n = notifd.get_notification(id)
        if (!n) return

        setPopups((list) => [...list.filter((item) => item.id !== id), n])

        GLib.timeout_add(GLib.PRIORITY_DEFAULT, 5000, () => {
            dismissPopup(id)
            return GLib.SOURCE_REMOVE
        })
    })

    notifd.connect("resolved", (_, id) => {
        dismissPopup(id)
    })

    const isVisible = createComputed([popups], (list) => list.length > 0)
    const { TOP, RIGHT } = Astal.WindowAnchor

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
            visible={false}
            application={app}
            name="notifications-popups"
            namespace="notifications-popups"
            layer={Astal.Layer.TOP}
            anchor={TOP | RIGHT}
            exclusivity={Astal.Exclusivity.IGNORE}
        >
            <box orientation={Gtk.Orientation.VERTICAL} spacing={10} cssClasses={["toast-container"]}>
                <With value={popups}>
                    {(list) => (
                        <box orientation={Gtk.Orientation.VERTICAL} spacing={10}>
                            {list.map((n) => (
                                <box cssClasses={["toast-card"]} orientation={Gtk.Orientation.VERTICAL} spacing={6}>
                                    <box spacing={8} valign={Gtk.Align.CENTER}>
                                        <image
                                            iconName={n.appIcon || n.desktopEntry || "dialog-information-symbolic"}
                                            cssClasses={["toast-icon"]}
                                        />
                                        <label
                                            cssClasses={["toast-appname"]}
                                            hexpand
                                            xalign={0}
                                            label={n.appName || "Sistem"}
                                        />
                                        <button
                                            cssClasses={["toast-close-btn"]}
                                            onClicked={() => dismissPopup(n.id)}
                                        >
                                            <label label="✕" />
                                        </button>
                                    </box>
                                    {n.summary ? (
                                        <label
                                            cssClasses={["toast-summary"]}
                                            xalign={0}
                                            wrap
                                            wrapMode={Pango.WrapMode.WORD_CHAR}
                                            label={n.summary}
                                        />
                                    ) : null}
                                    {n.body ? (
                                        <label
                                            cssClasses={["toast-body"]}
                                            xalign={0}
                                            wrap
                                            wrapMode={Pango.WrapMode.WORD_CHAR}
                                            label={n.body.replace(/<[^>]*>?/gm, "")}
                                        />
                                    ) : null}
                                </box>
                            ))}
                        </box>
                    )}
                </With>
            </box>
        </window>
    )
}
