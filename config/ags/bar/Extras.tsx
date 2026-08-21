import { Gtk } from "ags/gtk4"
import { execAsync } from "ags/process"
import { languageBinding, t } from "../lib/i18n"

export function Screenshot() {
    const shot = (cmd: string) => execAsync(["bash", "-c", cmd]).catch(console.error)

    return (
        <menubutton cssClasses={["mod"]}>
            <label label={"\uf030"} />
            <popover>
                <box orientation={Gtk.Orientation.VERTICAL} spacing={10} cssClasses={["pop-card"]}>
                    <box spacing={8} valign={Gtk.Align.CENTER}>
                        <label cssClasses={["pop-icon"]} label={"\uf030"} />
                        <label cssClasses={["pop-label"]} hexpand xalign={0} label="Ekran Alıntısı" />
                    </box>
                    <box cssClasses={["pop-sep"]} />
                    <button
                        cssClasses={["pop-device"]}
                        onClicked={() => shot(`mkdir -p ~/Pictures/Screenshots && grim -g "$(slurp -b 000000aa -c 79d8bb -s 00000055)" - | tee ~/Pictures/Screenshots/screenshot-$(date +%s).png | wl-copy`)}
                    >
                        <box spacing={10}>
                            <image iconName="selection-mode-symbolic" pixelSize={16} />
                            <label label={languageBinding((lang) => t("selectArea", lang))} xalign={0} />
                        </box>
                    </button>
                    <button
                        cssClasses={["pop-device"]}
                        onClicked={() => shot(`mkdir -p ~/Pictures/Screenshots && grim - | tee ~/Pictures/Screenshots/screenshot-$(date +%s).png | wl-copy`)}
                    >
                        <box spacing={10}>
                            <image iconName="video-display-symbolic" pixelSize={16} />
                            <label label={languageBinding((lang) => t("fullscreen", lang))} xalign={0} />
                        </box>
                    </button>
                </box>
            </popover>
        </menubutton>
    )
}
