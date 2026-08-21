#!/usr/bin/env bash
WP_CONF="$HOME/.config/hypr/hyprpaper.conf"

# If hyprpaper.conf doesn't exist or is empty, generate from settings.json
if [ ! -s "$WP_CONF" ]; then
    WP=$(python3 -c 'import json; print(json.load(open("/home/yigitdogu/.config/ags/settings.json")).get("wallpaper",""))' 2>/dev/null)
    if [ -n "$WP" ] && [ -f "$WP" ]; then
        echo -e "preload = $WP\nwallpaper = ,$WP\nsplash = false" > "$WP_CONF"
    fi
fi

# Clean up any stale hyprpaper instances on this display
pkill -x hyprpaper 2>/dev/null || true
sleep 0.2

# Start hyprpaper cleanly
if [ -f "$WP_CONF" ]; then
    hyprpaper -c "$WP_CONF" &
fi
