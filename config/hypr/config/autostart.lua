-- ═══════════════════════════════════════════════════════════════
--  ✦ GRIT AUTOSTART & SERVICES
-- ═══════════════════════════════════════════════════════════════

hl.on("hyprland.start", function()
    -- 1. DBus & Portal ortam senkronizasyonu
    hl.exec_cmd("dbus-update-activation-environment --systemd WAYLAND_DISPLAY XDG_CURRENT_DESKTOP HYPRLAND_INSTANCE_SIGNATURE")
    hl.exec_cmd("systemctl --user import-environment WAYLAND_DISPLAY XDG_CURRENT_DESKTOP HYPRLAND_INSTANCE_SIGNATURE")
    hl.exec_cmd("bash /home/yigitdogu/.config/hypr/scripts/portals.sh")

    -- 2. Polkit Kimlik Doğrulama Ajanı (Root / Disk Yetkilendirmesi)
    hl.exec_cmd("/usr/lib/polkit-kde-authentication-agent-1")

    -- 3. AGS Bar, Kontrol Merkezi & Widget'lar
    hl.exec_cmd("ags run /home/yigitdogu/.config/ags/app.tsx")

    -- 4. Duvar Kağıdı (Hyprpaper)
    hl.exec_cmd("hyprpaper -c /home/yigitdogu/.config/hypr/hyprpaper.conf")
end)
