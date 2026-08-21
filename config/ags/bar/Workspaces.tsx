import { createBinding, createComputed, createState, With } from "ags"
import { Gtk } from "ags/gtk4"
import AstalHyprland from "gi://AstalHyprland"
import { execAsync } from "ags/process"

const WS_COUNT = 10

function WorkspaceButton({ id }: { id: number }) {
    const hyprland = AstalHyprland.get_default()
    const focused = createBinding(hyprland, "focusedWorkspace")

    const dotClasses = createComputed([focused], (fws) =>
        fws?.id === id ? ["ws-dot", "on"] : ["ws-dot"],
    )

    return (
        <button
            cssClasses={["ws-btn"]}
            valign={Gtk.Align.CENTER}
            vexpand={false}
            onClicked={() => AstalHyprland.Workspace.dummy(id, null).focus()}
        >
            <box
                orientation={Gtk.Orientation.VERTICAL}
                valign={Gtk.Align.CENTER}
                halign={Gtk.Align.CENTER}
                vexpand={false}
            >
                <label label={`${id}`} />
                <box cssClasses={dotClasses} />
            </box>
        </button>
    )
}

function SecretWorkspaceBadge() {
    const toggleSecret = () => {
        execAsync(["hyprctl", "dispatch", "hl.dsp.workspace.toggle_special('magic')"]).catch(() => {
            execAsync(["hyprctl", "dispatch", "togglespecialworkspace", "magic"]).catch(() => {})
        })
    }

    return (
        <button
            cssClasses={["ws-secret-btn"]}
            valign={Gtk.Align.CENTER}
            vexpand={false}
            tooltipText="Gizli Masaüstü (Çıkmak için tıkla / Super+Alt+S)"
            onClicked={toggleSecret}
        >
            <box spacing={6} valign={Gtk.Align.CENTER} halign={Gtk.Align.CENTER}>
                <label cssClasses={["secret-dot"]} label={"\uf111"} />
                <label cssClasses={["secret-label"]} label={"SECRET"} />
            </box>
        </button>
    )
}

export default function Workspaces() {
    const hyprland = AstalHyprland.get_default()
    const workspaces = createBinding(hyprland, "workspaces")
    const [isSecret, setIsSecret] = createState(
        hyprland.workspaces.some((w) => w && (w.id < 0 || (w.name && w.name.startsWith("special:"))))
    )

    // Listen to Hyprland workspace events in real-time
    hyprland.connect("event", () => {
        const hasSpecial = hyprland.workspaces.some(
            (w) => w && (w.id < 0 || (w.name && w.name.startsWith("special:")))
        )
        setIsSecret(hasSpecial)
    })

    return (
        <box
            spacing={4}
            valign={Gtk.Align.CENTER}
            vexpand={false}
        >
            <With value={isSecret}>
                {(secret) =>
                    secret ? (
                        <SecretWorkspaceBadge />
                    ) : (
                        <box spacing={4} valign={Gtk.Align.CENTER}>
                            {Array.from({ length: WS_COUNT }, (_, i) => i + 1).map((id) => (
                                <WorkspaceButton id={id} />
                            ))}
                        </box>
                    )
                }
            </With>
        </box>
    )
}
