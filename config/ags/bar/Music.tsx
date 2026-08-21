import { createBinding, createComputed, With } from "ags"
import { Gtk } from "ags/gtk4"
import Pango from "gi://Pango"
import AstalMpris from "gi://AstalMpris"
import { languageBinding, t } from "../lib/i18n"

export default function Music() {
    const mpris = AstalMpris.get_default()
    const players = createBinding(mpris, "players")

    return (
        <menubutton cssClasses={["mod", "capsule", "music-capsule"]}>
            <box spacing={8} valign={Gtk.Align.CENTER}>
                <label cssClasses={["music-icon"]} label={"\uf001"} />
                <With value={players}>
                    {(ps) =>
                        ps.length > 0 ? (
                            <label
                                label={createComputed(
                                    [createBinding(ps[0], "title"), createBinding(ps[0], "artist")],
                                    (title, artist) => {
                                        if (artist && artist.trim().length > 0 && title && title.trim().length > 0) {
                                            return `${artist} - ${title}`
                                        }
                                        return title || "Bilinmeyen Medya"
                                    }
                                )}
                                maxWidthChars={48}
                                ellipsize={Pango.EllipsizeMode.END}
                            />
                        ) : (
                            <label cssClasses={["muted"]} label={languageBinding((lang) => t("noMusic", lang))} />
                        )
                    }
                </With>
            </box>
            <popover>
                <box orientation={Gtk.Orientation.VERTICAL} spacing={0} cssClasses={["music-pop"]}>
                    <With value={players}>
                        {(ps) =>
                            ps.length > 0 && (
                                <box orientation={Gtk.Orientation.VERTICAL} spacing={0}>
                                    {/* Album Art */}
                                    <box cssClasses={["music-cover-wrap"]} halign={Gtk.Align.CENTER}>
                                        <image
                                            cssClasses={["music-cover"]}
                                            pixelSize={220}
                                            file={createBinding(ps[0], "coverArt")}
                                        />
                                    </box>

                                    {/* Track Info */}
                                    <box orientation={Gtk.Orientation.VERTICAL} spacing={4} cssClasses={["music-info"]}>
                                        <label
                                            cssClasses={["music-title"]}
                                            label={createBinding(ps[0], "title")}
                                            maxWidthChars={32}
                                            ellipsize={Pango.EllipsizeMode.END}
                                            halign={Gtk.Align.CENTER}
                                        />
                                        <label
                                            cssClasses={["music-artist"]}
                                            label={createBinding(ps[0], "artist")}
                                            maxWidthChars={32}
                                            ellipsize={Pango.EllipsizeMode.END}
                                            halign={Gtk.Align.CENTER}
                                        />
                                    </box>

                                    {/* Controls */}
                                    <box spacing={16} halign={Gtk.Align.CENTER} cssClasses={["music-controls"]}>
                                        <button cssClasses={["music-btn"]} onClicked={() => ps[0].previous()}>
                                            <image iconName="media-seek-backward-symbolic" pixelSize={18} />
                                        </button>
                                        <button
                                            cssClasses={["music-btn", "music-play"]}
                                            onClicked={() => ps[0].play_pause()}
                                        >
                                            <box>
                                                <image
                                                    iconName="media-playback-start-symbolic"
                                                    pixelSize={22}
                                                    visible={createBinding(ps[0], "playbackStatus")((s) => s !== AstalMpris.PlaybackStatus.PLAYING)}
                                                />
                                                <image
                                                    iconName="media-playback-pause-symbolic"
                                                    pixelSize={22}
                                                    visible={createBinding(ps[0], "playbackStatus")((s) => s === AstalMpris.PlaybackStatus.PLAYING)}
                                                />
                                            </box>
                                        </button>
                                        <button cssClasses={["music-btn"]} onClicked={() => ps[0].next()}>
                                            <image iconName="media-seek-forward-symbolic" pixelSize={18} />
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
