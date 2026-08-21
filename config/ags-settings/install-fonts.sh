#!/usr/bin/env bash
set -euo pipefail

packages=(
    noto-fonts
    noto-fonts-cjk
    noto-fonts-emoji
    ttf-nerd-fonts-symbols
    ttf-nerd-fonts-symbols-common
    ttf-nerd-fonts-symbols-mono
)

if ! command -v pacman >/dev/null 2>&1; then
    printf "Error: pacman was not found. This script expects Arch Linux.\n" >&2
    exit 1
fi

printf "Installing missing font packages...\n"
sudo pacman -S --needed "${packages[@]}"

printf "Refreshing the font cache...\n"
fc-cache -f

printf "\nResolved fonts:\n"
for family in "Noto Color Emoji" "Noto Sans" "Noto Sans CJK JP" "Noto Sans CJK KR" "Noto Sans CJK SC" "Symbols Nerd Font" "Symbols Nerd Font Mono" "JetBrainsMono Nerd Font"; do
    printf "%-26s -> " "$family"
    fc-match "$family" | head -1
done

printf "\nDone. Restart GTK/AGS applications to reload font faces.\n"
