#!/usr/bin/env python3
# -------------------------------------------------------
# AGS Official Weather Script
# Google Weather'ın ana veri sağlayıcısı olan Weather.com (The Weather Channel)
# API'si üzerinden 1:1 Google verisi çeker.
# -------------------------------------------------------
import sys, json, urllib.request, urllib.parse, os, time

CONF       = os.path.expanduser("~/.config/ags/settings.json")
CACHE      = os.path.expanduser("~/.cache/ags_weather.cache")
CACHE_AGE  = 60 # saniye
API_KEY    = "e1f10a1e78da46f5b10a1e78da96f525"

WMO_TR = {
    0: "Güneşli", 1: "Çoğunlukla Açık", 2: "Parçalı Bulutlu", 3: "Kapalı",
    45: "Sisli", 48: "Kırağı Sisi",
    51: "Hafif Çisenti", 53: "Çisenti", 55: "Yoğun Çisenti",
    61: "Hafif Yağmur", 63: "Yağmur", 65: "Yoğun Yağmur",
    71: "Hafif Kar", 73: "Kar", 75: "Yoğun Kar", 77: "Kar Taneleri",
    80: "Sağanak", 81: "Kuvvetli Sağanak", 82: "Şiddetli Sağanak",
    85: "Kar Sağanağı", 86: "Yoğun Kar Sağanağı",
    95: "Gök Gürültülü Fırtına", 96: "Fırtınalı Dolu", 99: "Şiddetli Fırtına",
}

def get_target_city():
    try:
        with open(CONF, encoding="utf-8") as f:
            d = json.load(f)
        c = d.get("city", "").strip()
        if c and c != "auto":
            return c
    except Exception:
        pass
    return None

def fetch_weather_com(city_name):
    # 1. Location search via Weather.com API (Google Weather provider)
    enc = urllib.parse.quote(city_name)
    loc_url = f"https://api.weather.com/v3/location/search?query={enc}&locationType=city&language=tr-TR&format=json&apiKey={API_KEY}"
    req_loc = urllib.request.Request(loc_url, headers={"User-Agent": "Mozilla/5.0"})
    
    lat = None
    lon = None
    display_name = city_name
    
    with urllib.request.urlopen(req_loc, timeout=3) as r:
        loc_data = json.loads(r.read().decode("utf-8"))
        locs = loc_data.get("location", {})
        lats = locs.get("latitude", [])
        lons = locs.get("longitude", [])
        names = locs.get("address", [])
        if lats and lons:
            lat = lats[0]
            lon = lons[0]
            if names:
                display_name = names[0].split(",")[0].strip()

    if lat is None or lon is None:
        return None

    # 2. Current observations from Weather.com
    obs_url = f"https://api.weather.com/v3/wx/observations/current?geocode={lat},{lon}&format=json&units=m&language=tr-TR&apiKey={API_KEY}"
    req_obs = urllib.request.Request(obs_url, headers={"User-Agent": "Mozilla/5.0"})
    
    with urllib.request.urlopen(req_obs, timeout=3) as r:
        obs = json.loads(r.read().decode("utf-8"))
        temp = obs.get("temperature", 0)
        cond = obs.get("wxPhraseLong", "Açık")
        wind = obs.get("windSpeed", 0)
        hum = obs.get("relativeHumidity", 0)
        temp_str = f"+{temp}°C" if temp > 0 else f"{temp}°C"
        return f"{display_name}|{temp_str}|{cond}|↓{wind}km/h|%{hum}"

def fetch_open_meteo_fallback(city_name):
    try:
        enc = urllib.parse.quote(city_name)
        geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={enc}&count=1&language=tr&format=json"
        req_geo = urllib.request.Request(geo_url, headers={"User-Agent": "curl/7.68.0"})
        with urllib.request.urlopen(req_geo, timeout=3) as r:
            geo = json.loads(r.read().decode("utf-8"))
            results = geo.get("results", [])
            if results:
                lat = results[0]["latitude"]
                lon = results[0]["longitude"]
                w_url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,weathercode,windspeed_10m,relativehumidity_2m&wind_speed_unit=kmh&temperature_unit=celsius&timezone=auto"
                req_w = urllib.request.Request(w_url, headers={"User-Agent": "curl/7.68.0"})
                with urllib.request.urlopen(req_w, timeout=3) as rw:
                    wdata = json.loads(rw.read().decode("utf-8"))["current"]
                    t = round(wdata["temperature_2m"])
                    code = wdata["weathercode"]
                    w = round(wdata["windspeed_10m"])
                    h = round(wdata["relativehumidity_2m"])
                    cond = WMO_TR.get(int(code), "Açık")
                    temp_str = f"+{t}°C" if t > 0 else f"{t}°C"
                    return f"{city_name}|{temp_str}|{cond}|↓{w}km/h|%{h}"
    except Exception:
        pass
    return f"{city_name}|--|Veri yok|--|--"

# Cache check
if os.path.exists(CACHE):
    age = time.time() - os.path.getmtime(CACHE)
    if age < CACHE_AGE:
        with open(CACHE, encoding="utf-8") as f:
            print(f.read().strip(), end="")
        sys.exit(0)

city = get_target_city() or "Niğde"
out = None

# Primary: Weather.com (Google's official data provider)
try:
    out = fetch_weather_com(city)
except Exception:
    pass

# Fallback: Open-Meteo
if not out:
    out = fetch_open_meteo_fallback(city)

try:
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    with open(CACHE, "w", encoding="utf-8") as f:
        f.write(out)
except Exception:
    pass

print(out, end="")
