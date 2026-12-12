import sys
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

SIZE = 800
WHITE = 245
FEATHER = 60

source, slug = Path(sys.argv[1]), sys.argv[2]
out = Path(__file__).resolve().parents[2] / "public/products/botol" / f"{slug}.jpg"


def without_white_bars(im):
    px = im.load()
    darkest = [min(min(px[x, y]) for y in range(0, im.height, 2)) for x in range(im.width)]
    photo = [x for x in range(im.width) if darkest[x] < WHITE]
    left = photo[0]
    right = next(
        (x for x in range(left, im.width) if all(d >= WHITE for d in darkest[x : x + 4])),
        im.width,
    )
    if left == 0 and right == im.width:
        return im
    return im.crop((left + 3, 0, right - 3, im.height))


def squared(im):
    if im.width >= im.height:
        left = (im.width - im.height) // 2
        return im.crop((left, 0, left + im.height, im.height))
    side = im.height
    out = im.resize((side, side), Image.BICUBIC).filter(ImageFilter.GaussianBlur(40 * side / 640))
    feather = round(FEATHER * side / 640)
    ramp = Image.linear_gradient("L").rotate(90, expand=True).resize((feather, side))
    mask = Image.new("L", im.size, 255)
    mask.paste(ramp, (0, 0))
    mask.paste(ramp.transpose(Image.FLIP_LEFT_RIGHT), (im.width - feather, 0))
    out.paste(im, ((side - im.width) // 2, 0), mask)
    return out


im = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
photo = squared(without_white_bars(im)).resize((SIZE, SIZE), Image.LANCZOS)
out.parent.mkdir(parents=True, exist_ok=True)
photo.save(out, quality=82, optimize=True, progressive=True)
print(f"{out} from {source.name} ({im.width}x{im.height})")
