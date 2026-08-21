#!/usr/bin/env python3
import json
import os
import subprocess
from pathlib import Path
import gi

gi.require_version("Gtk", "4.0")
from gi.repository import Gtk, Gdk, GLib, Gio

CONFIG_DIR = Path.home() / ".config" / "ags-settings"
CONTRACT_PATH = Path.home() / ".config" / "ags" / "settings.json"

LANGUAGES = [
    ("tr", "Türkçe", "🇹🇷"),
    ("en", "English", "🇬🇧"),
    ("de", "Deutsch", "🇩🇪"),
    ("fr", "Français", "🇫🇷"),
    ("es", "Español", "🇪🇸"),
    ("it", "Italiano", "🇮🇹"),
    ("ru", "Русский", "🇷🇺"),
    ("pt", "Português", "🇧🇷"),
    ("zh", "中文", "🇨🇳"),
    ("ja", "日本語", "🇯🇵"),
    ("ar", "العربية", "🇸🇦"),
]

TEXTS = {
    "tr": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Modern, hızlı ve estetik Hyprland masaüstü ortamınıza hoş geldiniz. Başlamadan önce lütfen dilinizi seçin.",
        "badge": "Grit Dotfiles Beta",
        "next": "Devam Et  ➔",
        "back": "⬅  Geri",
        "finish": "Masaüstüne Başla  🚀",
        "open_settings": "Ayarları Aç",
        "shortcuts_title": "Temel Klavye Kısayolları",
        "shortcuts_desc": "Sistemde gezinmek ve uygulamaları hızlıca başlatmak için bu kısayolları kullanabilirsiniz:",
        "control_title": "Bildirim &amp; Kontrol Merkezi",
        "control_desc": "Masaüstünüzün tüm kontrolü parmaklarınızın ucunda:",
        "control_tip1": "🔔 <b>Bildirimler &amp; Kontrol Merkezi:</b> Üst bardaki çan butonuna tıklayarak veya fareyi <b>sağ alt köşeye</b> götürerek hızlıca açabilirsiniz.",
        "control_tip2": "⚡ <b>Hızlı Eylemler:</b> Gece Işığı, Ses Kapatma, Ekran Alıntısı ve Ekran Kilidi gibi araçları panelden tek tıkla kontrol edin.",
        "control_tip3": "🎨 <b>Üst Bar:</b> Sol tarafta Çalışma Alanları ve Müzik, ortada Dağıtım Logosu, sağda Sistem ve Saat yer alır.",
        "show_on_startup": "Sistem açılışında bu karşılama ekranını göster",
        "step1": "Dil Seçimi",
        "step2": "Kısayollar",
        "step3": "Özellikler",
        "term": "Terminal (Kitty)",
        "files": "Dosya Yöneticisi (Dolphin)",
        "menu": "Uygulama Menüsü (Wofi)",
        "settings": "Ayarlar Uygulaması (Settings)",
        "secret_toggle": "Gizli Masaüstü (Secret WS) Aç / Kapat",
        "secret_move": "Pencereyi Gizliye Gönder / Çıkar",
        "secret_toggle": "Gizli Masaüstünü Aç / Kapat",
        "lock": "Ekranı Kilitle (Hyprlock)",
    },
    "en": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Welcome to your modern, fast and aesthetic Hyprland desktop environment. Please select your language to continue.",
        "badge": "Grit Dotfiles Beta",
        "next": "Next  ➔",
        "back": "⬅  Back",
        "finish": "Launch Desktop  🚀",
        "open_settings": "Open Settings",
        "shortcuts_title": "Essential Keybindings",
        "shortcuts_desc": "Use these keybindings to quickly navigate the system and launch applications:",
        "control_title": "Notifications &amp; Control Center",
        "control_desc": "Everything you need to control your desktop:",
        "control_tip1": "🔔 <b>Notifications &amp; Sidebar:</b> Click the bell icon on the top bar or move your mouse to the <b>bottom-right corner</b>.",
        "control_tip2": "⚡ <b>Quick Actions:</b> Toggle Night Light, Mute Audio, take Screenshots, and Lock Screen with one click.",
        "control_tip3": "🎨 <b>Top Bar:</b> Workspaces &amp; Music on the left, Distro Logo in the center, System &amp; Clock on the right.",
        "show_on_startup": "Show this welcome screen on system startup",
        "step1": "Language",
        "step2": "Shortcuts",
        "step3": "Features",
        "term": "Terminal (Kitty)",
        "files": "File Manager (Dolphin)",
        "menu": "Application Menu (Wofi)",
        "settings": "Settings & Control Center",
        "secret_toggle": "Toggle Secret Workspace",
        "secret_move": "Move Window To/From Secret WS",
        "secret_toggle": "View Secret Workspace (Toggle)",
        "lock": "Lock Screen (Hyprlock)",
    },
    "de": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Willkommen in Ihrer modernen, schnellen und ästhetischen Hyprland-Desktop-Umgebung. Bitte wählen Sie Ihre Sprache.",
        "badge": "Grit Dotfiles Beta",
        "next": "Weiter  ➔",
        "back": "⬅  Zurück",
        "finish": "Desktop starten  🚀",
        "open_settings": "Einstellungen öffnen",
        "shortcuts_title": "Wichtige Tastenkombinationen",
        "shortcuts_desc": "Verwenden Sie diese Tastaturkürzel, um schnell im System zu navigieren:",
        "control_title": "Benachrichtigungen &amp; Kontrollzentrum",
        "control_desc": "Volle Kontrolle über Ihren Desktop:",
        "control_tip1": "🔔 <b>Benachrichtigungen:</b> Klicken Sie auf die Glocke in der oberen Leiste oder bewegen Sie die Maus in die <b>untere rechte Ecke</b>.",
        "control_tip2": "⚡ <b>Schnellaktionen:</b> Nachtlicht, Stummschaltung, Screenshot und Bildschirmsperre mit einem Klick steuern.",
        "control_tip3": "🎨 <b>Obere Leiste:</b> Arbeitsbereiche &amp; Musik links, Distro-Logo in der Mitte, System &amp; Uhr rechts.",
        "show_on_startup": "Diesen Begrüßungsbildschirm beim Systemstart anzeigen",
        "step1": "Sprache",
        "step2": "Kürzel",
        "step3": "Funktionen",
        "term": "Terminal (Kitty)",
        "files": "Dateimanager (Dolphin)",
        "menu": "Anwendungsmenü (Wofi)",
        "settings": "Einstellungen & System",
        "secret_toggle": "Geheimer Arbeitsbereich umschalten",
        "secret_move": "Fenster in/aus geheimen Bereich",
        "secret_toggle": "Geheimer Bereich anzeigen (Ein/Aus)",
        "lock": "Bildschirm sperren (Hyprlock)",
    },
    "fr": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Bienvenue dans votre environnement de bureau Hyprland moderne, rapide et esthétique. Veuillez sélectionner votre langue.",
        "badge": "Grit Dotfiles Beta",
        "next": "Suivant  ➔",
        "back": "⬅  Retour",
        "finish": "Lancer le bureau  🚀",
        "open_settings": "Ouvrir les paramètres",
        "shortcuts_title": "Raccourcis clavier essentiels",
        "shortcuts_desc": "Utilisez ces raccourcis pour naviguer et lancer des applications rapidement :",
        "control_title": "Notifications &amp; Centre de contrôle",
        "control_desc": "Tout ce dont vous avez besoin pour contrôler votre bureau :",
        "control_tip1": "🔔 <b>Notifications &amp; Panneau :</b> Cliquez sur la cloche en haut ou déplacez la souris dans le <b>coin inférieur droit</b>.",
        "control_tip2": "⚡ <b>Actions rapides :</b> Activez la lumière nocturne, le mode silencieux, la capture d'écran et le verrouillage.",
        "control_tip3": "🎨 <b>Barre supérieure :</b> Espaces de travail &amp; Musique à gauche, Logo au centre, Système &amp; Horloge à droite.",
        "show_on_startup": "Afficher cet écran de bienvenue au démarrage du système",
        "step1": "Langue",
        "step2": "Raccourcis",
        "step3": "Fonctions",
        "term": "Terminal (Kitty)",
        "files": "Gestionnaire de fichiers (Dolphin)",
        "menu": "Menu des applications (Wofi)",
        "lock": "Verrouiller l'écran (Hyprlock)",
    },
    "es": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Bienvenido a su entorno de escritorio Hyprland moderno, rápido y estético. Por favor seleccione su idioma.",
        "badge": "Grit Dotfiles Beta",
        "next": "Siguiente  ➔",
        "back": "⬅  Atrás",
        "finish": "Iniciar escritorio  🚀",
        "open_settings": "Abrir configuración",
        "shortcuts_title": "Atajos de teclado esenciales",
        "shortcuts_desc": "Use estos atajos para navegar rápidamente por el sistema e iniciar aplicaciones:",
        "control_title": "Notificaciones &amp; Centro de control",
        "control_desc": "Todo lo que necesita para controlar su escritorio:",
        "control_tip1": "🔔 <b>Notificaciones:</b> Haga clic en la campana en la barra superior o mueva el mouse a la <b>esquina inferior derecha</b>.",
        "control_tip2": "⚡ <b>Acciones rápidas:</b> Luz nocturna, silencio, captura de pantalla y bloqueo de pantalla con un clic.",
        "control_tip3": "🎨 <b>Barra superior:</b> Áreas de trabajo &amp; Música a la izquierda, Logo en el centro, Sistema &amp; Reloj a la derecha.",
        "show_on_startup": "Mostrar esta pantalla de bienvenida al inicio del sistema",
        "step1": "Idioma",
        "step2": "Atajos",
        "step3": "Funciones",
        "term": "Terminal (Kitty)",
        "files": "Administrador de archivos (Dolphin)",
        "menu": "Menú de aplicaciones (Wofi)",
        "lock": "Bloquear pantalla (Hyprlock)",
    },
    "it": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Benvenuto nel tuo ambiente desktop Hyprland moderno, veloce ed estetico. Seleziona la tua lingua.",
        "badge": "Grit Dotfiles Beta",
        "next": "Avanti  ➔",
        "back": "⬅  Indietro",
        "finish": "Avvia Desktop  🚀",
        "open_settings": "Apri impostazioni",
        "shortcuts_title": "Scorciatoie da tastiera essenziali",
        "shortcuts_desc": "Usa queste scorciatoie per navigare rapidamente nel sistema:",
        "control_title": "Notifiche &amp; Centro di controllo",
        "control_desc": "Tutto il necessario per controllare il tuo desktop:",
        "control_tip1": "🔔 <b>Notifiche:</b> Fai clic sulla campana in alto o sposta il mouse nell'<b>angolo in basso a destra</b>.",
        "control_tip2": "⚡ <b>Azioni rapide:</b> Luce notturna, silenziamento, screenshot e blocco schermo con un clic.",
        "control_tip3": "🎨 <b>Barra superiore:</b> Aree di lavoro &amp; Musica a sinistra, Logo al centro, Sistema &amp; Orologio a destra.",
        "show_on_startup": "Mostra questa schermata di benvenuto all'avvio",
        "step1": "Lingua",
        "step2": "Scorciatoie",
        "step3": "Funzioni",
        "term": "Terminal (Kitty)",
        "files": "Gestore file (Dolphin)",
        "menu": "Menu applicazioni (Wofi)",
        "lock": "Blocca schermo (Hyprlock)",
    },
    "ru": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Добро пожаловать в современное, быстрое и эстетичное рабочее окружение Hyprland. Выберите язык для продолжения.",
        "badge": "Grit Dotfiles Beta",
        "next": "Далее  ➔",
        "back": "⬅  Назад",
        "finish": "Запустить рабочий стол  🚀",
        "open_settings": "Открыть настройки",
        "shortcuts_title": "Основные горячие клавиши",
        "shortcuts_desc": "Используйте эти сочетания клавиш для быстрой навигации и запуска программ:",
        "control_title": "Уведомления и Центр управления",
        "control_desc": "Полный контроль над вашей системой под рукой:",
        "control_tip1": "🔔 <b>Уведомления:</b> Нажмите на колокольчик в верхней панели или переместите курсор в <b>правый нижний угол</b>.",
        "control_tip2": "⚡ <b>Быстрые действия:</b> Ночной свет, отключение звука, скриншот и блокировка экрана в один клик.",
        "control_tip3": "🎨 <b>Верхняя панель:</b> Рабочие столы и Музыка слева, Логотип в центре, Система и Часы справа.",
        "show_on_startup": "Показывать этот экран приветствия при запуске системы",
        "step1": "Язык",
        "step2": "Клавиши",
        "step3": "Функции",
        "term": "Терминал (Kitty)",
        "files": "Файловый менеджер (Dolphin)",
        "menu": "Меню приложений (Wofi)",
        "lock": "Блокировка экрана (Hyprlock)",
    },
    "pt": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "Bem-vindo ao seu ambiente de trabalho Hyprland moderno, rápido e estético. Por favor, selecione seu idioma.",
        "badge": "Grit Dotfiles Beta",
        "next": "Avançar  ➔",
        "back": "⬅  Voltar",
        "finish": "Iniciar Desktop  🚀",
        "open_settings": "Abrir Configurações",
        "shortcuts_title": "Atalhos de Teclado Essenciais",
        "shortcuts_desc": "Use estes atalhos para navegar no sistema e iniciar aplicativos rapidamente:",
        "control_title": "Notificações &amp; Centro de Controle",
        "control_desc": "Tudo o que você precisa para controlar seu desktop:",
        "control_tip1": "🔔 <b>Notificações:</b> Clique no sino na barra superior ou mova o mouse para o <b>canto inferior direito</b>.",
        "control_tip2": "⚡ <b>Ações Rápidas:</b> Luz noturna, mudo, captura de tela e bloqueio de tela com um clique.",
        "control_tip3": "🎨 <b>Barra Superior:</b> Áreas de trabalho &amp; Música à esquerda, Logo no centro, Sistema &amp; Relógio à direita.",
        "show_on_startup": "Mostrar esta tela de boas-vindas na inicialização",
        "step1": "Idioma",
        "step2": "Atalhos",
        "step3": "Recursos",
        "term": "Terminal (Kitty)",
        "files": "Gerenciador de Arquivos (Dolphin)",
        "menu": "Menu de Aplicativos (Wofi)",
        "lock": "Bloquear Tela (Hyprlock)",
    },
    "zh": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "欢迎使用现代、快速且美观的 Hyprland 桌面环境。请选择您的语言以继续。",
        "badge": "Grit Dotfiles Beta",
        "next": "下一步  ➔",
        "back": "⬅  返回",
        "finish": "启动桌面  🚀",
        "open_settings": "打开设置",
        "shortcuts_title": "常用快捷键",
        "shortcuts_desc": "使用这些快捷键可以快速在系统中导航和启动应用程序：",
        "control_title": "通知与控制中心",
        "control_desc": "触手可及的桌面全局控制：",
        "control_tip1": "🔔 <b>通知与侧边栏：</b> 点击顶栏的铃铛图标或将鼠标移动到<b>右下角</b>。",
        "control_tip2": "⚡ <b>快捷操作：</b> 一键切换夜间模式、静音、屏幕截图和锁屏。",
        "control_tip3": "🎨 <b>顶部状态栏：</b> 左侧为工作区与音乐，中间为发行版图标，右侧为系统与时间。",
        "show_on_startup": "开机时显示此欢迎屏幕",
        "step1": "语言选择",
        "step2": "快捷键",
        "step3": "功能介绍",
        "term": "终端 (Kitty)",
        "files": "文件管理器 (Dolphin)",
        "menu": "应用程序菜单 (Wofi)",
        "lock": "锁定屏幕 (Hyprlock)",
    },
    "ja": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "モダンで高速、そして洗練された Hyprland デスクトップ環境へようこそ。言語を選択してください。",
        "badge": "Grit Dotfiles Beta",
        "next": "次へ  ➔",
        "back": "⬅  戻る",
        "finish": "デスクトップを開始  🚀",
        "open_settings": "設定を開く",
        "shortcuts_title": "基本的なショートカットキー",
        "shortcuts_desc": "システムの操作やアプリの起動を素早く行うためのショートカット：",
        "control_title": "通知 &amp; コントロールセンター",
        "control_desc": "デスクトップのすべての操作を指先ひとつで：",
        "control_tip1": "🔔 <b>通知とサイドバー：</b> 上部バーのベルアイコンをクリックするか、マウスを<b>右下隅</b>に移動します。",
        "control_tip2": "⚡ <b>クイックアクション：</b> ナイトライト、ミュート、スクリーンショット、画面ロックをワンクリックで。",
        "control_tip3": "🎨 <b>トップバー：</b> 左側にワークスペースと音楽、中央にロゴ、右側にシステムと時計。",
        "show_on_startup": "システム起動時にこのウェルカム画面を表示する",
        "step1": "言語選択",
        "step2": "ショートカット",
        "step3": "機能紹介",
        "term": "ターミナル (Kitty)",
        "files": "ファイルマネージャー (Dolphin)",
        "menu": "アプリメニュー (Wofi)",
        "lock": "画面ロック (Hyprlock)",
    },
    "ar": {
        "welcome_title": "Welcome Grit Dots !",
        "welcome_desc": "مرحبًا بك في بيئة سطح المكتب Hyprland الحديثة والسريعة والجميلة. يرجى اختيار لغتك للمتابعة.",
        "badge": "Grit Dotfiles Beta",
        "next": "التالي  ➔",
        "back": "⬅  رجوع",
        "finish": "بدء سطح المكتب  🚀",
        "open_settings": "فتح الإعدادات",
        "shortcuts_title": "اختصارات لوحة المفاتيح الأساسية",
        "shortcuts_desc": "استخدم هذه الاختصارات للتنقل وتشغيل التطبيقات بسرعة:",
        "control_title": "مركز الإشعارات والتحكم",
        "control_desc": "تحكم كامل في سطح مكتبك بلمسة واحدة:",
        "control_tip1": "🔔 <b>الإشعارات:</b> انقر على رمز الجرس في الشريط العلوي أو حرّك الماوس إلى <b>الزاوية اليمنى السفلية</b>.",
        "control_tip2": "⚡ <b>الإجراءات السريعة:</b> الإضاءة الليلية، كتم الصوت، لقطة الشاشة وقفل الشاشة بنقرة واحدة.",
        "control_tip3": "🎨 <b>الشريط العلوي:</b> مساحات العمل والموسيقى يسارًا، الشعار وسطًا، النظام والساعة يمينًا.",
        "show_on_startup": "إظهار شاشة الترحيب هذه عند بدء تشغيل النظام",
        "step1": "اللغة",
        "step2": "الاختصارات",
        "step3": "الميزات",
        "term": "الطرفية (Kitty)",
        "files": "مدير الملفات (Dolphin)",
        "menu": "قائمة التطبيقات (Wofi)",
        "lock": "قفل الشاشة (Hyprlock)",
    },
}

def load_settings():
    if CONTRACT_PATH.exists():
        try:
            return json.loads(CONTRACT_PATH.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}

def save_settings(patch):
    data = load_settings()
    data.update(patch)
    try:
        CONTRACT_PATH.parent.mkdir(parents=True, exist_ok=True)
        CONTRACT_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        sig = os.environ.get("HYPRLAND_INSTANCE_SIGNATURE")
        if sig:
            subprocess.run(["ags", "request", "-i", f"ags-{sig}", "reload"], check=False,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        subprocess.run(["ags", "request", "reload"], check=False, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except Exception:
        pass

class WelcomeWindow(Gtk.ApplicationWindow):
    def __init__(self, app):
        super().__init__(application=app, title="Welcome Grit Dots !")
        self.set_default_size(780, 560)
        self.set_resizable(False)
        
        saved = load_settings()
        self.lang = saved.get("language", "tr")
        if self.lang not in TEXTS:
            self.lang = "tr"
            
        self.show_startup = saved.get("show_welcome", True) is not False
        self.current_step = 0
        
        self._setup_css()
        self._build_ui()

    def _t(self, key):
        t_dict = TEXTS.get(self.lang, TEXTS["en"])
        return t_dict.get(key, TEXTS["en"].get(key, key))

    @staticmethod
    def _setup_css():
        css_data = """
        window {
            background-color: #121413;
            color: #e6e6e6;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .main-container {
            padding: 32px 36px 24px 36px;
        }
        .hero-title {
            font-size: 28px;
            font-weight: 800;
            color: #ffffff;
            letter-spacing: -0.5px;
        }
        .hero-desc {
            font-size: 13.5px;
            color: #9aa09b;
            line-height: 1.5;
            margin-top: 4px;
        }
        .badge-capsule {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 999px;
            padding: 3px 12px;
            font-size: 11px;
            font-weight: 700;
            color: #4ade80;
            letter-spacing: 0.5px;
        }
        .step-pill {
            padding: 6px 14px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            background: rgba(255, 255, 255, 0.04);
            color: #71717a;
            transition: all 200ms ease;
        }
        .step-pill.active {
            background: rgba(255, 255, 255, 0.14);
            color: #ffffff;
            border: 1px solid rgba(255, 255, 255, 0.18);
        }
        .content-card {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.07);
            border-radius: 16px;
            padding: 20px;
        }
        .lang-btn {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 12px;
            padding: 10px 14px;
            font-weight: 600;
            font-size: 13px;
            color: #d4d4d8;
            transition: all 150ms ease;
        }
        .lang-btn:hover {
            background: rgba(255, 255, 255, 0.09);
            border-color: rgba(255, 255, 255, 0.18);
            color: #ffffff;
        }
        .lang-btn.selected {
            background: rgba(74, 222, 128, 0.15);
            border: 1px solid #4ade80;
            color: #4ade80;
        }
        .key-row {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 12px;
            padding: 12px 18px;
        }
        .key-badge {
            background: #27272a;
            border: 1px solid #3f3f46;
            border-bottom: 2px solid #52525b;
            border-radius: 8px;
            padding: 4px 10px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 12.5px;
            font-weight: 700;
            color: #fafafa;
        }
        .tip-card {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.07);
            border-radius: 12px;
            padding: 14px 16px;
            font-size: 13px;
            line-height: 1.45;
            color: #d4d4d8;
        }
        .btn-primary {
            background: #ffffff;
            color: #121413;
            font-weight: 700;
            font-size: 13.5px;
            border-radius: 10px;
            padding: 10px 22px;
            border: none;
            transition: all 150ms ease;
        }
        .btn-primary:hover {
            background: #e4e4e7;
        }
        .btn-secondary {
            background: rgba(255, 255, 255, 0.06);
            color: #d4d4d8;
            font-weight: 600;
            font-size: 13px;
            border-radius: 10px;
            padding: 9px 18px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.12);
            color: #ffffff;
        }
        """
        provider = Gtk.CssProvider()
        provider.load_from_data(css_data.encode("utf-8"))
        Gtk.StyleContext.add_provider_for_display(
            Gdk.Display.get_default(),
            provider,
            Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION
        )

    def _build_ui(self):
        main_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=20)
        main_box.add_css_class("main-container")
        self.set_child(main_box)

        # Header Area
        top_header = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL)
        
        title_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=3)
        self.title_lbl = Gtk.Label(label=self._t("welcome_title"), xalign=0)
        self.title_lbl.add_css_class("hero-title")
        
        self.desc_lbl = Gtk.Label(label=self._t("welcome_desc"), xalign=0)
        self.desc_lbl.add_css_class("hero-desc")
        self.desc_lbl.set_wrap(True)
        self.desc_lbl.set_max_width_chars(65)
        
        title_box.append(self.title_lbl)
        title_box.append(self.desc_lbl)
        top_header.append(title_box)

        badge_box = Gtk.Box(valign=Gtk.Align.START, halign=Gtk.Align.END, hexpand=True)
        self.badge_lbl = Gtk.Label(label=self._t("badge"))
        self.badge_lbl.add_css_class("badge-capsule")
        badge_box.append(self.badge_lbl)
        top_header.append(badge_box)

        main_box.append(top_header)

        # Stepper Indicator
        stepper = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8)
        self.step_pills = []
        for i, step_key in enumerate(["step1", "step2", "step3"]):
            pill = Gtk.Label(label=f"{i+1}. {self._t(step_key)}")
            pill.add_css_class("step-pill")
            if i == 0:
                pill.add_css_class("active")
            stepper.append(pill)
            self.step_pills.append(pill)
        main_box.append(stepper)

        # Stack Pages
        self.stack = Gtk.Stack()
        self.stack.set_transition_type(Gtk.StackTransitionType.SLIDE_LEFT_RIGHT)
        self.stack.set_transition_duration(250)
        self.stack.set_vexpand(True)

        # Page 1: Language Selection
        self.page1 = self._build_page1_language()
        self.stack.add_named(self.page1, "page1")

        # Page 2: Shortcuts
        self.page2 = self._build_page2_shortcuts()
        self.stack.add_named(self.page2, "page2")

        # Page 3: Features & Control Center
        self.page3 = self._build_page3_features()
        self.stack.add_named(self.page3, "page3")

        main_box.append(self.stack)

        # Bottom Bar (Navigation & Startup Checkbox)
        bottom_bar = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=12)
        bottom_bar.set_margin_top(6)

        self.startup_check = Gtk.CheckButton(label=self._t("show_on_startup"))
        self.startup_check.set_active(self.show_startup)
        self.startup_check.connect("toggled", self._on_startup_toggled)
        self.startup_check.set_valign(Gtk.Align.CENTER)
        bottom_bar.append(self.startup_check)

        nav_btns = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=10, halign=Gtk.Align.END, hexpand=True)
        
        self.back_btn = Gtk.Button(label=self._t("back"))
        self.back_btn.add_css_class("btn-secondary")
        self.back_btn.connect("clicked", self._on_back_clicked)
        self.back_btn.set_visible(False)
        nav_btns.append(self.back_btn)

        self.next_btn = Gtk.Button(label=self._t("next"))
        self.next_btn.add_css_class("btn-primary")
        self.next_btn.connect("clicked", self._on_next_clicked)
        nav_btns.append(self.next_btn)

        bottom_bar.append(nav_btns)
        main_box.append(bottom_bar)

    def _build_page1_language(self):
        card = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=14)
        card.add_css_class("content-card")

        grid = Gtk.FlowBox()
        grid.set_valign(Gtk.Align.CENTER)
        grid.set_selection_mode(Gtk.SelectionMode.NONE)
        grid.set_max_children_per_line(4)
        grid.set_min_children_per_line(3)
        grid.set_row_spacing(10)
        grid.set_column_spacing(10)
        grid.set_homogeneous(True)

        self.lang_buttons = {}
        for code, name, flag in LANGUAGES:
            btn = Gtk.Button()
            btn.add_css_class("lang-btn")
            if code == self.lang:
                btn.add_css_class("selected")
            
            box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8, halign=Gtk.Align.CENTER)
            flag_lbl = Gtk.Label(label=flag)
            name_lbl = Gtk.Label(label=name)
            box.append(flag_lbl)
            box.append(name_lbl)
            btn.set_child(box)

            btn.connect("clicked", self._select_language, code)
            grid.append(btn)
            self.lang_buttons[code] = btn

        card.append(grid)
        return card

    def _build_page2_shortcuts(self):
        card = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=10)
        card.add_css_class("content-card")

        header = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=2)
        self.short_title_lbl = Gtk.Label(label=self._t("shortcuts_title"), xalign=0)
        self.short_title_lbl.set_markup(f"<b>{self._t('shortcuts_title')}</b>")
        self.short_desc_lbl = Gtk.Label(label=self._t("shortcuts_desc"), xalign=0)
        self.short_desc_lbl.add_css_class("hero-desc")
        header.append(self.short_title_lbl)
        header.append(self.short_desc_lbl)
        card.append(header)

        # Key Rows
        self.shortcut_rows = [
            ("term", "Super + Enter", "utilities-terminal-symbolic"),
            ("files", "Super + E", "system-file-manager-symbolic"),
            ("menu", "Super + Space", "view-app-grid-symbolic"),
            ("settings", "Super + A", "preferences-system-symbolic"),
            ("secret_move", "Super + Shift + S", "security-high-symbolic"),
            ("secret_toggle", "Super + Alt + S", "view-conceal-symbolic"),
            ("lock", "Super + L", "system-lock-screen-symbolic"),
        ]

        self.row_labels = {}
        for key_code, key_combo, icon_name in self.shortcut_rows:
            row = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=12)
            row.add_css_class("key-row")

            icon = Gtk.Image.new_from_icon_name(icon_name)
            icon.set_pixel_size(20)
            row.append(icon)

            lbl = Gtk.Label(label=self._t(key_code), xalign=0, hexpand=True)
            lbl.set_css_classes(["fw-bold"])
            self.row_labels[key_code] = lbl
            row.append(lbl)

            combo_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=4)
            for part in key_combo.split(" + "):
                k_badge = Gtk.Label(label=part)
                k_badge.add_css_class("key-badge")
                combo_box.append(k_badge)
                if part != key_combo.split(" + ")[-1]:
                    plus = Gtk.Label(label="+")
                    plus.set_css_classes(["hero-desc"])
                    combo_box.append(plus)

            row.append(combo_box)
            card.append(row)

        return card

    def _build_page3_features(self):
        card = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=12)
        card.add_css_class("content-card")

        header = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=2)
        self.feat_title_lbl = Gtk.Label(label=self._t("control_title"), xalign=0)
        self.feat_title_lbl.set_markup(f"<b>{self._t('control_title')}</b>")
        self.feat_desc_lbl = Gtk.Label(label=self._t("control_desc"), xalign=0)
        self.feat_desc_lbl.add_css_class("hero-desc")
        header.append(self.feat_title_lbl)
        header.append(self.feat_desc_lbl)
        card.append(header)

        # 3 Tip cards
        self.tip1 = Gtk.Label(xalign=0)
        self.tip1.set_markup(self._t("control_tip1"))
        self.tip1.set_wrap(True)
        self.tip1.add_css_class("tip-card")
        card.append(self.tip1)

        self.tip2 = Gtk.Label(xalign=0)
        self.tip2.set_markup(self._t("control_tip2"))
        self.tip2.set_wrap(True)
        self.tip2.add_css_class("tip-card")
        card.append(self.tip2)

        self.tip3 = Gtk.Label(xalign=0)
        self.tip3.set_markup(self._t("control_tip3"))
        self.tip3.set_wrap(True)
        self.tip3.add_css_class("tip-card")
        card.append(self.tip3)

        # Open Settings Shortcut Button
        settings_row = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=10, halign=Gtk.Align.START)
        settings_row.set_margin_top(4)
        self.open_set_btn = Gtk.Button(label=f"⚙️  {self._t('open_settings')}")
        self.open_set_btn.add_css_class("btn-secondary")
        self.open_set_btn.connect("clicked", lambda _b: subprocess.Popen(["python3", str(CONFIG_DIR / "app.py")]))
        settings_row.append(self.open_set_btn)
        card.append(settings_row)

        return card

    def _select_language(self, _btn, lang_code):
        self.lang = lang_code
        save_settings({"language": lang_code})

        for c, b in self.lang_buttons.items():
            if c == lang_code:
                b.add_css_class("selected")
            else:
                b.remove_css_class("selected")

        self._update_all_labels()

    def _update_all_labels(self):
        self.title_lbl.set_text(self._t("welcome_title"))
        self.desc_lbl.set_text(self._t("welcome_desc"))
        self.badge_lbl.set_text(self._t("badge"))
        
        for i, step_key in enumerate(["step1", "step2", "step3"]):
            self.step_pills[i].set_text(f"{i+1}. {self._t(step_key)}")

        self.startup_check.set_label(self._t("show_on_startup"))
        self.back_btn.set_label(self._t("back"))
        
        if self.current_step == 2:
            self.next_btn.set_label(self._t("finish"))
        else:
            self.next_btn.set_label(self._t("next"))

        # Page 2 labels
        self.short_title_lbl.set_markup(f"<b>{self._t('shortcuts_title')}</b>")
        self.short_desc_lbl.set_text(self._t("shortcuts_desc"))
        for k, lbl in self.row_labels.items():
            lbl.set_text(self._t(k))

        # Page 3 labels
        self.feat_title_lbl.set_markup(f"<b>{self._t('control_title')}</b>")
        self.feat_desc_lbl.set_text(self._t("control_desc"))
        self.tip1.set_markup(self._t("control_tip1"))
        self.tip2.set_markup(self._t("control_tip2"))
        self.tip3.set_markup(self._t("control_tip3"))
        if hasattr(self, "open_set_btn"):
            self.open_set_btn.set_label(f"⚙️  {self._t('open_settings')}")

    def _on_next_clicked(self, _btn):
        if self.current_step < 2:
            self.current_step += 1
            self.stack.set_visible_child_name(f"page{self.current_step + 1}")
            self.back_btn.set_visible(True)
            if self.current_step == 2:
                self.next_btn.set_label(self._t("finish"))
            self._update_stepper()
        else:
            # Finish
            self.close()

    def _on_back_clicked(self, _btn):
        if self.current_step > 0:
            self.current_step -= 1
            self.stack.set_visible_child_name(f"page{self.current_step + 1}")
            if self.current_step == 0:
                self.back_btn.set_visible(False)
            self.next_btn.set_label(self._t("next"))
            self._update_stepper()

    def _update_stepper(self):
        for i, pill in enumerate(self.step_pills):
            if i == self.current_step:
                pill.add_css_class("active")
            else:
                pill.remove_css_class("active")

    def _on_startup_toggled(self, check):
        active = check.get_active()
        self.show_startup = active
        save_settings({"show_welcome": active})

class WelcomeApp(Gtk.Application):
    def __init__(self):
        super().__init__(
            application_id="com.yigitdogu.GritWelcome",
            flags=Gio.ApplicationFlags.NON_UNIQUE
        )

    def do_activate(self):
        win = WelcomeWindow(self)
        win.present()

if __name__ == "__main__":
    app = WelcomeApp()
    app.run(None)
