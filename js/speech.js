/**
 * Quản lý phát âm Web Speech API giọng Anh-Anh (en-GB),
 * Audio Player ưu tiên MP3 gốc (đếm số lần nghe, thanh tua, tốc độ 0.75x/1x),
 * và Thu âm giọng nói (MediaRecorder) cho phần Speaking.
 */
window.SpeechService = (function () {
  let cachedGbVoice = null;
  let activeAudio = null;
  let activeButtonEl = null;
  let activeButtonIdleText = "";
  let playbackToken = 0; // Singleton generation token: ngăn 100% chồng audio / chồng timer lặp!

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

  let spellTimer = null;
  let loopTimer = null;
  let isLooping = false;

  /**
   * Lọc sạch chuỗi trước khi đọc giọng Anh-Anh (en-GB):
   * TUYỆT ĐỐI loại bỏ ký tự tiếng Việt có dấu, dấu gạch dưới ___, ký tự markdown ** và emoji.
   */
  function cleanEnglishForTTS(raw) {
    let s = String(raw || "");
    s = s.replace(/\*\*/g, " ");
    s = s.replace(/_+/g, " ");
    // Loại bỏ mọi từ chứa ký tự tiếng Việt có dấu để đảm bảo 100% không đọc tiếng Việt
    s = s.replace(/\S*[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]\S*/g, " ");
    // Giữ lại chữ cái Latin, số, dấu câu cơ bản
    s = s.replace(/[^a-zA-Z0-9\s.,?!'-]/g, " ");
    return s.replace(/\s+/g, " ").trim();
  }

  function resetActiveButton() {
    if (activeButtonEl) {
      activeButtonEl.classList.remove("is-playing-btn");
      if (activeButtonIdleText) activeButtonEl.textContent = activeButtonIdleText;
      activeButtonEl = null;
      activeButtonIdleText = "";
    }
  }

  function markActiveButton(btnEl, playingLabel) {
    resetActiveButton();
    if (btnEl) {
      activeButtonEl = btnEl;
      activeButtonIdleText = btnEl.dataset.idleText || btnEl.textContent;
      btnEl.dataset.idleText = activeButtonIdleText;
      btnEl.classList.add("is-playing-btn");
      if (playingLabel) btnEl.textContent = playingLabel;
    }
  }

  function stopLoop() {
    isLooping = false;
    if (loopTimer) { clearTimeout(loopTimer); loopTimer = null; }
  }

  function stopSpeech() {
    playbackToken++;
    stopLoop();
    if (spellTimer) { clearTimeout(spellTimer); spellTimer = null; }
    if (segTimer) { clearTimeout(segTimer); segTimer = null; }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    resetActiveButton();
  }

  function speakOnce(text, rate = 1.0, onEnd = null, token = null) {
    const myToken = token !== null ? token : playbackToken;
    if (!("speechSynthesis" in window)) {
      if (onEnd) onEnd();
      return;
    }
    const clean = cleanEnglishForTTS(text);
    if (!clean) {
      if (onEnd) onEnd();
      return;
    }
    if (spellTimer) { clearTimeout(spellTimer); spellTimer = null; }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-GB";
    utter.rate = rate;
    utter.pitch = 1.0;
    const voice = cachedGbVoice || pickGbVoice();
    if (voice) utter.voice = voice;
    if (onEnd) {
      const done = () => { if (myToken === playbackToken) onEnd(); };
      utter.onend = done;
      utter.onerror = done;
    }
    window.speechSynthesis.speak(utter);
  }

  function speak(text, rate = 1.0, onEnd = null) {
    stopAllAudio();
    const myToken = playbackToken;
    speakOnce(text, rate, onEnd, myToken);
  }

  /**
   * Chỉ đọc phần đánh vần chậm rãi từng chữ cái (0.78x - 0.85x)
   */
  function spellLettersOnly(word, rate = 0.78, onEnd = null, token = null) {
    const myToken = token !== null ? token : (++playbackToken);
    const letters = String(word || "").replace(/[^a-zA-Z]/g, "").toUpperCase().split("");
    if (!letters.length) { if (onEnd && myToken === playbackToken) onEnd(); return; }
    if (spellTimer) { clearTimeout(spellTimer); spellTimer = null; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    let i = 0;
    function nextLetter() {
      if (myToken !== playbackToken) return;
      if (i >= letters.length) {
        if (onEnd) onEnd();
        return;
      }
      const ch = letters[i++];
      const u = new SpeechSynthesisUtterance(ch);
      u.lang = "en-GB";
      u.rate = rate;
      const v = cachedGbVoice || pickGbVoice();
      if (v) u.voice = v;
      u.onend = () => {
        if (myToken !== playbackToken) return;
        spellTimer = setTimeout(nextLetter, 220);
      };
      u.onerror = () => { if (myToken === playbackToken) nextLetter(); };
      window.speechSynthesis.speak(u);
    }
    nextLetter();
  }

  /**
   * Chuẩn thi Cambridge Starters cho nhóm Names:
   * Đọc cả tên -> nghỉ ~600ms -> đánh vần chậm rãi từng chữ cái (0.78x)
   */
  function spellWordOnce(word, rate = 0.8, onEnd = null, token = null) {
    const myToken = token !== null ? token : playbackToken;
    const clean = cleanEnglishForTTS(word);
    if (!clean) { if (onEnd && myToken === playbackToken) onEnd(); return; }
    if (spellTimer) { clearTimeout(spellTimer); spellTimer = null; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-GB";
    u.rate = Math.min(1.0, Math.max(0.75, rate));
    const v = cachedGbVoice || pickGbVoice();
    if (v) u.voice = v;
    u.onend = () => {
      if (myToken !== playbackToken) return;
      spellTimer = setTimeout(() => {
        if (myToken !== playbackToken) return;
        spellLettersOnly(clean, 0.78, onEnd, myToken);
      }, 600);
    };
    u.onerror = () => { if (myToken === playbackToken) spellLettersOnly(clean, 0.78, onEnd, myToken); };
    window.speechSynthesis.speak(u);
  }

  function spellWord(word, rate = 0.8, onEnd = null) {
    stopAllAudio();
    const myToken = playbackToken;
    spellWordOnce(word, rate, onEnd, myToken);
  }

  function startAutoLoop(text, opts = {}) {
    stopAllAudio();
    const myToken = playbackToken;
    const clean = cleanEnglishForTTS(text);
    if (!clean) return;
    const rate = opts.rate || 0.9;
    const mode = opts.mode || "normal";
    const pauseMs = opts.pauseMs || 2500;
    isLooping = true;
    if (opts.buttonEl) markActiveButton(opts.buttonEl, "🔊 Đang lặp...");

    function cycle() {
      if (!isLooping || myToken !== playbackToken) return;
      const afterSpeak = () => {
        if (!isLooping || myToken !== playbackToken) return;
        loopTimer = setTimeout(cycle, pauseMs);
      };
      if (mode === "spell") spellWordOnce(clean, Math.min(0.85, rate), afterSpeak, myToken);
      else speakOnce(clean, rate, afterSpeak, myToken);
    }

    cycle();
  }

  function getLoopState() {
    return isLooping;
  }

  function stopAllAudio() {
    playbackToken++;
    stopLoop();
    if (spellTimer) { clearTimeout(spellTimer); spellTimer = null; }
    if (segTimer) { clearTimeout(segTimer); segTimer = null; }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        activeAudio.src = "";
      } catch {}
      activeAudio = null;
    }
    resetActiveButton();
  }

  let segTimer = null;
  function playQuestionClip(opts) {
    stopAllAudio();
    const myToken = playbackToken;
    const rate = opts.rate || 1.0;
    if (opts.buttonEl) markActiveButton(opts.buttonEl, "🔊 Đang phát...");

    const finish = () => {
      if (myToken !== playbackToken) return;
      resetActiveButton();
      if (opts.onEnd) opts.onEnd();
    };

    if (opts.audioUrl && typeof opts.startSec === "number" && typeof opts.endSec === "number" && opts.endSec > opts.startSec) {
      try {
        const audio = new Audio(opts.audioUrl);
        activeAudio = audio;
        audio.playbackRate = rate;
        const startPlay = () => {
          if (myToken !== playbackToken) { try { audio.pause(); } catch {} return; }
          try { audio.currentTime = opts.startSec; } catch {}
          const durationMs = ((opts.endSec - opts.startSec) / rate) * 1000;
          audio.play().then(() => {
            if (myToken !== playbackToken) { try { audio.pause(); } catch {} return; }
            segTimer = setTimeout(() => {
              if (myToken !== playbackToken) return;
              try { audio.pause(); } catch {}
              finish();
            }, durationMs);
          }).catch(() => {
            if (myToken === playbackToken) speakOnce(opts.scriptText || "", rate, finish, myToken);
          });
        };
        if (audio.readyState >= 1) startPlay();
        else audio.addEventListener("loadedmetadata", startPlay, { once: true });
        return;
      } catch {}
    }
    if (opts.audioUrl) {
      try {
        const audio = new Audio(opts.audioUrl);
        activeAudio = audio;
        audio.playbackRate = rate;
        audio.onended = finish;
        audio.play().catch(() => {
          if (myToken !== playbackToken) return;
          if (opts.isNameSpelling && opts.spellWord) spellLettersOnly(opts.spellWord, Math.min(0.85, rate), finish, myToken);
          else speakOnce(opts.scriptText || "", rate, finish, myToken);
        });
        return;
      } catch {}
    }
    if (opts.isNameSpelling && opts.spellWord) {
      spellLettersOnly(opts.spellWord, Math.min(0.85, rate), finish, myToken);
      return;
    }
    speakOnce(opts.scriptText || "", rate, finish, myToken);
  }

  /**
   * Singleton MP3 Segment Looper:
   * Bấm nghe câu mới -> lập tức hủy hoàn toàn audio & timer của câu cũ (nhờ playbackToken),
   * reset nút câu cũ về trạng thái chưa phát, chỉ phát duy nhất 1 câu tại 1 thời điểm!
   */
  function startMp3SegmentLoop(opts) {
    stopAllAudio();
    const myToken = playbackToken;
    const rate = opts.rate || 0.85;
    const pauseMs = opts.pauseMs || 2500;
    isLooping = true;
    if (opts.buttonEl) markActiveButton(opts.buttonEl, "🔊 Đang lặp...");

    const hasMp3Seg = !!(opts.audioUrl && typeof opts.startSec === "number" && typeof opts.endSec === "number" && opts.endSec > opts.startSec);
    if (opts.isNameSpelling && opts.spellWord && !hasMp3Seg) {
      function spellCycle() {
        if (!isLooping || myToken !== playbackToken) return;
        spellWordOnce(opts.spellWord, Math.min(0.85, rate), () => {
          if (!isLooping || myToken !== playbackToken) return;
          loopTimer = setTimeout(spellCycle, pauseMs);
        }, myToken);
      }
      spellCycle();
      return;
    }

    function cycle() {
      if (!isLooping || myToken !== playbackToken) return;
      if (opts.audioUrl && typeof opts.startSec === "number" && typeof opts.endSec === "number" && opts.endSec > opts.startSec) {
        try {
          const audio = new Audio(opts.audioUrl);
          activeAudio = audio;
          audio.playbackRate = rate;
          const runSeg = () => {
            if (!isLooping || myToken !== playbackToken) { try { audio.pause(); } catch {} return; }
            try { audio.currentTime = opts.startSec; } catch {}
            const durationMs = ((opts.endSec - opts.startSec) / rate) * 1000;
            audio.play().then(() => {
              if (!isLooping || myToken !== playbackToken) { try { audio.pause(); } catch {} return; }
              segTimer = setTimeout(() => {
                if (myToken !== playbackToken) return;
                try { audio.pause(); } catch {}
                if (!isLooping || myToken !== playbackToken) return;
                loopTimer = setTimeout(cycle, pauseMs);
              }, durationMs);
            }).catch(() => {
              if (myToken !== playbackToken) return;
              speakOnce(opts.scriptText || "", rate, () => {
                if (isLooping && myToken === playbackToken) loopTimer = setTimeout(cycle, pauseMs);
              }, myToken);
            });
          };
          if (audio.readyState >= 1) runSeg();
          else audio.addEventListener("loadedmetadata", runSeg, { once: true });
          return;
        } catch {}
      }
      speakOnce(opts.scriptText || "", rate, () => {
        if (isLooping && myToken === playbackToken) loopTimer = setTimeout(cycle, pauseMs);
      }, myToken);
    }

    cycle();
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
    cleanEnglishForTTS,
    speak,
    spellWord,
    spellLettersOnly,
    startAutoLoop,
    stopLoop,
    getLoopState,
    stopSpeech,
    stopAllAudio,
    playQuestionClip,
    startMp3SegmentLoop,
    startRecording,
    stopRecording,
    mountAudioPlayer
  };
})();
