import { createPoll } from "ags/time"
import GLib from "gi://GLib"
import { languageBinding, t, I18N } from "../lib/i18n"
import { getLanguage } from "../lib/theme"

export function Clock() {
    const time = createPoll("", 1000, () => GLib.DateTime.new_now_local().format("%H:%M")!)
    return <label cssClasses={["mod"]} label={time} />
}

export function Tarih() {
    const formatDate = (lang: string) => {
        const now = GLib.DateTime.new_now_local()
        const dayOfMonth = now.get_day_of_month()
        const monthIdx = now.get_month() - 1 // 0-11
        // GLib: 1=Mon, 7=Sun -> map to 0=Sun..6=Sat
        const dow = now.get_day_of_week() % 7

        const daysArr = (I18N.days as any)[lang] ?? I18N.days.en
        const monthsArr = (I18N.months as any)[lang] ?? I18N.months.en

        const dayName = daysArr[dow] ?? ""
        const monthName = monthsArr[monthIdx] ?? ""

        if (lang === "ja" || lang === "zh") {
            return `${monthIdx + 1}月${dayOfMonth}日 (${dayName})`
        }
        if (lang === "ko") {
            return `${monthIdx + 1}월 ${dayOfMonth}일 (${dayName})`
        }
        if (lang === "de") {
            return `${dayOfMonth}. ${monthName} ${dayName}`
        }
        return `${dayOfMonth} ${monthName} ${dayName}`
    }

    const date = createPoll("", 30000, () => formatDate(getLanguage()))

    return (
        <label
            cssClasses={["mod", "muted"]}
            label={languageBinding((lang) => formatDate(lang))}
        />
    )
}
