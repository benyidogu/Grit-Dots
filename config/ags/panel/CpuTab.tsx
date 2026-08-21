import { Gtk } from "ags/gtk4"
import Gauge from "./Gauge"
import { readCpuPct, readRam, readDisk, readTemp, readModel } from "../lib/system"

export default function CpuTab() {
    return (
        <box spacing={48} halign={Gtk.Align.CENTER} cssClasses={["tabcontent"]}>
            <Gauge
                name="RAM"
                interval={2000}
                sample={() => {
                    const r = readRam()
                    return { ratio: r.pct / 100, lines: [`${r.used}GB/${r.total}GB`, ""] }
                }}
            />
            <Gauge
                name="CPU"
                interval={2000}
                sample={() => {
                    const p = readCpuPct()
                    return { ratio: p / 100, lines: [readModel(), `%${p} kullanım • ${readTemp()}°`] }
                }}
            />
            <Gauge
                name="Disk"
                interval={5000}
                sample={() => {
                    const d = readDisk()
                    return { ratio: d.pct / 100, lines: [`${d.used}GB/${d.total}GB`, ""] }
                }}
            />
        </box>
    )
}
