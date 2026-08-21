# ✦ GRIT DOTFILES ✦

<p align="center">
  <img src="https://raw.githubusercontent.com/yigitdogu/grit-dotfiles/main/github.svg" width="120" alt="I haven't found the logo yet lol ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧" />
</p>

<h3 align="center">
  Modern, Ultra-Fast & Highly Customizable Hyprland Desktop Environment
</h3>

<p align="center">
  <b>Built with AGS (Aylur's GTK Shell v3) • Powered by Hyprland & GTK4</b>
</p>

<p align="center">
  <a href="#-status--beta-release"><img src="https://img.shields.io/badge/Status-Beta_Release-orange?style=for-the-badge" alt="Beta Release" /></a>
  <a href="#-features"><img src="https://img.shields.io/badge/Features-Rich-79d8bb?style=for-the-badge" alt="Features" /></a>
  <a href="#-privacy--security"><img src="https://img.shields.io/badge/Privacy-100%25_Offline-blue?style=for-the-badge" alt="Privacy" /></a>
  <a href="#-distribution-support--compatibility"><img src="https://img.shields.io/badge/Support-Arch_Linux-1793d1?style=for-the-badge" alt="Arch Linux" /></a>
  <a href="#-license"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" /></a>
</p>

---

## ⚠️ Status — Beta Release

> [!WARNING]
> **Grit Dotfiles is currently in active Beta stage (v1.0.0-beta)**
> - Features, UI widgets, and settings are evolving rapidly.
> - You might encounter minor bugs or edge cases. 
> - Contributions, feedback, and issue reports are greatly appreciated!
> - !!! Turkish is currently 100% supported, while other languages ​​are 50% supported !!!
> - You can visit this link to share your thoughts, suggestions, and bug reports regarding Grit Dotfiles <3 https://forms.gle/C7HUWC8YKyHsf54X9
---


## 🌟 Overview

**Grit Dotfiles** is a state-of-the-art, visually striking Hyprland configuration designed for speed, beauty, and total customization control. 

Inspired by the brilliant designs of **Stephan Raabe (ML4W)**, **End4 (dots-hyprland)**, and **Caelestia Shell**, Grit brings a unified GTK4 Control Center, dynamic status bar, modular widget system, and a custom **AGS Settings App** directly to your desktop.

Created with ❤️ by **Yiğit Doğu**.

---

## 🔒 Privacy & Security First

> [!IMPORTANT]
> **100% Offline & Open Source — Zero Tracking**
> - **NO Telemetry:** Grit Dotfiles does **NOT** collect data, send metrics, or track user activity.
> - **NO Remote Backdoors:** All desktop tools, weather widgets, and settings run strictly on your local machine.
> - **Full Code Transparency:** Every line of code in Python, TypeScript, and Lua is open for inspection.

---

## 📌 Distribution Support & Compatibility

> [!NOTE]
> **Currently Supported: Arch Linux & Arch-based Distributions**
> - **Supported:** Arch Linux, CachyOS, EndeavourOS, Manjaro, Garuda, Artix, ArcoLinux, Archcraft.
> - **Other Distros (Fedora, Ubuntu, Debian):** Currently in development. Full support for non-Arch distros will be available in future releases.

---

## ✨ Key Features

- ⚙️ **AGS Settings App (`Super + A`):** A custom, blazingly fast, minimal, and clean GTK4 settings manager (`app.py`). Customize bar height, top/bottom layout, accent colors, opacity, blur, wallpapers, and widgets in real-time.
- ⚡ **Dynamic Status Bar (AGS v3 / Astal):** Seamless workspace switching, media player, weather, status indicators, and system tray.
- 🐧 **Auto Distro Logo Detection:** Automatically detects your Linux distribution (Arch, CachyOS, EndeavourOS, Manjaro, etc.) and displays its custom logo.
- 🌍 **Multi-Language Support (11 Languages):** Turkish, English, German, French, Spanish, Italian, Russian, Japanese, Korean, Chinese, Arabic.
- 🌦️ **Instant Weather Autocomplete:** Live city search powered by Open-Meteo with auto-location detection.
- 🖼️ **Hyprpaper Wallpaper Engine:** High-contrast color palette generation based on dominant wallpaper colors.
- 🛡️ **Interactive Welcome Screen (`welcome.py`):** Guided tour and shortcut showcase on first launch.

---
Grit Dotfiles (Beta) view
<img width="1920" height="1080" alt="resim" src="https://github.com/user-attachments/assets/8d664c26-2ddd-4469-ba27-14b26e309dee" />
<img width="1917" height="1080" alt="resim" src="https://github.com/user-attachments/assets/b33690dc-6c9e-4bf6-80ee-a44376950139" />
<img width="1920" height="1080" alt="resim" src="https://github.com/user-attachments/assets/6ae5d4c1-19cc-424d-84fc-b52b939ac6c6" />
<img width="1920" height="1080" alt="resim" src="https://github.com/user-attachments/assets/465df91d-7976-43a0-8796-1a5b37980549" />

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
| `Super + 1..9` | **Workspaces** | Switch to workspace 1-9 |
| `Super + Shift + 1..9` | **Move Window** | Move active window to workspace 1-9 |

---

## 🚀 Installation

### Arch Linux & Derivatives (Recommended)

Open your terminal and run:

```bash
git clone https://github.com/yigitdogu/grit-dotfiles.git ~/.config/grit-dotfiles
cd ~/.config/grit-dotfiles
chmod +x install.sh
./install.sh
```

The installer script automatically installs all required dependencies (`hyprland`, `hyprpaper`, `hyprlock`, `kitty`, `dolphin`, `wofi`, `brightnessctl`, `playerctl`, `noto-fonts`, etc.), refreshes font caches, deploys config files, and launches the Welcome Screen!

---

## 🙏 Credits & Special Thanks

Grit Dotfiles stands on the shoulders of amazing open-source creators and projects. A very special thanks to:

- 👑 **[Stephan Raabe (ML4W - My Linux 4 Work)](https://github.com/mylinuxforwork):** Special thanks to Stephan for inspiring the clean, productive desktop workflow.
- 🎨 **[End4 (dots-hyprland)](https://github.com/end-4/dots-hyprland):** Special thanks for inspiring rich GTK styling and smooth animations.
- 🌌 **[Caelestia Shell](https://github.com/caelestia-dots):** Special thanks for aesthetic layout concepts.
- ⚡ **[Aylur's GTK Shell (AGS v3 / Astal)](https://github.com/Aylur/ags):** The framework powering our bar and widgets.
- 💧 **[Hyprland](https://hyprland.org/):** The ultimate dynamic tiling Wayland compositor.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<p align="center">
  Made with 💖 by <b>Yiğit Doğu</b>
</p>
