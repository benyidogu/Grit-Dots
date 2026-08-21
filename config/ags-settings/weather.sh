#!/usr/bin/env bash
set -u

CONF="/home/yigitdogu/.config/ags/settings.json"
CACHE_FILE="/tmp/ags_weather.cache"
CACHE_AGE=300 # 5 minutes

city=""
if [[ -f "$CONF" ]]; then
    city=$(python3 -c "import json; d=json.load(open('$CONF', encoding='utf-8')); print(d.get('city', ''))" 2>/dev/null || true)
fi

# URL encode city if specified
if [[ -n "$city" && "$city" != "auto" ]]; then
    # URL encode spaces/characters
    encoded_city=$(python3 -c "import urllib.parse; print(urllib.parse.quote('$city'))" 2>/dev/null || echo "$city")
    target="https://wttr.in/${encoded_city}?format=%l|%t|%C|%w|%h&lang=tr"
else
    target="https://wttr.in/?format=%l|%t|%C|%w|%h&lang=tr"
fi

# Check cache if not forcing refresh
if [[ -f "$CACHE_FILE" ]]; then
    now=$(date +%s)
    mtime=$(stat -c %Y "$CACHE_FILE" 2>/dev/null || echo 0)
    if (( now - mtime < CACHE_AGE )); then
        cat "$CACHE_FILE"
        exit 0
    fi
fi

# Fetch from wttr.in
res=$(curl -fsS --max-time 4 "$target" 2>/dev/null || true)

if [[ -n "$res" && "$res" == *"|"* ]]; then
    raw_city=$(echo "$res" | cut -d"|" -f1 | cut -d"," -f1 | tr -d "\n")
    display_city="${city:-$raw_city}"
    rest=$(echo "$res" | cut -d"|" -f2-)
    output="${display_city}|${rest}"
    echo "$output" > "$CACHE_FILE"
    echo "$output"
    exit 0
fi

if [[ -f "$CACHE_FILE" ]]; then
    cat "$CACHE_FILE"
    exit 0
fi

echo "Konum yok|--|Veri yok||"
