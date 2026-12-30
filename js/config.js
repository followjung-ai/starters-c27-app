/**
 * Cấu hình hệ thống StartersUp (starters-up) – Lộ trình ôn tập & Phòng thi ảo
 */
window.APP_CONFIG = {
  APP_NAME: "StartersUp",
  APP_SLUG: "starters-up",
  // Dán URL Web App sau khi Deploy Google Apps Script (xem HUONG_DAN_CAI_DAT.md)
  // Có thể đổi trực tiếp tại đây HOẶC trong Chế độ Giáo viên -> Cài đặt kết nối
  GAS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbyPjlg3TlpkP7uRWe6UleukNgcEBrh6Hp_BkZb_YMaCTtekD-YC2TMuu3NDGrbVbRRO/exec",

  // Mật khẩu mặc định vào Chế độ Giáo viên (có thể đổi ngay trong giao diện Giáo viên)
  DEFAULT_TEACHER_PASS: "1234",

  // Danh sách lớp mặc định khi chưa kết nối Google Sheets
  DEFAULT_CLASSES: [
    {
      Ma_Lop: "C27",
      Ten_Lop: "Starters C27",
      Buoi_Hien_Tai: 6,
      Ngay_Bat_Dau: "14/12/2026",
      Ghi_Chu: "Lớp Starters C27 - Khai giảng 14/12/2026 (Buổi hiện tại: Buổi 6 - 28/12/2026)"
    },
    {
      Ma_Lop: "NEW01",
      Ten_Lop: "Starters Mới",
      Buoi_Hien_Tai: 1,
      Ngay_Bat_Dau: "04/01/2027",
      Ghi_Chu: "Lớp Starters mới mở"
    }
  ],

  // Thời gian chuẩn Phòng thi ảo (giây)
  EXAM_TIMERS: {
    L: 20 * 60,   // Listening: 20 phút
    RW: 20 * 60,  // Reading & Writing: 20 phút
    S: 5 * 60     // Speaking: 5 phút
  },

  // Số lần nghe tối đa ở chế độ Thi thật
  MAX_EXAM_AUDIO_PLAYS: 2,

  // Danh sách học sinh mẫu ban đầu (sẽ tự động đồng bộ từ Sheet HOC_SINH)
  DEFAULT_STUDENTS: [
    { Ma_Lop: "C27", Ma_HS: "C27_01", Ten_HS: "Nguyễn Minh Anh", Ten_Dang_Nhap_Ngan: "Minh Anh", Trinh_Do: "Kha", Dang_Ky_Thi: "CO", Ghi_Chu: "PIN:1234" },
    { Ma_Lop: "C27", Ma_HS: "C27_02", Ten_HS: "Trần Gia Bảo", Ten_Dang_Nhap_Ngan: "Gia Bảo", Trinh_Do: "Trung_Binh", Dang_Ky_Thi: "CO", Ghi_Chu: "PIN:1234" },
    { Ma_Lop: "C27", Ma_HS: "C27_03", Ten_HS: "Lê Khánh Vy", Ten_Dang_Nhap_Ngan: "Khánh Vy", Trinh_Do: "Yeu", Dang_Ky_Thi: "KHONG", Ghi_Chu: "PIN:1234" },
    { Ma_Lop: "NEW01", Ma_HS: "NEW01_01", Ten_HS: "Phạm Bảo Nam", Ten_Dang_Nhap_Ngan: "Bảo Nam", Trinh_Do: "Trung_Binh", Dang_Ky_Thi: "KHONG", Ghi_Chu: "PIN:1234" }
  ],

  // Key lưu trữ localStorage
  STORAGE_KEYS: {
    USER: "starters_app_user_v1",
    CLASSES: "starters_app_classes_v1",
    STUDENTS: "starters_app_students_v1",
    PIN_ENABLED: "starters_app_pin_enabled_v1",
    RESULTS: "starters_app_results_v1",
    MISTAKES: "starters_app_mistakes_v1",
    MASTERED: "starters_app_mastered_v1",
    TEACHER_PASS: "starters_app_teacher_pass_v1",
    GAS_URL: "starters_app_gas_url_v1",
    REMOTE_EXERCISES: "starters_app_remote_ex_v1",
    REMOTE_MOCKS: "starters_app_remote_mocks_v1"
  }
};
