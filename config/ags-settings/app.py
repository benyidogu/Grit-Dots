#!/usr/bin/env python3
import configparser
import gi
import os
import re
import shlex
import subprocess
import tempfile
from pathlib import Path
import json

gi.require_version("Gtk", "4.0")
gi.require_version("GdkPixbuf", "2.0")
from gi.repository import Gtk, Gdk, GdkPixbuf, GLib, Gio

CONTRACT = Path.home() / ".config" / "ags" / "settings.json"
KEYBINDS = Path.home() / ".config" / "hypr" / "config" / "keybinds.lua"
KEYBINDS_BACKUP = KEYBINDS.with_suffix(KEYBINDS.suffix + ".bak")

APP_BINDING_VARS = {
    "browser": "ags_browser",
    "music_app": "ags_music_app",
    "terminal_app": "terminal",
    "code_app": "ags_code_app",
}

BAR_PRESETS = {
    0: {"id": "midnight", "name": "Midnight Teal", "bg": "#0e1216", "fg": "#e8edf2", "muted": "#88939f", "accent": "#79d8bb", "hover": "#222930"},
    1: {"id": "aurora", "name": "Aurora", "bg": "#10161a", "fg": "#eef4ee", "muted": "#8fa39a", "accent": "#c6a0f6", "hover": "#232b31"},
    2: {"id": "mono", "name": "Mono", "bg": "#141414", "fg": "#eeeeee", "muted": "#7a7a7a", "accent": "#eeeeee", "hover": "#2a2a2a"},
}

DISTRO_LOGOS = {
    # --- Popüler Dağıtımlar ---
    "arch": ("Arch Linux", "\uf303"),
    "cachyos": ("CachyOS", "\uf385"),
    "endeavour": ("EndeavourOS", "\uf322"),
    "garuda": ("Garuda Linux", "\uf337"),
    "artix": ("Artix Linux", "\uf31f"),
    "arcolinux": ("ArcoLinux", "\uf346"),
    "archcraft": ("Archcraft", "\uf345"),
    "archlabs": ("ArchLabs", "\uf31e"),
    "crystal": ("Crystal Linux", "\uf348"),
    "xerolinux": ("XeroLinux", "\uf34a"),
    "biglinux": ("BigLinux", "\uf347"),
    "manjaro": ("Manjaro", "\uf312"),
    "fedora": ("Fedora", "\uf30a"),
    "nobara": ("Nobara Linux", "\uf380"),
    "ubuntu": ("Ubuntu", "\uf31b"),
    "kubuntu": ("Kubuntu", "\uf333"),
    "budgie": ("Ubuntu Budgie", "\uf320"),
    "debian": ("Debian", "\uf306"),
    "linuxmint": ("Linux Mint", "\uf30e"),
    "popos": ("Pop!_OS", "\uf32a"),
    "zorin": ("Zorin OS", "\uf32f"),
    "elementary": ("elementary OS", "\uf309"),
    "deepin": ("Deepin", "\uf321"),
    "mxlinux": ("MX Linux", "\uf33f"),
    "devuan": ("Devuan", "\uf307"),
    "nixos": ("NixOS", "\uf313"),
    "gentoo": ("Gentoo", "\uf30d"),
    "opensuse": ("openSUSE", "\uf314"),
    "void": ("Void Linux", "\uf32e"),
    "alpine": ("Alpine Linux", "\uf300"),
    "solus": ("Solus", "\uf32d"),
    "slackware": ("Slackware", "\uf318"),
    "puppy": ("Puppy Linux", "\uf341"),
    "mageia": ("Mageia", "\uf310"),
    "guix": ("GNU Guix", "\uf325"),
    # --- Kurumsal / Sunucu ---
    "redhat": ("Red Hat (RHEL)", "\uf316"),
    "centos": ("CentOS", "\uf304"),
    "rocky": ("Rocky Linux", "\uf32b"),
    "almalinux": ("AlmaLinux", "\uf31d"),
    "raspberry": ("Raspberry Pi", "\uf315"),
    "openwrt": ("OpenWrt", "\uf382"),
    # --- Güvenlik & Gizlilik ---
    "kali": ("Kali Linux", "\uf327"),
    "parrot": ("Parrot OS", "\uf329"),
    "tails": ("Tails", "\uf343"),
    "qubes": ("Qubes OS", "\uf342"),
    # --- Masaüstü / Pencere Yöneticileri ---
    "hyprland": ("Hyprland", "\uf359"),
    "kdeneon": ("KDE Neon", "\uf331"),
    "gnome": ("GNOME", "\uf361"),
    "wayland": ("Wayland", "\uf367"),
    # --- BSD & Diğer ---
    "freebsd": ("FreeBSD", "\uf30c"),
    "openbsd": ("OpenBSD", "\uf328"),
    "tux": ("Linux (Tux)", "\uf31a"),
    "windows": ("Windows", "\uf17a"),
    "apple": ("macOS", "\uf179"),
    "android": ("Android", "\uf17b"),
}

LANGUAGES = [
    ("tr", "Türkçe", "🇹🇷"),
    ("en", "English", "🇬🇧"),
    ("de", "Deutsch", "🇩🇪"),
    ("es", "Español", "🇪🇸"),
    ("fr", "Français", "🇫🇷"),
    ("it", "Italiano", "🇮🇹"),
    ("pt", "Português", "🇧🇷"),
    ("ru", "Русский", "🇷🇺"),
    ("ja", "日本語", "🇯🇵"),
    ("zh", "中文", "🇨🇳"),
    ("ar", "العربية", "🇸🇦"),
]

TEXT = {
    "tr": {
        "brand": "Bar Ayarları",
        "subtitle": "Hyprland çalışma alanı",
        "bar": "Bar Ayarları",
        "language": "Dil",
        "experimental": "Deneysel",
        "experimental_desc": "Geliştirme aşamasındaki yeni özellikleri test edin.",
        "weather_req_internet": "⚠️ Bu işlem internet bağlantısı gerektirir.",
        "city": "Hava Durumu Şehri",
        "city_hint": "Örn: Ankara, Istanbul, Izmir, Berlin...",
        "appearance": "Görünüm",
        "theme": "Renk Teması",
        "theme_hint": "Önceden tanımlı veya dinamik temalar",
        "opacity": "Şeffaflık",
        "opacity_hint": "Bar arka plan şeffaflığı",
        "accent": "Vurgu Rengi",
        "accent_hint": "Özel vurgu rengi seçin",
        "height": "Bar Yüksekliği",
        "height_hint": "Üst barın piksel yüksekliği",
        "layout": "Konum",
        "layout_hint": "Barın ekrandaki konumu",
        "top": "Üst",
        "bottom": "Alt",
        "behavior": "Davranış",
        "smooth": "Akıcı Geçişler",
        "smooth_hint": "Animasyonları ve yumuşak geçişleri etkinleştir",
        "autohide": "Otomatik Gizle",
        "autohide_hint": "Fare uzaklaştığında barı gizle",
        "modules": "Modüller",
        "workspaces": "Çalışma Alanları",
        "workspaces_hint": "Çalışma alanı numaraları ve geçişler",
        "music": "Müzik Çalar",
        "music_hint": "Medya oynatıcı ve müzik durumu",
        "clock": "Saat ve Tarih",
        "clock_hint": "Saat ve takvim widget'ı",
        "system": "Sistem Durumu",
        "system_hint": "Ses, ağ, batarya ve bildirim kontrolleri",
        "screenshot": "Ekran Görüntüsü",
        "screenshot_hint": "Hızlı ekran alıntısı aracı",
        "settings": "Ayarlar Düğmesi",
        "settings_hint": "Bu ayar uygulamasını açan buton",
        "advanced": "Kısayollar",
        "advanced_desc": "Hyprland uygulama başlatma kısayolları",
        "wallpaper": "Duvar Kağıdı",
        "wallpaper_desc": "Masaüstü duvar kağıdı ve otomatik tema",
        "wallpaper_current": "Aktif duvar kağıdı",
        "choose_wallpaper": "Duvar Kağıdı Seç",
        "recent_wallpapers": "Son Kullanılanlar",
        "logo": "Logo",
        "logo_desc": "Üst barda gösterilecek dağıtım logosu",
        "notifications": "Bildirimler",
        "notifications_desc": "Bildirim merkezi ve ses ayarları",
        "notif_badges": "Bildirim Rozetleri",
        "notif_badges_hint": "Okunmamış bildirim sayısını göster",
        "notif_sound": "Bildirim Sesi",
        "notif_sound_hint": "Yeni bildirim geldiğinde ses çal",
        "updates": "Güncellemeler",
        "updates_desc": "Sistem ve dotfiles güncellemeleri",
        "check_updates": "Güncellemeleri Kontrol Et",
        "up_to_date": "Sisteminiz güncel! (v1.0.0)",
        "plugins": "Eklentiler",
        "plugins_desc": "Genişletilebilir modüller ve eklentiler",
        "performance": "Performans",
        "performance_desc": "Sistem kaynakları ve donanım izleme",
        "about": "Hakkında",
        "about_desc": "Grit Dotfiles bilgisi ve lisans",
        "apply": "Uygula",
        "cancel": "İptal",
        "reset": "Varsayılana Sıfırla",
        "browser": "Tarayıcı",
        "music_app": "Müzik Uygulaması",
        "terminal_app": "Terminal",
        "code_app": "Kod Editörü",
    },
    "en": {
        "brand": "Bar Settings",
        "subtitle": "Hyprland workspace",
        "bar": "Bar Settings",
        "language": "Language",
        "experimental": "Experimental",
        "experimental_desc": "Test new in-development experimental features.",
        "weather_req_internet": "⚠️ This feature requires an internet connection.",
        "city": "Weather City",
        "city_hint": "E.g.: London, New York, Tokyo, Berlin...",
        "appearance": "Appearance",
        "theme": "Color Theme",
        "theme_hint": "Predefined or dynamic themes",
        "opacity": "Opacity",
        "opacity_hint": "Bar background opacity",
        "accent": "Accent Color",
        "accent_hint": "Choose a custom accent color",
        "height": "Bar Height",
        "height_hint": "Pixel height of the top bar",
        "layout": "Position",
        "layout_hint": "Bar position on screen",
        "top": "Top",
        "bottom": "Bottom",
        "behavior": "Behavior",
        "smooth": "Smooth Transitions",
        "smooth_hint": "Enable animations and smooth transitions",
        "autohide": "Auto Hide",
        "autohide_hint": "Hide bar when mouse leaves",
        "modules": "Modules",
        "workspaces": "Workspaces",
        "workspaces_hint": "Workspace numbers and navigation",
        "music": "Music Player",
        "music_hint": "Media controls and track title",
        "clock": "Clock & Date",
        "clock_hint": "Clock and calendar widget",
        "system": "System Status",
        "system_hint": "Audio, network, battery, and notification controls",
        "screenshot": "Screenshot",
        "screenshot_hint": "Quick screenshot capture tool",
        "settings": "Settings Button",
        "settings_hint": "Button to launch this settings app",
        "advanced": "Shortcuts",
        "advanced_desc": "Hyprland application launch keybindings",
        "wallpaper": "Wallpaper",
        "wallpaper_desc": "Desktop wallpaper and auto theme extraction",
        "wallpaper_current": "Active wallpaper",
        "choose_wallpaper": "Choose Wallpaper",
        "recent_wallpapers": "Recent Wallpapers",
        "logo": "Logo",
        "logo_desc": "Distro logo shown in the center of the bar",
        "notifications": "Notifications",
        "notifications_desc": "Notification center and audio settings",
        "notif_badges": "Notification Badges",
        "notif_badges_hint": "Show unread notification counter",
        "notif_sound": "Notification Sound",
        "notif_sound_hint": "Play sound when new notification arrives",
        "updates": "Updates",
        "updates_desc": "System and dotfiles updates",
        "check_updates": "Check for Updates",
        "up_to_date": "System is up to date! (v1.0.0)",
        "plugins": "Plugins",
        "plugins_desc": "Extensible modules and widgets",
        "performance": "Performance",
        "performance_desc": "Hardware monitor and system resources",
        "about": "About",
        "about_desc": "Grit Dotfiles info and license",
        "apply": "Apply",
        "cancel": "Cancel",
        "reset": "Reset to Default",
        "browser": "Browser",
        "music_app": "Music App",
        "terminal_app": "Terminal",
        "code_app": "Code Editor",
    }
}

# Auto-populate other languages with fallback to en
for l_code, _, _ in LANGUAGES:
    if l_code not in TEXT:
        TEXT[l_code] = TEXT["en"].copy()

def contract_load():
    try:
        return json.loads(CONTRACT.read_text(encoding="utf-8"))
    except Exception:
        return {}

def contract_save(patch):
    data = contract_load()
    data.update(patch)
    try:
        CONTRACT.parent.mkdir(parents=True, exist_ok=True)
        CONTRACT.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        sig = os.environ.get("HYPRLAND_INSTANCE_SIGNATURE")
        if sig:
            subprocess.run(["ags", "request", "-i", f"ags-{sig}", "reload"], check=False,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        subprocess.run(["ags", "request", "reload"], check=False,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except Exception:
        pass

def _dominant_color(path):
    try:
        pixbuf = GdkPixbuf.Pixbuf.new_from_file_at_scale(str(path), 64, 64, True)
        pixels = pixbuf.get_pixels()
        channels = pixbuf.get_n_channels()
        rowstride = pixbuf.get_rowstride()
        buckets = {}
        for y in range(pixbuf.get_height()):
            for x in range(pixbuf.get_width()):
                offset = y * rowstride + x * channels
                red, green, blue = pixels[offset], pixels[offset + 1], pixels[offset + 2]
                if max(red, green, blue) - min(red, green, blue) < 12 and 18 < red < 238:
                    continue
                bucket = (red // 24, green // 24, blue // 24)
                buckets[bucket] = buckets.get(bucket, 0) + 1
        if not buckets:
            return "#79d8bb"
        red, green, blue = max(buckets, key=buckets.get)
        return f"#{min(255, red * 24 + 12):02x}{min(255, green * 24 + 12):02x}{min(255, blue * 24 + 12):02x}"
    except Exception:
        return "#79d8bb"

def _wallpaper_theme(color, name):
    color = color.lstrip("#")
    red, green, blue = (int(color[index:index + 2], 16) for index in (0, 2, 4))
    # Dark glass tinted background
    background = tuple(int(channel * 0.18 + 14) for channel in (red, green, blue))
    hover = tuple(int(channel * 0.32 + 22) for channel in (red, green, blue))
    # Text is ALWAYS crisp and bright for dark glass bar (never black)
    foreground = "#f5f7f5"
    muted = "#a8b6b0"
    # Ensure accent is vibrant
    acc_r = min(255, int(red * 1.15 + 25))
    acc_g = min(255, int(green * 1.15 + 25))
    acc_b = min(255, int(blue * 1.15 + 25))
    return {
        "id": "wallpaper",
        "name": name,
        "bg": "#%02x%02x%02x" % background,
        "fg": foreground,
        "muted": muted,
        "accent": "#%02x%02x%02x" % (acc_r, acc_g, acc_b),
        "hover": "#%02x%02x%02x" % hover,
    }

class ColorSwatchButton(Gtk.Button):
    def __init__(self, color_hex, on_click=None):
        super().__init__()
        self.color_hex = color_hex
        self.add_css_class("color-swatch-btn")
        self.set_size_request(28, 28)
        self.set_valign(Gtk.Align.CENTER)
        
        css = f".color-swatch-btn {{ background-color: {color_hex}; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); }}"
        provider = Gtk.CssProvider()
        provider.load_from_data(css.encode())
        self.get_style_context().add_provider(provider, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION)
        
        if on_click:
            self.connect("clicked", lambda _b: on_click(self.color_hex))

class SettingsWindow(Gtk.ApplicationWindow):
    def __init__(self, application):
        super().__init__(application=application, title="Bar Settings")
        self.set_default_size(980, 680)
        self.set_size_request(760, 520)
        
        saved = contract_load()
        self.language = saved.get("language", "tr")
        if self.language not in TEXT:
            self.language = "tr"
            
        self.current_page = "bar"
        self._op_timer = 0
        self._ht_timer = 0
        
        st = saved.get("theme") or {}
        self.bar_theme = {
            "id": st.get("id", "custom"),
            "name": st.get("name", "Custom"),
            "bg": st.get("bg", "#2f3330"),
            "fg": st.get("fg", "#e6e6e6"),
            "muted": st.get("muted", "#9aa09b"),
            "accent": st.get("accent", "#e6e6e6"),
            "hover": st.get("hover", "#3a403b"),
        }
        self.bar_opacity = float(saved.get("opacity", 1.0))
        self.bar_accent_override = saved.get("accent", "") or ""
        self.bar_height = int(saved.get("height", 36))
        self.bar_layout = saved.get("layout", "top")
        self.city = saved.get("city", "")
        self.bar_smooth = saved.get("smooth", True) is not False
        self.bar_autohide = saved.get("autohide", False) is True
        
        saved_modules = saved.get("modules") or {}
        self.bar_modules = {
            "workspaces": saved_modules.get("workspaces", True),
            "music": saved_modules.get("music", True),
            "clock": saved_modules.get("clock", True),
            "system": saved_modules.get("system", True),
            "screenshot": saved_modules.get("screenshot", True),
            "settings": saved_modules.get("settings", True),
        }
        
        self.notification_badges = saved.get("notification_badges", True) is not False
        self.notification_sound = saved.get("notification_sound", True) is True
        self.wallpaper_path = saved.get("wallpaper", "") or ""
        self.logo_id = saved.get("logo", "arch") if saved.get("logo", "arch") in DISTRO_LOGOS else "arch"
        self.wallpaper_history = [p for p in saved.get("wallpaper_history", []) if Path(p).is_file()]
        
        self._nav_buttons = []
        self._nav_labels = {}
        self._build_ui()

    def _text(self, key):
        return TEXT.get(self.language, TEXT["tr"]).get(key, TEXT["en"].get(key, key))

    def _build_ui(self):
        main_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL)
        self.set_child(main_box)

        # Sidebar
        sidebar = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=4)
        sidebar.add_css_class("sidebar")
        sidebar.set_size_request(240, -1)
        sidebar.set_margin_top(16)
        sidebar.set_margin_bottom(16)
        sidebar.set_margin_start(16)
        sidebar.set_margin_end(8)

        brand_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=2)
        brand_box.set_margin_start(12)
        brand_box.set_margin_bottom(16)
        self.brand_title = Gtk.Label(label=self._text("brand"), xalign=0)
        self.brand_title.add_css_class("brand-title")
        self.brand_subtitle = Gtk.Label(label=self._text("subtitle"), xalign=0)
        self.brand_subtitle.add_css_class("brand-subtitle")
        brand_box.append(self.brand_title)
        brand_box.append(self.brand_subtitle)
        sidebar.append(brand_box)

        self._add_nav(sidebar, "view-grid-symbolic", "bar", self._show_bar_settings, True)
        self._add_nav(sidebar, "preferences-system-symbolic", "advanced", self._show_advanced)
        self._add_nav(sidebar, "preferences-desktop-wallpaper-symbolic", "wallpaper", self._show_wallpaper)
        self._add_nav(sidebar, "applications-graphics-symbolic", "logo", self._show_logo)
        self._add_nav(sidebar, "preferences-desktop-notification-symbolic", "notifications", self._show_notifications)
        self._add_nav(sidebar, "software-update-available-symbolic", "updates", self._show_updates)
        self._add_nav(sidebar, "applications-plugins-symbolic", "plugins", self._show_plugins)
        self._add_nav(sidebar, "speedometer-symbolic", "performance", self._show_performance)
        self._add_nav(sidebar, "applications-engineering-symbolic", "experimental", self._show_experimental)
        self._add_nav(sidebar, "preferences-desktop-locale-symbolic", "language", self._show_language)
        self._add_nav(sidebar, "help-about-symbolic", "about", self._show_about)

        main_box.append(sidebar)

        # Content Area
        self.content_area = Gtk.ScrolledWindow()
        self.content_area.set_hexpand(True)
        self.content_area.set_vexpand(True)
        self.content_area.set_policy(Gtk.PolicyType.NEVER, Gtk.PolicyType.AUTOMATIC)

        self.page_revealer = Gtk.Revealer()
        self.page_revealer.set_transition_type(Gtk.RevealerTransitionType.CROSSFADE)
        self.page_revealer.set_transition_duration(180)

        self.page_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=14)
        self.page_box.set_margin_bottom(32)
        self.page_revealer.set_child(self.page_box)
        self.content_area.set_child(self.page_revealer)

        main_box.append(self.content_area)
        self._show_bar_settings()

    def _add_nav(self, sidebar, icon, key, callback, active=False):
        btn = Gtk.Button()
        btn.add_css_class("nav-item")
        if active:
            btn.add_css_class("active")
        
        box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=12)
        img = Gtk.Image.new_from_icon_name(icon)
        img.set_pixel_size(18)
        label = Gtk.Label(label=self._text(key), xalign=0)
        label.set_hexpand(True)
        
        box.append(img)
        box.append(label)
        btn.set_child(box)
        btn.connect("clicked", lambda b: callback(b))
        sidebar.append(btn)
        
        self._nav_buttons.append(btn)
        self._nav_labels[key] = label

    def _set_active(self, button):
        for b in self._nav_buttons:
            b.remove_css_class("active")
        button.add_css_class("active")

    def _clear_content(self):
        self.page_revealer.set_reveal_child(False)
        while child := self.page_box.get_first_child():
            self.page_box.remove(child)

    def _animate_page(self):
        GLib.idle_add(self._reveal_page)

    def _reveal_page(self):
        self.page_revealer.set_reveal_child(True)
        return GLib.SOURCE_REMOVE

    def _page_header(self, heading, description):
        header = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=4)
        header.set_margin_top(32)
        header.set_margin_start(36)
        header.set_margin_end(36)
        header.set_margin_bottom(18)
        
        heading_label = Gtk.Label(label=heading, xalign=0)
        heading_label.add_css_class("page-title")
        header.append(heading_label)
        
        desc_label = Gtk.Label(label=description, xalign=0)
        desc_label.add_css_class("page-description")
        header.append(desc_label)
        
        self.page_box.append(header)

    def _card(self):
        card = Gtk.Box(orientation=Gtk.Orientation.VERTICAL)
        card.add_css_class("settings-card")
        card.set_margin_start(36)
        card.set_margin_end(36)
        self.page_box.append(card)
        return card

    @staticmethod
    def _setting_row(card, title, hint, widget, is_last=False):
        row = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=16)
        row.add_css_class("settings-row")
        if is_last:
            row.add_css_class("last")
        row.set_size_request(-1, 52)
        row.set_margin_start(16)
        row.set_margin_end(16)

        text_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=2)
        text_box.set_valign(Gtk.Align.CENTER)
        text_box.set_hexpand(True)
        
        t_label = Gtk.Label(label=title, xalign=0)
        t_label.add_css_class("setting-title")
        text_box.append(t_label)

        if hint:
            h_label = Gtk.Label(label=hint, xalign=0)
            h_label.add_css_class("setting-hint")
            text_box.append(h_label)

        row.append(text_box)
        widget.set_valign(Gtk.Align.CENTER)
        row.append(widget)
        card.append(row)

    @staticmethod
    def _slider(min_val, max_val, cur_val, unit, on_change, fmt=None):
        box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=10)
        scale = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, min_val, max_val, 1)
        scale.set_value(cur_val)
        scale.set_size_request(160, -1)
        scale.set_draw_value(False)
        
        lbl = Gtk.Label(label=f"{int(cur_val)}{unit}" if fmt else f"{int(cur_val*100)}%")
        lbl.set_size_request(45, -1)
        
        def on_val(s):
            v = s.get_value()
            lbl.set_text(f"{int(v)}{unit}" if fmt else f"{int(v*100)}%")
            on_change(v)
            
        scale.connect("value-changed", on_val)
        box.append(scale)
        box.append(lbl)
        return box

    # --- PAGES ---
    def _show_bar_settings(self, button=None):
        self.current_page = "bar"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("bar"), self._text("subtitle"))

        card1 = self._card()
        # 1. Preset Themes
        theme_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8)
        for idx, preset in BAR_PRESETS.items():
            btn = Gtk.Button(label=preset["name"])
            btn.add_css_class("btn-secondary")
            btn.connect("clicked", lambda _b, p=preset: self._apply_preset(p))
            theme_box.append(btn)
        self._setting_row(card1, self._text("theme"), self._text("theme_hint"), theme_box)

        # 2. Opacity
        self._setting_row(card1, self._text("opacity"), self._text("opacity_hint"), self._slider(0.15, 1.0, self.bar_opacity, "", self._on_opacity))

        # 3. Height
        self._setting_row(card1, self._text("height"), self._text("height_hint"), self._slider(24, 60, self.bar_height, "px", self._on_height, fmt="px"))

        # 4. Position
        pos_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8)
        top_btn = Gtk.Button(label=self._text("top"))
        top_btn.add_css_class("btn-secondary")
        if self.bar_layout == "top":
            top_btn.add_css_class("active")
        top_btn.connect("clicked", lambda _b: self._on_layout("top"))
        
        bot_btn = Gtk.Button(label=self._text("bottom"))
        bot_btn.add_css_class("btn-secondary")
        if self.bar_layout == "bottom":
            bot_btn.add_css_class("active")
        bot_btn.connect("clicked", lambda _b: self._on_layout("bottom"))
        
        pos_box.append(top_btn)
        pos_box.append(bot_btn)
        self._setting_row(card1, self._text("layout"), self._text("layout_hint"), pos_box, True)

        # Modules Card
        card2 = self._card()
        for mod_key in ["workspaces", "music", "clock", "system", "screenshot", "settings"]:
            sw = Gtk.Switch(active=self.bar_modules.get(mod_key, True))
            sw.connect("notify::active", lambda s, _p, k=mod_key: self._on_module(k, s.get_active()))
            self._setting_row(card2, self._text(mod_key), self._text(f"{mod_key}_hint"), sw, mod_key == "settings")

        self._animate_page()

    def _show_wallpaper(self, button=None):
        self.current_page = "wallpaper"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("wallpaper"), self._text("wallpaper_desc"))

        card = self._card()
        preview = Gtk.Picture()
        preview.add_css_class("wallpaper-preview")
        preview.set_content_fit(Gtk.ContentFit.COVER)
        preview.set_size_request(-1, 220)
        if self.wallpaper_path and Path(self.wallpaper_path).is_file():
            preview.set_filename(self.wallpaper_path)
        card.append(preview)

        curr_lbl = Gtk.Label(label=self.wallpaper_path or self._text("wallpaper_current"), xalign=0)
        curr_lbl.add_css_class("setting-hint")
        curr_lbl.set_margin_top(8)
        card.append(curr_lbl)

        btn_row = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=10, halign=Gtk.Align.END)
        btn_row.set_margin_top(12)
        choose_btn = Gtk.Button(label=self._text("choose_wallpaper"))
        choose_btn.add_css_class("btn-primary")
        choose_btn.connect("clicked", lambda _b: self._choose_wallpaper(preview, curr_lbl))
        btn_row.append(choose_btn)
        card.append(btn_row)

        if self.wallpaper_history:
            recent_lbl = Gtk.Label(label=self._text("recent_wallpapers"), xalign=0)
            recent_lbl.add_css_class("section-title")
            recent_lbl.set_margin_top(20)
            recent_lbl.set_margin_start(36)
            self.page_box.append(recent_lbl)

            grid = Gtk.FlowBox()
            grid.set_selection_mode(Gtk.SelectionMode.NONE)
            grid.set_max_children_per_line(4)
            grid.set_row_spacing(8)
            grid.set_column_spacing(8)
            grid.set_margin_start(36)
            grid.set_margin_end(36)

            for wp in self.wallpaper_history:
                if Path(wp).is_file():
                    w_btn = Gtk.Button()
                    w_pic = Gtk.Picture.new_for_filename(wp)
                    w_pic.set_content_fit(Gtk.ContentFit.COVER)
                    w_pic.set_size_request(140, 80)
                    w_btn.set_child(w_pic)
                    w_btn.connect("clicked", lambda _b, p=wp: self._apply_wallpaper(p, preview, curr_lbl))
                    grid.append(w_btn)
            self.page_box.append(grid)

        self._animate_page()

    def _choose_wallpaper(self, preview, current):
        dialog = Gtk.FileChooserNative.new(
            self._text("choose_wallpaper"),
            self,
            Gtk.FileChooserAction.OPEN,
            self._text("apply"),
            self._text("cancel"),
        )
        img_filter = Gtk.FileFilter()
        img_filter.set_name("Images")
        img_filter.add_pixbuf_formats()
        dialog.set_filter(img_filter)
        
        def on_resp(d, resp):
            if resp == Gtk.ResponseType.ACCEPT:
                f = d.get_file()
                if f:
                    self._apply_wallpaper(f.get_path(), preview, current)
                    
        dialog.connect("response", on_resp)
        dialog.show()

    def _apply_wallpaper(self, path, preview, current):
        try:
            accent = _dominant_color(path)
            theme = _wallpaper_theme(accent, Path(path).stem)
            self.wallpaper_path = path
            self.wallpaper_history = [path] + [p for p in self.wallpaper_history if p != path]
            self.wallpaper_history = self.wallpaper_history[:8]
            self.bar_theme = theme
            preview.set_filename(path)
            current.set_text(path)

            contract_save({
                "wallpaper": path,
                "wallpaper_history": self.wallpaper_history,
                "theme": theme
            })

            # Persistent hyprpaper.conf
            conf = Path.home() / ".config" / "hypr" / "hyprpaper.conf"
            conf.parent.mkdir(parents=True, exist_ok=True)
            conf.write_text(f"preload = {path}\nwallpaper = ,{path}\nsplash = false\n", encoding="utf-8")

            # Apply live
            res = subprocess.run(["hyprctl", "hyprpaper", "preload", path], check=False)
            if res.returncode != 0:
                subprocess.Popen(["hyprpaper", "-c", str(conf)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                GLib.timeout_add(700, lambda: subprocess.run(["hyprctl", "hyprpaper", "wallpaper", f",{path}"], check=False) or GLib.SOURCE_REMOVE)
            else:
                subprocess.run(["hyprctl", "hyprpaper", "wallpaper", f",{path}"], check=False)
        except Exception as e:
            print(f"Error applying wallpaper: {e}")

    def _show_logo(self, button=None):
        self.current_page = "logo"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("logo"), self._text("logo_desc"))

        card = self._card()
        grid = Gtk.FlowBox()
        grid.set_selection_mode(Gtk.SelectionMode.NONE)
        grid.set_max_children_per_line(6)
        grid.set_row_spacing(10)
        grid.set_column_spacing(10)
        grid.set_margin_top(12)
        grid.set_margin_bottom(12)

        for l_id, (name, glyph) in DISTRO_LOGOS.items():
            btn = Gtk.Button()
            btn.add_css_class("logo-choice")
            if l_id == self.logo_id:
                btn.add_css_class("selected")
            btn.set_tooltip_text(name)
            
            box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=4)
            lbl = Gtk.Label(label=glyph)
            lbl.add_css_class("distro-glyph")
            t_lbl = Gtk.Label(label=name)
            t_lbl.add_css_class("distro-name")
            box.append(lbl)
            box.append(t_lbl)
            btn.set_child(box)
            btn.connect("clicked", lambda _b, k=l_id: self._select_logo(k))
            grid.append(btn)

        card.append(grid)
        self._animate_page()

    def _select_logo(self, logo_key):
        self.logo_id = logo_key
        contract_save({"logo": logo_key})
        self._show_logo()

    def _show_notifications(self, button=None):
        self.current_page = "notifications"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("notifications"), self._text("notifications_desc"))

        card = self._card()
        sw1 = Gtk.Switch(active=self.notification_badges)
        sw1.connect("notify::active", lambda s, _p: contract_save({"notification_badges": s.get_active()}))
        self._setting_row(card, self._text("notif_badges"), self._text("notif_badges_hint"), sw1)

        sw2 = Gtk.Switch(active=self.notification_sound)
        sw2.connect("notify::active", lambda s, _p: contract_save({"notification_sound": s.get_active()}))
        self._setting_row(card, self._text("notif_sound"), self._text("notif_sound_hint"), sw2, True)

        self._animate_page()

    def _show_advanced(self, button=None):
        self.current_page = "advanced"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("advanced"), self._text("advanced_desc"))
        
        card = self._card()
        desc = Gtk.Label(label="Super + Q (Terminal) • Super + E (Dolphin) • Super + Space (Wofi) • Super + L (Lock)", xalign=0)
        desc.add_css_class("setting-hint")
        desc.set_margin_top(16)
        desc.set_margin_bottom(16)
        desc.set_margin_start(16)
        card.append(desc)
        self._animate_page()

    def _show_experimental(self, button=None):
        self.current_page = "experimental"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("experimental"), self._text("experimental_desc"))

        card = self._card()
        city_entry = Gtk.Entry()
        city_entry.set_text(self.city)
        city_entry.set_placeholder_text("Örn: Ankara, Istanbul, London...")
        city_entry.connect("activate", lambda e: self._on_city(e.get_text()))
        self._setting_row(card, self._text("city"), self._text("city_hint"), city_entry, True)

        self._animate_page()

    def _on_city(self, city_val):
        self.city = city_val.strip()
        contract_save({"city": self.city})

    def _show_updates(self, button=None):
        self.current_page = "updates"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("updates"), self._text("updates_desc"))

        card = self._card()
        lbl = Gtk.Label(label=self._text("up_to_date"), xalign=0)
        lbl.add_css_class("setting-title")
        lbl.set_margin_top(16)
        lbl.set_margin_bottom(16)
        lbl.set_margin_start(16)
        card.append(lbl)
        self._animate_page()

    def _show_plugins(self, button=None):
        self.current_page = "plugins"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("plugins"), self._text("plugins_desc"))
        card = self._card()
        lbl = Gtk.Label(label="Astal & AGS Plugin System v1.0", xalign=0)
        lbl.add_css_class("setting-hint")
        lbl.set_margin_top(16)
        lbl.set_margin_bottom(16)
        lbl.set_margin_start(16)
        card.append(lbl)
        self._animate_page()

    def _show_performance(self, button=None):
        self.current_page = "performance"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("performance"), self._text("performance_desc"))
        card = self._card()
        lbl = Gtk.Label(label="Hardware rendering & Wayland direct scanout enabled.", xalign=0)
        lbl.add_css_class("setting-hint")
        lbl.set_margin_top(16)
        lbl.set_margin_bottom(16)
        lbl.set_margin_start(16)
        card.append(lbl)
        self._animate_page()

    def _show_language(self, button=None):
        self.current_page = "language"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("language"), "Select application language")

        card = self._card()
        grid = Gtk.FlowBox()
        grid.set_selection_mode(Gtk.SelectionMode.NONE)
        grid.set_max_children_per_line(4)
        grid.set_row_spacing(10)
        grid.set_column_spacing(10)
        grid.set_margin_top(14)
        grid.set_margin_bottom(14)

        for code, name, flag in LANGUAGES:
            btn = Gtk.Button()
            btn.add_css_class("lang-btn")
            if code == self.language:
                btn.add_css_class("selected")
            box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8)
            box.append(Gtk.Label(label=flag))
            box.append(Gtk.Label(label=name))
            btn.set_child(box)
            btn.connect("clicked", lambda _b, c=code: self._select_language(c))
            grid.append(btn)

        card.append(grid)
        self._animate_page()

    def _select_language(self, lang_code):
        self.language = lang_code
        contract_save({"language": lang_code})
        self._update_all_navigation()
        self._show_language()

    def _update_all_navigation(self):
        self.brand_title.set_text(self._text("brand"))
        self.brand_subtitle.set_text(self._text("subtitle"))
        for k, lbl in self._nav_labels.items():
            lbl.set_text(self._text(k))

    def _show_about(self, button=None):
        self.current_page = "about"
        if button:
            self._set_active(button)
        self._clear_content()
        self._page_header(self._text("about"), self._text("about_desc"))

        card = self._card()
        box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=8)
        box.set_margin_top(16)
        box.set_margin_bottom(16)
        box.set_margin_start(16)
        
        t1 = Gtk.Label(label="Grit Dotfiles (Beta)", xalign=0)
        t1.add_css_class("hero-title")
        t2 = Gtk.Label(label="Made with ❤️ by Yiğit Doğu • Powered by Hyprland & AGS Astal", xalign=0)
        t2.add_css_class("setting-hint")
        
        box.append(t1)
        box.append(t2)
        card.append(box)
        self._animate_page()

    # Callbacks
    def _apply_preset(self, preset):
        self.bar_theme = preset
        contract_save({"theme": preset})

    def _on_opacity(self, val):
        self.bar_opacity = val
        contract_save({"opacity": val})

    def _on_height(self, val):
        self.bar_height = int(val)
        contract_save({"height": int(val)})

    def _on_layout(self, val):
        self.bar_layout = val
        contract_save({"layout": val})
        self._show_bar_settings()

    def _on_module(self, mod_key, active):
        self.bar_modules[mod_key] = active
        contract_save({"modules": self.bar_modules})

CSS = """
window {
    background-color: #121413;
    color: #e6e6e6;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
.sidebar {
    background: rgba(255, 255, 255, 0.02);
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    padding: 8px;
}
.brand-title {
    font-size: 16px;
    font-weight: 800;
    color: #ffffff;
}
.brand-subtitle {
    font-size: 11px;
    color: #71717a;
}
.nav-item {
    background: transparent;
    border: none;
    border-radius: 10px;
    padding: 8px 12px;
    font-weight: 600;
    font-size: 13px;
    color: #a1a1aa;
    transition: all 150ms ease;
}
.nav-item:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #ffffff;
}
.nav-item.active {
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
}
.page-title {
    font-size: 24px;
    font-weight: 800;
    color: #ffffff;
}
.page-description {
    font-size: 13px;
    color: #71717a;
}
.settings-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 16px;
    padding: 6px;
}
.settings-row {
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}
.settings-row.last {
    border-bottom: none;
}
.setting-title {
    font-size: 13.5px;
    font-weight: 600;
    color: #f4f4f5;
}
.setting-hint {
    font-size: 11.5px;
    color: #71717a;
}
.wallpaper-preview {
    border-radius: 12px;
    background: #18181b;
}
.logo-choice {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    padding: 10px 8px;
    transition: all 150ms ease;
}
.logo-choice:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.15);
}
.logo-choice.selected {
    background: rgba(74, 222, 128, 0.15);
    border: 1px solid #4ade80;
}
.distro-glyph {
    font-size: 22px;
    font-family: 'JetBrainsMono Nerd Font', monospace;
    color: #ffffff;
}
.distro-name {
    font-size: 10.5px;
    font-weight: 600;
    color: #a1a1aa;
}
.lang-btn {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    padding: 8px 12px;
    font-weight: 600;
    font-size: 12.5px;
    color: #d4d4d8;
}
.lang-btn.selected {
    background: rgba(74, 222, 128, 0.15);
    border: 1px solid #4ade80;
    color: #4ade80;
}
.btn-primary {
    background: #ffffff;
    color: #121413;
    font-weight: 700;
    font-size: 13px;
    border-radius: 10px;
    padding: 8px 18px;
    border: none;
}
.btn-secondary {
    background: rgba(255, 255, 255, 0.06);
    color: #d4d4d8;
    font-weight: 600;
    font-size: 12.5px;
    border-radius: 10px;
    padding: 6px 14px;
    border: 1px solid rgba(255, 255, 255, 0.08);
}
"""

class SettingsApplication(Gtk.Application):
    def __init__(self):
        super().__init__(
            application_id="com.yigitdogu.AgsSettings",
            flags=Gio.ApplicationFlags.NON_UNIQUE
        )

    def do_activate(self):
        win = SettingsWindow(self)
        win.present()

def main():
    app = SettingsApplication()
    provider = Gtk.CssProvider()
    provider.load_from_data(CSS.encode("utf-8"))
    Gtk.StyleContext.add_provider_for_display(
        Gdk.Display.get_default(),
        provider,
        Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION
    )
    return app.run(None)

if __name__ == "__main__":
    main()