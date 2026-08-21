#!/usr/bin/env bash

# Sync current session variables to systemd DBus activator
dbus-update-activation-environment --systemd WAYLAND_DISPLAY XDG_CURRENT_DESKTOP HYPRLAND_INSTANCE_SIGNATURE
systemctl --user import-environment WAYLAND_DISPLAY XDG_CURRENT_DESKTOP HYPRLAND_INSTANCE_SIGNATURE

killall -9 xdg-desktop-portal-hyprland 2>/dev/null || true
killall -9 xdg-desktop-portal-gtk 2>/dev/null || true
killall -9 xdg-desktop-portal 2>/dev/null || true

sleep 0.5
/usr/lib/xdg-desktop-portal-hyprland &
sleep 1
/usr/lib/xdg-desktop-portal &
