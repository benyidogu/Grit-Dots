#!/usr/bin/env bash
set -e

# ═══════════════════════════════════════════════════════════════
#  ✦ GRIT DOTFILES — UNIVERSAL INSTALLER (v1.0.0-beta)
#  Created by Yiğit Doğu
#  https://github.com/yigitdogu/grit-dotfiles
# ═══════════════════════════════════════════════════════════════

RED='\033[1;31m'
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
MAGENTA='\033[0;35m'
BLUE='\033[0;34m'
BOLD='\033[1m'
DIM='\033[2m'
NC='\033[0m'

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LANG_SEL="en"

clear
echo -e "${CYAN}"
cat << 'LOGO'

  ______           _   _     ______            _          
 .' ___  |         (_) / |_  |_   _ `.         / |_        
/ .'   \_| _ .--.  __ `| |-'   | | `. \  .--. `| |-'.--.   
| |   ____[ `/'`\][  | | |     | |  | |/ .'`\ \| | ( (`\]  
\ `.___]  || |     | | | |,   _| |_.' /| \__. || |, `'.'.  
 `._____.'[___]   [___]\__/  |______.'  '.__.' \__/[\__) ) 

LOGO
echo -e "${NC}"
echo -e "${BOLD}${MAGENTA}  ✦ GRIT DOTFILES INSTALLER — v1.0.0-beta${NC}"
echo -e "  ${DIM}Created with ❤️  by Yiğit Doğu${NC}"
echo ""

# ─────────────────────────────────────────────────────────────
# 0. DİL SEÇİMİ / LANGUAGE SELECTION (Default: English)
# ─────────────────────────────────────────────────────────────

echo -e "${YELLOW}═══════════════════════════════════════════════════════${NC}"
echo ""
echo -e "  ${BOLD}Select your language / Dilinizi seçin [Default: 1]:${NC}"
echo ""
echo -e "    ${CYAN}1)${NC} English ${DIM}(Default)${NC}"
echo -e "    ${CYAN}2)${NC} Türkçe"
echo ""
read -t 15 -p "  [1/2] (Auto English in 15s): " LANG_CHOICE || LANG_CHOICE="1"

if [[ "$LANG_CHOICE" == "2" ]]; then
    LANG_SEL="tr"
else
    LANG_SEL="en"
fi

echo ""

# ─────────────────────────────────────────────────────────────
# 1. SUDO UYARISI / SUDO NOTICE
# ─────────────────────────────────────────────────────────────

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${YELLOW}═══════════════════════════════════════════════════════${NC}"
    echo ""
    echo -e "  ${BOLD}${YELLOW}ℹ  SUDO BİLGİLENDİRMESİ${NC}"
    echo ""
    echo -e "  Kurulum sırasında sistem paketlerini ve sürücüleri yüklemek için"
    echo -e "  ${BOLD}sudo parolanız istenecektir.${NC}"
    echo -e "  Lütfen parolanızı girmeye hazır olun."
    echo ""
else
    echo -e "${YELLOW}═══════════════════════════════════════════════════════${NC}"
    echo ""
    echo -e "  ${BOLD}${YELLOW}ℹ  SUDO NOTICE${NC}"
    echo ""
    echo -e "  During installation, your ${BOLD}sudo password will be required${NC}"
    echo -e "  to install essential system packages and drivers."
    echo -e "  Please be ready to enter your password when prompted."
    echo ""
fi

# ─────────────────────────────────────────────────────────────
# 2. UYARI VE ONAY / WARNING & CONSENT
# ─────────────────────────────────────────────────────────────

echo -e "${YELLOW}═══════════════════════════════════════════════════════${NC}"
echo ""

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "  ${RED}${BOLD}⚠  DİKKAT — YAPILANDIRMA DOSYALARI SİLİNECEK  ⚠${NC}"
    echo ""
    echo -e "  Bu kurulum scripti aşağıdaki klasörlerin"
    echo -e "  ${RED}${BOLD}TAMAMEN SİLİNMESİNE${NC} ve sıfırdan oluşturulmasına"
    echo -e "  neden olacaktır:"
    echo ""
    echo -e "    ${YELLOW}~/.config/hypr/${NC}              Hyprland konfigürasyonu"
    echo -e "    ${YELLOW}~/.config/ags/${NC}               AGS bar, panel ve ses OSD"
    echo -e "    ${YELLOW}~/.config/ags-settings/${NC}      Ayarlar uygulaması"
    echo -e "    ${YELLOW}~/.config/fastfetch/${NC}         Fastfetch"
    echo -e "    ${YELLOW}~/.config/kitty/kitty.conf${NC}   Kitty terminal"
    echo -e "    ${YELLOW}~/.zshrc${NC}                     Zsh shell"
    echo ""
    echo -e "  ${DIM}(Eski configleriniz otomatik olarak yedeklenecektir.)${NC}"
    echo ""
    echo -e "  ${RED}Bu işlem geri alınamaz!${NC}"
    echo ""
    echo -e "${YELLOW}═══════════════════════════════════════════════════════${NC}"
    echo ""
    echo -e "  ${BOLD}Y tuşuna basarak tüm sorumluluğun size ait olduğunu${NC}"
    echo -e "  ${BOLD}ve mevcut configlerin silinmesini kabul ettiğinizi${NC}"
    echo -e "  ${BOLD}onaylıyorsunuz.${NC}"
    echo ""
    read -p "  Devam etmek istiyor musunuz? [y/N]: " CONFIRM
else
    echo -e "  ${RED}${BOLD}⚠  WARNING — CONFIGURATION FILES WILL BE REPLACED  ⚠${NC}"
    echo ""
    echo -e "  This installer will ${RED}${BOLD}COMPLETELY DELETE${NC} and recreate"
    echo -e "  the following directories:"
    echo ""
    echo -e "    ${YELLOW}~/.config/hypr/${NC}              Hyprland configuration"
    echo -e "    ${YELLOW}~/.config/ags/${NC}               AGS bar, panels & audio OSD"
    echo -e "    ${YELLOW}~/.config/ags-settings/${NC}      Settings app"
    echo -e "    ${YELLOW}~/.config/fastfetch/${NC}         Fastfetch"
    echo -e "    ${YELLOW}~/.config/kitty/kitty.conf${NC}   Kitty terminal"
    echo -e "    ${YELLOW}~/.zshrc${NC}                     Zsh shell"
    echo ""
    echo -e "  ${DIM}(Your old configs will be automatically backed up.)${NC}"
    echo ""
    echo -e "  ${RED}This action cannot be undone!${NC}"
    echo ""
    echo -e "${YELLOW}═══════════════════════════════════════════════════════${NC}"
    echo ""
    echo -e "  ${BOLD}By pressing Y, you acknowledge that all responsibility${NC}"
    echo -e "  ${BOLD}is yours and you accept the deletion of existing configs.${NC}"
    echo ""
    read -p "  Do you want to continue? [y/N]: " CONFIRM
fi

if [[ ! "$CONFIRM" =~ ^[yY]$ ]]; then
    echo ""
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "  ${CYAN}Kurulum iptal edildi. Hiçbir değişiklik yapılmadı.${NC}"
    else
        echo -e "  ${CYAN}Installation cancelled. No changes were made.${NC}"
    fi
    echo ""
    exit 0
fi

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${GREEN}✓ Onay alındı. Kurulum başlıyor...${NC}"
else
    echo -e "${GREEN}✓ Confirmed. Starting installation...${NC}"
fi
echo ""

# ─────────────────────────────────────────────────────────────
# 3. SİSTEM ALGILAMA & DEPO GÜNCELLEMESİ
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
    echo -e "${GREEN}✓ İşletim Sistemi:${NC} $OS_NAME ($OS_ID)"
else
    echo -e "${GREEN}✓ Detected System:${NC} $OS_NAME ($OS_ID)"
fi
echo ""

# ─────────────────────────────────────────────────────────────
# 4. YAY OTOMATİK KURULUMU (AUR HELPER CHECK & AUTO-INSTALL)
# ─────────────────────────────────────────────────────────────

if command -v pacman &>/dev/null; then
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${YELLOW}➜ [1/8] Paket veritabanları güncelleniyor (pacman -Sy)...${NC}"
    else
        echo -e "${YELLOW}➜ [1/8] Synchronizing package databases (pacman -Sy)...${NC}"
    fi
    sudo pacman -Sy --needed --noconfirm base-devel git

    # Check for yay or paru
    if ! command -v yay &>/dev/null && ! command -v paru &>/dev/null; then
        if [[ "$LANG_SEL" == "tr" ]]; then
            echo -e "${YELLOW}➜ [2/8] AUR Helper (yay) bulunamadı. Otomatik kuruluyor...${NC}"
        else
            echo -e "${YELLOW}➜ [2/8] AUR Helper (yay) not found. Installing automatically...${NC}"
        fi
        
        TMP_DIR="$(mktemp -d)"
        git clone https://aur.archlinux.org/yay-bin.git "$TMP_DIR/yay-bin"
        (cd "$TMP_DIR/yay-bin" && makepkg -si --noconfirm)
        rm -rf "$TMP_DIR"
        echo -e "${GREEN}✓ yay başarıyla kuruldu.${NC}"
    else
        echo -e "${GREEN}✓ AUR Helper mevcut.${NC}"
    fi

    # ─────────────────────────────────────────────────────────
    # 5. RESMİ DEPO PAKETLERİ
    # ─────────────────────────────────────────────────────────
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${YELLOW}➜ [3/8] Resmi Arch Linux paketleri kuruluyor...${NC}"
    else
        echo -e "${YELLOW}➜ [3/8] Installing official Arch Linux packages...${NC}"
    fi

    sudo pacman -S --needed --noconfirm \
        hyprland hyprpaper hyprlock \
        xdg-desktop-portal xdg-desktop-portal-hyprland xdg-desktop-portal-gtk \
        xdg-utils polkit-kde-agent qt5-wayland qt6-wayland \
        pipewire pipewire-audio pipewire-pulse pipewire-alsa wireplumber pavucontrol \
        kitty dolphin wofi brightnessctl playerctl grim slurp wl-clipboard \
        networkmanager upower bluez bluez-utils curl git jq unzip psmisc \
        zsh fastfetch zsh-autosuggestions zsh-syntax-highlighting \
        python python-gobject python-pillow \
        gjs gtk4 gtk4-layer-shell gobject-introspection \
        noto-fonts noto-fonts-cjk noto-fonts-emoji \
        ttf-nerd-fonts-symbols-mono ttf-jetbrains-mono-nerd

    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${GREEN}✓ Resmi depo paketleri kuruldu.${NC}"
    else
        echo -e "${GREEN}✓ Official packages installed.${NC}"
    fi

    # Servisleri aktifleştir
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${YELLOW}➜ [4/8] Sistem servisleri aktifleştiriliyor...${NC}"
    else
        echo -e "${YELLOW}➜ [4/8] Enabling system services...${NC}"
    fi
    sudo systemctl enable --now NetworkManager 2>/dev/null || true
    sudo systemctl enable --now bluetooth 2>/dev/null || true

    # AUR paketleri
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${YELLOW}➜ [5/8] AUR paketleri kuruluyor (AGS v3 & Astal)...${NC}"
    else
        echo -e "${YELLOW}➜ [5/8] Installing AUR packages (AGS v3 & Astal)...${NC}"
    fi
    if command -v yay &>/dev/null; then
        yay -S --needed --noconfirm aylurs-gtk-shell-git libastal-meta
    elif command -v paru &>/dev/null; then
        paru -S --needed --noconfirm aylurs-gtk-shell-git libastal-meta
    fi
else
    if [[ "$LANG_SEL" == "tr" ]]; then
        echo -e "${RED}⚠ Arch Linux tabanlı olmayan sistem tespit edildi ($OS_NAME).${NC}"
        echo -e "  Grit Dotfiles şu an yalnızca Arch Linux ve türevlerini desteklemektedir."
    else
        echo -e "${RED}⚠ Non-Arch based system detected ($OS_NAME).${NC}"
        echo -e "  Grit Dotfiles currently only supports Arch Linux and its derivatives."
    fi
    exit 1
fi

# ─────────────────────────────────────────────────────────────
# 6. FONT ÖNBELLEĞI
# ─────────────────────────────────────────────────────────────

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${YELLOW}➜ [6/8] Font önbelleği yenileniyor...${NC}"
else
    echo -e "${YELLOW}➜ [6/8] Refreshing font cache...${NC}"
fi
fc-cache -f

# ─────────────────────────────────────────────────────────────
# 7. YEDEKLE & KOPYALA
# ─────────────────────────────────────────────────────────────

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${YELLOW}➜ [7/8] Eski configler yedekleniyor ve yenileri yerleştiriliyor...${NC}"
else
    echo -e "${YELLOW}➜ [7/8] Backing up old configs and deploying new ones...${NC}"
fi

BACKUP_DIR="$HOME/.config/grit-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

for dir in ags ags-settings hypr fastfetch; do
    [ -d "$HOME/.config/$dir" ] && cp -r "$HOME/.config/$dir" "$BACKUP_DIR/$dir" 2>/dev/null || true
done
[ -f "$HOME/.zshrc" ] && cp "$HOME/.zshrc" "$BACKUP_DIR/.zshrc" 2>/dev/null || true
[ -f "$HOME/.config/kitty/kitty.conf" ] && cp "$HOME/.config/kitty/kitty.conf" "$BACKUP_DIR/kitty.conf" 2>/dev/null || true

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "  ${CYAN}Yedekleme konumu:${NC} $BACKUP_DIR"
else
    echo -e "  ${CYAN}Backup location:${NC} $BACKUP_DIR"
fi

# Sil ve yeniden oluştur
rm -rf ~/.config/ags ~/.config/ags-settings ~/.config/hypr ~/.config/fastfetch
mkdir -p ~/.config/ags ~/.config/ags-settings ~/.config/hypr/config ~/.config/hypr/scripts ~/.config/fastfetch ~/.config/kitty

# Dosyaları kopyala
cp -r "$SCRIPT_DIR/config/ags/"* ~/.config/ags/
cp -r "$SCRIPT_DIR/config/ags-settings/"* ~/.config/ags-settings/
cp -r "$SCRIPT_DIR/config/hypr/"* ~/.config/hypr/
cp -r "$SCRIPT_DIR/config/fastfetch/"* ~/.config/fastfetch/
cp "$SCRIPT_DIR/config/kitty/kitty.conf" ~/.config/kitty/kitty.conf
cp "$SCRIPT_DIR/.zshrc" ~/.zshrc

# İzinleri ayarla
chmod +x ~/.config/ags-settings/*.py 2>/dev/null || true
chmod +x ~/.config/hypr/scripts/*.sh 2>/dev/null || true

# ─────────────────────────────────────────────────────────────
# 8. ZSH & SETTINGS.JSON & HYPRLAND RELOAD
# ─────────────────────────────────────────────────────────────

echo ""
if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${YELLOW}➜ [8/8] Zsh varsayılan kabuk yapılıyor ve sistem yükleniyor...${NC}"
else
    echo -e "${YELLOW}➜ [8/8] Setting Zsh as default shell and finishing...${NC}"
fi

if command -v zsh &>/dev/null; then
    ZSH_PATH="$(which zsh)"
    if [ "$SHELL" != "$ZSH_PATH" ]; then
        chsh -s "$ZSH_PATH" "$USER" 2>/dev/null || true
    fi
fi

# settings.json
if [ ! -f ~/.config/ags/settings.json ]; then
    cat << 'JSON' > ~/.config/ags/settings.json
{
  "theme": "dark",
  "opacity": 0.9,
  "accent": "#79d8bb",
  "height": 38,
  "layout": "top",
  "smooth": true,
  "autohide": false,
  "language": "LANG_PLACEHOLDER",
  "city": "auto"
}
JSON
    sed -i "s/LANG_PLACEHOLDER/$LANG_SEL/" ~/.config/ags/settings.json
fi

if command -v hyprctl &>/dev/null; then
    hyprctl reload 2>/dev/null || true
fi

# ─────────────────────────────────────────────────────────────
# TAMAMLANDI / COMPLETED
# ─────────────────────────────────────────────────────────────

echo ""
echo -e "${MAGENTA}╔══════════════════════════════════════════════════════════╗${NC}"
echo -e "${MAGENTA}║                                                          ║${NC}"

if [[ "$LANG_SEL" == "tr" ]]; then
    echo -e "${MAGENTA}║   ${GREEN}${BOLD}✦ GRIT DOTFILES BAŞARIYLA KURULDU! ✦${NC}${MAGENTA}                  ║${NC}"
    echo -e "${MAGENTA}║                                                          ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + A${NC}      →  Ayarlar & Kontrol Merkezi${MAGENTA}            ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + Enter${NC}  →  Kitty Terminal (Zsh + Fastfetch)${MAGENTA}     ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + Space${NC}  →  Wofi Uygulama Menüsü${MAGENTA}                ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + E${NC}      →  Dolphin Dosya Yöneticisi${MAGENTA}            ║${NC}"
    echo -e "${MAGENTA}║                                                          ║${NC}"
    echo -e "${MAGENTA}║   ${DIM}Eski configleriniz: $BACKUP_DIR${NC}${MAGENTA}  ║${NC}"
else
    echo -e "${MAGENTA}║   ${GREEN}${BOLD}✦ GRIT DOTFILES INSTALLED SUCCESSFULLY! ✦${NC}${MAGENTA}              ║${NC}"
    echo -e "${MAGENTA}║                                                          ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + A${NC}      →  Settings & Control Center${MAGENTA}            ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + Enter${NC}  →  Kitty Terminal (Zsh + Fastfetch)${MAGENTA}     ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + Space${NC}  →  Wofi App Launcher${MAGENTA}                    ║${NC}"
    echo -e "${MAGENTA}║   ${CYAN}Super + E${NC}      →  Dolphin File Manager${MAGENTA}                ║${NC}"
    echo -e "${MAGENTA}║                                                          ║${NC}"
    echo -e "${MAGENTA}║   ${DIM}Old configs backed up to: $BACKUP_DIR${NC}${MAGENTA}  ║${NC}"
fi

echo -e "${MAGENTA}║                                                          ║${NC}"
echo -e "${MAGENTA}╚══════════════════════════════════════════════════════════╝${NC}"
echo ""

# Hoş Geldin Ekranı
if [ -f ~/.config/ags-settings/welcome.py ]; then
    python3 ~/.config/ags-settings/welcome.py &
fi
