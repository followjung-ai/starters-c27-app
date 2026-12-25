# Hướng dẫn cài đặt & Kết nối Google Sheets (Starters Web App)

Hệ thống hoạt động ngay lập tức ở chế độ cục bộ (LocalStorage) và đồng bộ 2 chiều hoàn chỉnh khi kết nối với Google Sheets qua Google Apps Script.

---

## Bước 1: Tạo Google Sheets & Dán mã Apps Script
1. Mở [Google Sheets](https://sheets.google.com) và tạo một bảng tính mới (đặt tên: `Starters_Data_Manager`).
2. Trên thanh menu, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa toàn bộ code mẫu mặc định trong file `Code.gs`.
4. Mở file `gas/Code.gs` trong dự án này, copy toàn bộ nội dung và dán vào trình soạn thảo Apps Script, sau đó bấm **Lưu (Ctrl+S)**.

## Bước 2: Tự động khởi tạo 4 Sheet chuẩn cột
1. Ở thanh công cụ phía trên của Apps Script, chọn hàm **`setupSheets`** từ danh sách thả xuống.
2. Bấm **Chạy (Run)**.
3. Lần đầu chạy, Google sẽ hỏi cấp quyền: chọn **Xem lại quyền** → chọn tài khoản Google của bạn → **Nâng cao (Advanced)** → **Đi tới ... (không an toàn)** → **Cho phép (Allow)**.
4. Quay lại Google Sheets, bạn sẽ thấy 4 sheet đã được tạo sẵn với đầy đủ tiêu đề cột:
   - `LOP_HOC` (đã có sẵn lớp `C27` ở Buổi 6 và `NEW01`)
   - `BAI_TAP`
   - `DE_THI_AO`
   - `KET_QUA`

## Bước 3: Deploy Web App lấy URL kết nối
1. Trong Apps Script, bấm nút **Triển khai (Deploy)** (góc trên phải) → **Tùy chọn triển khai mới (New deployment)**.
2. Bấm biểu tượng bánh răng chọn loại **Ứng dụng web (Web app)**.
3. Cấu hình bắt buộc:
   - **Thực thi dưới dạng (Execute as):** `Tôi (Me)`
   - **Ai có quyền truy cập (Who has access):** `Bất kỳ ai (Anyone)`
4. Bấm **Triển khai (Deploy)** và **Copy URL Web App** (có dạng `https://script.google.com/macros/s/.../exec`).

## Bước 4: Gắn URL vào Web App
Bạn có **2 cách** (chọn 1 trong 2):
- **Cách 1 (Gắn cố định trước khi đưa lên GitHub Pages/Netlify):** Mở file `js/config.js`, dán URL vào dòng `GAS_WEBAPP_URL: "URL_CUA_BAN"`.
- **Cách 2 (Nhập nhanh trên giao diện):** Mở web → Tab **👩‍🏫 Giáo viên** (mật khẩu mặc định: `starters2026`) → mục **3. Kết nối Google Sheets** → dán URL và bấm **Lưu & Đồng bộ ngay**.

---

## Bước 5: Xuất thêm ảnh đề thi từ PDF (Mock Test 02–06)
Khi bạn tải thêm các thư mục `Mock_Test_02`, `Mock_Test_03`... vào `source_materials/`, chỉ cần chạy lệnh Python sau để tự động cắt ảnh PNG vào `images/` và map file `.mp3` vào `audio/`:

```powershell
python scripts/extract_exam_assets.py --test-num 2 --source-dir source_materials/Mock_Test_02 --audio-source source_materials/Mock_Test_02/Audio
```

Script sẽ tự động tạo file `scripts/DE_THI_AO_assets_template.csv` để bạn dán thẳng vào Sheet `DE_THI_AO` trên Google Sheets.

---

## Bước 6: Đưa web lên mạng miễn phí (GitHub Pages / Netlify)
- **Netlify Drop (30 giây):** Truy cập [app.netlify.com/drop](https://app.netlify.com/drop), kéo thả toàn bộ thư mục `starters-c27-app` (có thể xóa thư mục `source_materials` để nhẹ dung lượng) vào trình duyệt là có ngay link gửi phụ huynh!
- **GitHub Pages:** Tạo repo mới trên GitHub, upload toàn bộ code (`index.html`, `css/`, `js/`, `images/`, `audio/`) → Settings → Pages → chọn branch `main` → Save.
