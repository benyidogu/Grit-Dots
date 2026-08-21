import GLib from "gi://GLib"
import Gio from "gi://Gio"

function bytesToStr(b: Uint8Array): string {
    let s = ""
    for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i])
    return s
}

export function readFile(path: string): string {
    try {
        const [ok, bytes] = GLib.file_get_contents(path)
        if (!ok) return ""
        return bytesToStr(bytes)
    } catch {
        return ""
    }
}

let prevCpu: { u: number; t: number } | null = null
export function readCpuPct(): number {
    const line = readFile("/proc/stat").split("\n").find((l) => l.startsWith("cpu "))
    if (!line) return 0
    const p = line.trim().split(/\s+/).map(Number)
    const u = p[1] + p[2] + p[3] + p[6] + p[7]
    const t = p[1] + p[2] + p[3] + p[4] + p[5] + p[6] + p[7]
    if (!prevCpu) {
        prevCpu = { u, t }
        return 0
    }
    const du = u - prevCpu.u
    const dt = t - prevCpu.t
    prevCpu = { u, t }
    return dt > 0 ? Math.min(100, Math.round((du * 100) / dt)) : 0
}

export function readRam(): { pct: number; used: number; total: number } {
    let tk = 0
    let ak = 0
    for (const line of readFile("/proc/meminfo").split("\n")) {
        if (line.startsWith("MemTotal:")) tk = Number(line.split(/\s+/)[1])
        if (line.startsWith("MemAvailable:")) ak = Number(line.split(/\s+/)[1])
    }
    return {
        pct: tk > 0 ? Math.round(((tk - ak) * 100) / tk) : 0,
        used: Math.round((tk - ak) / 1048576),
        total: Math.round(tk / 1048576),
    }
}

// Gio filesystem sorgusu: GJS'te en saglam yol
export function readDisk(): { pct: number; used: number; total: number } {
    try {
        const info = Gio.File.new_for_path("/").query_filesystem_info(
            "filesystem::size,filesystem::used",
            null,
        )
        const total = Math.round(info.get_attribute_uint64("filesystem::size") / 1073741824)
        const used = Math.round(info.get_attribute_uint64("filesystem::used") / 1073741824)
        return { pct: total > 0 ? Math.round((used * 100) / total) : 0, used, total }
    } catch {
        return { pct: 0, used: 0, total: 0 }
    }
}

export function readTemp(): number {
    return Math.round(Number(readFile("/sys/class/thermal/thermal_zone0/temp")) / 1000) || 0
}

let cpuModel: string | null = null
export function readModel(): string {
    if (cpuModel) return cpuModel
    const line = readFile("/proc/cpuinfo").split("\n").find((l) => l.startsWith("model name"))
    let m = line ? (line.split(":")[1] ?? "CPU").trim() : "CPU"
    if (m.length > 26) m = m.slice(0, 25) + "…"
    cpuModel = m
    return m
}

export function segColor(x: number): [number, number, number] {
    const g: [number, number, number] = [0.18, 0.8, 0.44]
    const y: [number, number, number] = [0.95, 0.77, 0.06]
    const r: [number, number, number] = [0.91, 0.3, 0.24]
    const lp = (a: number, b: number, t: number) => a + (b - a) * t
    if (x < 0.5) {
        const t = x / 0.5
        return [lp(g[0], y[0], t), lp(g[1], y[1], t), lp(g[2], y[2], t)]
    }
    const t = (x - 0.5) / 0.5
    return [lp(y[0], r[0], t), lp(y[1], r[1], t), lp(y[2], r[2], t)]
}
