#!/usr/bin/env python3
"""Organiza archivos de una carpeta en subcarpetas según su extensión."""

import shutil
import sys
from pathlib import Path

CATEGORY_MAP = {
    "Imagenes": {".jpg", ".jpeg", ".png", ".gif", ".svg", ".webp"},
    "Documentos": {".pdf", ".doc", ".docx", ".txt", ".xlsx", ".csv", ".pptx"},
    "Videos": {".mp4", ".mov", ".avi", ".mkv"},
    "Audio": {".mp3", ".wav", ".aac", ".flac"},
    "Codigo": {".py", ".js", ".html", ".css", ".json"},
    "Comprimidos": {".zip", ".rar", ".tar", ".gz"},
}

EXTENSION_TO_CATEGORY = {}
for category, extensions in CATEGORY_MAP.items():
    for ext in extensions:
        EXTENSION_TO_CATEGORY[ext] = category


def get_category(file_path: Path) -> str:
    ext = file_path.suffix.lower()
    return EXTENSION_TO_CATEGORY.get(ext, "Otros")


def unique_destination(dest_dir: Path, filename: str) -> Path:
    target = dest_dir / filename
    if not target.exists():
        return target

    stem = Path(filename).stem
    suffix = Path(filename).suffix
    counter = 1
    while True:
        new_name = f"{stem}({counter}){suffix}"
        target = dest_dir / new_name
        if not target.exists():
            return target
        counter += 1


def organize_folder(folder_path: Path) -> dict[str, int]:
    if not folder_path.exists():
        raise FileNotFoundError(f"La ruta no existe: {folder_path}")
    if not folder_path.is_dir():
        raise NotADirectoryError(f"La ruta no es una carpeta: {folder_path}")

    summary: dict[str, int] = {}

    for item in folder_path.iterdir():
        if item.name.startswith("."):
            continue
        if item.is_dir():
            continue
        if not item.is_file():
            continue

        category = get_category(item)
        dest_dir = folder_path / category
        dest_dir.mkdir(exist_ok=True)

        destination = unique_destination(dest_dir, item.name)
        shutil.move(str(item), str(destination))

        summary[category] = summary.get(category, 0) + 1

    return summary


def print_summary(summary: dict[str, int]) -> None:
    total = sum(summary.values())
    print("\nResumen:")
    if not summary:
        print("  No se movieron archivos.")
        return

    for category in sorted(summary.keys()):
        count = summary[category]
        label = "archivo" if count == 1 else "archivos"
        print(f"  {category}: {count} {label}(s)")

    print(f"\n  Total movidos: {total}")


def main() -> int:
    if len(sys.argv) != 2:
        print("Uso: python organizar.py /ruta/a/carpeta")
        return 1

    folder = Path(sys.argv[1]).expanduser().resolve()

    try:
        summary = organize_folder(folder)
    except (FileNotFoundError, NotADirectoryError) as exc:
        print(f"Error: {exc}")
        return 1

    print_summary(summary)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
