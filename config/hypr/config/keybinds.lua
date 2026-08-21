local terminal    = "kitty"
local fileManager = "dolphin"
local menu        = "wofi"
local mainMod     = "SUPER"

hl.bind(mainMod .. "+Return", hl.dsp.exec_cmd(terminal))
hl.bind(mainMod .. "+Q", hl.dsp.window.close())
hl.bind(mainMod .. "+M", hl.dsp.exec_cmd("command -v hyprshutdown >/dev/null 2>&1 && hyprshutdown || hyprctl dispatch 'hl.dsp.exit()'"))
hl.bind(mainMod .. "+E", hl.dsp.exec_cmd(fileManager))
hl.bind(mainMod .. "+V", hl.dsp.window.float({ action = "toggle" }))
hl.bind(mainMod .. "+R", hl.dsp.exec_cmd(menu))
hl.bind(mainMod .. "+Space", hl.dsp.exec_cmd(menu))
hl.bind(mainMod .. "+A", hl.dsp.exec_cmd("python3 /home/yigitdogu/.config/ags-settings/app.py"))
hl.bind(mainMod .. "+L", hl.dsp.exec_cmd("hyprlock"))
hl.bind(mainMod .. "+P", hl.dsp.window.pseudo())
hl.bind(mainMod .. "+J", hl.dsp.layout("togglesplit"))

hl.bind(mainMod .. "+left",  hl.dsp.focus({ direction = "left" }))
hl.bind(mainMod .. "+right", hl.dsp.focus({ direction = "right" }))
hl.bind(mainMod .. "+up",    hl.dsp.focus({ direction = "up" }))
hl.bind(mainMod .. "+down",  hl.dsp.focus({ direction = "down" }))

for i = 1, 10 do
    local key = i % 10
    hl.bind(mainMod .. "+" .. key,       hl.dsp.focus({ workspace = i }))
    hl.bind(mainMod .. "+SHIFT+" .. key, hl.dsp.window.move({ workspace = i }))
end

-- Gizli Masaüstü (Secret Workspace)
-- Super + Alt + S: Gizli Masaüstünü Aç / Kapat (Görüntüle)
hl.bind(mainMod .. "+ALT+S",   hl.dsp.workspace.toggle_special("magic"))

-- Super + Shift + S: Pencereyi Gizli Masaüstüne Gönder / Gizliden Çıkar
hl.bind(mainMod .. "+SHIFT+S", hl.dsp.exec_cmd("bash /home/yigitdogu/.config/hypr/scripts/secret_workspace.sh"))

hl.bind(mainMod .. "+mouse_down", hl.dsp.focus({ workspace = "e+1" }))
hl.bind(mainMod .. "+mouse_up",   hl.dsp.focus({ workspace = "e-1" }))

hl.bind(mainMod .. "+mouse:272", hl.dsp.window.drag(),   { mouse = true })
hl.bind(mainMod .. "+mouse:273", hl.dsp.window.resize(), { mouse = true })

hl.bind("XF86AudioRaiseVolume",  hl.dsp.exec_cmd("wpctl set-volume -l 1 @DEFAULT_AUDIO_SINK@ 5%+"), { locked = true, repeating = true })
hl.bind("XF86AudioLowerVolume",  hl.dsp.exec_cmd("wpctl set-volume @DEFAULT_AUDIO_SINK@ 5%-"),       { locked = true, repeating = true })
hl.bind("XF86AudioMute",         hl.dsp.exec_cmd("wpctl set-mute @DEFAULT_AUDIO_SINK@ toggle"),      { locked = true, repeating = true })
hl.bind("XF86AudioMicMute",      hl.dsp.exec_cmd("wpctl set-mute @DEFAULT_AUDIO_SOURCE@ toggle"),    { locked = true, repeating = true })
hl.bind("XF86MonBrightnessUp",   hl.dsp.exec_cmd("brightnessctl -e4 -n2 set 5%+"),                   { locked = true, repeating = true })
hl.bind("XF86MonBrightnessDown", hl.dsp.exec_cmd("brightnessctl -e4 -n2 set 5%-"),                   { locked = true, repeating = true })
hl.bind("XF86AudioNext",  hl.dsp.exec_cmd("playerctl next"),       { locked = true })
hl.bind("XF86AudioPause", hl.dsp.exec_cmd("playerctl play-pause"), { locked = true })
hl.bind("XF86AudioPlay",  hl.dsp.exec_cmd("playerctl play-pause"), { locked = true })
hl.bind("XF86AudioPrev",  hl.dsp.exec_cmd("playerctl previous"),   { locked = true })
