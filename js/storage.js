/**
 * Quản lý lưu trữ cục bộ (LocalStorage) & Đồng bộ 2 chiều với Google Sheets (GAS)
 */
window.StorageService = (function () {
  const K = window.APP_CONFIG.STORAGE_KEYS;

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("LocalStorage write error:", e);
    }
  }

  function getGasUrl() {
    try {
      const saved = localStorage.getItem(K.GAS_URL);
      return (saved !== null ? saved : window.APP_CONFIG.GAS_WEBAPP_URL || "").trim();
    } catch {
      return (window.APP_CONFIG.GAS_WEBAPP_URL || "").trim();
    }
  }

  function setGasUrl(url) {
    try { localStorage.setItem(K.GAS_URL, (url || "").trim()); } catch {}
  }

  function getTeacherPassword() {
    try {
      return localStorage.getItem(K.TEACHER_PASS) || window.APP_CONFIG.DEFAULT_TEACHER_PASS;
    } catch {
      return window.APP_CONFIG.DEFAULT_TEACHER_PASS;
    }
  }

  function setTeacherPassword(newPass) {
    if (newPass && newPass.trim().length >= 4) {
      try { localStorage.setItem(K.TEACHER_PASS, newPass.trim()); } catch {}
      return true;
    }
    return false;
  }

  // ---- User Session ----
  function getUser() {
    const u = readJSON(K.USER, null);
    if (!u) return null;
    if (u.Ma_HS && u.Ma_HS !== "TEACHER") {
      const latest = getStudents(u.Ma_Lop).find(s => s.Ma_HS === u.Ma_HS);
      if (latest) {
        const merged = { ...u, ...normalizeStudent(latest) };
        return merged;
      }
    }
    return u;
  }

  function setUser(user) {
    writeJSON(K.USER, user);
  }

  function clearUser() {
    try { localStorage.removeItem(K.USER); } catch {}
  }

  // ---- Classes (LOP_HOC) ----
  function getClasses() {
    const list = readJSON(K.CLASSES, null);
    if (Array.isArray(list) && list.length > 0) return list;
    writeJSON(K.CLASSES, window.APP_CONFIG.DEFAULT_CLASSES);
    return window.APP_CONFIG.DEFAULT_CLASSES.slice();
  }

  function saveClassesLocal(list) {
    writeJSON(K.CLASSES, list);
  }

  async function upsertClass(cls) {
    const list = getClasses();
    const idx = list.findIndex(c => c.Ma_Lop === cls.Ma_Lop);
    if (idx >= 0) list[idx] = { ...list[idx], ...cls };
    else list.push(cls);
    saveClassesLocal(list);
    await postToGas({ action: "upsert_class", data: cls });
    return list;
  }

  async function deleteClass(maLop) {
    const list = getClasses().filter(c => c.Ma_Lop !== maLop);
    saveClassesLocal(list);
    await postToGas({ action: "delete_class", Ma_Lop: maLop });
    return list;
  }

  // ---- Students (HOC_SINH) & Optional 4-digit PIN ----
  function getStudentTrack(st) {
    if (!st) return "regular";
    if (String(st.track || "").toLowerCase() === "exam") return "exam";
    if (st.is_exam_student === true || String(st.is_exam_student).toLowerCase() === "true") return "exam";
    if (String(st.Dang_Ky_Thi || "").toUpperCase() === "CO") return "exam";
    return "regular";
  }

  function isExcludedAccount(stOrName) {
    if (!stOrName) return true;
    if (typeof stOrName === "string") {
      const n = stOrName.trim().toLowerCase();
      if (!n) return true;
      return /^(giáo viên|giao vien|teacher|admin|test)$/i.test(n) ||
        /\b(giáo viên|giao vien|teacher|admin|test)\b/i.test(n);
    }
    const ma = String(stOrName.Ma_HS || "").trim().toUpperCase();
    const role = String(stOrName.role || "").trim().toLowerCase();
    const name = String(stOrName.Ten_HS || "").trim().toLowerCase();
    if (ma === "TEACHER" || ma.startsWith("ADMIN") || ma.startsWith("TEST")) return true;
    if (role === "teacher" || role === "admin" || role === "test") return true;
    return /^(giáo viên|giao vien|teacher|admin|test)$/i.test(name) ||
      /\b(giáo viên|giao vien|teacher|admin|test)\b/i.test(name);
  }

  function normalizeStudent(s) {
    const track = getStudentTrack(s);
    return {
      Ma_Lop: String(s.Ma_Lop || "").trim(),
      Ma_HS: String(s.Ma_HS || "").trim(),
      Ten_HS: String(s.Ten_HS || "").trim(),
      Ten_Dang_Nhap_Ngan: String(s.Ten_Dang_Nhap_Ngan || makeShortName(s.Ten_HS)).trim(),
      Trinh_Do: String(s.Trinh_Do || "Trung_Binh").trim(),
      Dang_Ky_Thi: track === "exam" ? "CO" : "KHONG",
      track,
      is_exam_student: track === "exam",
      Ghi_Chu: String(s.Ghi_Chu || "").trim()
    };
  }

  function getStudents(maLop = null) {
    let list = readJSON(K.STUDENTS, null);
    if (!Array.isArray(list)) {
      list = (window.APP_CONFIG.DEFAULT_STUDENTS || []).map(normalizeStudent);
      writeJSON(K.STUDENTS, list);
    } else {
      list = list.map(normalizeStudent);
    }
    if (maLop) {
      return list.filter(s => String(s.Ma_Lop) === String(maLop));
    }
    return list;
  }

  function saveStudentsLocal(list) {
    writeJSON(K.STUDENTS, list);
  }

  function makeShortName(fullName) {
    const parts = String(fullName || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return parts.slice(-2).join(" ");
    return parts[0] || "";
  }

  function generateStudentId(maLop, existingList) {
    const prefix = String(maLop || "HS").toUpperCase();
    let maxNum = 0;
    (existingList || []).forEach(s => {
      const m = String(s.Ma_HS || "").match(new RegExp(`^${prefix}_(\\d+)$`, "i"));
      if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
    });
    return `${prefix}_${String(maxNum + 1).padStart(2, "0")}`;
  }

  async function upsertStudent(st) {
    const list = getStudents();
    const track = getStudentTrack(st);
    const record = normalizeStudent({
      Ma_Lop: String(st.Ma_Lop || "").trim(),
      Ma_HS: String(st.Ma_HS || generateStudentId(st.Ma_Lop, list)).trim(),
      Ten_HS: String(st.Ten_HS || "").trim(),
      Ten_Dang_Nhap_Ngan: String(st.Ten_Dang_Nhap_Ngan || makeShortName(st.Ten_HS)).trim(),
      Trinh_Do: String(st.Trinh_Do || "Trung_Binh").trim(),
      Dang_Ky_Thi: track === "exam" ? "CO" : "KHONG",
      track,
      is_exam_student: track === "exam",
      Ghi_Chu: String(st.Ghi_Chu || "").trim()
    });
    const idx = list.findIndex(s => s.Ma_HS === record.Ma_HS);
    if (idx >= 0) list[idx] = record;
    else list.push(record);
    saveStudentsLocal(list);

    const curUser = readJSON(K.USER, null);
    if (curUser && curUser.Ma_HS === record.Ma_HS) {
      setUser({ ...curUser, ...record });
    }

    await postToGas({ action: "upsert_student", data: record });
    return list;
  }

  async function bulkAddStudents(maLop, rawLinesText) {
    const lines = String(rawLinesText || "")
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);
    if (!lines.length) return [];

    const list = getStudents();
    const existingNames = new Set(
      list.filter(s => s.Ma_Lop === maLop).map(s => s.Ten_HS.toLowerCase())
    );
    const added = [];

    lines.forEach(name => {
      if (existingNames.has(name.toLowerCase())) return;
      existingNames.add(name.toLowerCase());
      const st = normalizeStudent({
        Ma_Lop: maLop,
        Ma_HS: generateStudentId(maLop, [...list, ...added]),
        Ten_HS: name,
        Ten_Dang_Nhap_Ngan: makeShortName(name),
        Trinh_Do: "Trung_Binh",
        Dang_Ky_Thi: "KHONG",
        track: "regular",
        is_exam_student: false,
        Ghi_Chu: "PIN:1234"
      });
      added.push(st);
    });

    if (added.length > 0) {
      const updated = [...list, ...added];
      saveStudentsLocal(updated);
      await postToGas({ action: "bulk_add_students", students: added });
    }
    return added;
  }

  async function deleteStudent(maHs) {
    const allStudents = getStudents();
    const target = allStudents.find(s => s.Ma_HS === maHs);
    const list = allStudents.filter(s => s.Ma_HS !== maHs);
    saveStudentsLocal(list);

    // Xóa luôn bản ghi kết quả mồ côi của học sinh vừa xóa khỏi cache localStorage
    if (target) {
      const results = getResults().filter(r => {
        if (r.Ma_HS && r.Ma_HS === maHs) return false;
        if (String(r.Ma_Lop) === String(target.Ma_Lop) &&
            String(r.Ten_HS || "").trim().toLowerCase() === String(target.Ten_HS || "").trim().toLowerCase()) {
          return false;
        }
        return true;
      });
      writeJSON(K.RESULTS, results);
    }

    const curUser = readJSON(K.USER, null);
    if (curUser && curUser.Ma_HS === maHs) {
      clearUser();
    }

    await postToGas({ action: "delete_student", Ma_HS: maHs });
    return list;
  }

  function isPinEnabled() {
    return localStorage.getItem(K.PIN_ENABLED) === "true";
  }

  function setPinEnabled(flag) {
    localStorage.setItem(K.PIN_ENABLED, flag ? "true" : "false");
  }

  function extractStudentPin(st) {
    const note = String((st && st.Ghi_Chu) || "");
    const m = note.match(/PIN\s*[:=]?\s*(\d{4})/i);
    return m ? m[1] : "1234";
  }

  // ---- Results (KET_QUA) ----
  function getResults() {
    return readJSON(K.RESULTS, []);
  }

  function getCurrentMonthYear() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    return `${mm}/${d.getFullYear()}`;
  }

  function formatTimestamp(d = new Date()) {
    const pad = n => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  async function saveResult(record) {
    const curUser = getUser();
    const full = {
      Thoi_Gian: record.Thoi_Gian || formatTimestamp(),
      Thang_Nam: record.Thang_Nam || getCurrentMonthYear(),
      Submitted_At: record.Submitted_At || Date.now(),
      Ma_Lop: record.Ma_Lop,
      Ma_HS: record.Ma_HS || (curUser && curUser.Ma_HS) || "",
      Ten_HS: record.Ten_HS,
      Loai: record.Loai || "BTVN", // BTVN | THI_AO
      Mode: record.Mode || (record.Loai === "THI_AO" ? "exam" : ""),
      Ten_Bai_Hoac_De: record.Ten_Bai_Hoac_De,
      Diem_L: record.Diem_L ?? "",
      Diem_RW: record.Diem_RW ?? "",
      Diem_S: record.Diem_S ?? "",
      Tong_Khien_Sao: Number(record.Tong_Khien_Sao || 0),
      Phan_Tram: Number(record.Phan_Tram ?? 100),
      Cac_Cau_Sai: record.Cac_Cau_Sai || ""
    };

    const all = getResults();
    all.push(full);
    writeJSON(K.RESULTS, all);

    const synced = await postToGas({ action: "save_result", data: full });
    return { record: full, synced };
  }

  // ---- Mistake Box (Hộp từ hay quên - gỡ khi đúng 2 lần liên tiếp) ----
  function userKeyPrefix() {
    const u = getUser();
    if (!u) return "guest";
    if (u.Ma_HS) return `HS__${u.Ma_HS}`;
    return `${u.Ma_Lop}__${u.Ten_HS.toLowerCase()}`;
  }

  function getAllMistakeMaps() {
    return readJSON(K.MISTAKES, {});
  }

  function getMistakes() {
    const map = getAllMistakeMaps();
    return map[userKeyPrefix()] || [];
  }

  function saveMistakes(list) {
    const map = getAllMistakeMaps();
    map[userKeyPrefix()] = list;
    writeJSON(K.MISTAKES, map);
  }

  function addMistake(item) {
    // item: { id, word, vi, pos, topicId, type, prompt, answer }
    const list = getMistakes();
    const existing = list.find(x => x.id === item.id);
    if (existing) {
      existing.streak = 0; // Làm sai hoặc bấm "Cần ôn lại" -> reset chuỗi đúng về 0
      existing.updatedAt = Date.now();
    } else {
      list.push({
        ...item,
        streak: 0,
        addedAt: Date.now(),
        updatedAt: Date.now()
      });
    }
    saveMistakes(list);
    return list;
  }

  function recordMistakeReview(itemId, isCorrect) {
    let list = getMistakes();
    const idx = list.findIndex(x => x.id === itemId);
    if (idx < 0) return { graduated: false, streak: 0, remaining: list.length };
    const today = getTodayIso();

    if (isCorrect) {
      // Chỉ tăng chuỗi đúng khi làm đúng ở 2 ngày khác nhau liên tiếp
      if (list[idx].lastCorrectDate !== today) {
        list[idx].streak = (list[idx].streak || 0) + 1;
        list[idx].lastCorrectDate = today;
      }
      list[idx].updatedAt = Date.now();
      if (list[idx].streak >= 2) {
        list.splice(idx, 1);
        saveMistakes(list);
        return { graduated: true, streak: 2, remaining: list.length };
      }
      saveMistakes(list);
      return { graduated: false, streak: list[idx].streak, remaining: list.length };
    } else {
      list[idx].streak = 0;
      list[idx].lastCorrectDate = "";
      list[idx].updatedAt = Date.now();
      saveMistakes(list);
      return { graduated: false, streak: 0, remaining: list.length };
    }
  }

  function getMistakesForStudent(maHs) {
    const map = getAllMistakeMaps();
    return map[`HS__${maHs}`] || [];
  }

  function getStudentWeakSummary(maHs) {
    const list = getMistakesForStudent(maHs);
    if (!list.length) return "Ổn định ✅";
    const counts = {};
    list.forEach(m => {
      const k = m.topicId || m.pos || "Từ vựng";
      counts[k] = (counts[k] || 0) + 1;
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    return `${top[0]} (${list.length} câu cần ôn)`;
  }

  // ---- Lưu tạm tiến độ làm bài ?day=X ----
  function getDayProgress(dayKey) {
    const map = readJSON("starters_day_progress_v1", {});
    return map[`${userKeyPrefix()}__${dayKey}`] || null;
  }

  function saveDayProgress(dayKey, stateObj) {
    const map = readJSON("starters_day_progress_v1", {});
    map[`${userKeyPrefix()}__${dayKey}`] = { ...stateObj, savedAt: Date.now() };
    writeJSON("starters_day_progress_v1", map);
  }

  function clearDayProgress(dayKey) {
    const map = readJSON("starters_day_progress_v1", {});
    delete map[`${userKeyPrefix()}__${dayKey}`];
    writeJSON("starters_day_progress_v1", map);
  }

  // ---- Daily Challenge Streak (Chuỗi ngày học liên tiếp) ----
  function getTodayIso() {
    const d = new Date();
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function getYesterdayIso() {
    const d = new Date(Date.now() - 86400000);
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function getStreakInfo() {
    const map = readJSON("starters_app_streaks_v1", {});
    const st = map[userKeyPrefix()] || { count: 0, lastDate: "" };
    const today = getTodayIso();
    const yest = getYesterdayIso();
    const doneToday = st.lastDate === today;
    const activeCount = (st.lastDate === today || st.lastDate === yest) ? st.count : 0;
    return { count: activeCount, doneToday, lastDate: st.lastDate };
  }

  function recordDailyChallengeDone() {
    const map = readJSON("starters_app_streaks_v1", {});
    const key = userKeyPrefix();
    const st = map[key] || { count: 0, lastDate: "" };
    const today = getTodayIso();
    const yest = getYesterdayIso();

    if (st.lastDate === today) {
      return { count: st.count, doneToday: true, isNewDay: false };
    }
    const newCount = st.lastDate === yest ? (st.count || 0) + 1 : 1;
    map[key] = { count: newCount, lastDate: today };
    writeJSON("starters_app_streaks_v1", map);
    return { count: newCount, doneToday: true, isNewDay: true };
  }

  // ---- Mastered words ----
  function getMasteredWords() {
    const map = readJSON(K.MASTERED, {});
    return map[userKeyPrefix()] || [];
  }

  function markWordMastered(word) {
    const map = readJSON(K.MASTERED, {});
    const key = userKeyPrefix();
    const list = new Set(map[key] || []);
    list.add(word.toLowerCase());
    map[key] = Array.from(list);
    writeJSON(K.MASTERED, map);
  }

  // ---- Remote Google Sheets Sync ----
  function getRemoteExercises() {
    return readJSON(K.REMOTE_EXERCISES, []);
  }

  function getRemoteMockRows() {
    return readJSON(K.REMOTE_MOCKS, []);
  }

  async function syncFromGas(opts = {}) {
    const url = getGasUrl();
    if (!url) return { ok: false, reason: "NO_URL" };
    try {
      const resp = await fetch(`${url}?action=init&_t=${Date.now()}&_r=${Math.random().toString(36).slice(2, 7)}`, {
        method: "GET",
        cache: "no-store",
        redirect: "follow"
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      if (!json.ok) throw new Error(json.error || "GAS error");

      if (opts && opts.forceFresh) {
        try {
          localStorage.removeItem(K.STUDENTS);
          localStorage.removeItem(K.RESULTS);
        } catch {}
      }

      if (Array.isArray(json.lop_hoc) && json.lop_hoc.length > 0) {
        saveClassesLocal(json.lop_hoc.map(c => {
          let startDate = c.Ngay_Bat_Dau || "";
          if (typeof startDate === "string" && /^\d{4}-\d{2}-\d{2}T/.test(startDate)) {
            const d = new Date(startDate);
            if (!isNaN(d.getTime())) {
              startDate = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
            }
          }
          return {
            ...c,
            Buoi_Hien_Tai: Number(c.Buoi_Hien_Tai || 1),
            Ngay_Bat_Dau: startDate
          };
        }));
      }
      if (Array.isArray(json.hoc_sinh)) {
        saveStudentsLocal(json.hoc_sinh.map(s => normalizeStudent(s)).filter(s => s.Ma_Lop && s.Ten_HS));
      }
      if (Array.isArray(json.ket_qua)) {
        const normResults = json.ket_qua.map(r => {
          let ym = String(r.Thang_Nam || "");
          if (/^\d{4}-\d{2}-\d{2}T/.test(ym)) {
            const d = new Date(ym);
            if (!isNaN(d.getTime())) {
              ym = `${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
            }
          }
          return { ...r, Thang_Nam: ym };
        });
        writeJSON(K.RESULTS, normResults);
      }
      if (Array.isArray(json.bai_tap)) {
        writeJSON(K.REMOTE_EXERCISES, json.bai_tap);
      }
      if (Array.isArray(json.de_thi_ao)) {
        writeJSON(K.REMOTE_MOCKS, json.de_thi_ao);
      }
      return { ok: true, data: json };
    } catch (err) {
      console.warn("Google Sheets sync failed (using local data):", err);
      return { ok: false, reason: err.message };
    }
  }

  async function postToGas(payload) {
    const url = getGasUrl();
    if (!url) return false;
    try {
      // Dùng text/plain để tránh CORS preflight khi gọi Google Apps Script Web App
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow"
      });
      return resp.ok;
    } catch (err) {
      console.warn("GAS POST error:", err);
      return false;
    }
  }

  return {
    getGasUrl,
    setGasUrl,
    getTeacherPassword,
    setTeacherPassword,
    getUser,
    setUser,
    clearUser,
    getClasses,
    upsertClass,
    deleteClass,
    getStudents,
    getStudentTrack,
    isExcludedAccount,
    upsertStudent,
    bulkAddStudents,
    deleteStudent,
    isPinEnabled,
    setPinEnabled,
    extractStudentPin,
    getResults,
    saveResult,
    getCurrentMonthYear,
    getMistakes,
    getMistakesForStudent,
    getStudentWeakSummary,
    addMistake,
    recordMistakeReview,
    getDayProgress,
    saveDayProgress,
    clearDayProgress,
    getMasteredWords,
    markWordMastered,
    getStreakInfo,
    recordDailyChallengeDone,
    getRemoteExercises,
    getRemoteMockRows,
    syncFromGas,
    postToGas
  };
})();
