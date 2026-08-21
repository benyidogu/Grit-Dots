import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import { setNotifOpen } from "./NotificationCenter"

export default function NotifTrigger() {
    const { BOTTOM, RIGHT } = Astal.WindowAnchor

    return (
        <window
            $={(self) => {
                const motion = Gtk.EventControllerMotion.new()
                motion.connect("enter", () => {
                    setNotifOpen(true)
                })
                self.add_controller(motion)
            }}
            visible
            name="notif-trigger"
            namespace="notif-trigger"
            cssClasses={["notif-trigger-window"]}
            anchor={BOTTOM | RIGHT}
            layer={Astal.Layer.TOP}
            exclusivity={Astal.Exclusivity.NONE}
            application={app}
        >
            <button
                $={(self) => {
                    const motion = Gtk.EventControllerMotion.new()
                    motion.connect("enter", () => {
                        setNotifOpen(true)
                    })
                    self.add_controller(motion)
                }}
                cssClasses={["invisible-hotspot-btn"]}
                onClicked={() => setNotifOpen((v) => !v)}
            />
        </window>
    )
}
