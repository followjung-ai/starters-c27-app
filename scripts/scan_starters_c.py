#!/usr/bin/env python3
"""
Quét tự động toàn bộ sách PDF & thư mục audio .mp3 trong source_materials/STARTERS C:
- Phân loại rõ từng bộ sách:
  1. Succeed in Starters (Tests 1–8)
  2. Authentic Starters Vol 1–4 (12 Tests)
  3. Collins Mock Tests 01–03
  4. Practice Tests PLUS (Mock Tests 04–06 & Final Test)
- Xuất ảnh PNG vào images/ (tối ưu dung lượng chuẩn web/GitHub Pages)
- Map file audio .mp3 gốc vào audio/ (tên file ASCII sạch, chuẩn URL)
- Xuất scripts/DE_THI_AO_assets_template.csv cho Google Sheets
- Xuất js/data-book-catalog.js để Phòng thi ảo tự động hiển thị toàn bộ sách & từng Test
"""

import csv
import json
import os
import re
import shutil
from pathlib import Path
import pymupdf


BASE_DIR = Path(__file__).resolve().parent.parent
SRC_ROOT = BASE_DIR / "source_materials" / "STARTERS C"
IMAGES_DIR = BASE_DIR / "images"
AUDIO_DIR = BASE_DIR / "audio"
SCRIPTS_DIR = BASE_DIR / "scripts"
JS_DIR = BASE_DIR / "js"

DPI = 95  # Sắc nét trên điện thoại/iPad nhưng vẫn gọn nhẹ cho GitHub Pages


def render_page(doc, page_1idx: int, out_path: Path, rotate_cw: int = 0) -> bool:
    if page_1idx < 1 or page_1idx > len(doc):
        return False
    if out_path.exists():
        return True
    page = doc[page_1idx - 1]
    zoom = DPI / 72.0
    mat = pymupdf.Matrix(zoom, zoom).prerotate(rotate_cw)
    pix = page.get_pixmap(matrix=mat, alpha=False)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    pix.save(str(out_path))
    return True


def copy_audio(src_mp3: Path, dest_name: str) -> str:
    if not src_mp3 or not src_mp3.exists():
        return ""
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    dest = AUDIO_DIR / dest_name
    if not dest.exists():
        shutil.copy2(src_mp3, dest)
    return f"audio/{dest_name}"


def natural_sort_key(p: Path):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", p.name)]


def scan_succeed(catalog: list):
    book_dir = SRC_ROOT / "Coursebooks" / "SUCCEED STARTER"
    pdf_path = book_dir / "SUCCEED STARTERS 2018 (IN 95_).pdf"
    audio_dir = book_dir / "CD  - Succeed Starters 2018 - 8 Practice Tests"
    if not pdf_path.exists():
        return

    print("Scanning Succeed in Starters (Tests 1-8)...")
    doc = pymupdf.open(str(pdf_path))
    mp3s = sorted(audio_dir.glob("*.mp3"), key=natural_sort_key) if audio_dir.exists() else []

    offsets = {
        "L_p1": 1, "L_p2": 2, "L_p3a": 4, "L_p3b": 5, "L_p4": 6,
        "RW_p1a": 8, "RW_p1b": 9, "RW_p2": 10, "RW_p3": 11, "RW_p4": 12, "RW_p5a": 14, "RW_p5b": 15,
        "S_scene": 16, "S_cards": 17,
    }

    for t in range(1, 9):
        base_page = 5 + (t - 1) * 18
        tid = f"SUCCEED_T{t}"
        imgs = {}
        for key, off in offsets.items():
            out_name = f"succeed_t{t}_{key}.png"
            rot = 90 if key == "S_scene" else 0
            if render_page(doc, base_page + off, IMAGES_DIR / out_name, rotate_cw=rot):
                imgs[key] = f"images/{out_name}"

        auds = {}
        for part in range(1, 5):
            track_idx = (t - 1) * 4 + (part - 1)
            if track_idx < len(mp3s):
                auds[f"L_p{part}"] = copy_audio(mp3s[track_idx], f"succeed_t{t}_L_p{part}.mp3")

        catalog.append({
            "id": tid,
            "series": "Succeed in Starters (8 Practice Tests)",
            "seriesKey": "succeed",
            "order": 10 + t,
            "name": f"Succeed in Starters – Test {t}",
            "subtitle": f"Luyện nền tảng chuẩn định dạng Starters • Audio MP3 gốc (4 parts) & tranh PNG",
            "badge": "Succeed • MP3 gốc",
            "images": imgs,
            "audio": auds,
        })
    doc.close()


def scan_authentic(catalog: list):
    vols = [
        (1, "2018 STARTER 1", "starters 1 students book 2018.pdf", ["Starters 1 Audio CD"]),
        (2, "2018 STARTERS 2", "starters_2_authentic_examination_papers_student_s_book.pdf", ["Starters 2 Audio CD"]),
        (3, "2019 STARTERS 3", "Starters 3 2019.pdf", ["Starters 3 cd1", "Staarters 3 cd2"]),
        (4, "2022 STARTERS 4", "Starters 4.pdf", ["AUDIO"]),
    ]
    offsets = {
        "L_p1": 0, "L_p2": 1, "L_p3a": 3, "L_p3b": 4, "L_p4": 5,
        "RW_p1a": 6, "RW_p1b": 7, "RW_p2": 8, "RW_p3": 9, "RW_p4": 10, "RW_p5a": 11, "RW_p5b": 12,
    }

    for vol, folder, pdf_name, audio_subs in vols:
        vdir = SRC_ROOT / "Coursebooks" / folder
        pdf_path = vdir / pdf_name
        if not pdf_path.exists():
            continue
        print(f"Scanning Authentic Starters {vol} (Tests 1-3)...")
        doc = pymupdf.open(str(pdf_path))

        mp3s = []
        for sub in audio_subs:
            sdir = vdir / sub
            if sdir.exists():
                mp3s.extend(sdir.glob("*.mp3"))
        mp3s = sorted(mp3s, key=natural_sort_key)

        for t in range(1, 4):
            base_page = 5 + (t - 1) * 14
            tid = f"AUTH{vol}_T{t}"
            imgs = {}
            for key, off in offsets.items():
                out_name = f"auth{vol}_t{t}_{key}.png"
                if render_page(doc, base_page + off, IMAGES_DIR / out_name):
                    imgs[key] = f"images/{out_name}"

            # Speaking scene & cards if available in book or separate PDF (Vol 4)
            sp_pdf = vdir / f"Str4_Test{t}_Speaking.pdf"
            if sp_pdf.exists():
                sdoc = pymupdf.open(str(sp_pdf))
                if render_page(sdoc, 1, IMAGES_DIR / f"auth{vol}_t{t}_S_scene.png"):
                    imgs["S_scene"] = f"images/auth{vol}_t{t}_S_scene.png"
                if len(sdoc) >= 2 and render_page(sdoc, 2, IMAGES_DIR / f"auth{vol}_t{t}_S_cards.png"):
                    imgs["S_cards"] = f"images/auth{vol}_t{t}_S_cards.png"
                sdoc.close()
            else:
                sp_page = 47 + (t - 1) * 4
                if sp_page <= len(doc) and render_page(doc, sp_page, IMAGES_DIR / f"auth{vol}_t{t}_S_scene.png"):
                    imgs["S_scene"] = f"images/auth{vol}_t{t}_S_scene.png"
                if sp_page + 2 <= len(doc) and render_page(doc, sp_page + 2, IMAGES_DIR / f"auth{vol}_t{t}_S_cards.png"):
                    imgs["S_cards"] = f"images/auth{vol}_t{t}_S_cards.png"

            auds = {}
            for part in range(1, 5):
                track_idx = (t - 1) * 4 + (part - 1)
                if track_idx < len(mp3s):
                    auds[f"L_p{part}"] = copy_audio(mp3s[track_idx], f"auth{vol}_t{t}_L_p{part}.mp3")

            catalog.append({
                "id": tid,
                "series": f"Authentic Starters {vol} (Cambridge Official)",
                "seriesKey": f"authentic_{vol}",
                "order": 100 + vol * 10 + t,
                "name": f"Authentic Starters {vol} – Test {t}",
                "subtitle": f"Đề thi thật Cambridge Vol {vol} • Audio MP3 gốc (4 parts) & tranh PNG",
                "badge": f"Authentic {vol} • MP3 gốc",
                "images": imgs,
                "audio": auds,
            })
        doc.close()


def scan_mock_and_final(catalog: list):
    # Collins Mock Tests 01-03 (14 pages) + PLUS Mock Tests 04-06 & Final Test (13 pages)
    entries = [
        ("MOCK_01", "Collins Pre A1 Starters – Mock Test 01", "mock", 201, SRC_ROOT / "Mock Tests" / "Mock Test 01", "mock01", True),
        ("MOCK_02", "Collins Pre A1 Starters – Mock Test 02", "mock", 202, SRC_ROOT / "Mock Tests" / "Mock Test 02", "mock02", True),
        ("MOCK_03", "Collins Pre A1 Starters – Mock Test 03", "mock", 203, SRC_ROOT / "Mock Tests" / "Mock Test 03", "mock03", True),
        ("MOCK_04", "Practice Tests PLUS – Mock Test 04 (Test 1)", "mock", 204, SRC_ROOT / "Mock Tests" / "Mock Test 04", "mock04", False),
        ("MOCK_05", "Practice Tests PLUS – Mock Test 05 (Test 2)", "mock", 205, SRC_ROOT / "Mock Tests" / "Mock Test 05", "mock05", False),
        ("MOCK_06", "Practice Tests PLUS – Mock Test 06 (Test 3)", "mock", 206, SRC_ROOT / "Mock Tests" / "Mock Test 06", "mock06", False),
        ("FINAL_TEST", "Final Test – Practice Tests PLUS (Test 5)", "mock", 207, SRC_ROOT / "Final Test", "final", False),
    ]

    map_14 = {
        "L_p1": 1, "L_p2": 2, "L_p3a": 4, "L_p3b": 5, "L_p4": 6,
        "RW_p1a": 8, "RW_p1b": 9, "RW_p2": 10, "RW_p3": 11, "RW_p4": 12, "RW_p5a": 13, "RW_p5b": 14,
    }
    map_13 = {
        "L_p1": 1, "L_p2": 2, "L_p3a": 4, "L_p3b": 5, "L_p4": 6,
        "RW_p1a": 7, "RW_p1b": 8, "RW_p2": 9, "RW_p3": 10, "RW_p4": 11, "RW_p5a": 12, "RW_p5b": 13,
    }

    for tid, title, skey, order, folder, prefix, is_collins in entries:
        if not folder.exists():
            continue
        print(f"Scanning {title}...")
        lis_rw = next(folder.glob("*Lis*R&W*.pdf"), None)
        scene = next(folder.glob("*Scene*.pdf"), None) or next(folder.glob("*scene*.pdf"), None)
        cards = next(folder.glob("*Object*.pdf"), None)

        imgs = {}
        if lis_rw:
            doc = pymupdf.open(str(lis_rw))
            pmap = map_14 if len(doc) >= 14 else map_13
            for key, pnum in pmap.items():
                out_name = f"{prefix}_{key}.png"
                if render_page(doc, pnum, IMAGES_DIR / out_name):
                    imgs[key] = f"images/{out_name}"
            doc.close()

        if scene:
            sdoc = pymupdf.open(str(scene))
            if render_page(sdoc, 1, IMAGES_DIR / f"{prefix}_S_scene.png"):
                imgs["S_scene"] = f"images/{prefix}_S_scene.png"
            sdoc.close()

        if cards:
            cdoc = pymupdf.open(str(cards))
            if render_page(cdoc, 1, IMAGES_DIR / f"{prefix}_S_cards.png"):
                imgs["S_cards"] = f"images/{prefix}_S_cards.png"
            cdoc.close()

        auds = {}
        audio_sub = folder / "Audio"
        if audio_sub.exists():
            mp3s = sorted(audio_sub.glob("*.mp3"), key=natural_sort_key)
            for mp3 in mp3s:
                m = re.search(r"Part\s*([1-4])", mp3.name, re.I)
                if m:
                    p = int(m.group(1))
                    auds[f"L_p{p}"] = copy_audio(mp3, f"{prefix}_L_p{p}.mp3")
        else:
            full_mp3 = next(folder.glob("*.mp3"), None)
            if full_mp3:
                mapped = copy_audio(full_mp3, f"{prefix}_L_full.mp3")
                for p in range(1, 5):
                    auds[f"L_p{p}"] = mapped

        catalog.append({
            "id": tid,
            "series": "Mock Tests & Final Test (Collins + PLUS)",
            "seriesKey": skey,
            "order": order,
            "name": title,
            "subtitle": "Đề kiểm tra định kỳ chuẩn 15 Khiên • Audio MP3 gốc & tranh PNG",
            "badge": "Mock Test • MP3 gốc",
            "images": imgs,
            "audio": auds,
        })


def export_outputs(catalog: list):
    # 1. DE_THI_AO_assets_template.csv
    csv_path = SCRIPTS_DIR / "DE_THI_AO_assets_template.csv"
    headers = [
        "ID_De", "Ten_De", "Ky_Nang", "Part", "Image_File", "Audio_URL",
        "Cau_Hoi", "Noi_Dung_Doc", "Dap_An_A", "Dap_An_B", "Dap_An_C", "Dap_An_Dung", "Goi_Y_TV"
    ]
    with open(csv_path, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(headers)
        for item in catalog:
            imgs = item["images"]
            auds = item["audio"]
            for p in range(1, 5):
                ik = f"L_p{p}" if f"L_p{p}" in imgs else f"L_p{p}a"
                w.writerow([item["id"], item["name"], "L", f"Part {p}", imgs.get(ik, ""), auds.get(f"L_p{p}", ""), f"Listening Part {p}", "", "", "", "", "", ""])
            for p in range(1, 6):
                ik = f"RW_p{p}" if f"RW_p{p}" in imgs else f"RW_p{p}a"
                w.writerow([item["id"], item["name"], "R&W", f"Part {p}", imgs.get(ik, ""), "", f"Reading & Writing Part {p}", "", "", "", "", "", ""])
            w.writerow([item["id"], item["name"], "S", "Part 1", imgs.get("S_scene", ""), "", "Scene Picture Speaking", "", "", "", "", "", ""])
            w.writerow([item["id"], item["name"], "S", "Part 3", imgs.get("S_cards", ""), "", "Object Cards Speaking", "", "", "", "", "", ""])

    # 2. Manifest JSON
    with open(SCRIPTS_DIR / "exam_assets_manifest.json", "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, indent=2)

    # 3. JS Catalog for Mock Exam Room
    js_path = JS_DIR / "data-book-catalog.js"
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("/**\n * Danh mục toàn bộ sách & bộ đề quét tự động từ source_materials/STARTERS C\n */\n")
        f.write("window.BOOK_TEST_CATALOG = ")
        json.dump(catalog, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    print(f"\n[DONE] Total tests cataloged: {len(catalog)}")
    print(f"       CSV: {csv_path}")
    print(f"       JS : {js_path}")


def main():
    catalog = []
    scan_succeed(catalog)
    scan_authentic(catalog)
    scan_mock_and_final(catalog)
    export_outputs(catalog)


if __name__ == "__main__":
    main()
