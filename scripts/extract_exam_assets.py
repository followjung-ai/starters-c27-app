#!/usr/bin/env python3
"""
Auto-extract Cambridge Pre A1 Starters exam pages from PDFs into crisp PNG images
and map original .mp3 audio files into a structured manifest + Google Sheets CSV template.

Naming convention:
  images/test{N}_{skill}_{part}.png
    - test1_L_p1.png, test1_L_p2.png, test1_L_p3a.png, test1_L_p3b.png, test1_L_p4.png
    - test1_RW_p1a.png, test1_RW_p1b.png, test1_RW_p2.png, test1_RW_p3.png, test1_RW_p4.png, test1_RW_p5a.png, test1_RW_p5b.png
    - test1_S_scene.png, test1_S_cards.png
  audio/test{N}_L_p{1..4}.mp3

Requirements:
  pip install pymupdf
"""

import argparse
import csv
import json
import os
import re
import shutil
from pathlib import Path

import pymupdf  # PyMuPDF


# Default page mapping (1-indexed) for standard 14-page Collins Pre A1 Starters Lis-R&W PDFs
DEFAULT_PAGE_MAP = {
    "L_p1": 1,
    "L_p2": 2,
    "L_p3a": 4,
    "L_p3b": 5,
    "L_p4": 6,
    "RW_p1a": 8,
    "RW_p1b": 9,
    "RW_p2": 10,
    "RW_p3": 11,
    "RW_p4": 12,
    "RW_p5a": 13,
    "RW_p5b": 14,
}


def render_page_to_png(pdf_path: Path, page_num_1idx: int, out_path: Path, dpi: int = 160) -> bool:
    """Render a 1-indexed page of a PDF to PNG."""
    if not pdf_path.exists():
        return False
    doc = pymupdf.open(str(pdf_path))
    if page_num_1idx < 1 or page_num_1idx > len(doc):
        doc.close()
        return False
    page = doc[page_num_1idx - 1]
    zoom = dpi / 72.0
    mat = pymupdf.Matrix(zoom, zoom)
    pix = page.get_pixmap(matrix=mat, alpha=False)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    pix.save(str(out_path))
    doc.close()
    return True


def map_audio_files(source_audio_dir: Path, target_audio_dir: Path, test_num: int) -> dict:
    """
    Scan source_audio_dir (or target_audio_dir) for MP3 files belonging to test_num
    and map them to audio/test{N}_L_p{1..4}.mp3.
    """
    target_audio_dir.mkdir(parents=True, exist_ok=True)
    mapped = {}

    # Check already-normalized files in target_audio_dir
    for part in range(1, 5):
        std_name = f"test{test_num}_L_p{part}.mp3"
        if (target_audio_dir / std_name).exists():
            mapped[f"L_p{part}"] = f"audio/{std_name}"

    if source_audio_dir and source_audio_dir.exists():
        for mp3 in sorted(source_audio_dir.glob("*.mp3")):
            name_lower = mp3.name.lower()
            # Match "Part 1", "p1", "Track 01" etc.
            m = re.search(r"(?:part|p)\s*([1-4])", name_lower)
            if not m:
                m = re.search(r"track\s*0?([1-4])\b", name_lower)
            if m and ("listening" in name_lower or "l_" in name_lower or "track" in name_lower):
                part = int(m.group(1))
                std_name = f"test{test_num}_L_p{part}.mp3"
                dest = target_audio_dir / std_name
                if not dest.exists():
                    shutil.copy2(mp3, dest)
                mapped[f"L_p{part}"] = f"audio/{std_name}"

    return mapped


def extract_test(
    test_num: int,
    lis_rw_pdf: Path,
    scene_pdf: Path,
    cards_pdf: Path,
    source_audio_dir: Path,
    images_dir: Path,
    audio_dir: Path,
    dpi: int = 160,
) -> dict:
    """Extract all exam images and map audio for a single Mock Test."""
    extracted_images = {}

    if lis_rw_pdf and lis_rw_pdf.exists():
        for key, page_num in DEFAULT_PAGE_MAP.items():
            out_name = f"test{test_num}_{key}.png"
            out_path = images_dir / out_name
            if render_page_to_png(lis_rw_pdf, page_num, out_path, dpi=dpi):
                extracted_images[key] = f"images/{out_name}"
                print(f"  [OK] {out_name} (page {page_num})")

    if scene_pdf and scene_pdf.exists():
        out_name = f"test{test_num}_S_scene.png"
        if render_page_to_png(scene_pdf, 1, images_dir / out_name, dpi=dpi):
            extracted_images["S_scene"] = f"images/{out_name}"
            print(f"  [OK] {out_name}")

    if cards_pdf and cards_pdf.exists():
        out_name = f"test{test_num}_S_cards.png"
        if render_page_to_png(cards_pdf, 1, images_dir / out_name, dpi=dpi):
            extracted_images["S_cards"] = f"images/{out_name}"
            print(f"  [OK] {out_name}")

    mapped_audio = map_audio_files(source_audio_dir, audio_dir, test_num)
    for k, v in mapped_audio.items():
        print(f"  [AUDIO] {k} -> {v}")

    return {
        "test_id": f"MOCK_{test_num:02d}",
        "test_num": test_num,
        "images": extracted_images,
        "audio": mapped_audio,
    }


def write_outputs(manifest: list, scripts_dir: Path):
    manifest_path = scripts_dir / "exam_assets_manifest.json"
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    print(f"\nSaved manifest: {manifest_path}")

    csv_path = scripts_dir / "DE_THI_AO_assets_template.csv"
    headers = [
        "ID_De", "Ten_De", "Ky_Nang", "Part", "Image_File", "Audio_URL",
        "Cau_Hoi", "Noi_Dung_Doc", "Dap_An_A", "Dap_An_B", "Dap_An_C", "Dap_An_Dung", "Goi_Y_TV"
    ]
    with open(csv_path, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        for item in manifest:
            tid = item["test_id"]
            tnum = item["test_num"]
            imgs = item["images"]
            auds = item["audio"]
            for p in range(1, 5):
                img_key = f"L_p{p}" if f"L_p{p}" in imgs else f"L_p{p}a"
                writer.writerow([
                    tid, f"Mock Test {tnum:02d}", "L", f"Part {p}",
                    imgs.get(img_key, ""), auds.get(f"L_p{p}", ""),
                    f"Question for Listening Part {p}", "", "", "", "", "", ""
                ])
            for p in range(1, 6):
                img_key = f"RW_p{p}" if f"RW_p{p}" in imgs else f"RW_p{p}a"
                writer.writerow([
                    tid, f"Mock Test {tnum:02d}", "R&W", f"Part {p}",
                    imgs.get(img_key, ""), "",
                    f"Question for Reading & Writing Part {p}", "", "", "", "", "", ""
                ])
            writer.writerow([
                tid, f"Mock Test {tnum:02d}", "S", "Part 1",
                imgs.get("S_scene", ""), "",
                "Look at this picture. Where is the...?", "", "", "", "", "", ""
            ])
            writer.writerow([
                tid, f"Mock Test {tnum:02d}", "S", "Part 3",
                imgs.get("S_cards", ""), "",
                "Look at the object cards. What's this?", "", "", "", "", "", ""
            ])
    print(f"Saved Google Sheets template CSV: {csv_path}")


def main():
    base_dir = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Extract Starters exam PNGs & map MP3s")
    parser.add_argument("--test-num", type=int, default=1, help="Test number (e.g., 1)")
    parser.add_argument("--source-dir", type=Path, default=base_dir / "source_materials" / "Mock_Test_01", help="Folder containing exam PDFs")
    parser.add_argument("--audio-source", type=Path, default=None, help="Optional source folder of raw MP3s")
    parser.add_argument("--dpi", type=int, default=150, help="PNG render DPI (default 150)")
    args = parser.parse_args()

    src = args.source_dir
    lis_rw = next(src.glob("*Lis*R&W*.pdf"), None) or next(src.glob("*Lis*.pdf"), None)
    scene = next(src.glob("*Scene*.pdf"), None)
    cards = next(src.glob("*Object*.pdf"), None)

    print(f"Extracting Mock Test {args.test_num:02d} from {src} ...")
    result = extract_test(
        test_num=args.test_num,
        lis_rw_pdf=lis_rw,
        scene_pdf=scene,
        cards_pdf=cards,
        source_audio_dir=args.audio_source,
        images_dir=base_dir / "images",
        audio_dir=base_dir / "audio",
        dpi=args.dpi,
    )
    write_outputs([result], base_dir / "scripts")


if __name__ == "__main__":
    main()
