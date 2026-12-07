#!/usr/bin/env python3
"""
Сжатие карт Таро для веба.

Использует Pillow (уже установлен в системе) — никаких новых зависимостей.
Вписывает PNG в 600x900 (пропорция 2:3) без апскейла, квантует в 256 цветов
с дизерингом Флойда-Стейнберга (сохраняет halftone-текстуру) и пишет
оптимизированный PNG с compress_level=9.

Зачем 600x900, а не 1024x1536:
  в UI карта показывается 220x330, в модалке — 400x600.
  600x900 даёт запас 1.5x на retina и PSNR ~37 dB (визуально без потерь),
  при этом весит ~450 КБ вместо ~3.5 МБ.

Запуск:
  python compress-tarot.py            # сжать на месте (с бэкапом в .orig)
  python compress-tarot.py --dry-run  # только показать, что будет
  python compress-tarot.py --no-backup
  python compress-tarot.py --size 800x1200   # другой размер

Повторить после заливки новых карт — просто запустить ещё раз.
"""

import argparse
import os
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("Ошибка: нужен Pillow. Установите: python -m pip install Pillow")

MAX_W, MAX_H = 600, 900
COLORS = 256
TAROT_DIR = Path(__file__).parent / "public" / "img" / "tarot"


def human(n: int) -> str:
    return f"{n:,}".replace(",", " ")


def mb(n: int) -> str:
    return f"{n / (1024 * 1024):.2f} МБ"


def compress_one(src: Path, dst: Path, max_w: int, max_h: int) -> tuple[int, int]:
    """Сжимает один PNG. Возвращает (было_байт, стало_байт)."""
    before = src.stat().st_size

    im = Image.open(src)
    im.load()

    # вписываем в рамку без апскейла
    if im.width > max_w or im.height > max_h:
        im.thumbnail((max_w, max_h), Image.LANCZOS)

    if im.mode != "RGB":
        im = im.convert("RGB")

    # квантование в 256 цветов + дизеринг = сохранение градиентов и текстуры
    im = im.quantize(colors=COLORS, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)

    im.save(dst, "PNG", optimize=True, compress_level=9)

    return before, dst.stat().st_size


def main() -> int:
    ap = argparse.ArgumentParser(description="Сжатие карт Таро (Pillow)")
    ap.add_argument("--dry-run", action="store_true", help="не записывать, только показать")
    ap.add_argument("--no-backup", action="store_true", help="не сохранять .orig-копии")
    ap.add_argument("--size", default=f"{MAX_W}x{MAX_H}", help="макс. размер, напр. 600x900")
    args = ap.parse_args()

    try:
        max_w, max_h = (int(v) for v in args.size.lower().split("x"))
    except ValueError:
        sys.exit(f"Ошибка: --size должен быть в формате ШИРИНАxВЫСОТА, получено {args.size!r}")

    if not TAROT_DIR.is_dir():
        sys.exit(f"Ошибка: папка не найдена: {TAROT_DIR}")

    files = sorted(TAROT_DIR.glob("tarot*.png"), key=lambda p: int("".join(c for c in p.stem if c.isdigit()) or 0))
    files = [f for f in files if not f.name.endswith(".orig.png")]

    if not files:
        sys.exit(f"Ошибка: в {TAROT_DIR} нет файлов tarot*.png")

    print(f"Папка:  {TAROT_DIR}")
    print(f"Файлов: {len(files)}")
    print(f"Цель:   {max_w}x{max_h}, {COLORS} цветов, PNG optimize\n")
    print(f"{'файл':<16}{'было':>12}{'стало':>12}{'%':>8}")
    print("-" * 48)

    total_before = total_after = 0
    changed = 0

    for src in files:
        if args.dry_run:
            # считаем в память, без записи
            import io
            buf = io.BytesIO()
            before = src.stat().st_size
            im = Image.open(src)
            im.load()
            if im.width > max_w or im.height > max_h:
                im.thumbnail((max_w, max_h), Image.LANCZOS)
            if im.mode != "RGB":
                im = im.convert("RGB")
            im = im.quantize(colors=COLORS, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)
            im.save(buf, "PNG", optimize=True, compress_level=9)
            after = buf.tell()
        else:
            if not args.no_backup:
                backup = src.with_suffix(".orig.png")
                if not backup.exists():
                    shutil.copy2(src, backup)
            tmp = src.with_suffix(".tmp.png")
            before, after = compress_one(src, tmp, max_w, max_h)
            os.replace(tmp, src)
            changed += 1

        total_before += before
        total_after += after
        pct = 100 * after / before if before else 0
        print(f"{src.name:<16}{human(before):>12}{human(after):>12}{pct:>7.1f}%")

    print("-" * 48)
    pct = 100 * total_after / total_before if total_before else 0
    saved = total_before - total_after
    print(f"{'ИТОГО':<16}{human(total_before):>12}{human(total_after):>12}{pct:>7.1f}%")
    print()
    print(f"Было:      {mb(total_before)}")
    print(f"Стало:     {mb(total_after)}")
    print(f"Экономия:  {mb(saved)}  ({100 - pct:.1f}%)")

    if args.dry_run:
        print("\n[--dry-run] файлы не изменены.")
    else:
        print(f"\nСжато файлов: {changed}")
        if not args.no_backup:
            print("Оригиналы сохранены рядом как *.orig.png — удалите их, когда убедитесь в качестве.")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
