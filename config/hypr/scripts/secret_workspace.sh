#!/usr/bin/env bash

ACTIVE_WIN_JSON=$(hyprctl activewindow -j 2>/dev/null)
WINDOW_WS=$(echo "$ACTIVE_WIN_JSON" | jq -r '.workspace.name // empty')
ACTIVE_WS=$(hyprctl monitors -j 2>/dev/null | jq -r '.[0].activeWorkspace.name // "1"')

if [[ -z "$WINDOW_WS" ]]; then
    exit 0
fi

if [[ "$WINDOW_WS" =~ special:.* ]]; then
    # Window is in secret workspace -> Move it back to current regular workspace
    hyprctl dispatch "hl.dsp.window.move({ workspace = \"$ACTIVE_WS\" })"
else
    # Window is in regular workspace -> Move it to secret workspace
    hyprctl dispatch 'hl.dsp.window.move({ workspace = "special:magic" })'
fi
