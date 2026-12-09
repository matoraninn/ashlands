#!/usr/bin/env python3
"""
compress-assets.py — сжатие артов школ и маскота для веба.

Что делает:
  • full-арты школ  -> максимум 1200 px по ширине, палитра 256 цветов
  • thumb-арты      -> максимум 640 px
  • иконки рангов   -> максимум 128 px
  • маскот          -> максимум 400 px (он показывается 110 px)

Оригиналы сохраняются как *.orig.png, если не указан --no-backup.

Использование:
    python compress-assets.py --dry-run   # только показать, что будет
    python compress-assets.py             # сжать с бэкапом
    python compress-assets.py --no-backup # без бэкапа
"""
import sys
import os
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Нужен Pillow:  pip install Pillow")
    sys.exit(1)

# (путь, максимальная ширина/высота)
TARGETS = [
    ("public/img/schools/blood-full.png",     1200),
    ("public/img/schools/flame-full.png",     1200),
    ("public/img/schools/carnivore-full.png", 1200),
    ("public/img/schools/blood-thumb.png",     640),
    ("public/img/schools/flame-thumb.png",     640),
    ("public/img/schools/carnivore-thumb.png", 640),
    ("public/img/schools/icons/blood-r1.png",  128),
    ("public/img/schools/icons/blood-r2.png",  128),
    ("public/img/schools/icons/blood-r3.png",  128),
    ("public/img/schools/icons/flame-r1.png",  128),
    ("public/img/schools/icons/flame-r2.png",  128),
    ("public/img/schools/icons/flame-r3.png",  128),
    ("public/img/schools/icons/carnivore-r1.png", 128),
    ("public/img/schools/icons/carnivore-r2.png", 128),
    ("public/img/schools/icons/carnivore-r3.png", 128),
    ("public/assets/jester-point.png",         400),
]


def human(n: int) -> str:
    if n >= 1024 * 1024:
        return f"{n / 1048576:.2f} МБ"
    return f"{n / 1024:.0f} КБ"


def compress(path: Path, max_side: int, dry: bool, backup: bool) -> tuple[int, int]:
    """Возвращает (было, стало)."""
    before = path.stat().st_size

    with Image.open(path) as im:
        im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
        w, h = im.size
        scale = min(1.0, max_side / max(w, h))
        if scale < 1.0:
            im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)

        if dry:
            return before, before

        if backup:
            bak = path.with_suffix(".orig.png")
            if not bak.exists():
                path.replace(bak)
                src = bak
            else:
                src = path
        else:
            src = path

        # квантование в 256 цветов с дизерингом — хорошо держит текстуру
        quant = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
        quant.save(path, format="PNG", optimize=True)

    after = path.stat().st_size
    return before, after


def main() -> None:
    dry = "--dry-run" in sys.argv
    backup = "--no-backup" not in sys.argv

    total_before = total_after = 0
    print(f"{'файл':<46} {'было':>10} {'стало':>10}  {'экономия':>9}")
    print("-" * 80)

    for rel, max_side in TARGETS:
        p = Path(rel)
        if not p.exists():
            print(f"{rel:<46} {'нет файла':>10}")
            continue
        try:
            b, a = compress(p, max_side, dry, backup)
        except Exception as e:  # noqa: BLE001
            print(f"{rel:<46} ОШИБКА: {e}")
            continue
        total_before += b
        total_after += a
        saved = (1 - a / b) * 100 if b else 0
        print(f"{rel:<46} {human(b):>10} {human(a):>10}  {saved:>8.1f}%")

    print("-" * 80)
    if total_before:
        saved = (1 - total_after / total_before) * 100
        print(f"{'ИТОГО':<46} {human(total_before):>10} {human(total_after):>10}  {saved:>8.1f}%")
        print(f"\nЭкономия: {human(total_before - total_after)}")
    if dry:
        print("\n[dry-run] файлы не изменены")


if __name__ == "__main__":
    main()
