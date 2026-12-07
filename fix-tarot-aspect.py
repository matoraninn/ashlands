#!/usr/bin/env python3
"""
Приводит отдельные карты Таро к единому формату 600x900 (2:3).

Исходники tarot5/tarot6/tarot20 были 1026x1536 — чуть шире 2:3, поэтому
thumbnail() сохранил их реальную пропорцию и вышел 600x898. Здесь используем
cover-кроп по центру: заполняем кадр 2:3 без искажений, срезая ~2 px по бокам.

Читает из *.orig.png (нетронутые оригиналы), пишет поверх tarotN.png.
Бэкапы .orig.png НЕ трогает.

Запуск:  python fix-tarot-aspect.py
"""

import os
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("Ошибка: нужен Pillow. Установите: python -m pip install Pillow")

TARGET_W, TARGET_H = 600, 900
COLORS = 256
TAROT_DIR = Path(__file__).parent / "public" / "img" / "tarot"
IDS = [5, 6, 20]


def cover_resize(im: Image.Image, tw: int, th: int) -> Image.Image:
    """Масштабирует с заполнением кадра tw x th и кропом по центру (без искажений)."""
    src_ratio = im.width / im.height
    dst_ratio = tw / th

    if src_ratio > dst_ratio:
        # исходник шире — режем по бокам
        new_h = th
        new_w = max(tw, round(im.width * th / im.height))
    else:
        # исходник выше — режем сверху/снизу
        new_w = tw
        new_h = max(th, round(im.height * tw / im.width))

    im = im.resize((new_w, new_h), Image.LANCZOS)

    left = (new_w - tw) // 2
    top = (new_h - th) // 2
    return im.crop((left, top, left + tw, top + th))


def main() -> int:
    print(f"Цель: {TARGET_W}x{TARGET_H}, {COLORS} цветов, cover-кроп по центру\n")
    print(f"{'файл':<14}{'исходник':>14}{'было':>12}{'стало':>12}{'итог':>16}")
    print("-" * 68)

    failures = 0
    for i in IDS:
        out_path = TAROT_DIR / f"tarot{i}.png"
        src_path = TAROT_DIR / f"tarot{i}.orig.png"

        if not src_path.exists():
            print(f"ОШИБКА: нет исходника {src_path.name}")
            failures += 1
            continue

        before = out_path.stat().st_size if out_path.exists() else 0

        im = Image.open(src_path)
        im.load()
        src_size = f"{im.width}x{im.height}"

        if im.mode != "RGB":
            im = im.convert("RGB")

        im = cover_resize(im, TARGET_W, TARGET_H)
        im = im.quantize(colors=COLORS, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)

        tmp = out_path.with_suffix(".tmp.png")
        im.save(tmp, "PNG", optimize=True, compress_level=9)
        os.replace(tmp, out_path)

        after = out_path.stat().st_size
        chk = Image.open(out_path)
        dims = f"{chk.width}x{chk.height}"
        chk.close()

        ok = (chk is not None) and dims == f"{TARGET_W}x{TARGET_H}"
        if not ok:
            failures += 1

        print(f"{out_path.name:<14}{src_size:>14}{before:>12,}{after:>12,}{dims:>16}  {'OK' if ok else 'FAIL'}")

    print("-" * 68)
    print(f"\nПроблем: {failures}")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
