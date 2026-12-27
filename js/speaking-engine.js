/**
 * Interactive Speaking Engine – Cambridge Pre A1 Starters
 * Hỗ trợ đầy đủ luồng giám khảo thật:
 * - Intro -> Part 1 (Chạm Point trên tranh + Chạm & Kéo thả Object Cards bằng Pointer/Touch hoặc Chạm-chọn)
 * - Part 2 (Highlight vật trên tranh + hỏi chi tiết) -> Part 3 (4 thẻ Object Cards 3.1 -> 3.4) -> Part 4 (Câu hỏi cá nhân & Goodbye)
 * - Singleton Audio Controller (en-GB), âm thanh Ting! (Web Audio), nút Gợi ý / Back-up question ẩn mặc định, Thu âm MediaRecorder.
 */
window.SpeakingEngine = (function () {
  function playChime(ok) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (ok) {
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
        osc.start();
        osc.stop(ctx.currentTime + 0.34);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(190, ctx.currentTime + 0.16);
        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      }
      setTimeout(() => { try { ctx.close(); } catch {} }, 450);
    } catch {}
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function renderInteractive(container, config, state, callbacks, opts = {}) {
    const allSteps = config.steps || [];
    const examMode = opts.examMode || "practice";
    const isExam = examMode === "exam";
    const partFilter = Number(opts.partFilter || 0);

    const steps = partFilter > 0
      ? allSteps.filter(s => String(s.id || "").startsWith(`SP_P${partFilter}_`))
      : allSteps;
    if (!steps.length) return;

    if (!state.spInteractive) {
      state.spInteractive = {
        stepIdx: 0,
        partStepIdx: {},
        doneMap: {},      // stepId -> true
        subPhase: {},     // for pick_and_place: stepId -> "pick" | "place" | "done"
        placedCards: {},  // dropZoneKey -> cardId
        cardOrder: null   // shuffled card IDs for this session
      };
    }
    const sp = state.spInteractive;
    if (!sp.partStepIdx) sp.partStepIdx = {};
    const idxKey = String(partFilter);
    let curIdx = partFilter > 0 ? (sp.partStepIdx[idxKey] || 0) : (sp.stepIdx || 0);
    if (curIdx < 0 || curIdx >= steps.length) curIdx = 0;
    const setCurIdx = v => {
      curIdx = v;
      if (partFilter > 0) sp.partStepIdx[idxKey] = v;
      else sp.stepIdx = v;
    };

    // Xáo trộn thứ tự 8 thẻ Object Cards mỗi phiên làm bài mới (Fisher-Yates)
    const allP1Cards = config.part1Cards || [];
    if (!Array.isArray(sp.cardOrder) || sp.cardOrder.length !== allP1Cards.length) {
      const ids = allP1Cards.map(c => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      sp.cardOrder = ids;
    }

    let activeRecordingId = null;
    let selectedCardId = null;
    let wrongTries = {};
    let hintRevealed = {};
    let autoAdvanceTimer = null;

    function clearAutoAdvance() {
      if (autoAdvanceTimer) {
        clearTimeout(autoAdvanceTimer);
        autoAdvanceTimer = null;
      }
    }

    function save() {
      if (callbacks && callbacks.onPersist) callbacks.onPersist();
    }

    function draw() {
      clearAutoAdvance();
      window.SpeechService.stopAllAudio();
      const step = steps[curIdx];
      const total = steps.length;
      const pct = Math.round(((curIdx + 1) / total) * 100);

      const isPickPlace = step.mode === "pick_and_place";
      const curPhase = isPickPlace ? (sp.subPhase[step.id] || "pick") : "";
      const examinerText = isPickPlace
        ? (curPhase === "pick" ? step.pickExaminerEn : step.placeExaminerEn)
        : step.examinerEn;
      const backupText = isPickPlace
        ? (curPhase === "pick" ? "" : (step.placeBackupEn || ""))
        : (step.backupEn || "");
      const hintText = isPickPlace
        ? (curPhase === "pick" ? step.pickHintVi : step.placeHintVi)
        : (step.hintVi || "");

      const showScene = ["scene_intro", "point_scene", "pick_and_place", "scene_speak"].includes(step.mode);
      const showCardTray = step.mode === "pick_and_place";
      const showSingleCard = step.mode === "card_speak" && step.cardImage;
      const showRecorder = ["speak", "scene_speak", "card_speak"].includes(step.mode);
      const isStepCompleted = !!sp.doneMap[step.id] || step.mode === "scene_intro" || step.mode === "closing";

      // Build scene overlays
      let overlaysHtml = "";
      if (showScene) {
        const hsMap = config.hotspots || {};
        // Highlight ring (for scene_intro & scene_speak)
        if (step.highlightKey && hsMap[step.highlightKey]) {
          const h = hsMap[step.highlightKey];
          overlaysHtml += `<div class="sp-highlight-ring" style="left:${h.x}%;top:${h.y}%;width:${h.r || 16}%;height:${h.rh || 24}%;"></div>`;
        }
        // Point targets (clickable hotspots for point_scene)
        if (step.mode === "point_scene") {
          const pointKeys = config.pointHotspotKeys || Object.keys(hsMap);
          pointKeys.forEach(k => {
            const h = hsMap[k];
            if (!h) return;
            const isTarget = k === step.targetKey;
            const isFound = isTarget && sp.doneMap[step.id];
            overlaysHtml += `
              <button type="button" class="sp-point-zone ${isFound ? "sp-found" : ""}" data-hkey="${k}"
                style="left:${h.x}%;top:${h.y}%;width:${h.r || 15}%;height:${h.rh || 22}%;"
                aria-label="Chạm vị trí ${escapeAttr(h.label || k)}">
                ${isFound ? `<span class="sp-found-check">✓</span>` : ""}
              </button>`;
          });
        }
        // Placed cards so far (during Part 1 pick_and_place)
        if (step.mode === "pick_and_place") {
          Object.entries(sp.placedCards || {}).forEach(([dzKey, cId]) => {
            const dz = (config.dropZones || {})[dzKey];
            const cardObj = (config.part1Cards || []).find(c => c.id === cId);
            if (!dz || !cardObj) return;
            overlaysHtml += `
              <div class="sp-placed-card" style="left:${dz.x}%;top:${dz.y}%;">
                <img src="${cardObj.image}" alt="${escapeAttr(cardObj.label)}">
                <span class="sp-placed-tick">✓</span>
              </div>`;
          });
          // ẨN HOÀN TOÀN ô nét đứt mặc định! Chỉ làm sáng nhẹ vùng đích ở Chế độ Luyện tập khi bấm [Gợi ý] hoặc thả sai ≥ 2 lần
          if (curPhase === "place" && step.dropZoneKey && (config.dropZones || {})[step.dropZoneKey]) {
            const dz = config.dropZones[step.dropZoneKey];
            const showHintGlow = !isExam && (!!hintRevealed[step.id] || (wrongTries[step.id] || 0) >= 2);
            overlaysHtml += `
              <div class="sp-drop-zone-hint ${showHintGlow ? "" : "hidden"}" id="sp-hint-dropzone" data-dz="${step.dropZoneKey}" style="left:${dz.x}%;top:${dz.y}%;"></div>`;
          }
        }
      }

      // Build Part 1 Object Cards Tray (8 cards in shuffled order, 2 rows x 4 cols)
      let trayHtml = "";
      if (showCardTray) {
        const cardById = {};
        (config.part1Cards || []).forEach(c => { cardById[c.id] = c; });
        const cards = (sp.cardOrder || []).map(id => cardById[id]).filter(Boolean);
        const placedIds = new Set(Object.values(sp.placedCards || {}));
        trayHtml = `
          <div class="sp-tray-wrap">
            <div class="sp-tray-title">
              ${curPhase === "pick"
                ? `👇 Bước 1: Tìm và chạm đúng thẻ đồ vật giám khảo vừa hỏi (trong ${cards.length} thẻ):`
                : curPhase === "place"
                  ? "✋ Bước 2: Kéo thả thẻ đang sáng vào ĐÚNG VỊ TRÍ trên tranh (hoặc chạm thẻ rồi chạm thẳng lên tranh):"
                  : "✅ Con đã đặt thẻ chính xác rồi!"}
            </div>
            <div class="sp-tray-grid">
              ${cards.map(c => {
                const isPlaced = placedIds.has(c.id);
                const isTargetPick = curPhase === "place" && c.id === step.cardId && !isPlaced;
                const isSel = selectedCardId === c.id;
                return `
                  <div class="sp-obj-card ${isPlaced ? "sp-card-placed" : ""} ${isTargetPick ? "sp-card-ready" : ""} ${isSel ? "sp-card-selected" : ""}"
                    data-cid="${c.id}" tabindex="0" role="button" aria-label="${escapeAttr(c.label)}">
                    <img src="${c.image}" alt="${escapeAttr(c.label)}" draggable="false">
                    ${isPlaced ? `<span class="sp-card-done-badge">✓ Đã đặt</span>` : ""}
                  </div>`;
              }).join("")}
            </div>
          </div>
        `;
      }

      const recUrl = (state.speakingRecordings || {})[step.id] || "";
      const isSpoken = !!sp.doneMap[step.id];

      container.innerHTML = `
        <div class="card sp-interactive-card">
          <div class="sp-step-header">
            <div>
              <span class="badge badge-accent">${escapeHtml(step.partLabel)}</span>
              <span class="muted" style="margin-left:8px;font-weight:800;">Bước ${curIdx + 1} / ${total}</span>
            </div>
            <div class="sp-progress-bar-mini"><div style="width:${pct}%;"></div></div>
          </div>

          <div class="sp-examiner-box">
            <div class="sp-examiner-avatar">👩‍🏫</div>
            <div class="sp-examiner-bubble">
              <div class="sp-examiner-text">“${escapeHtml(examinerText)}”</div>
              <div class="btn-row" style="margin-top:8px;">
                <button type="button" class="btn btn-primary btn-sm" id="sp-play-examiner">🔊 Nghe giám khảo (en-GB)</button>
                ${!isExam ? `<button type="button" class="btn btn-outline btn-xs" id="sp-play-slow">🐢 Nghe chậm 0.8x</button>` : ""}
                ${(!isExam && (hintText || backupText || step.sampleAnswer)) ? `<button type="button" class="btn btn-outline btn-xs" id="sp-toggle-help">💡 Gợi ý / Back-up question</button>` : ""}
              </div>
              ${!isExam ? `
              <div id="sp-help-drawer" class="sp-help-drawer hidden">
                ${backupText ? `<div>🗣️ <b>Back-up question:</b> <i>“${escapeHtml(backupText)}”</i> <button type="button" class="btn btn-outline btn-xs" id="sp-play-backup" style="margin-left:6px;">🔊 Nghe</button></div>` : ""}
                ${hintText ? `<div>💡 <b>Gợi ý:</b> ${escapeHtml(hintText)}</div>` : ""}
                ${step.sampleAnswer ? `<div>✅ <b>Câu trả lời mẫu:</b> <i>${escapeHtml(step.sampleAnswer)}</i></div>` : ""}
              </div>` : ""}
            </div>
          </div>

          <div id="sp-action-fb" class="sp-action-fb"></div>

          ${showScene ? `
            <div class="sp-scene-stage" id="sp-scene-stage">
              <img src="${config.sceneImage}" alt="Kitchen Scene" class="sp-scene-img" draggable="false">
              ${overlaysHtml}
            </div>
          ` : ""}

          ${trayHtml}

          ${showSingleCard ? `
            <div class="sp-single-card-wrap">
              <div class="sp-single-card">
                <img src="${step.cardImage}" alt="Object Card">
              </div>
            </div>
          ` : ""}

          ${showRecorder ? `
            <div class="sp-recorder-bar">
              <button type="button" class="btn btn-danger btn-sm" id="sp-rec-btn">🎙️ Thu âm trả lời</button>
              <label class="sp-done-check">
                <input type="checkbox" id="sp-spoken-chk" ${isSpoken ? "checked" : ""}> Con đã nói to rồi
              </label>
              <div id="sp-rec-playback" class="sp-audio-playback">
                ${recUrl ? `<audio controls src="${recUrl}"></audio>` : ""}
              </div>
            </div>
          ` : ""}

          <div class="sp-nav-footer">
            <button type="button" class="btn btn-outline" id="sp-prev-btn" ${curIdx === 0 ? "disabled" : ""}>← Câu trước</button>
            ${curIdx < total - 1
              ? `<button type="button" class="btn btn-success btn-lg" id="sp-next-btn">Tiếp tục →</button>`
              : `<button type="button" class="btn btn-success btn-lg" id="sp-finish-btn">${partFilter > 0 ? `✅ Chấm điểm Part ${partFilter}` : "🏅 Hoàn thành Speaking & Nhận Chứng chỉ"}</button>`}
          </div>
          <div id="sp-part-result"></div>
        </div>
      `;

      // Auto-speak examiner prompt on step render (Singleton Audio Controller)
      window.SpeechService.speak(examinerText, 0.92);

      // Examiner audio buttons
      container.querySelector("#sp-play-examiner").onclick = () => window.SpeechService.speak(examinerText, isExam ? 1.0 : 0.92);
      const slowBtn = container.querySelector("#sp-play-slow");
      if (slowBtn) slowBtn.onclick = () => window.SpeechService.speak(examinerText, 0.78);

      const helpBtn = container.querySelector("#sp-toggle-help");
      const helpDrawer = container.querySelector("#sp-help-drawer");
      if (helpBtn && helpDrawer) {
        helpBtn.onclick = () => {
          const opening = helpDrawer.classList.contains("hidden");
          helpDrawer.classList.toggle("hidden");
          if (opening && step.mode === "pick_and_place" && curPhase === "place") {
            hintRevealed[step.id] = true;
            const hz = container.querySelector("#sp-hint-dropzone");
            if (hz) hz.classList.remove("hidden");
          }
        };
      }
      const backupBtn = container.querySelector("#sp-play-backup");
      if (backupBtn && backupText) {
        backupBtn.onclick = () => window.SpeechService.speak(backupText, 0.9);
      }

      const fbEl = container.querySelector("#sp-action-fb");
      const showFb = (ok, msg) => {
        if (!fbEl) return;
        fbEl.className = ok ? "sp-action-fb fb-ok" : "sp-action-fb fb-err";
        fbEl.innerHTML = msg;
      };

      // ---- MODE: point_scene (Touch directly on Kitchen Scene) ----
      if (step.mode === "point_scene") {
        container.querySelectorAll(".sp-point-zone").forEach(btn => {
          btn.onclick = () => {
            const key = btn.dataset.hkey;
            if (key === step.targetKey) {
              playChime(true);
              sp.doneMap[step.id] = true;
              btn.classList.add("sp-found");
              btn.innerHTML = `<span class="sp-found-check">✓</span>`;
              showFb(true, "🎉 Ting! Chính xác rồi! Con bấm <b>Tiếp tục →</b> nhé!");
              save();
            } else {
              playChime(false);
              btn.classList.add("sp-wrong-flash");
              setTimeout(() => btn.classList.remove("sp-wrong-flash"), 450);
              showFb(false, "❌ Chưa đúng chỗ đó rồi, con nhìn kỹ lại tranh và chạm lại nhé!");
            }
          };
        });
      }

      // ---- MODE: pick_and_place (Step A: pick right card -> Step B: drop/tap ANYWHERE on picture, calculate x%/y%) ----
      if (step.mode === "pick_and_place") {
        const stageEl = container.querySelector("#sp-scene-stage");
        const dz = (config.dropZones || {})[step.dropZoneKey];

        const completePlacement = () => {
          playChime(true);
          sp.placedCards[step.dropZoneKey] = step.cardId;
          sp.subPhase[step.id] = "done";
          sp.doneMap[step.id] = true;
          selectedCardId = null;
          save();
          draw();
          const newFb = container.querySelector("#sp-action-fb");
          if (newFb) {
            newFb.className = "sp-action-fb fb-ok";
            newFb.innerHTML = "🎉 Ting! Chính xác rồi! Đang chuyển sang câu tiếp theo...";
          }
          if (curIdx < total - 1) {
            autoAdvanceTimer = setTimeout(() => {
              setCurIdx(curIdx + 1);
              selectedCardId = null;
              save();
              draw();
            }, 1250);
          }
        };

        const evaluateDropAtClientXY = (clientX, clientY) => {
          if (!stageEl || !dz) return;
          const rect = stageEl.getBoundingClientRect();
          if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
            // Dropped outside the picture -> gently bounce back to tray
            playChime(false);
            showFb(false, "✋ Con kéo thẻ thả lên trong bức tranh nhé!");
            return;
          }
          const px = ((clientX - rect.left) / rect.width) * 100;
          const py = ((clientY - rect.top) / rect.height) * 100;
          const tolX = dz.rx || 13;
          const tolY = dz.ry || 16;

          if (Math.abs(px - dz.x) <= tolX && Math.abs(py - dz.y) <= tolY) {
            completePlacement();
          } else {
            playChime(false);
            wrongTries[step.id] = (wrongTries[step.id] || 0) + 1;

            // Quick visual ripple where user dropped/tapped so they see where it missed
            const missDot = document.createElement("div");
            missDot.className = "sp-miss-ripple";
            missDot.style.left = `${px}%`;
            missDot.style.top = `${py}%`;
            stageEl.appendChild(missDot);
            setTimeout(() => missDot.remove(), 650);

            if (!isExam && wrongTries[step.id] >= 2) {
              hintRevealed[step.id] = true;
              const hz = container.querySelector("#sp-hint-dropzone");
              if (hz) hz.classList.remove("hidden");
              if (helpDrawer) helpDrawer.classList.remove("hidden");
              showFb(false, "❌ Chưa đúng chỗ rồi, con nghe lại nhé! Cô đã mở nhẹ gợi ý vùng sáng & câu hỏi phụ cho con.");
            } else {
              showFb(false, "❌ Chưa đúng chỗ rồi, con nghe lại nhé!");
            }
          }
        };

        // Allow tapping ANYWHERE directly on the Kitchen Scene in "place" phase
        if (stageEl && curPhase === "place") {
          stageEl.style.cursor = "crosshair";
          stageEl.onclick = e => {
            if (selectedCardId === step.cardId || curPhase === "place") {
              evaluateDropAtClientXY(e.clientX, e.clientY);
            }
          };
        }

        container.querySelectorAll(".sp-obj-card").forEach(cardEl => {
          const cid = cardEl.dataset.cid;
          if (cardEl.classList.contains("sp-card-placed")) return;

          if (curPhase === "pick") {
            cardEl.onclick = () => {
              if (cid === step.cardId) {
                playChime(true);
                sp.subPhase[step.id] = "place";
                selectedCardId = cid;
                save();
                draw();
              } else {
                playChime(false);
                cardEl.classList.add("sp-wrong-flash");
                setTimeout(() => cardEl.classList.remove("sp-wrong-flash"), 450);
                showFb(false, "❌ Chưa đúng, con tìm lại nhé!");
              }
            };
          } else if (curPhase === "place" && cid === step.cardId) {
            // Support BOTH smooth Pointer Drag-and-Drop (mouse + touch) AND tap-card -> tap-anywhere-on-scene!
            let dragging = false;
            let moved = false;
            let startX = 0, startY = 0;
            let ghost = null;

            cardEl.addEventListener("pointerdown", e => {
              e.preventDefault();
              dragging = true;
              moved = false;
              startX = e.clientX;
              startY = e.clientY;
              cardEl.setPointerCapture(e.pointerId);
            });

            cardEl.addEventListener("pointermove", e => {
              if (!dragging) return;
              const dx = e.clientX - startX;
              const dy = e.clientY - startY;
              if (!moved && Math.hypot(dx, dy) > 8) {
                moved = true;
                ghost = document.createElement("div");
                ghost.className = "sp-drag-ghost";
                const imgSrc = cardEl.querySelector("img")?.src || "";
                ghost.innerHTML = `<img src="${imgSrc}" alt="">`;
                document.body.appendChild(ghost);
                cardEl.classList.add("sp-dragging-src");
              }
              if (ghost) {
                ghost.style.left = `${e.clientX}px`;
                ghost.style.top = `${e.clientY}px`;
              }
            });

            const endDrag = e => {
              if (!dragging) return;
              dragging = false;
              cardEl.classList.remove("sp-dragging-src");
              if (ghost) {
                ghost.remove();
                ghost = null;
              }

              if (!moved) {
                selectedCardId = cid;
                cardEl.classList.add("sp-card-selected");
                showFb(true, "👆 Con đã chọn thẻ! Giờ chạm trực tiếp vào đúng vị trí trên bức tranh để đặt vào nhé!");
                return;
              }

              evaluateDropAtClientXY(e.clientX, e.clientY);
            };

            cardEl.addEventListener("pointerup", endDrag);
            cardEl.addEventListener("pointercancel", endDrag);
          }
        });
      }

      // ---- MODE: Recorder (MediaRecorder + checkbox) ----
      const recBtn = container.querySelector("#sp-rec-btn");
      const spokenChk = container.querySelector("#sp-spoken-chk");
      if (spokenChk) {
        spokenChk.onchange = () => {
          sp.doneMap[step.id] = spokenChk.checked;
          save();
        };
      }
      if (recBtn) {
        recBtn.onclick = async () => {
          if (activeRecordingId === step.id) {
            window.SpeechService.stopRecording();
            recBtn.textContent = "🎙️ Thu âm lại";
            recBtn.classList.remove("recording-pulse");
            activeRecordingId = null;
            return;
          }
          if (activeRecordingId) window.SpeechService.stopRecording();
          const started = await window.SpeechService.startRecording(
            url => {
              state.speakingRecordings[step.id] = url;
              sp.doneMap[step.id] = true;
              if (spokenChk) spokenChk.checked = true;
              const pb = container.querySelector("#sp-rec-playback");
              if (pb) pb.innerHTML = `<div class="rec-ready">🎧 Bản thu của bé:</div><audio controls src="${url}"></audio>`;
              save();
            },
            errMsg => alert(errMsg)
          );
          if (started) {
            activeRecordingId = step.id;
            recBtn.textContent = "⏹ Dừng thu âm";
            recBtn.classList.add("recording-pulse");
          }
        };
      }

      // ---- Navigation ----
      const prevBtn = container.querySelector("#sp-prev-btn");
      if (prevBtn) {
        prevBtn.onclick = () => {
          if (curIdx > 0) {
            setCurIdx(curIdx - 1);
            selectedCardId = null;
            save();
            draw();
          }
        };
      }
      const nextBtn = container.querySelector("#sp-next-btn");
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (step.mode === "scene_intro" || step.mode === "closing") sp.doneMap[step.id] = true;
          if (curIdx < total - 1) {
            setCurIdx(curIdx + 1);
            selectedCardId = null;
            save();
            draw();
          }
        };
      }
      const finishBtn = container.querySelector("#sp-finish-btn");
      if (finishBtn) {
        finishBtn.onclick = () => {
          sp.doneMap[step.id] = true;
          const totalGradable = steps.filter(s => s.mode !== "scene_intro" && s.mode !== "closing").length;
          const doneGradable = steps.filter(s => s.mode !== "scene_intro" && s.mode !== "closing" && sp.doneMap[s.id]).length;
          if (partFilter > 0) {
            const resBox = container.querySelector("#sp-part-result");
            if (resBox) {
              const pctP = Math.round((doneGradable / Math.max(totalGradable, 1)) * 100);
              resBox.innerHTML = `<div class="single-part-score-box fb-ok" style="margin-top:12px;">🎉 <b>Hoàn thành Speaking Part ${partFilter}:</b> Con đã thực hành <b>${doneGradable}/${totalGradable}</b> câu (${pctP}%). Con có thể chọn Part khác phía trên để luyện tiếp!</div>`;
            }
            save();
            return;
          }
          if (callbacks && callbacks.onComplete) {
            callbacks.onComplete({ done: Math.max(doneGradable, 1), total: Math.max(totalGradable, 1) });
          }
        };
      }
    }

    draw();
  }

  return { renderInteractive };
})();
