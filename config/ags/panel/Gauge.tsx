import { Gtk } from "ags/gtk4"
import { createPoll } from "ags/time"
import { segColor } from "../lib/system"

export default function Gauge({
    name,
    interval,
    sample,
}: {
    name: string
    interval: number
    sample: () => { ratio: number; lines: string[] }
}) {
    let ratio = 0
    let area: Gtk.DrawingArea | null = null

    const poll = createPoll({ ratio: 0, lines: ["", ""] }, interval, () => sample())

    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={8}>
            <box
                halign={Gtk.Align.CENTER}
                $={(self) => {
                    const a = new Gtk.DrawingArea()
                    a.set_content_width(120)
                    a.set_content_height(120)
                    a.set_draw_func((_, cr) => {
                        const w = a.get_width()
                        const h = a.get_height()
                        const cx = w / 2
                        const cy = h / 2
                        const r = Math.min(w, h) / 2 - 8

                        cr.setLineWidth(10)
                        cr.setSourceRGBA(0.8, 0.8, 0.8, 1)
                        cr.arc(cx, cy, r, 0, 2 * Math.PI)
                        cr.stroke()

                        if (ratio > 0.01) {
                            const startA = -Math.PI / 2
                            const endA = startA + ratio * 2 * Math.PI
                            const steps = Math.max(2, Math.round(ratio * 60))
                            cr.setLineWidth(10)
                            for (let i = 0; i < steps; i++) {
                                const a0 = startA + ((endA - startA) * i) / steps
                                const a1 = startA + ((endA - startA) * (i + 1)) / steps + 0.02
                                const frac = Math.min(1, (a1 - startA) / (2 * Math.PI))
                                const c = segColor(frac)
                                cr.setSourceRGBA(c[0], c[1], c[2], 1)
                                cr.newPath()
                                cr.arc(cx, cy, r, a0, a1)
                                cr.stroke()
                            }
                        }
                    })

                    const center = new Gtk.Label({ label: name })
                    center.add_css_class("gauge-text")
                    center.set_halign(Gtk.Align.CENTER)
                    center.set_valign(Gtk.Align.CENTER)

                    const overlay = new Gtk.Overlay()
                    overlay.set_child(a)
                    overlay.add_overlay(center)
                    self.append(overlay)
                    area = a
                }}
            />
            <label
                cssClasses={["stat-label"]}
                label={poll((s) => {
                    ratio = s.ratio
                    if (area) area.queue_draw()
                    return s.lines[0] ?? ""
                })}
            />
            <label cssClasses={["stat-label"]} label={poll((s) => s.lines[1] ?? "")} />
        </box>
    )
}
