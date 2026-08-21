#!/usr/bin/env bash
set -e

# ═══════════════════════════════════════════════════════════════
#  ✦ GRIT DOTFILES — UNIVERSAL INSTALLATION WIZARD (v1.0.0-beta)
#  Created by Yiğit Doğu
#  https://github.com/yigitdogu/grit-dotfiles
# ═══════════════════════════════════════════════════════════════

# Vibrant Rainbow & Modern Terminal Colors
C_RED='\033[1;31m'
C_GREEN='\033[1;32m'
C_YELLOW='\033[1;33m'
C_BLUE='\033[1;34m'
C_MAGENTA='\033[1;35m'
C_CYAN='\033[1;36m'
C_WHITE='\033[1;37m'
C_ORANGE='\033[38;5;208m'
C_PURPLE='\033[38;5;141m'
C_TEAL='\033[38;5;43m'
BOLD='\033[1m'
DIM='\033[2m'
NC='\033[0m'

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LANG_SEL="en"

clear
echo ""
echo -e "${C_CYAN}  ██████╗ ██████╗ ██╗████████╗    ██████╗  ██████╗ ████████╗███████╗${NC}"
echo -e "${C_TEAL} ██╔════╝ ██╔══██╗██║╚══██╔══╝    ██╔══██╗██╔═══██╗╚══██╔══╝██╔════╝${NC}"
echo -e "${C_GREEN} ██║  ███╗██████╔╝██║   ██║       ██║  ██║██║   ██║   ██║   ███████╗${NC}"
echo -e "${C_YELLOW} ██║   ██║██╔══██╗██║   ██║       ██║  ██║██║   ██║   ██║   ╚════██║${NC}"
echo -e "${C_MAGENTA} ╚██████╔╝██║  ██║██║   ██║       ██████╔╝╚██████╔╝   ██║   ███████║${NC}"
echo -e "${C_PURPLE}  ╚═════╝ ╚═╝  ╚═╝╚═╝   ╚═╝       ╚═════╝  ╚═════╝    ╚═╝   ╚══════╝${NC}"
echo ""
echo -e " ${BOLD}${C_WHITE}✦ WELCOME TO GRIT DOTFILES INSTALLATION WIZARD ✦${NC}"
echo -e " ${DIM}Created with ❤️  by Yiğit Doğu • Architecture: Arch Linux & Hyprland${NC}"
echo ""

# ─────────────────────────────────────────────────────────────
# 0. DİL SEÇİMİ / LANGUAGE SELECTION (Default: English)
# ─────────────────────────────────────────────────────────────

echo -e "${C_CYAN}═══════════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "  ${BOLD}Select your language / Dilinizi seçin [Default: 1]:${NC}"
echo ""
echo -e "    ${C_CYAN}1)${NC} ${BOLD}English${NC} ${DIM}(Default)${NC}"
echo -e "    ${C_CYAN}2)${NC} ${BOLD}Türkçe${NC}"
echo ""
read -t 15 -p "  Selection [1/2] (Auto English in 15s): " LANG_CHOICE || LANG_CHOICE="1"

if [[ "$LANG_CHOICE" == "2" ]]; then
    LANG_SEL="tr"
else
    LANG_SEL="en"
fi

echo ""

# ─────────────────────────────────────────────────────────────
# 1. SUDO UYARISI / SUDO NOTICE
# ─────────────────────────────────────────────────────────────

echo -e "${C_CYAN}═══════════════════════════════════════════════════════════════${NC}"
echo ""

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "  ${C_YELLOW}${BOLD}ℹ  SUDO PAROLASI BİLGİLENDİRMESİ${NC}"
    echo ""
    echo -e "  Kurulum sırasında sistem paketlerini, uygulamaları ve servisleri"
    echo -e "  yüklemek için ${BOLD}${C_WHITE}sudo parolanız${NC} istenecektir."
    echo -e "  Lütfen parolanızı girmeye hazır olun."
else
    echo -e "  ${C_YELLOW}${BOLD}ℹ  SUDO PASSWORD NOTICE${NC}"
    echo ""
    echo -e "  During installation, your ${BOLD}${C_WHITE}sudo password${NC} will be requested"
    echo -e "  to install essential system packages, apps (Dolphin, Firefox, VS Code), and services."
    echo -e "  Please be ready to enter your password when prompted."
fi
echo ""

# ─────────────────────────────────────────────────────────────
# 2. UYARI VE ONAY / WARNING & CONSENT
# ─────────────────────────────────────────────────────────────

echo -e "${C_CYAN}═══════════════════════════════════════════════════════════════${NC}"
echo ""

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "  ${C_RED}${BOLD}⚠  DİKKAT — MEVCUT YAPILANDIRMALAR YEDEKLENECEK VE DEĞİŞTİRİLECEK  ⚠${NC}"
    echo ""
    echo -e "  Bu kurulum sihirbazı aşağıdaki yapılandırma klasörlerini"
    echo -e "  ${C_YELLOW}otomatik olarak yedekleyecek${NC} ve yeni Grit konfigürasyonlarını yerleştirecektir:"
    echo ""
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/hypr/${NC}              Hyprland masaüstü yapılandırması"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/ags/${NC}               AGS Status Bar, Ses OSD & Paneller"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/ags-settings/${NC}      Grit Ayarlar & Hoş Geldin Uygulaması"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/fastfetch/${NC}         Fastfetch Grit ASCII Bilgi Ekranı"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/kitty/kitty.conf${NC}   Kitty Terminal Teması"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/wofi/${NC}              Wofi Koyu Arayüz Menüsü"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/kdeglobals${NC}         Dolphin Koyu Tema Yapılandırması"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.zshrc${NC}                     Zsh Kabuk Yapılandırması"
    echo ""
    echo -e "  ${DIM}(Mevcut tüm eski dosyalarınız ~/.config/grit-backup-<TARIH>/ içerisine kopyalanır.)${NC}"
    echo ""
    echo -e "${C_CYAN}═══════════════════════════════════════════════════════════════${NC}"
    echo ""
    echo -e "  ${BOLD}Y tuşuna basarak kurulumu başlatmayı onaylayın.${NC}"
    echo ""
    read -p "  Kuruluma devam etmek istiyor musunuz? [y/N]: " CONFIRM
else
    echo -e "  ${C_RED}${BOLD}⚠  WARNING — EXISTING CONFIGURATIONS WILL BE BACKED UP & REPLACED  ⚠${NC}"
    echo ""
    echo -e "  This wizard will ${C_YELLOW}automatically backup${NC} and deploy"
    echo -e "  the full Grit Dotfiles environment:"
    echo ""
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/hypr/${NC}              Hyprland window manager configuration"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/ags/${NC}               AGS Status Bar, Volume OSD & Control Center"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/ags-settings/${NC}      Grit Settings & Welcome App"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/fastfetch/${NC}         Fastfetch Grit ASCII System Info"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/kitty/kitty.conf${NC}   Kitty Terminal configuration"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/wofi/${NC}              Wofi Dark Theme Menu"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.config/kdeglobals${NC}         Dolphin Dark Theme configuration"
    echo -e "    ${C_TEAL}•${NC} ${C_WHITE}~/.zshrc${NC}                     Zsh Shell configuration"
    echo ""
    echo -e "  ${DIM}(All your previous configs will be safely backed up to ~/.config/grit-backup-<TIMESTAMP>/)${NC}"
    echo ""
    echo -e "${C_CYAN}═══════════════════════════════════════════════════════════════${NC}"
    echo ""
    echo -e "  ${BOLD}By pressing Y, you acknowledge and agree to start the installation.${NC}"
    echo ""
    read -p "  Do you wish to proceed? [y/N]: " CONFIRM
fi

if [[ ! "$CONFIRM" =~ ^[yY]$ ]]; then
    echo ""
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "  ${C_CYAN}Kurulum iptal edildi. Sistemde hiçbir değişiklik yapılmadı.${NC}"
    else
        echo -e "  ${C_CYAN}Installation cancelled. No changes were made to your system.${NC}"
    fi
    echo ""
    exit 0
fi

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${C_GREEN}✓ Onay alındı. Grit Dots kurulumu başlıyor...${NC}"
else
    echo -e "${C_GREEN}✓ Confirmed. Starting Grit Dots installation...${NC}"
fi
echo ""

# ─────────────────────────────────────────────────────────────
# 3. SİSTEM ALGILAMA / OS DETECTION
# ─────────────────────────────────────────────────────────────

if [ -f /etc/os-release ]; then
    . /etc/os-release
    OS_NAME=$NAME
    OS_ID=$ID
else
    OS_NAME="Linux"
    OS_ID="linux"
fi

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e " ${C_GREEN}✓ İşletim Sistemi:${NC} $OS_NAME ($OS_ID)"
else
    echo -e " ${C_GREEN}✓ Detected Operating System:${NC} $OS_NAME ($OS_ID)"
fi
echo ""

# ─────────────────────────────────────────────────────────────
# 4. YAY OTOMATİK KURULUMU (AUR HELPER CHECK & AUTO-INSTALL)
# ─────────────────────────────────────────────────────────────

if command -v pacman &>/dev/null; then
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${C_YELLOW}➜ [1/8] Paket depoları güncelleniyor (pacman -Sy)...${NC}"
    else
        echo -e "${C_YELLOW}➜ [1/8] Synchronizing package repositories (pacman -Sy)...${NC}"
    fi
    sudo pacman -Sy --needed --noconfirm base-devel git

    # Check for yay or paru
    if ! command -v yay &>/dev/null && ! command -v paru &>/dev/null; then
        if [[ "$LANG_SEL" == "tr" ]]; then
            echo -e "${C_YELLOW}➜ [2/8] AUR Yardımcısı (yay) bulunamadı. Otomatik derlenip kuruluyor...${NC}"
        else
            echo -e "${C_YELLOW}➜ [2/8] AUR Helper (yay) not found. Building and installing automatically...${NC}"
        fi
        
        TMP_DIR="$(mktemp -d)"
        git clone https://aur.archlinux.org/yay-bin.git "$TMP_DIR/yay-bin"
        (cd "$TMP_DIR/yay-bin" && makepkg -si --noconfirm)
        rm -rf "$TMP_DIR"
        echo -e " ${C_GREEN}✓ yay başarıyla kuruldu.${NC}"
    else
        if [[ "$LANG_SEL" == "tr" ]]; then
            echo -e " ${C_GREEN}✓ AUR Yardımcısı mevcut.${NC}"
        else
            echo -e " ${C_GREEN}✓ AUR Helper detected.${NC}"
        fi
    fi

    # ─────────────────────────────────────────────────────────
    # 5. RESMİ ARCH LINUX PAKETLERİ (Dolphin, Firefox, VS Code vb.)
    # ─────────────────────────────────────────────────────────
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${C_YELLOW}➜ [3/8] Temel sistem paketleri ve uygulamalar kuruluyor (Dolphin, Firefox)...${NC}"
    else
        echo -e "${C_YELLOW}➜ [3/8] Installing core system packages & apps (Dolphin, Firefox)...${NC}"
    fi

    sudo pacman -S --needed --noconfirm \
        hyprland hyprpaper hyprlock \
        xdg-desktop-portal xdg-desktop-portal-hyprland xdg-desktop-portal-gtk \
        xdg-utils polkit-kde-agent qt5-wayland qt6-wayland qt5ct qt6ct breeze-icons \
        pipewire pipewire-audio pipewire-pulse pipewire-alsa wireplumber pavucontrol playerctl \
        bluez bluez-utils blueman networkmanager upower \
        kitty dolphin firefox wofi brightnessctl grim slurp wl-clipboard \
        zsh fastfetch zsh-autosuggestions zsh-syntax-highlighting \
        python python-gobject python-pillow \
        gjs gtk4 gtk4-layer-shell gobject-introspection \
        curl git jq unzip psmisc \
        noto-fonts noto-fonts-cjk noto-fonts-emoji \
        ttf-nerd-fonts-symbols-mono ttf-jetbrains-mono-nerd

    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e " ${C_GREEN}✓ Resmi depo paketleri eksiksiz kuruldu.${NC}"
    else
        echo -e " ${C_GREEN}✓ Official repository packages installed.${NC}"
    fi

    # Servisleri kalıcı olarak aktifleştir
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${C_YELLOW}➜ [4/8] Sistem servisleri aktifleştiriliyor (Bluetooth & Ağ)...${NC}"
    else
        echo -e "${C_YELLOW}➜ [4/8] Enabling system services (Bluetooth & Network)...${NC}"
    fi
    sudo systemctl enable --now NetworkManager 2>/dev/null || true
    sudo systemctl enable --now bluetooth 2>/dev/null || true
    echo -e " ${C_GREEN}✓ NetworkManager ve Bluetooth servisleri aktif edildi.${NC}"

    # AUR paketleri (AGS v3, Astal & Visual Studio Code)
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${C_YELLOW}➜ [5/8] AUR paketleri kuruluyor (AGS v3, Astal Shell & VS Code)...${NC}"
    else
        echo -e "${C_YELLOW}➜ [5/8] Installing AUR packages (AGS v3, Astal Shell & VS Code)...${NC}"
    fi
    if command -v yay &>/dev/null; then
        yay -S --needed --noconfirm aylurs-gtk-shell-git libastal-meta visual-studio-code-bin 2>/dev/null || yay -S --needed --noconfirm aylurs-gtk-shell-git libastal-meta code
    elif command -v paru &>/dev/null; then
        paru -S --needed --noconfirm aylurs-gtk-shell-git libastal-meta visual-studio-code-bin 2>/dev/null || paru -S --needed --noconfirm aylurs-gtk-shell-git libastal-meta code
    fi
    echo -e " ${C_GREEN}✓ AGS v3, Astal ve VS Code hazır.${NC}"
else
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${C_RED}⚠ Arch Linux tabanlı olmayan sistem tespit edildi ($OS_NAME).${NC}"
        echo -e "  Grit Dotfiles şu anda yalnızca Arch Linux ve türevlerini desteklemektedir."
    else
        echo -e "${C_RED}⚠ Non-Arch based distribution detected ($OS_NAME).${NC}"
        echo -e "  Grit Dotfiles currently only supports Arch Linux and its derivatives."
    fi
    exit 1
fi

# ─────────────────────────────────────────────────────────────
# 6. FONT ÖNBELLEĞİ
# ─────────────────────────────────────────────────────────────

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${C_YELLOW}➜ [6/8] Font önbelleği güncelleniyor (Nerd Fonts)...${NC}"
else
    echo -e "${C_YELLOW}➜ [6/8] Refreshing font cache (Nerd Fonts)...${NC}"
fi
fc-cache -f
echo -e " ${C_GREEN}✓ Font önbelleği yenilendi.${NC}"

# ─────────────────────────────────────────────────────────────
# 7. YEDEKLEME & YENİ KONFİGLERİ DAĞITMA (Dolphin Koyu Tema Dahil)
# ─────────────────────────────────────────────────────────────

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${C_YELLOW}➜ [7/8] Eski yapılandırmalar yedekleniyor ve yenileri yerleştiriliyor...${NC}"
else
    echo -e "${C_YELLOW}➜ [7/8] Backing up old configs and deploying new configurations...${NC}"
fi

BACKUP_DIR="$HOME/.config/grit-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

for dir in ags ags-settings hypr fastfetch kitty wofi gtk-3.0 gtk-4.0; do
    [ -d "$HOME/.config/$dir" ] && cp -r "$HOME/.config/$dir" "$BACKUP_DIR/$dir" 2>/dev/null || true
done
[ -f "$HOME/.config/kdeglobals" ] && cp "$HOME/.config/kdeglobals" "$BACKUP_DIR/kdeglobals" 2>/dev/null || true
[ -f "$HOME/.zshrc" ] && cp "$HOME/.zshrc" "$BACKUP_DIR/.zshrc" 2>/dev/null || true

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "  ${C_CYAN}Yedekleme dizini:${NC} $BACKUP_DIR"
else
    echo -e "  ${C_CYAN}Backup directory:${NC} $BACKUP_DIR"
fi

# Temizle ve yeniden oluştur
rm -rf ~/.config/ags ~/.config/ags-settings ~/.config/hypr ~/.config/fastfetch ~/.config/wofi
mkdir -p ~/.config/ags ~/.config/ags-settings ~/.config/hypr/config ~/.config/hypr/scripts ~/.config/fastfetch ~/.config/kitty ~/.config/wofi ~/.config/gtk-3.0 ~/.config/gtk-4.0

# Konfigürasyonları kopyala
cp -r "$SCRIPT_DIR/config/ags/"* ~/.config/ags/
cp -r "$SCRIPT_DIR/config/ags-settings/"* ~/.config/ags-settings/
cp -r "$SCRIPT_DIR/config/hypr/"* ~/.config/hypr/
cp -r "$SCRIPT_DIR/config/fastfetch/"* ~/.config/fastfetch/
cp -r "$SCRIPT_DIR/config/kitty/"* ~/.config/kitty/
cp -r "$SCRIPT_DIR/config/wofi/"* ~/.config/wofi/
[ -f "$SCRIPT_DIR/config/kdeglobals" ] && cp "$SCRIPT_DIR/config/kdeglobals" ~/.config/kdeglobals
[ -d "$SCRIPT_DIR/config/gtk-3.0" ] && cp -r "$SCRIPT_DIR/config/gtk-3.0/"* ~/.config/gtk-3.0/
[ -d "$SCRIPT_DIR/config/gtk-4.0" ] && cp -r "$SCRIPT_DIR/config/gtk-4.0/"* ~/.config/gtk-4.0/
cp "$SCRIPT_DIR/.zshrc" ~/.zshrc

# Dolphin / Qt / GTK koyu tema ayarlarını uygula
gsettings set org.gnome.desktop.interface color-scheme 'prefer-dark' 2>/dev/null || true
gsettings set org.gnome.desktop.interface gtk-theme 'Adwaita-dark' 2>/dev/null || true
gsettings set org.gnome.desktop.interface icon-theme 'breeze-dark' 2>/dev/null || true

# İzinleri ayarla
chmod +x ~/.config/ags-settings/*.py 2>/dev/null || true
chmod +x ~/.config/ags-settings/*.sh 2>/dev/null || true
chmod +x ~/.config/hypr/scripts/*.sh 2>/dev/null || true

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e " ${C_GREEN}✓ Tüm konfigürasyon dosyaları ve Dolphin koyu teması başarıyla yerleştirildi.${NC}"
else
    echo -e " ${C_GREEN}✓ All configurations and Dolphin dark theme successfully deployed.${NC}"
fi

# ─────────────────────────────────────────────────────────────
# 8. ZSH KABUK & SETTINGS.JSON
# ─────────────────────────────────────────────────────────────

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${C_YELLOW}➜ [8/8] Zsh varsayılan kabuk yapılıyor ve ortam tamamlanıyor...${NC}"
else
    echo -e "${C_YELLOW}➜ [8/8] Setting Zsh as default shell and finalizing environment...${NC}"
fi

if command -v zsh &>/dev/null; then
    ZSH_PATH="$(which zsh)"
    if [ "$SHELL" != "$ZSH_PATH" ]; then
        chsh -s "$ZSH_PATH" "$USER" 2>/dev/null || true
    fi
fi

# settings.json oluştur / güncelle
cat << JSON > ~/.config/ags/settings.json
{
  "theme": "dark",
  "opacity": 0.9,
  "accent": "#79d8bb",
  "height": 38,
  "layout": "top",
  "smooth": true,
  "autohide": false,
  "language": "$LANG_SEL",
  "city": "auto",
  "wallpaper": "",
  "logo": "arch",
  "modules": {
    "workspaces": true,
    "music": true,
    "clock": true,
    "system": true,
    "screenshot": true,
    "settings": true
  }
}
JSON

if command -v hyprctl &>/dev/null; then
    hyprctl reload 2>/dev/null || true
fi

# ─────────────────────────────────────────────────────────────
# TAMAMLANDI / COMPLETED
# ─────────────────────────────────────────────────────────────

echo ""
echo -e "${C_MAGENTA}╔═══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${C_MAGENTA}║                                                               ║${NC}"

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${C_MAGENTA}║   ${C_GREEN}${BOLD}✦ GRIT DOTFILES BAŞARIYLA KURULDU! ✦${NC}${C_MAGENTA}                       ║${NC}"
    echo -e "${C_MAGENTA}║                                                               ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + A${NC}          →  Grit Ayarlar & Kontrol Merkezi${C_MAGENTA}        ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Enter${NC}      →  Kitty Terminal (Zsh + Fastfetch)${C_MAGENTA}      ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Space${NC}      →  Wofi Uygulama Menüsü${C_MAGENTA}                 ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + E${NC}          →  Dolphin Koyu Dosya Yöneticisi${C_MAGENTA}        ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Shift + S${NC}  →  Pencereyi Gizli Masaüstüne Taşı${C_MAGENTA}      ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Alt + S${NC}    →  Gizli Masaüstünü Aç / Kapat${C_MAGENTA}          ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + L${NC}          →  Ekranı Kilitle (Hyprlock)${C_MAGENTA}            ║${NC}"
    echo -e "${C_MAGENTA}║                                                               ║${NC}"
    echo -e "${C_MAGENTA}║   ${DIM}Eski yapılandırmalarınız: $BACKUP_DIR${NC}${C_MAGENTA}       ║${NC}"
else
    echo -e "${C_MAGENTA}║   ${C_GREEN}${BOLD}✦ GRIT DOTFILES INSTALLED SUCCESSFULLY! ✦${NC}${C_MAGENTA}                   ║${NC}"
    echo -e "${C_MAGENTA}║                                                               ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + A${NC}          →  Grit Settings & Control Center${C_MAGENTA}        ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Enter${NC}      →  Kitty Terminal (Zsh + Fastfetch)${C_MAGENTA}      ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Space${NC}      →  Wofi Application Launcher${C_MAGENTA}            ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + E${NC}          →  Dolphin Dark File Manager${C_MAGENTA}            ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Shift + S${NC}  →  Move Window to/from Secret Workspace${C_MAGENTA} ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + Alt + S${NC}    →  Toggle Secret Workspace View${C_MAGENTA}         ║${NC}"
    echo -e "${C_MAGENTA}║   ${C_CYAN}Super + L${NC}          →  Lock Screen (Hyprlock)${C_MAGENTA}               ║${NC}"
    echo -e "${C_MAGENTA}║                                                               ║${NC}"
    echo -e "${C_MAGENTA}║   ${DIM}Old configs backed up to: $BACKUP_DIR${NC}${C_MAGENTA}       ║${NC}"
fi

echo -e "${C_MAGENTA}║                                                               ║${NC}"
echo -e "${C_MAGENTA}╚═══════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Hoş Geldin Sihirbazını Başlat
if [ -f ~/.config/ags-settings/welcome.py ]; then
    python3 ~/.config/ags-settings/welcome.py &
fi
