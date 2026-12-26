#!/usr/bin/env python3
"""
Script tự động đọc bảng trong IMAGE_PROMPTS.md và tạo hàng loạt các ảnh 2D còn thiếu
vào đúng thư mục images/scenes/ hoặc images/vocab/ bằng Gemini Imagen API.
(Tự động bỏ qua các ảnh đã tồn tại sẵn).

Cách chạy (1 lần duy nhất):
  pip install google-genai pillow
  set GEMINI_API_KEY=AIza...
  python scripts/generate_images.py
"""

import os
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PROMPTS_MD = BASE_DIR / "IMAGE_PROMPTS.md"


def parse_prompts_md(md_path: Path):
    rows = []
    for line in md_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line.startswith("|") or line.startswith("| Tên file") or line.startswith("|---"):
            continue
        parts = [c.strip() for c in line.strip("|").split("|")]
        if len(parts) < 4:
            continue
        filename = parts[0].strip("` ")
        folder = parts[1].strip("` /")
        prompt = parts[3].strip("` ")
        if filename.endswith(".png") and prompt:
            rows.append((folder, filename, prompt))
    return rows


def main():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("ERROR: Vui lòng đặt biến môi trường GEMINI_API_KEY trước khi chạy.")
        print('PowerShell: $env:GEMINI_API_KEY="YOUR_KEY"; python scripts/generate_images.py')
        return

    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    items = parse_prompts_md(PROMPTS_MD)
    print(f"Tìm thấy {len(items)} ảnh trong IMAGE_PROMPTS.md")

    for folder, filename, prompt in items:
        out_path = BASE_DIR / folder / filename
        if out_path.exists():
            print(f"  [SKIP] Đã có sẵn: {folder}/{filename}")
            continue
        print(f"  [GEN] Đang tạo: {folder}/{filename} ...")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        resp = client.models.generate_images(
            model="imagen-3.0-generate-002",
            prompt=prompt,
            config=types.GenerateImagesConfig(number_of_images=1, aspect_ratio="16:9")
        )
        img_bytes = resp.generated_images[0].image.image_bytes
        out_path.write_bytes(img_bytes)
        print(f"  [OK] Đã lưu: {out_path}")


if __name__ == "__main__":
    main()
