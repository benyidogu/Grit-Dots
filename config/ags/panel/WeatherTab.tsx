import { Gtk } from "ags/gtk4"
import { createState } from "ags"
import { execAsync } from "ags/process"
import GLib from "gi://GLib"

export const [weatherBinding, setWeatherBinding] = createState("...|...|...|...|...")

export function refreshWeather() {
    execAsync(["python3", "/home/yigitdogu/.config/ags/bar/weather.sh"])
        .then((res) => {
            if (res && res.trim()) {
                setWeatherBinding(res.trim())
            }
        })
        .catch(console.error)
}

// Initial fetch
refreshWeather()

// Auto-refresh every 60 seconds
GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 60, () => {
    refreshWeather()
    return GLib.SOURCE_CONTINUE
})

function iconFor(cond: string): string {
    const c = cond.toLowerCase()
    if (c.includes("fırtına") || c.includes("gök gürült") || c.includes("şimşek")) return "\uf0e7"
    if (c.includes("kar") || c.includes("buz") || c.includes("kırağı")) return "\uf2dc"
    if (c.includes("yağmur") || c.includes("sağanak") || c.includes("çisenti"))   return "\uf73d"
    if (c.includes("sis") || c.includes("pus"))                                    return "\uf75f"
    if (c.includes("bulut") || c.includes("kapalı") || c.includes("parçalı"))     return "\uf0c2"
    if (c.includes("açık") || c.includes("güneş"))                                return "\uf185"
    return "\uf185"
}

function parse(s: string) {
    const p = s.split("|")
    return {
        city: (p[0] ?? "—").trim(),
        temp: (p[1] ?? "—").trim(),
        cond: (p[2] ?? "—").trim(),
        wind: (p[3] ?? "—").trim(),
        hum:  (p[4] ?? "—").trim(),
    }
}

export default function WeatherTab() {
    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={12}
            halign={Gtk.Align.CENTER}
            valign={Gtk.Align.CENTER}
            cssClasses={["tabcontent"]}
        >
            <label
                cssClasses={["weather-city"]}
                label={weatherBinding((s) => parse(s).city)}
            />
            <box spacing={16} halign={Gtk.Align.CENTER} valign={Gtk.Align.CENTER}>
                <label cssClasses={["weather-icon"]} label={weatherBinding((s) => iconFor(parse(s).cond))} />
                <label cssClasses={["weather-temp"]} label={weatherBinding((s) => parse(s).temp)} />
            </box>
            <label cssClasses={["weather-cond"]} label={weatherBinding((s) => parse(s).cond)} />
            <label
                cssClasses={["weather-det"]}
                label={weatherBinding((s) => {
                    const d = parse(s)
                    const windStr = d.wind || "--"
                    const humStr = d.hum || "--"
                    return `Rüzgar: ${windStr}   •   Nem: ${humStr}`
                })}
            />
            <label
                cssClasses={["weather-src"]}
                label="Veriler Google LLC tarafından alınmaktadır  •  Dakikada bir yenilenmektedir"
            />
        </box>
    )
}
