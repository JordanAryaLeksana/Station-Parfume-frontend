import csv
import sys
from pathlib import Path

from PIL import Image

map_csv, poster_dir, out_dir = map(Path, sys.argv[1:4])
out_dir.mkdir(parents=True, exist_ok=True)

lines = [l for l in map_csv.read_text(encoding="utf-8").splitlines() if l and not l.startswith("#")]

SIZE = 800
made = []
for row in csv.DictReader(lines):
    im = Image.open(poster_dir / row["file"]).convert("RGB")
    W, H = im.size

    top, bottom = round(0.025 * H), round(0.78 * H)
    side = bottom - top
    left = round((W - side) / 2)
    card = im.crop((left, top, left + side, bottom)).resize((SIZE, SIZE), Image.LANCZOS)
    card.save(out_dir / f"{row['poster']}-card.jpg", quality=82, optimize=True, progressive=True)

    side = round(0.52 * H)
    left, top = round((W - side) / 2), round(0.20 * H)
    detail = im.crop((left, top, left + side, top + side)).resize((SIZE, SIZE), Image.LANCZOS)
    detail.save(out_dir / f"{row['poster']}-detail.jpg", quality=82, optimize=True, progressive=True)
    made.append(row["poster"])

print(f"made {len(made)} posters:")
print(" ".join(made))
