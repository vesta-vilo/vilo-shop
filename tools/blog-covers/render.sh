#!/bin/bash
# Renders one cover per published guide article into public/images/blog/<slug>.jpg.
#
#   tools/blog-covers/render.sh /path/to/p5.min.js [slug ...]
#
# p5 is not a dependency of this repo: get p5.min.js (0.10.x) from npm ("npm pack p5@0.10.2")
# and pass its path. With no slugs, every article in src/blog/registry.json that has a pillar
# is rendered. The sketch is chosen by pillar and the seed comes from the article number, so
# re-running gives the same image. Needs Google Chrome and sips (macOS).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
P5="${1:?path to p5.min.js}"; shift || true
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
WORK="$(mktemp -d)"; PROFILE="$(mktemp -d)"
trap 'rm -rf "$WORK" "$PROFILE"' EXIT
cp "$ROOT/tools/blog-covers/cover.html" "$ROOT/tools/blog-covers/sketches.js" "$WORK/"
cp "$P5" "$WORK/p5.min.js"
mkdir -p "$ROOT/public/images/blog"
python3 - "$ROOT" "$@" <<'PY' > "$WORK/jobs.txt"
import json, re, sys
root, want = sys.argv[1], set(sys.argv[2:])
sketch = {"sleep": "blanket", "deep-sleep-rem": "smokerings", "recovery": "horizon", "hrv": "trace",
          "stress": "flowfield", "womens-health": "topography", "circadian": "stripes", "wearables": "hypo"}
for a in json.load(open(root + "/src/blog/registry.json"))["articles"]:
    if a.get("pillar") in sketch and (not want or a["slug"] in want):
        seed = a.get("cover_seed") or int(re.search(r"(\d+)$", a["article_id"]).group(1)) * 101 + 7
        print(a["slug"], sketch[a["pillar"]], seed)
PY
while read -r slug name seed; do
  "$CHROME" --headless=new --user-data-dir="$PROFILE" --disable-component-update \
    --disable-background-networking --no-first-run --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1600,1000 --virtual-time-budget=8000 --timeout=120000 \
    --screenshot="$WORK/$slug.png" "file://$WORK/cover.html?sketch=$name&seed=$seed" >/dev/null 2>&1
  sips -s format jpeg -s formatOptions 82 -Z 1200 "$WORK/$slug.png" --out "$ROOT/public/images/blog/$slug.jpg" >/dev/null
  echo "$slug  $name  seed $seed"
done < "$WORK/jobs.txt"
