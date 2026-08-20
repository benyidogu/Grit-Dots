# ✦ GRIT DOTFILES ✦

<p align="center">
  <img src="https://raw.githubusercontent.com/yigitdogu/grit-dotfiles/main/github.svg" width="120" alt="Grit Logo" />
</p>

<h3 align="center">
  Modern, Ultra-Fast & Highly Customizable Hyprland Desktop Environment
</h3>

<p align="center">
  <b>Built with AGS (Aylur's GTK Shell v3) • Powered by Hyprland & GTK4</b>
</p>

<p align="center">
  <a href="#-features"><img src="https://img.shields.io/badge/Features-Rich-79d8bb?style=for-the-badge" alt="Features" /></a>
  <a href="#-privacy--security"><img src="https://img.shields.io/badge/Privacy-100%25_Offline-blue?style=for-the-badge" alt="Privacy" /></a>
  <a href="#-installation"><img src="https://img.shields.io/badge/Installer-Universal-orange?style=for-the-badge" alt="Install" /></a>
  <a href="#-license"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" /></a>
</p>

---

## 🌟 Overview

**Grit Dotfiles** is a state-of-the-art, visually striking Hyprland configuration designed for speed, beauty, and total customization control. 

Inspired by the brilliant designs of **ML4W (My Linux 4 Work)**, **End4 (dots-hyprland)**, and **Caelestia Shell**, Grit brings a unified GTK4 Control Center, dynamic status bar, modular widget system, and an in-house **Settings App** directly to your desktop.

Created with ❤️ by **Yiğit Doğu**.

---

## 🔒 Privacy & Security First

> [!IMPORTANT]
> **100% Offline & Open Source — Zero Tracking**
> - **NO Telemetry:** Grit Dotfiles does **NOT** collect data, send metrics, or track user activity.
> - **NO Remote Backdoors:** All desktop tools, weather widgets, and settings run strictly on your local machine.
> - **Full Code Transparency:** Every line of code in Python, TypeScript, and Lua is open for inspection.

---

## ✨ Key Features

- 🎨 **Native Settings App (`Super + A`):** Customize bar height, layout (top/bottom), accent colors, opacity, blur, wallpapers, and widgets in real-time.
- ⚡ **Dynamic Status Bar (AGS v3 / Astal):** Seamless workspace switching, media player, weather, status indicators, and system tray.
- 🐧 **Auto Distro Logo Detection:** Automatically detects your Linux distribution (Arch, Fedora, Ubuntu, Debian, NixOS, Gentoo, Void, etc.) and displays its custom logo.
- 🌍 **Multi-Language Support (11 Languages):** Turkish, English, German, French, Spanish, Italian, Russian, Japanese, Korean, Chinese, Arabic.
- 🌦️ **Instant Weather Autocomplete:** Live city search powered by Open-Meteo with auto-location detection.
- 🖼️ **Hyprpaper Wallpaper Engine:** High-contrast color palette generation based on dominant wallpaper colors.
- 🛡️ **Interactive Welcome Screen (`welcome.py`):** Guided tour and shortcut showcase on first launch.

---

## ⌨️ Essential Keyboard Shortcuts

| Shortcut | Action | Description |
| :--- | :--- | :--- |
| `Super + Enter` | **Terminal** | Opens Kitty terminal |
| `Super + E` | **File Manager** | Opens Dolphin file manager |
| `Super + Space` | **App Launcher** | Opens Wofi app launcher |
| `Super + A` | **Grit Settings** | Opens Control Center & Settings App |
| `Super + L` | **Screen Lock** | Locks screen with Hyprlock |
| `Super + Q` | **Close Window** | Closes active window |
| `Super + V` | **Toggle Floating** | Floats/tiles active window |
| `Super + Space` | **App Launcher** | Opens Wofi |
| `Super + 1..9` | **Workspaces** | Switch to workspace 1-9 |
| `Super + Shift + 1..9` | **Move Window** | Move active window to workspace 1-9 |

---

## 🚀 Installation

Installing Grit Dotfiles takes only a few simple steps.

### Automatic Installation (Recommended for Arch Linux & derivatives)

Open your terminal and run:

```bash
git clone https://github.com/yigitdogu/grit-dotfiles.git ~/.config/grit-dotfiles
cd ~/.config/grit-dotfiles
chmod +x install.sh
./install.sh
```

The script will automatically:
1. Detect your package manager and install required dependencies (`hyprland`, `hyprpaper`, `hyprlock`, `kitty`, `dolphin`, `wofi`, `brightnessctl`, `playerctl`, `noto-fonts`, etc.).
2. Download and refresh custom fonts.
3. Deploy configurations to `~/.config/ags/`, `~/.config/ags-settings/`, and `~/.config/hypr/`.
4. Launch the **Welcome Screen** to get you started!

---

## 🎨 Customization

Grit is built to be modular and easy to tweak:

- **Themes & Colors:** Change themes, accents, and opacity instantly via **Grit Settings** (`Super + A`).
- **Hyprland Rules:** Modify keybinds, animations, and window rules in `~/.config/hypr/config/`.
- **AGS Modules:** Tweak bar widgets and panels in `~/.config/ags/`.

---

## 🙏 Credits & Acknowledgments

Grit Dotfiles stands on the shoulders of amazing open-source projects:

- **[Aylur's GTK Shell (AGS v3 / Astal)](https://github.com/Aylur/ags):** The engine powering our bar and widgets.
- **[Hyprland](https://hyprland.org/):** The ultimate dynamic tiling Wayland compositor.
- **[ML4W (Stephan Raabe)](https://github.com/mylinuxforwork):** Inspiration for clean workflow integration.
- **[End4 (dots-hyprland)](https://github.com/end-4/dots-hyprland):** Inspiration for rich GTK styling and animations.
- **[Caelestia Shell](https://github.com/caelestia-dots):** Design aesthetics and layout concepts.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<p align="center">
  Made with 💖 by <b>Yiğit Doğu</b>
</p>

