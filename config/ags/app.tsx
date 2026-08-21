import GLib from "gi://GLib"
import app from "ags/gtk4/app"
import { Astal } from "ags/gtk4"
import {
    applyAll,
    buildCss,
    getTheme,
    getLayout,
    getAutohide,
    selectTheme,
    setOpacity,
    setAccent,
    reloadFromDisk,
    normalizeTheme,
} from "./lib/theme"
import { barWins, panelWin } from "./lib/state"
import Bar from "./bar/Bar"
import SysPanel from "./panel/SysPanel"
import NotifTrigger from "./panel/NotifTrigger"
import NotificationCenter from "./panel/NotificationCenter"
import ToastNotifs from "./panel/ToastNotifs"
import VolumeOSD from "./panel/VolumeOSD"
import { refreshWeather } from "./panel/WeatherTab"

function syncBarLayout() {
    const { TOP, BOTTOM, LEFT, RIGHT } = Astal.WindowAnchor
    const bottom = getLayout() === "bottom"
    const autohide = getAutohide()
    for (const barWin of barWins) {
        barWin.anchor = bottom ? BOTTOM | LEFT | RIGHT : TOP | LEFT | RIGHT
        barWin.exclusivity = autohide ? Astal.Exclusivity.NORMAL : Astal.Exclusivity.EXCLUSIVE
    }
    if (panelWin) panelWin.anchor = bottom ? BOTTOM : TOP
}

const instanceName = GLib.getenv("HYPRLAND_INSTANCE_SIGNATURE")
    ? `ags-${GLib.getenv("HYPRLAND_INSTANCE_SIGNATURE")}`
    : "ags"

app.start({
    instanceName,
    css: buildCss(getTheme(), 1, "", 36, true),
    gtkTheme: "Adwaita",
    requestHandler(argv, response) {
        const [cmd, arg] = argv
        if (cmd === "reload") {
            reloadFromDisk()
            syncBarLayout()
            refreshWeather()
        } else if (cmd === "weather") {
            refreshWeather()
        } else if (cmd === "theme" && arg) {
            selectTheme(normalizeTheme(arg))
        } else if (cmd === "opacity") {
            setOpacity(Number(arg))
        } else if (cmd === "accent") {
            setAccent(!arg || arg === "default" ? "" : arg)
        }
        response("ok")
    },
    main() {
        applyAll()
        return [
            ...app.monitors.map((monitor, index) => <Bar gdkmonitor={monitor} index={index} />),
            <SysPanel />,
            <NotifTrigger />,
            <NotificationCenter />,
            <ToastNotifs />,
            <VolumeOSD />,
        ]
    },
})
