import csv
import html
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

poster_csv, perfume_csv, poster_dir, out_dir = map(Path, sys.argv[1:5])
poster_of = json.loads(
    (Path(__file__).resolve().parents[2] / "src/features/catalog/product-posters.json").read_text(encoding="utf-8")
)

SIZE = 800
HEAD = 320
PER_SHEET = 20
INK = (44, 39, 35)
CREAM = (244, 238, 227)
FONTS = (
    "https://fonts.googleapis.com/css2"
    "?family=Fraunces:ital,wght,SOFT@0,100..900,0..100;1,100..900,0..100"
    "&family=Plus+Jakarta+Sans:wght@200..800&display=block"
)

PAGE = """<!doctype html>
<meta charset="utf-8">
<link rel="stylesheet" href="__FONTS__">
<style>
  * { margin: 0; }
  html { background: #fff; color: #000; }
  body { width: __SIZE__px; visibility: hidden; }
  section { position: relative; height: __HEAD__px; overflow: hidden; }
  section > div {
    position: absolute; inset: 122px 0 auto; translate: 0 -50%;
    display: flex; flex-direction: column; align-items: center;
  }
  h1 {
    font: 430 70px/1.14 Fraunces; font-variation-settings: "SOFT" 100;
    font-variant-numeric: lining-nums; text-transform: uppercase;
    letter-spacing: 0.14em; padding-left: 0.14em; word-spacing: -0.06em;
    text-align: center; text-wrap: balance; white-space: nowrap;
    text-box: trim-both cap alphabetic;
  }
  p {
    display: flex; align-items: center; gap: 16px; margin-top: 22px;
    font: 600 14px "Plus Jakarta Sans"; letter-spacing: 0.32em; text-transform: uppercase;
    white-space: nowrap; text-box: trim-both cap alphabetic;
  }
  p::before, p::after { content: ""; width: 46px; height: 1.5px; background: currentColor; }
  p .brand { padding-left: 0.32em; }
  p .mark { width: 6px; height: 6px; background: currentColor; rotate: 45deg; }
  p .grade {
    font: italic 400 23px Fraunces; font-variation-settings: "SOFT" 100;
    letter-spacing: 0.01em; text-transform: none;
  }
</style>
<body>__CELLS__</body>
<script>
  const fits = (el, sizes, ok) =>
    sizes.some((size) => {
      el.style.fontSize = size + "px";
      return ok();
    });
  const lines = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return new Set(Array.from(range.getClientRects(), (rect) => Math.round(rect.top))).size;
  };
  const fonts = ['430 70px Fraunces', 'italic 400 23px Fraunces', '600 14px "Plus Jakarta Sans"'];
  Promise.all(fonts.map((font) => document.fonts.load(font))).then((loaded) => {
    if (loaded.some((faces) => faces.length === 0)) return;
    for (const name of document.querySelectorAll("h1")) {
      if (fits(name, [70, 64, 58], () => name.offsetWidth <= 640)) continue;
      name.style.whiteSpace = "normal";
      name.style.maxWidth = "600px";
      fits(name, [60, 56, 52, 48, 44], () => lines(name) <= 2);
    }
    document.body.style.visibility = "visible";
  });
</script>
"""


def table(path):
    lines = [l for l in path.read_text(encoding="utf-8").splitlines() if l and not l.startswith("#")]
    return list(csv.DictReader(lines))


def save(im, path, quality=82):
    im.save(path, quality=quality, optimize=True, progressive=True)


def square(im, top, side):
    left = round((im.width - side) / 2)
    return im.crop((left, top, left + side, top + side)).resize((SIZE, SIZE), Image.LANCZOS)


def without_title(im):
    k = im.width / 1408
    x1, y1, x2, y2 = round(300 * k), round(40 * k), round(1110 * k), round(114 * k)
    w, h = x2 - x1, y2 - y1
    pad, edge = round(6 * k), round(4 * k)
    above = im.crop((x1, y1 - pad, x2, y1)).resize((w, 1), Image.BOX).resize((w, h))
    below = im.crop((x1, y2, x2, y2 + pad)).resize((w, 1), Image.BOX).resize((w, h))
    wall = Image.composite(below, above, Image.linear_gradient("L").resize((w, h)))
    cover = Image.new("L", (w, h), 0)
    cover.paste(255, (edge, edge, w - edge, h - edge))
    out = im.copy()
    out.paste(wall.filter(ImageFilter.GaussianBlur(3)), (x1, y1), cover.filter(ImageFilter.GaussianBlur(edge / 2)))
    return out


def cell(perfume):
    grade = ""
    if perfume["grade"] == "exclusive":
        grade = '<span class="mark"></span><span class="grade">Exclusive</span>'
    name = html.escape(perfume["name"])
    return f'<section><div><h1>{name}</h1><p><span class="brand">Station Parfume</span>{grade}</p></div></section>'


def lettering(perfumes, work):
    masks = []
    for start in range(0, len(perfumes), PER_SHEET):
        part = perfumes[start : start + PER_SHEET]
        page, shot = work / "sheet.html", work / "sheet.png"
        cells = "".join(cell(perfume) for perfume in part)
        page.write_text(
            PAGE.replace("__FONTS__", html.escape(FONTS))
            .replace("__SIZE__", str(SIZE))
            .replace("__HEAD__", str(HEAD))
            .replace("__CELLS__", cells),
            encoding="utf-8",
        )
        subprocess.run(
            [
                "google-chrome",
                "--headless",
                "--disable-gpu",
                "--hide-scrollbars",
                "--no-first-run",
                f"--user-data-dir={work / 'chrome'}",
                "--force-device-scale-factor=2",
                f"--window-size={SIZE},{HEAD * len(part) + 200}",
                "--virtual-time-budget=10000",
                f"--screenshot={shot}",
                page.as_uri(),
            ],
            check=True,
            capture_output=True,
        )
        sheet = ImageChops.invert(Image.open(shot).convert("L"))
        for i in range(len(part)):
            mask = sheet.crop((0, i * HEAD * 2, SIZE * 2, (i + 1) * HEAD * 2))
            masks.append(mask.resize((SIZE, HEAD), Image.LANCZOS))
    return masks


out_dir.mkdir(parents=True, exist_ok=True)
(out_dir / "poster").mkdir(exist_ok=True)

scenes = {}
for row in table(poster_csv):
    im = Image.open(poster_dir / row["file"]).convert("RGB")
    H = im.height
    top = round(0.025 * H)
    scenes[row["poster"]] = square(without_title(im), top, round(0.78 * H) - top)
    save(scenes[row["poster"]], out_dir / f"{row['poster']}-scene.jpg")
    save(square(im, round(0.20 * H), round(0.52 * H)), out_dir / f"{row['poster']}-detail.jpg")

active = {row["group_code"]: row for row in table(perfume_csv) if row["aktif"] != "tidak"}
perfumes = []
for slug, poster in poster_of.items():
    if slug not in active:
        sys.exit(f"{slug}: not an active perfume in {perfume_csv}")
    if poster not in scenes:
        sys.exit(f"{slug}: poster {poster} is not in {poster_csv}")
    perfumes.append({"slug": slug, "poster": poster, "name": active[slug]["group"], "grade": active[slug]["grade"]})

with tempfile.TemporaryDirectory() as work:
    masks = lettering(perfumes, Path(work))

for perfume, mask in zip(perfumes, masks):
    box = mask.getbbox()
    if not box:
        sys.exit("no lettering came back: the fonts did not load (Google Fonts needs a connection)")
    if box[0] < 56 or box[1] < 28 or box[2] > SIZE - 56 or box[3] > 222:
        sys.exit(f"{perfume['slug']}: the name does not fit above the bottles: {perfume['name']}")
    scene = scenes[perfume["poster"]]
    cover = Image.new("L", scene.size, 0)
    cover.paste(mask, (0, 0))
    wall = scene.crop((100, 20, 700, 200)).convert("L").resize((1, 1), Image.BOX).getpixel((0, 0))
    if wall < 110:
        paint = Image.new("RGB", scene.size, CREAM)
    else:
        paint = ImageChops.multiply(scene, Image.new("RGB", scene.size, INK))
    save(Image.composite(paint, scene, cover), out_dir / "poster" / f"{perfume['slug']}.jpg", 86)

print(f"made {len(scenes)} posters:")
print(" ".join(scenes))
print(f"made {len(perfumes)} named posters in {out_dir / 'poster'}")
unnamed = sorted(set(active) - set(poster_of))
if unnamed:
    print("active perfumes without a poster (add them to product-posters.json):", " ".join(unnamed))
