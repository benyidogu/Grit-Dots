import { createBinding, createComputed, createState, For, With } from "ags"
import { Gtk } from "ags/gtk4"
import AstalBattery from "gi://AstalBattery"
import AstalNetwork from "gi://AstalNetwork"
import AstalPowerProfiles from "gi://AstalPowerProfiles"
import AstalTray from "gi://AstalTray"
import AstalWp from "gi://AstalWp"
import { execAsync } from "ags/process"
import { languageBinding, t } from "../lib/i18n"

export function Audio() {
    const wp = AstalWp.get_default()
    const speaker = wp?.defaultSpeaker
    if (!speaker) return <box />

    return (
        <menubutton cssClasses={["mod"]}>
            <image iconName={createBinding(speaker, "volumeIcon")} />
            <popover>
                <box cssClasses={["pop-card"]} orientation={Gtk.Orientation.VERTICAL} spacing={12}>
                    <box spacing={10} valign={Gtk.Align.CENTER}>
                        <image iconName={createBinding(speaker, "volumeIcon")} />
                        <label cssClasses={["pop-label"]} hexpand xalign={0} label="Ses Seviyesi" />
                        <label
                            cssClasses={["pop-value"]}
                            label={createBinding(speaker, "volume")((v) => `${Math.round(v * 100)}%`)}
                        />
                    </box>
                    <slider
                        widthRequest={240}
                        onChangeValue={({ value }) => { speaker.set_volume(value) }}
                        value={createBinding(speaker, "volume")}
                    />
                </box>
            </popover>
        </menubutton>
    )
}

// Bluetooth: opens blueman-manager GUI
export function Bluetooth() {
    return (
        <button
            cssClasses={["mod"]}
            tooltipText="Bluetooth Yöneticisi"
            onClicked={() => execAsync(["blueman-manager"]).catch(() => {})}
        >
            <label cssClasses={["stat-icon"]} label={"\uf294"} />
        </button>
    )
}

const [selected, setSelected] = createState<AstalNetwork.AccessPoint | null>(null)

export function Network() {
    const network = AstalNetwork.get_default()
    const wifi = createBinding(network, "wifi")
    let entryRef: Gtk.Entry | null = null

    const sorted = (arr: Array<AstalNetwork.AccessPoint>) =>
        arr.filter((ap) => !!ap.ssid).sort((a, b) => b.strength - a.strength)

    const connect = async (ap: AstalNetwork.AccessPoint, pass: string) => {
        try {
            if (pass) {
                await execAsync(["nmcli", "d", "wifi", "connect", ap.bssid, "password", pass])
            } else {
                await execAsync(["nmcli", "d", "wifi", "connect", ap.bssid])
            }
            setSelected(null)
        } catch (e) {
            console.error("wifi connection error:", e)
        }
    }

    return (
        <With value={wifi}>
            {(w) =>
                w && (
                    <menubutton cssClasses={["mod"]}>
                        <image iconName={createBinding(w, "iconName")} />
                        <popover>
                            <box cssClasses={["pop-card"]} orientation={Gtk.Orientation.VERTICAL} spacing={12}>
                                <box spacing={10}>
                                    <image iconName="network-wireless-symbolic" />
                                    <label cssClasses={["pop-label"]} hexpand xalign={0}
                                        label={createBinding(w, "ssid")((s) => s || "Wi-Fi")}
                                    />
                                    <label cssClasses={["pop-value"]}
                                        label={createBinding(w, "strength")((s) => `${s || 0}%`)}
                                    />
                                </box>

                                <box cssClasses={["pop-sep"]} />
                                <label cssClasses={["pop-section"]} xalign={0} label="AĞLAR" />

                                <scrolledwindow
                                    maxContentHeight={200}
                                    hscrollbarPolicy={Gtk.PolicyType.NEVER}
                                    vscrollbarPolicy={Gtk.PolicyType.AUTOMATIC}
                                >
                                    <box orientation={Gtk.Orientation.VERTICAL} spacing={2}>
                                        <For each={createBinding(w, "accessPoints")(sorted)}>
                                            {(ap) => (
                                                <button cssClasses={["pop-device"]} onClicked={() => setSelected(ap)}>
                                                    <box spacing={8}>
                                                        <image iconName={createBinding(ap, "iconName")} pixelSize={16} />
                                                        <label hexpand xalign={0}
                                                            label={createBinding(ap, "ssid")}
                                                            ellipsize={2}
                                                            maxWidthChars={20}
                                                        />
                                                        <image
                                                            iconName="object-select-symbolic"
                                                            pixelSize={14}
                                                            cssClasses={["pop-active-icon"]}
                                                            visible={createBinding(w, "activeAccessPoint")((active) => active === ap)}
                                                        />
                                                    </box>
                                                </button>
                                            )}
                                        </For>
                                    </box>
                                </scrolledwindow>

                                <With value={selected}>
                                    {(ap) =>
                                        ap && (
                                            <box orientation={Gtk.Orientation.VERTICAL} spacing={8} cssClasses={["wifi-pass"]}>
                                                <label
                                                    cssClasses={["pop-section"]}
                                                    label={languageBinding((lang) => t("wifiPassword", lang)(ap.ssid))}
                                                    xalign={0}
                                                />
                                                <box spacing={8}>
                                                    <entry
                                                        cssClasses={["wifi-entry"]}
                                                        hexpand
                                                        placeholderText="Şifre..."
                                                        $={(self) => {
                                                            entryRef = self
                                                            self.set_visibility(false)
                                                        }}
                                                    />
                                                    <button
                                                        cssClasses={["pop-toggle", "active"]}
                                                        onClicked={() => connect(ap, entryRef?.get_text() ?? "")}
                                                    >
                                                        <label label={languageBinding((lang) => t("connect", lang))} />
                                                    </button>
                                                </box>
                                            </box>
                                        )
                                    }
                                </With>
                            </box>
                        </popover>
                    </menubutton>
                )
            }
        </With>
    )
}

export function Battery() {
    const battery = AstalBattery.get_default()
    const powerprofiles = AstalPowerProfiles.get_default()
    const percent = createBinding(battery, "percentage")((p) => `${Math.floor(p * 100)}%`)
    const activeProf = createBinding(powerprofiles, "activeProfile")

    const PROFILES = [
        { id: "performance", label: "Performans", icon: "power-profile-performance-symbolic" },
        { id: "balanced", label: "Dengeli", icon: "power-profile-balanced-symbolic" },
        { id: "power-saver", label: "Güç Tasarrufu", icon: "power-profile-power-saver-symbolic" },
    ]

    const setProfile = (id: string) => {
        execAsync(["powerprofilesctl", "set", id]).catch(() => {})
        try { powerprofiles.set_active_profile(id) } catch (_) {}
    }

    return (
        <menubutton cssClasses={["mod"]} visible={createBinding(battery, "isPresent")}>
            <box spacing={6}>
                <image iconName={createBinding(battery, "iconName")} />
                <label label={percent} />
            </box>
            <popover>
                <box cssClasses={["pop-card"]} orientation={Gtk.Orientation.VERTICAL} spacing={10}>
                    <box spacing={10} valign={Gtk.Align.CENTER}>
                        <image iconName={createBinding(battery, "iconName")} />
                        <label cssClasses={["pop-label"]} hexpand xalign={0} label="Pil ve Güç Profili" />
                        <label cssClasses={["pop-value"]} label={percent} />
                    </box>
                    <box cssClasses={["pop-sep"]} />
                    <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                        {PROFILES.map((p) => (
                            <button
                                cssClasses={createComputed([activeProf], (act) =>
                                    act === p.id ? ["pop-device", "pop-active-item"] : ["pop-device"]
                                )}
                                onClicked={() => setProfile(p.id)}
                            >
                                <box spacing={10} valign={Gtk.Align.CENTER}>
                                    <image iconName={p.icon} pixelSize={16} />
                                    <label label={p.label} hexpand xalign={0} />
                                    <image
                                        iconName="object-select-symbolic"
                                        pixelSize={14}
                                        cssClasses={["pop-active-icon"]}
                                        visible={createComputed([activeProf], (act) => act === p.id)}
                                    />
                                </box>
                            </button>
                        ))}
                    </box>
                </box>
            </popover>
        </menubutton>
    )
}

export function Tray() {
    const tray = AstalTray.get_default()
    const items = createBinding(tray, "items")

    const init = (btn: Gtk.MenuButton, item: AstalTray.TrayItem) => {
        if (item.menuModel) btn.menuModel = item.menuModel
        if (item.actionGroup) btn.insert_action_group("dbusmenu", item.actionGroup)
        item.connect("notify::action-group", () => {
            if (item.actionGroup) btn.insert_action_group("dbusmenu", item.actionGroup)
        })
    }

    return (
        <box spacing={4}>
            <For each={items}>
                {(item) => (
                    <menubutton cssClasses={["mod"]} $={(self) => init(self, item)}>
                        <image gicon={createBinding(item, "gicon")} />
                    </menubutton>
                )}
            </For>
        </box>
    )
}
