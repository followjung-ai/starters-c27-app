/**
 * Quản lý phát âm Web Speech API giọng Anh-Anh (en-GB),
 * Audio Player ưu tiên MP3 gốc (đếm số lần nghe, thanh tua, tốc độ 0.75x/1x),
 * và Thu âm giọng nói (MediaRecorder) cho phần Speaking.
 */
window.SpeechService = (function () {
  let cachedGbVoice = null;
  let activeAudio = null;

  function pickGbVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    cachedGbVoice =
      voices.find(v => v.lang === "en-GB" && /Google|Natural|Daniel|Serena|Libby|Sonia/i.test(v.name)) ||
      voices.find(v => v.lang === "en-GB") ||
      voices.find(v => v.lang && v.lang.startsWith("en-GB")) ||
      voices.find(v => v.lang && v.lang.startsWith("en")) ||
      null;
    return cachedGbVoice;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = pickGbVoice;
    pickGbVoice();
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(text, rate = 1.0, onEnd = null) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt chưa hỗ trợ Web Speech API. Vui lòng dùng Chrome, Edge hoặc Safari.");
      if (onEnd) onEnd();
      return;
    }
    stopSpeech();
    const utter = new SpeechSynthesisUtterance(String(text));
    utter.lang = "en-GB";
    utter.rate = rate;
    utter.pitch = 1.0;
    const voice = cachedGbVoice || pickGbVoice();
    if (voice) utter.voice = voice;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
  }

  function spellWord(word, rate = 0.85) {
    const letters = String(word).replace(/[^a-zA-Z0-9]/g, "").toUpperCase().split("").join(" . ");
    speak(`${word}. ${letters}.`, rate);
  }

  function stopAllAudio() {
    stopSpeech();
    if (activeAudio) {
      try {
        activeAudio.pause();
      } catch {}
    }
  }

  /**
   * Phát đoạn cắt lẻ (segment start -> end) của file .mp3 gốc;
   * nếu chưa có timestamp segment hoặc lỗi MP3, tự động đọc đúng câu script bằng giọng en-GB.
   */
  let segTimer = null;
  function playQuestionClip(opts) {
    // opts: { audioUrl, startSec, endSec, scriptText, rate, onEnd }
    stopAllAudio();
    if (segTimer) { clearTimeout(segTimer); segTimer = null; }
    const rate = opts.rate || 1.0;

    if (opts.audioUrl && typeof opts.startSec === "number" && typeof opts.endSec === "number" && opts.endSec > opts.startSec) {
      try {
        const audio = new Audio(opts.audioUrl);
        activeAudio = audio;
        audio.playbackRate = rate;
        audio.currentTime = opts.startSec;
        const durationMs = ((opts.endSec - opts.startSec) / rate) * 1000;
        audio.play().then(() => {
          segTimer = setTimeout(() => {
            try { audio.pause(); } catch {}
            if (opts.onEnd) opts.onEnd();
          }, durationMs);
        }).catch(() => {
          speak(opts.scriptText || "", rate, opts.onEnd);
        });
        return;
      } catch {}
    }
    speak(opts.scriptText || "", rate, opts.onEnd);
  }

  // ---- MediaRecorder cho Speaking ----
  let mediaRecorder = null;
  let audioChunks = [];
  let activeStream = null;

  async function startRecording(onStopCallback, onErrorCallback) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onErrorCallback) onErrorCallback("Trình duyệt không hỗ trợ thu âm (cần HTTPS hoặc localhost).");
      return false;
    }
    try {
      activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(activeStream);
      mediaRecorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        const url = URL.createObjectURL(blob);
        if (activeStream) {
          activeStream.getTracks().forEach(t => t.stop());
          activeStream = null;
        }
        if (onStopCallback) onStopCallback(url, blob);
      };
      mediaRecorder.start();
      return true;
    } catch (err) {
      if (onErrorCallback) onErrorCallback("Không thể mở micro. Hãy cấp quyền Micro cho trình duyệt nhé!");
      return false;
    }
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
  }

  // ---- Render Audio Player (MP3 priority + Web Speech fallback) ----
  function mountAudioPlayer(containerEl, opts) {
    // opts: { audioUrl, fallbackSpeech, isExamMode, maxPlays }
    const maxPlays = opts.maxPlays || window.APP_CONFIG.MAX_EXAM_AUDIO_PLAYS || 2;
    let playCount = 0;
    let rate = 1.0;
    let usingFallback = !opts.audioUrl;

    containerEl.innerHTML = `
      <div class="audio-player-box">
        <div class="audio-top-row">
          <button type="button" class="btn btn-primary btn-sm ap-play-btn">▶ Nghe bài</button>
          <div class="ap-progress-wrap">
            <input type="range" class="ap-seek" min="0" max="100" value="0" step="0.5" ${opts.isExamMode ? "disabled" : ""}>
            <div class="ap-time"><span class="ap-cur">00:00</span> / <span class="ap-dur">--:--</span></div>
          </div>
          <div class="ap-controls-right">
            ${opts.isExamMode ? "" : `<button type="button" class="btn btn-outline btn-xs ap-speed-btn" title="Đổi tốc độ">1x</button>`}
            <span class="ap-badge">Lượt nghe: <b class="ap-count">0</b>${opts.isExamMode ? "/" + maxPlays : ""}</span>
          </div>
        </div>
        <div class="ap-source-note">
          ${opts.audioUrl ? "🎧 Đang dùng file audio MP3 gốc" : "🔊 Đang dùng giọng đọc chuẩn Anh-Anh (en-GB)"}
        </div>
      </div>
    `;

    const playBtn = containerEl.querySelector(".ap-play-btn");
    const seekEl = containerEl.querySelector(".ap-seek");
    const curEl = containerEl.querySelector(".ap-cur");
    const durEl = containerEl.querySelector(".ap-dur");
    const countEl = containerEl.querySelector(".ap-count");
    const speedBtn = containerEl.querySelector(".ap-speed-btn");
    const noteEl = containerEl.querySelector(".ap-source-note");

    let audio = null;
    if (opts.audioUrl) {
      audio = new Audio(opts.audioUrl);
      audio.preload = "metadata";
      audio.addEventListener("loadedmetadata", () => {
        durEl.textContent = formatSec(audio.duration);
      });
      audio.addEventListener("timeupdate", () => {
        if (!audio.duration) return;
        curEl.textContent = formatSec(audio.currentTime);
        seekEl.value = (audio.currentTime / audio.duration) * 100;
      });
      audio.addEventListener("ended", () => {
        playBtn.textContent = "▶ Nghe lại";
        seekEl.value = 0;
      });
      audio.addEventListener("error", () => {
        usingFallback = true;
        noteEl.textContent = "🔊 File MP3 chưa sẵn sàng → Tự động dùng giọng đọc Anh-Anh (en-GB)";
      });
    }

    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        rate = rate === 1.0 ? 0.75 : 1.0;
        speedBtn.textContent = rate === 1.0 ? "1x" : "0.75x";
        if (audio) audio.playbackRate = rate;
      });
    }

    if (!opts.isExamMode) {
      seekEl.addEventListener("input", () => {
        if (audio && audio.duration) {
          audio.currentTime = (Number(seekEl.value) / 100) * audio.duration;
        }
      });
    }

    playBtn.addEventListener("click", () => {
      if (usingFallback || !audio) {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          stopSpeech();
          playBtn.textContent = "▶ Nghe bài";
          return;
        }
        if (opts.isExamMode && playCount >= maxPlays) {
          alert(`Chế độ Thi thật chỉ cho phép nghe tối đa ${maxPlays} lần!`);
          return;
        }
        playCount++;
        countEl.textContent = playCount;
        playBtn.textContent = "⏹ Dừng đọc";
        speak(opts.fallbackSpeech || "No audio available.", rate, () => {
          playBtn.textContent = "▶ Nghe lại";
        });
        return;
      }

      if (!audio.paused) {
        audio.pause();
        playBtn.textContent = "▶ Tiếp tục";
        return;
      }

      if (audio.currentTime < 1) {
        if (opts.isExamMode && playCount >= maxPlays) {
          alert(`Chế độ Thi thật chỉ cho phép nghe tối đa ${maxPlays} lần!`);
          return;
        }
        playCount++;
        countEl.textContent = playCount;
      }

      if (activeAudio && activeAudio !== audio) {
        try { activeAudio.pause(); } catch {}
      }
      activeAudio = audio;
      audio.playbackRate = rate;
      audio.play().then(() => {
        playBtn.textContent = "⏸ Tạm dừng";
      }).catch(() => {
        usingFallback = true;
        noteEl.textContent = "🔊 Không phát được MP3 → Tự động chuyển giọng đọc Anh-Anh (en-GB)";
        speak(opts.fallbackSpeech || "No audio available.", rate);
      });
    });
  }

  function formatSec(s) {
    if (!isFinite(s)) return "--:--";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  return {
    speak,
    spellWord,
    stopSpeech,
    stopAllAudio,
    playQuestionClip,
    startRecording,
    stopRecording,
    mountAudioPlayer
  };
})();
