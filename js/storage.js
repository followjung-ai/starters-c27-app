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
    const saved = localStorage.getItem(K.GAS_URL);
    return (saved !== null ? saved : window.APP_CONFIG.GAS_WEBAPP_URL || "").trim();
  }

  function setGasUrl(url) {
    localStorage.setItem(K.GAS_URL, (url || "").trim());
  }

  function getTeacherPassword() {
    return localStorage.getItem(K.TEACHER_PASS) || window.APP_CONFIG.DEFAULT_TEACHER_PASS;
  }

  function setTeacherPassword(newPass) {
    if (newPass && newPass.trim().length >= 4) {
      localStorage.setItem(K.TEACHER_PASS, newPass.trim());
      return true;
    }
    return false;
  }

  // ---- User Session ----
  function getUser() {
    return readJSON(K.USER, null);
  }

  function setUser(user) {
    writeJSON(K.USER, user);
  }

  function clearUser() {
    localStorage.removeItem(K.USER);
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
    const full = {
      Thoi_Gian: record.Thoi_Gian || formatTimestamp(),
      Thang_Nam: record.Thang_Nam || getCurrentMonthYear(),
      Ma_Lop: record.Ma_Lop,
      Ten_HS: record.Ten_HS,
      Loai: record.Loai || "BTVN", // BTVN | THI_AO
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
    return u ? `${u.Ma_Lop}__${u.Ten_HS.toLowerCase()}` : "guest";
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

    if (isCorrect) {
      list[idx].streak = (list[idx].streak || 0) + 1;
      list[idx].updatedAt = Date.now();
      if (list[idx].streak >= 2) {
        // Đúng 2 lần liên tiếp -> gỡ khỏi Hộp từ hay quên!
        list.splice(idx, 1);
        saveMistakes(list);
        return { graduated: true, streak: 2, remaining: list.length };
      }
      saveMistakes(list);
      return { graduated: false, streak: list[idx].streak, remaining: list.length };
    } else {
      list[idx].streak = 0;
      list[idx].updatedAt = Date.now();
      saveMistakes(list);
      return { graduated: false, streak: 0, remaining: list.length };
    }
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

  async function syncFromGas() {
    const url = getGasUrl();
    if (!url) return { ok: false, reason: "NO_URL" };
    try {
      const resp = await fetch(`${url}?action=init&_t=${Date.now()}`, {
        method: "GET",
        redirect: "follow"
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      if (!json.ok) throw new Error(json.error || "GAS error");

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
      if (Array.isArray(json.ket_qua)) {
        writeJSON(K.RESULTS, json.ket_qua);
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
    getResults,
    saveResult,
    getCurrentMonthYear,
    getMistakes,
    addMistake,
    recordMistakeReview,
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
