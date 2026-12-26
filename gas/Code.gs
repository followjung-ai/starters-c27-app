/**
 * Google Apps Script (Web App API 2 chiều) cho Hệ thống Starters
 * Hỗ trợ đủ 4 Sheet: LOP_HOC, BAI_TAP, DE_THI_AO, KET_QUA
 *
 * HƯỚNG DẪN NHANH:
 * 1. Mở Google Sheets -> Tiện ích mở rộng -> Apps Script -> Dán toàn bộ code này.
 * 2. Chọn hàm `setupSheets` và bấm Chạy (Run) 1 lần để tự động tạo 4 Sheet đúng chuẩn cột.
 * 3. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web (Web app):
 *    - Thực thi dưới dạng: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Copy URL Web App (.../exec) dán vào js/config.js hoặc mục Giáo viên trên web.
 */

const SHEETS_SCHEMA = {
  LOP_HOC: ["Ma_Lop", "Ten_Lop", "Buoi_Hien_Tai", "Ngay_Bat_Dau", "Ghi_Chu"],
  HOC_SINH: ["Ma_Lop", "Ma_HS", "Ten_HS", "Ten_Dang_Nhap_Ngan", "Trinh_Do", "Dang_Ky_Thi", "Ghi_Chu"],
  BAI_TAP: [
    "Buoi", "Ten_Bai", "Loai_Bai", "Noi_Dung_Doc", "Cau_Hoi",
    "Dap_An_A", "Dap_An_B", "Dap_An_C", "Dap_An_Dung", "Goi_Y_TV"
  ],
  DE_THI_AO: [
    "ID_De", "Ten_De", "Ky_Nang", "Part", "Image_File", "Audio_URL",
    "Cau_Hoi", "Noi_Dung_Doc", "Dap_An_A", "Dap_An_B", "Dap_An_C", "Dap_An_Dung", "Goi_Y_TV"
  ],
  KET_QUA: [
    "Thoi_Gian", "Thang_Nam", "Ma_Lop", "Ten_HS", "Loai",
    "Ten_Bai_Hoac_De", "Diem_L", "Diem_RW", "Diem_S", "Tong_Khien_Sao", "Cac_Cau_Sai"
  ]
};

/**
 * Chạy hàm này 1 lần để tự động khởi tạo 4 Sheet đúng chuẩn tiêu đề + dữ liệu lớp mẫu
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  Object.keys(SHEETS_SCHEMA).forEach(function (name) {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);

    const headers = SHEETS_SCHEMA[name];
    if (sh.getLastRow() === 0) {
      sh.appendRow(headers);
      const headerRange = sh.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#2563eb");
      headerRange.setFontColor("#ffffff");
      sh.setFrozenRows(1);
    }
  });

  // Thêm lớp mẫu Starters C27 nếu sheet LOP_HOC chưa có dữ liệu
  const lopSheet = ss.getSheetByName("LOP_HOC");
  if (lopSheet.getLastRow() < 2) {
    lopSheet.appendRow(["C27", "Starters C27", 6, "14/12/2026", "Buổi hiện tại: Buổi 6 (28/12/2026)"]);
    lopSheet.appendRow(["NEW01", "Starters Mới", 1, "04/01/2027", "Lớp mới khai giảng"]);
  }

  // Thêm học sinh mẫu nếu sheet HOC_SINH chưa có dữ liệu
  const hsSheet = ss.getSheetByName("HOC_SINH");
  if (hsSheet && hsSheet.getLastRow() < 2) {
    hsSheet.appendRow(["C27", "C27_01", "Nguyễn Minh Anh", "Minh Anh", "Kha", "CO", "PIN:1234"]);
    hsSheet.appendRow(["C27", "C27_02", "Trần Gia Bảo", "Gia Bảo", "Trung_Binh", "CO", "PIN:1234"]);
    hsSheet.appendRow(["C27", "C27_03", "Lê Khánh Vy", "Khánh Vy", "Yeu", "KHONG", "PIN:1234"]);
  }

  Logger.log("Đã khởi tạo thành công 5 sheet: LOP_HOC, HOC_SINH, BAI_TAP, DE_THI_AO, KET_QUA!");
}

function getSheetObjects(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(sheetName);
  if (!sh || sh.getLastRow() < 2) return [];

  const values = sh.getDataRange().getValues();
  const headers = values[0].map(String);
  const rows = [];

  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (row.every(function (c) { return c === "" || c === null; })) continue;
    const obj = {};
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    rows.push(obj);
  }
  return rows;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET ?action=init -> Trả về toàn bộ dữ liệu từ 4 sheet cho Web App
 */
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "init";
    if (action === "init") {
      return jsonResponse({
        ok: true,
        lop_hoc: getSheetObjects("LOP_HOC"),
        hoc_sinh: getSheetObjects("HOC_SINH"),
        bai_tap: getSheetObjects("BAI_TAP"),
        de_thi_ao: getSheetObjects("DE_THI_AO"),
        ket_qua: getSheetObjects("KET_QUA")
      });
    }
    if (action === "ket_qua") {
      return jsonResponse({ ok: true, ket_qua: getSheetObjects("KET_QUA") });
    }
    return jsonResponse({ ok: true, message: "Starters GAS API is running." });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

/**
 * POST -> Nhận dữ liệu từ Web App (Lưu kết quả, Tạo/Sửa/Xóa lớp, Thêm bài tập)
 */
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const action = body.action;
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === "save_result") {
      const sh = ss.getSheetByName("KET_QUA");
      const d = body.data || {};
      sh.appendRow([
        d.Thoi_Gian || Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm"),
        d.Thang_Nam || Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "MM/yyyy"),
        d.Ma_Lop || "",
        d.Ten_HS || "",
        d.Loai || "BTVN",
        d.Ten_Bai_Hoac_De || "",
        d.Diem_L !== undefined ? d.Diem_L : "",
        d.Diem_RW !== undefined ? d.Diem_RW : "",
        d.Diem_S !== undefined ? d.Diem_S : "",
        Number(d.Tong_Khien_Sao || 0),
        d.Cac_Cau_Sai || ""
      ]);
      return jsonResponse({ ok: true, action: "save_result" });
    }

    if (action === "upsert_class") {
      const sh = ss.getSheetByName("LOP_HOC");
      const d = body.data || {};
      const values = sh.getDataRange().getValues();
      let foundRow = -1;
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]).trim() === String(d.Ma_Lop).trim()) {
          foundRow = i + 1;
          break;
        }
      }
      const rowData = [
        d.Ma_Lop || "",
        d.Ten_Lop || "",
        Number(d.Buoi_Hien_Tai || 1),
        d.Ngay_Bat_Dau || "",
        d.Ghi_Chu || ""
      ];
      if (foundRow > 0) {
        sh.getRange(foundRow, 1, 1, 5).setValues([rowData]);
      } else {
        sh.appendRow(rowData);
      }
      return jsonResponse({ ok: true, action: "upsert_class" });
    }

    if (action === "delete_class") {
      const sh = ss.getSheetByName("LOP_HOC");
      const targetCode = String(body.Ma_Lop || "").trim();
      const values = sh.getDataRange().getValues();
      for (let i = values.length - 1; i >= 1; i--) {
        if (String(values[i][0]).trim() === targetCode) {
          sh.deleteRow(i + 1);
        }
      }
      return jsonResponse({ ok: true, action: "delete_class" });
    }

    if (action === "upsert_student") {
      let sh = ss.getSheetByName("HOC_SINH");
      if (!sh) { setupSheets(); sh = ss.getSheetByName("HOC_SINH"); }
      const d = body.data || {};
      const values = sh.getDataRange().getValues();
      let foundRow = -1;
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][1]).trim() === String(d.Ma_HS).trim()) {
          foundRow = i + 1;
          break;
        }
      }
      const rowData = [
        d.Ma_Lop || "",
        d.Ma_HS || "",
        d.Ten_HS || "",
        d.Ten_Dang_Nhap_Ngan || "",
        d.Trinh_Do || "Trung_Binh",
        d.Dang_Ky_Thi || "KHONG",
        d.Ghi_Chu || ""
      ];
      if (foundRow > 0) {
        sh.getRange(foundRow, 1, 1, 7).setValues([rowData]);
      } else {
        sh.appendRow(rowData);
      }
      return jsonResponse({ ok: true, action: "upsert_student" });
    }

    if (action === "bulk_add_students") {
      let sh = ss.getSheetByName("HOC_SINH");
      if (!sh) { setupSheets(); sh = ss.getSheetByName("HOC_SINH"); }
      const list = body.students || [];
      if (list.length > 0) {
        const rows = list.map(function (d) {
          return [
            d.Ma_Lop || "",
            d.Ma_HS || "",
            d.Ten_HS || "",
            d.Ten_Dang_Nhap_Ngan || "",
            d.Trinh_Do || "Trung_Binh",
            d.Dang_Ky_Thi || "KHONG",
            d.Ghi_Chu || ""
          ];
        });
        sh.getRange(sh.getLastRow() + 1, 1, rows.length, 7).setValues(rows);
      }
      return jsonResponse({ ok: true, action: "bulk_add_students", added: list.length });
    }

    if (action === "delete_student") {
      const sh = ss.getSheetByName("HOC_SINH");
      if (sh) {
        const targetId = String(body.Ma_HS || "").trim();
        const values = sh.getDataRange().getValues();
        for (let i = values.length - 1; i >= 1; i--) {
          if (String(values[i][1]).trim() === targetId) {
            sh.deleteRow(i + 1);
          }
        }
      }
      return jsonResponse({ ok: true, action: "delete_student" });
    }

    return jsonResponse({ ok: false, error: "Unknown action: " + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}
