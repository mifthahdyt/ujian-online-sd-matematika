/**
 * LOGIKA APLIKASI UJIAN ONLINE SD
 * Fitur:
 * - Validasi identitas & penyimpanan LocalStorage
 * - Timer hitung mundur real-time berbasis timestamp (30 menit = 1.800 detik)
 * - Peringatan 5 menit & 1 menit terakhir
 * - Navigasi soal 1-20, indikator terjawab, penyimpanan otomatis setiap perubahan
 * - Auto-finish saat waktu habis (anti-double execution)
 * - Koreksi otomatis seluruh 20 soal sesuai kunci jawaban & rubrik PDF
 * - Pembahasan lengkap no. 1-20 & fitur cetak hasil
 */

(function () {
  "use strict";

  const STORAGE_KEY = "ujian_online_sd_bindo_iv_v1";

  // State default aplikasi
  let state = {
    status: "idle", // "idle" | "in_progress" | "finished"
    finishReason: null, // "submitted" | "timeout"
    studentName: "",
    studentClass: "",
    startTime: null,
    endTime: null,
    finishedAt: null,
    currentIndex: 0,
    answers: {}, // { [questionId]: value }
    warned5Min: false,
    warned1Min: false,
    evaluation: null
  };

  let timerInterval = null;
  let isFinalizing = false;

  // DOM References
  const views = {
    landing: document.getElementById("landing-view"),
    exam: document.getElementById("exam-view"),
    result: document.getElementById("result-view")
  };

  // Landing elements
  const startForm = document.getElementById("start-exam-form");
  const nameInput = document.getElementById("student-name");
  const classInput = document.getElementById("student-class");
  const nameError = document.getElementById("name-error");
  const classError = document.getElementById("class-error");

  // Exam header & timer elements
  const headerSubject = document.getElementById("header-subject");
  const headerStudentName = document.getElementById("header-student-name");
  const headerStudentClass = document.getElementById("header-student-class");
  const timerBox = document.getElementById("timer-box");
  const timerDisplay = document.getElementById("timer-display");
  const currentQLabel = document.getElementById("current-q-label");
  const headerAnsweredCount = document.getElementById("header-answered-count");
  const examProgressFill = document.getElementById("exam-progress-fill");
  const warningBanner = document.getElementById("time-warning-banner");
  const warningText = document.getElementById("time-warning-text");
  const closeWarningBtn = document.getElementById("close-warning-btn");

  // Question card elements
  const qNumberBadge = document.getElementById("q-number-badge");
  const qTypeBadge = document.getElementById("q-type-badge");
  const qImageBox = document.getElementById("q-image-box");
  const qImage = document.getElementById("q-image");
  const qImageCaption = document.getElementById("q-image-caption");
  const qPassageBox = document.getElementById("q-passage-box");
  const qPassageTitle = document.getElementById("q-passage-title");
  const qPassageText = document.getElementById("q-passage-text");
  const qTableBox = document.getElementById("q-table-box");
  const qQuestionText = document.getElementById("q-question-text");
  const qAnswerContainer = document.getElementById("q-answer-container");
  const saveIndicator = document.getElementById("save-indicator");
  const saveIndicatorText = document.getElementById("save-indicator-text");

  // Navigation & sidebar elements
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const statAnswered = document.getElementById("stat-answered");
  const statUnanswered = document.getElementById("stat-unanswered");
  const questionGrid = document.getElementById("question-grid");
  const btnFinishExam = document.getElementById("btn-finish-exam");

  // Modals
  const confirmModal = document.getElementById("confirm-modal");
  const modalAnswered = document.getElementById("modal-answered");
  const modalUnanswered = document.getElementById("modal-unanswered");
  const btnModalCancel = document.getElementById("btn-modal-cancel");
  const btnModalConfirm = document.getElementById("btn-modal-confirm");

  const resetModal = document.getElementById("reset-modal");
  const btnResetCancel = document.getElementById("btn-reset-cancel");
  const btnResetConfirm = document.getElementById("btn-reset-confirm");

  // Result elements
  const resultGreeting = document.getElementById("result-greeting");
  const finalScoreNum = document.getElementById("final-score-num");
  const examStatusBadge = document.getElementById("exam-status-badge");
  const resName = document.getElementById("res-name");
  const resClass = document.getElementById("res-class");
  const resSubject = document.getElementById("res-subject");
  const resDuration = document.getElementById("res-duration");
  const resCorrect = document.getElementById("res-correct");
  const resWrong = document.getElementById("res-wrong");
  const resEmpty = document.getElementById("res-empty");
  const reviewList = document.getElementById("review-list");
  const btnPrintResult = document.getElementById("btn-print-result");
  const btnBackHome = document.getElementById("btn-back-home");

  const toastEl = document.getElementById("toast");

  /* --------------------------------------------------------------------------
     STORAGE HELPERS
  -------------------------------------------------------------------------- */
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error("Gagal menyimpan ke LocalStorage:", err);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state = Object.assign({}, state, parsed);
        return true;
      }
    } catch (err) {
      console.error("Gagal membaca LocalStorage:", err);
    }
    return false;
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error("Gagal menghapus LocalStorage:", err);
    }
    state = {
      status: "idle",
      finishReason: null,
      studentName: "",
      studentClass: "",
      startTime: null,
      endTime: null,
      finishedAt: null,
      currentIndex: 0,
      answers: {},
      warned5Min: false,
      warned1Min: false,
      evaluation: null
    };
  }

  /* --------------------------------------------------------------------------
     VIEW & TOAST UTILITIES
  -------------------------------------------------------------------------- */
  function switchView(viewName) {
    Object.keys(views).forEach((key) => {
      if (key === viewName) {
        views[key].classList.add("active");
      } else {
        views[key].classList.remove("active");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  let toastTimeout = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     ANSWER CHECKING & PROGRESS HELPERS
  -------------------------------------------------------------------------- */
  function isQuestionAnswered(question) {
    const ans = state.answers[question.id];
    if (ans === undefined || ans === null) return false;

    if (question.type === "pg") {
      return typeof ans === "string" && ans.trim() !== "";
    }

    if (question.type === "pgk") {
      return Array.isArray(ans) && ans.length > 0;
    }

    if (question.type === "matching") {
      if (typeof ans !== "object") return false;
      const keys = question.leftItems.map((item) => item.id);
      return keys.every((k) => ans[k] && ans[k].trim() !== "");
    }

    if (question.type === "short") {
      return typeof ans === "string" && ans.trim().length > 0;
    }

    if (question.type === "essay") {
      if (typeof ans !== "object") return false;
      return question.subFields.some((sf) => ans[sf.id] && ans[sf.id].trim().length > 0);
    }

    return false;
  }

  function getAnsweredCount() {
    let count = 0;
    for (const q of QUESTIONS_DATA) {
      if (isQuestionAnswered(q)) count++;
    }
    return count;
  }

  function updateProgressStats() {
    const total = QUESTIONS_DATA.length;
    const answered = getAnsweredCount();
    const unanswered = total - answered;

    headerAnsweredCount.textContent = answered;
    statAnswered.textContent = answered;
    statUnanswered.textContent = unanswered;

    const currentNumber = state.currentIndex + 1;
    currentQLabel.textContent = currentNumber;
    const pct = Math.round((currentNumber / total) * 100);
    examProgressFill.style.width = `${pct}%`;

    // Update grid buttons
    const gridButtons = questionGrid.querySelectorAll(".q-grid-btn");
    gridButtons.forEach((btn, idx) => {
      const q = QUESTIONS_DATA[idx];
      btn.classList.toggle("current", idx === state.currentIndex);
      btn.classList.toggle("answered", isQuestionAnswered(q));
    });
  }

  /* --------------------------------------------------------------------------
     TIMER ENGINE (TIMESTAMP-BASED)
  -------------------------------------------------------------------------- */
  function formatTime(totalSeconds) {
    const safeSec = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(safeSec / 3600);
    const mins = Math.floor((safeSec % 3600) / 60);
    const secs = safeSec % 60;
    return [
      String(hrs).padStart(2, "0"),
      String(mins).padStart(2, "0"),
      String(secs).padStart(2, "0")
    ].join(" : ");
  }

  function startTimerLoop() {
    stopTimerLoop();
    tickTimer();
    timerInterval = setInterval(tickTimer, 250);
  }

  function stopTimerLoop() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function tickTimer() {
    if (state.status !== "in_progress" || !state.endTime) return;

    const now = Date.now();
    const remainingMs = state.endTime - now;
    const remainingSec = Math.ceil(remainingMs / 1000);

    if (remainingMs <= 0) {
      timerDisplay.textContent = "00 : 00 : 00";
      stopTimerLoop();
      finalizeExam("timeout");
      return;
    }

    timerDisplay.textContent = formatTime(remainingSec);

    // Visual states & warnings
    if (remainingSec <= 60) {
      timerBox.classList.remove("warning-5");
      timerBox.classList.add("warning-1");
      if (!state.warned1Min) {
        state.warned1Min = true;
        saveState();
        warningBanner.classList.remove("hidden");
        warningBanner.classList.add("critical");
        warningText.textContent = "🚨 WAKTU HAMPIR HABIS! Sisa waktu kurang dari 1 menit lagi!";
      }
    } else if (remainingSec <= 300) {
      timerBox.classList.add("warning-5");
      if (!state.warned5Min) {
        state.warned5Min = true;
        saveState();
        warningBanner.classList.remove("hidden", "critical");
        warningText.textContent = "⚠️ Perhatian! Sisa waktu ujian tinggal 5 menit lagi!";
      }
    }
  }

  /* --------------------------------------------------------------------------
     RENDER QUESTION & INTERACTIVE INPUTS
  -------------------------------------------------------------------------- */
  function buildQuestionGrid() {
    questionGrid.innerHTML = "";
    QUESTIONS_DATA.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-grid-btn";
      btn.textContent = q.number;
      btn.setAttribute("aria-label", `Pindah ke soal nomor ${q.number}`);
      btn.addEventListener("click", () => {
        goToQuestion(idx);
      });
      questionGrid.appendChild(btn);
    });
  }

  function goToQuestion(index) {
    if (state.status !== "in_progress") return;
    if (index < 0 || index >= QUESTIONS_DATA.length) return;
    state.currentIndex = index;
    saveState();
    renderCurrentQuestion();
  }

  function updateSaveIndicator(question) {
    if (isQuestionAnswered(question)) {
      saveIndicator.classList.add("saved");
      saveIndicatorText.textContent = "Jawaban tersimpan otomatis ✓";
    } else {
      saveIndicator.classList.remove("saved");
      saveIndicatorText.textContent = "Belum dijawab";
    }
  }

  function renderCurrentQuestion() {
    const q = QUESTIONS_DATA[state.currentIndex];
    qNumberBadge.textContent = `Soal No. ${q.number}`;
    qTypeBadge.textContent = q.typeLabel;

    // Image
    if (q.image) {
      qImage.src = q.image;
      qImageCaption.textContent = q.imageCaption || "";
      qImageBox.classList.remove("hidden");
    } else {
      qImageBox.classList.add("hidden");
      qImage.src = "";
    }

    // Passage
    if (q.passage) {
      qPassageTitle.textContent = q.passageTitle || "";
      qPassageText.textContent = q.passage;
      qPassageBox.classList.remove("hidden");
    } else {
      qPassageBox.classList.add("hidden");
    }

    // Data Table
    if (q.tableData) {
      let tableHtml = `<table class="exam-data-table"><thead><tr>`;
      q.tableData.headers.forEach((h) => {
        tableHtml += `<th>${h}</th>`;
      });
      tableHtml += `</tr></thead><tbody>`;
      q.tableData.rows.forEach((row) => {
        tableHtml += `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`;
      });
      tableHtml += `</tbody></table>`;
      qTableBox.innerHTML = tableHtml;
      qTableBox.classList.remove("hidden");
    } else {
      qTableBox.classList.add("hidden");
      qTableBox.innerHTML = "";
    }

    qQuestionText.textContent = q.question;
    qAnswerContainer.innerHTML = "";

    // Render based on question type
    if (q.type === "pg") {
      renderSingleChoice(q);
    } else if (q.type === "pgk") {
      renderMultipleChoice(q);
    } else if (q.type === "matching") {
      renderMatching(q);
    } else if (q.type === "short") {
      renderShortAnswer(q);
    } else if (q.type === "essay") {
      renderEssayAnswer(q);
    }

    // Navigation button states
    btnPrev.disabled = state.currentIndex === 0;
    if (state.currentIndex === QUESTIONS_DATA.length - 1) {
      btnNext.textContent = "SELESAI & KUMPULKAN 🏁";
      btnNext.classList.remove("btn-primary");
      btnNext.classList.add("btn-success");
    } else {
      btnNext.textContent = "SELANJUTNYA ➡️";
      btnNext.classList.remove("btn-success");
      btnNext.classList.add("btn-primary");
    }

    updateSaveIndicator(q);
    updateProgressStats();
  }

  function renderSingleChoice(q) {
    const currentVal = state.answers[q.id] || "";
    const list = document.createElement("div");
    list.className = "options-list";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (currentVal === opt.key ? " selected" : "");
      btn.innerHTML = `
        <span class="option-key">${opt.key}</span>
        <span class="option-text">${opt.text}</span>
      `;
      btn.addEventListener("click", () => {
        state.answers[q.id] = opt.key;
        saveState();
        renderCurrentQuestion();
      });
      list.appendChild(btn);
    });

    qAnswerContainer.appendChild(list);
  }

  function renderMultipleChoice(q) {
    const selectedArr = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];

    const helper = document.createElement("div");
    helper.className = "pgk-helper";
    helper.textContent = `💡 Pilih tepat 2 jawaban yang benar (Terpilih: ${selectedArr.length}/2)`;
    qAnswerContainer.appendChild(helper);

    const list = document.createElement("div");
    list.className = "options-list";

    q.options.forEach((opt) => {
      const isSelected = selectedArr.includes(opt.key);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (isSelected ? " selected" : "");
      btn.innerHTML = `
        <span class="option-key">${isSelected ? "✓" : opt.key}</span>
        <span class="option-text"><strong>${opt.key}.</strong> ${opt.text}</span>
      `;
      btn.addEventListener("click", () => {
        let updated = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
        if (updated.includes(opt.key)) {
          updated = updated.filter((k) => k !== opt.key);
        } else {
          if (updated.length >= 2) {
            showToast("Maksimal 2 pilihan jawaban! Hapus salah satu jika ingin mengganti.");
            return;
          }
          updated.push(opt.key);
          updated.sort();
        }
        state.answers[q.id] = updated;
        saveState();
        renderCurrentQuestion();
      });
      list.appendChild(btn);
    });

    qAnswerContainer.appendChild(list);
  }

  function renderMatching(q) {
    const currentMap = typeof state.answers[q.id] === "object" && state.answers[q.id] !== null
      ? { ...state.answers[q.id] }
      : {};

    const wrapper = document.createElement("div");
    wrapper.className = "matching-wrapper";

    // Reference box of Right Options
    const refBox = document.createElement("div");
    refBox.className = "matching-reference";
    refBox.innerHTML = `
      <h4>📌 Pilihan Pasangan (Lajur Kanan):</h4>
      <ul>
        ${q.rightOptions.map((ro) => `<li>${ro.text}</li>`).join("")}
      </ul>
    `;
    wrapper.appendChild(refBox);

    q.leftItems.forEach((item) => {
      const row = document.createElement("div");
      const chosenKey = currentMap[item.id] || "";
      row.className = "matching-row" + (chosenKey ? " filled" : "");

      const label = document.createElement("div");
      label.className = "matching-left-label";
      label.textContent = item.text;

      const select = document.createElement("select");
      select.className = "matching-select";
      select.setAttribute("aria-label", `Pasangan untuk ${item.text}`);

      const defaultOpt = document.createElement("option");
      defaultOpt.value = "";
      defaultOpt.textContent = "-- Pilih pasangan yang tepat --";
      select.appendChild(defaultOpt);

      q.rightOptions.forEach((ro) => {
        const optEl = document.createElement("option");
        optEl.value = ro.key;
        optEl.textContent = ro.text;
        if (chosenKey === ro.key) optEl.selected = true;
        select.appendChild(optEl);
      });

      select.addEventListener("change", (e) => {
        const updatedMap = typeof state.answers[q.id] === "object" && state.answers[q.id] !== null
          ? { ...state.answers[q.id] }
          : {};
        updatedMap[item.id] = e.target.value;
        state.answers[q.id] = updatedMap;
        saveState();
        row.classList.toggle("filled", Boolean(e.target.value));
        updateSaveIndicator(q);
        updateProgressStats();
      });

      row.appendChild(label);
      row.appendChild(select);
      wrapper.appendChild(row);
    });

    qAnswerContainer.appendChild(wrapper);
  }

  function renderShortAnswer(q) {
    const val = typeof state.answers[q.id] === "string" ? state.answers[q.id] : "";
    const group = document.createElement("div");
    group.className = "text-answer-group";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.placeholder = q.placeholder || "Ketik jawabanmu di sini...";
    input.value = val;

    input.addEventListener("input", (e) => {
      state.answers[q.id] = e.target.value;
      saveState();
      updateSaveIndicator(q);
      updateProgressStats();
    });

    group.appendChild(input);
    qAnswerContainer.appendChild(group);
  }

  function renderEssayAnswer(q) {
    const currentObj = typeof state.answers[q.id] === "object" && state.answers[q.id] !== null
      ? { ...state.answers[q.id] }
      : {};

    const group = document.createElement("div");
    group.className = "text-answer-group";

    q.subFields.forEach((sf) => {
      const block = document.createElement("div");
      block.className = "sub-field-block";

      const label = document.createElement("label");
      label.textContent = sf.label;

      const textarea = document.createElement("textarea");
      textarea.className = "answer-textarea";
      textarea.placeholder = sf.placeholder || "Tuliskan jawabanmu...";
      textarea.value = currentObj[sf.id] || "";

      textarea.addEventListener("input", (e) => {
        const updatedObj = typeof state.answers[q.id] === "object" && state.answers[q.id] !== null
          ? { ...state.answers[q.id] }
          : {};
        updatedObj[sf.id] = e.target.value;
        state.answers[q.id] = updatedObj;
        saveState();
        updateSaveIndicator(q);
        updateProgressStats();
      });

      block.appendChild(label);
      block.appendChild(textarea);
      group.appendChild(block);
    });

    qAnswerContainer.appendChild(group);
  }

  /* --------------------------------------------------------------------------
     AUTOMATIC GRADING & EVALUATION ENGINE
  -------------------------------------------------------------------------- */
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function evaluateSingleQuestion(q) {
    const userAns = state.answers[q.id];
    const answered = isQuestionAnswered(q);

    if (!answered) {
      return {
        question: q,
        status: "empty", // "correct" | "wrong" | "empty"
        earnedPoints: 0,
        maxPoints: 5,
        userDisplay: "Tidak dijawab",
        keyDisplay: formatKeyDisplay(q)
      };
    }

    // 1. Pilihan Ganda (No. 1 - 4)
    if (q.type === "pg") {
      const selectedOpt = q.options.find((o) => o.key === userAns);
      const isCorrect = userAns === q.answer;
      return {
        question: q,
        status: isCorrect ? "correct" : "wrong",
        earnedPoints: isCorrect ? 5 : 0,
        maxPoints: 5,
        userDisplay: selectedOpt ? `${selectedOpt.key}. ${selectedOpt.text}` : userAns,
        keyDisplay: formatKeyDisplay(q)
      };
    }

    // 2. Pilihan Ganda Kompleks (No. 5 - 8)
    if (q.type === "pgk") {
      const userArr = Array.isArray(userAns) ? [...userAns].sort() : [];
      const keyArr = [...q.answer].sort();
      const userLines = userArr.map((k) => {
        const opt = q.options.find((o) => o.key === k);
        return opt ? `${opt.key}. ${opt.text}` : k;
      });

      const exactMatch =
        userArr.length === keyArr.length &&
        userArr.every((val, idx) => val === keyArr[idx]);

      // Hitung jumlah pilihan benar yang dipilih
      let correctSelections = 0;
      userArr.forEach((k) => {
        if (keyArr.includes(k)) correctSelections++;
      });

      // Jika tepat 2 jawaban benar -> 5 poin; jika 1 benar & 1 salah -> 2.5 poin; jika 0 benar -> 0 poin
      let pts = 0;
      if (exactMatch) {
        pts = 5;
      } else if (correctSelections === 1 && userArr.length <= 2) {
        pts = 2.5;
      }

      return {
        question: q,
        status: exactMatch ? "correct" : "wrong",
        earnedPoints: pts,
        maxPoints: 5,
        userDisplay: userLines.join("\n"),
        keyDisplay: formatKeyDisplay(q)
      };
    }

    // 3. Menjodohkan (No. 9 - 12)
    if (q.type === "matching") {
      const totalPairs = q.leftItems.length;
      let correctPairs = 0;
      const userLines = [];

      q.leftItems.forEach((item) => {
        const chosenKey = userAns[item.id] || "-";
        const rightObj = q.rightOptions.find((ro) => ro.key === chosenKey);
        const rightText = rightObj ? rightObj.text : "(Belum dipilih)";
        userLines.push(`${item.text} → ${rightText}`);
        if (chosenKey === q.answer[item.id]) {
          correctPairs++;
        }
      });

      const allCorrect = correctPairs === totalPairs;
      const earnedPoints = Number(((correctPairs / totalPairs) * 5).toFixed(2));

      return {
        question: q,
        status: allCorrect ? "correct" : "wrong",
        earnedPoints: earnedPoints,
        maxPoints: 5,
        userDisplay: userLines.join("\n"),
        keyDisplay: formatKeyDisplay(q)
      };
    }

    // 4. Isian Singkat (No. 13 - 16)
    if (q.type === "short") {
      const normUser = normalizeText(userAns);
      let matchedGroups = 0;
      const totalGroups = q.requiredKeywords.length;

      q.requiredKeywords.forEach((synonymList) => {
        const hit = synonymList.some((kw) => normUser.includes(normalizeText(kw)));
        if (hit) matchedGroups++;
      });

      const isCorrect = matchedGroups === totalGroups;
      const earnedPoints = isCorrect ? 5 : matchedGroups > 0 ? Number(((matchedGroups / totalGroups) * 5).toFixed(2)) : 0;

      return {
        question: q,
        status: isCorrect ? "correct" : "wrong",
        earnedPoints: earnedPoints,
        maxPoints: 5,
        userDisplay: userAns.trim(),
        keyDisplay: formatKeyDisplay(q)
      };
    }

    // 5. Uraian (No. 17 - 20) — Pedoman skor 0-4 dikonversi ke 0-5 poin
    if (q.type === "essay") {
      const userLines = q.subFields.map((sf) => `${sf.label} ${(userAns[sf.id] || "-").trim()}`);
      let rubricScore0to4 = 0;

      if (q.rubricGroups) {
        // Soal 17 & 20 berbasis sub-field
        let validGroups = 0;
        q.rubricGroups.forEach((grp) => {
          const val = normalizeText(userAns[grp.field] || "");
          if (val.length >= 4 && grp.keywords.some((kw) => val.includes(normalizeText(kw)))) {
            validGroups++;
          }
        });

        // Khusus soal 20 pastikan rincian 1 dan rincian 2 tidak sama persis
        if (q.id === 20) {
          const r1 = normalizeText(userAns.rincian1 || "");
          const r2 = normalizeText(userAns.rincian2 || "");
          if (r1 && r1 === r2 && validGroups > 1) {
            validGroups -= 1;
          }
        }

        const ratio = validGroups / q.rubricGroups.length;
        rubricScore0to4 = Math.round(ratio * 4);
      } else if (q.rubricKeywords) {
        // Soal 18 & 19 berbasis kelompok kata kunci
        const combinedText = normalizeText(Object.values(userAns).join(" "));
        let hitCount = 0;
        q.rubricKeywords.forEach((kwList) => {
          if (kwList.some((kw) => combinedText.includes(normalizeText(kw)))) {
            hitCount++;
          }
        });
        const ratio = hitCount / q.rubricKeywords.length;
        if (combinedText.length < 8) {
          rubricScore0to4 = 0;
        } else {
          rubricScore0to4 = Math.round(ratio * 4);
        }
      }

      const earnedPoints = Number(((rubricScore0to4 / 4) * 5).toFixed(2));
      const isCorrect = rubricScore0to4 >= 3;

      return {
        question: q,
        status: isCorrect ? "correct" : "wrong",
        earnedPoints: earnedPoints,
        maxPoints: 5,
        userDisplay: userLines.join("\n"),
        keyDisplay: formatKeyDisplay(q)
      };
    }

    return {
      question: q,
      status: "empty",
      earnedPoints: 0,
      maxPoints: 5,
      userDisplay: "-",
      keyDisplay: formatKeyDisplay(q)
    };
  }

  function formatKeyDisplay(q) {
    if (q.type === "pg") {
      const opt = q.options.find((o) => o.key === q.answer);
      return opt ? `${opt.key}. ${opt.text}` : q.answer;
    }
    if (q.type === "pgk") {
      return q.answer
        .map((k) => {
          const opt = q.options.find((o) => o.key === k);
          return opt ? `${opt.key}. ${opt.text}` : k;
        })
        .join("\n");
    }
    if (q.type === "matching") {
      return q.leftItems
        .map((item) => {
          const key = q.answer[item.id];
          const rightObj = q.rightOptions.find((ro) => ro.key === key);
          return `${item.text} → ${rightObj ? rightObj.text : key}`;
        })
        .join("\n");
    }
    return q.answerText || "";
  }

  function evaluateAllQuestions() {
    const details = QUESTIONS_DATA.map((q) => evaluateSingleQuestion(q));

    let correctCount = 0;
    let wrongCount = 0;
    let emptyCount = 0;
    let totalEarnedPoints = 0;

    details.forEach((item) => {
      totalEarnedPoints += item.earnedPoints;
      if (item.status === "correct") {
        correctCount++;
      } else if (item.status === "wrong") {
        wrongCount++;
      } else {
        emptyCount++;
      }
    });

    // Rumus Nilai Akhir skala 0 - 100
    const finalScore = Math.round(totalEarnedPoints);

    return {
      finalScore: Math.min(100, Math.max(0, finalScore)),
      correctCount,
      wrongCount,
      emptyCount,
      totalQuestions: QUESTIONS_DATA.length,
      details
    };
  }

  /* --------------------------------------------------------------------------
     FINALIZE EXAM & RENDER RESULT VIEW
  -------------------------------------------------------------------------- */
  function finalizeExam(reason) {
    if (isFinalizing || state.status === "finished") return;
    isFinalizing = true;

    stopTimerLoop();
    confirmModal.classList.add("hidden");
    warningBanner.classList.add("hidden");

    const now = Date.now();
    state.status = "finished";
    state.finishReason = reason; // "submitted" | "timeout"
    state.finishedAt = reason === "timeout" ? state.endTime : Math.min(now, state.endTime);
    state.evaluation = evaluateAllQuestions();

    saveState();
    renderResultPage();
    switchView("result");

    if (reason === "timeout") {
      showToast("⏰ Waktu ujian telah habis! Jawaban otomatis dikumpulkan.");
    } else {
      showToast("🎉 Ujian selesai! Berikut hasil penilaianmu.");
    }

    isFinalizing = false;
  }

  function formatDurationUsed(startMs, endMs) {
    const diffSec = Math.max(1, Math.min(EXAM_METADATA.durationSeconds, Math.round((endMs - startMs) / 1000)));
    const mins = Math.floor(diffSec / 60);
    const secs = diffSec % 60;
    return `${mins} menit ${secs} detik`;
  }

  function renderResultPage() {
    const ev = state.evaluation || evaluateAllQuestions();

    resName.textContent = state.studentName;
    resClass.textContent = state.studentClass;
    resSubject.textContent = EXAM_METADATA.subject;
    resDuration.textContent = formatDurationUsed(state.startTime, state.finishedAt || Date.now());

    if (state.finishReason === "timeout") {
      examStatusBadge.textContent = "WAKTU HABIS";
      examStatusBadge.classList.add("timeout");
    } else {
      examStatusBadge.textContent = "SELESAI";
      examStatusBadge.classList.remove("timeout");
    }

    // Greeting based on score
    if (ev.finalScore >= 85) {
      resultGreeting.textContent = `Luar biasa, ${state.studentName}! Prestasi yang membanggakan! 🌟`;
    } else if (ev.finalScore >= 70) {
      resultGreeting.textContent = `Bagus sekali, ${state.studentName}! Terus pertahankan semangat belajarmu! 👏`;
    } else {
      resultGreeting.textContent = `Tetap semangat, ${state.studentName}! Ayo pelajari pembahasan di bawah ini! 💪`;
    }

    // Animate score count up
    animateScore(ev.finalScore);

    resCorrect.textContent = ev.correctCount;
    resWrong.textContent = ev.wrongCount;
    resEmpty.textContent = ev.emptyCount;

    // Render 20 review cards
    reviewList.innerHTML = "";
    ev.details.forEach((item) => {
      const q = item.question;
      const card = document.createElement("article");
      card.className = `review-card status-${item.status}`;

      let statusLabel = "⚪ Tidak Dijawab (0 Poin)";
      let pillClass = "pill-empty";
      if (item.status === "correct") {
        statusLabel = `✅ Benar (+${item.earnedPoints} Poin)`;
        pillClass = "pill-correct";
      } else if (item.status === "wrong") {
        statusLabel = item.earnedPoints > 0
          ? `⚠️ Kurang Tepat (+${item.earnedPoints} Poin)`
          : "❌ Salah (0 Poin)";
        pillClass = "pill-wrong";
      }

      const userBoxClass =
        item.status === "correct"
          ? "ans-box ans-user correct"
          : item.status === "wrong"
          ? "ans-box ans-user wrong"
          : "ans-box ans-user";

      card.innerHTML = `
        <div class="review-card-top">
          <span class="q-number-badge">Soal No. ${q.number} • ${q.typeLabel}</span>
          <span class="review-status-pill ${pillClass}">${statusLabel}</span>
        </div>
        <div class="review-question">${escapeHtml(q.question)}</div>
        <div class="review-answers-grid">
          <div class="${userBoxClass}">
            <small>Jawaban Kamu:</small>
            <div>${escapeHtml(item.userDisplay)}</div>
          </div>
          <div class="ans-box ans-key">
            <small>Kunci Jawaban Benar:</small>
            <div>${escapeHtml(item.keyDisplay)}</div>
          </div>
        </div>
        <div class="explanation-box">
          <strong>💡 Pembahasan:</strong>
          <span>${escapeHtml(q.explanation)}</span>
        </div>
      `;

      reviewList.appendChild(card);
    });
  }

  function animateScore(targetScore) {
    let current = 0;
    const step = Math.max(1, Math.ceil(targetScore / 25));
    finalScoreNum.textContent = "0";
    if (targetScore === 0) return;

    const interval = setInterval(() => {
      current += step;
      if (current >= targetScore) {
        finalScoreNum.textContent = targetScore;
        clearInterval(interval);
      } else {
        finalScoreNum.textContent = current;
      }
    }, 25);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /* --------------------------------------------------------------------------
     EVENT LISTENERS
  -------------------------------------------------------------------------- */
  // 1. Start Exam Form Submission
  startForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const sName = nameInput.value.trim();
    const sClass = classInput.value.trim();

    let hasError = false;
    nameError.textContent = "";
    classError.textContent = "";

    if (sName.length < 2) {
      nameError.textContent = "Silakan isi nama lengkapmu terlebih dahulu (minimal 2 huruf).";
      hasError = true;
    }

    if (sClass.length < 1) {
      classError.textContent = "Silakan isi kelasmu terlebih dahulu.";
      hasError = true;
    }

    if (hasError) return;

    const now = Date.now();
    state = {
      status: "in_progress",
      finishReason: null,
      studentName: sName,
      studentClass: sClass,
      startTime: now,
      endTime: now + EXAM_METADATA.durationSeconds * 1000,
      finishedAt: null,
      currentIndex: 0,
      answers: {},
      warned5Min: false,
      warned1Min: false,
      evaluation: null
    };

    saveState();
    enterExamMode();
  });

  function enterExamMode() {
    headerSubject.textContent = EXAM_METADATA.subject;
    headerStudentName.textContent = state.studentName;
    headerStudentClass.textContent = state.studentClass;

    timerBox.classList.remove("warning-5", "warning-1");
    warningBanner.classList.add("hidden");

    buildQuestionGrid();
    renderCurrentQuestion();
    switchView("exam");
    startTimerLoop();
  }

  // 2. Prev & Next Buttons
  btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      goToQuestion(state.currentIndex - 1);
    }
  });

  btnNext.addEventListener("click", () => {
    if (state.currentIndex < QUESTIONS_DATA.length - 1) {
      goToQuestion(state.currentIndex + 1);
    } else {
      openFinishConfirmation();
    }
  });

  // 3. Finish Exam Confirmation Modal
  function openFinishConfirmation() {
    const answered = getAnsweredCount();
    const unanswered = QUESTIONS_DATA.length - answered;
    modalAnswered.textContent = answered;
    modalUnanswered.textContent = unanswered;
    confirmModal.classList.remove("hidden");
  }

  btnFinishExam.addEventListener("click", openFinishConfirmation);

  btnModalCancel.addEventListener("click", () => {
    confirmModal.classList.add("hidden");
  });

  btnModalConfirm.addEventListener("click", () => {
    finalizeExam("submitted");
  });

  closeWarningBtn.addEventListener("click", () => {
    warningBanner.classList.add("hidden");
  });

  // 4. Result Actions
  btnPrintResult.addEventListener("click", () => {
    window.print();
  });

  btnBackHome.addEventListener("click", () => {
    resetModal.classList.remove("hidden");
  });

  btnResetCancel.addEventListener("click", () => {
    resetModal.classList.add("hidden");
  });

  btnResetConfirm.addEventListener("click", () => {
    resetModal.classList.add("hidden");
    stopTimerLoop();
    clearState();
    nameInput.value = "";
    classInput.value = "IV (Empat)";
    switchView("landing");
    showToast("Sesi telah direset. Siap untuk peserta berikutnya!");
  });

  // 5. Handle Tab Visibility Change (Keep timer accurate)
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state.status === "in_progress") {
      tickTimer();
    }
  });

  /* --------------------------------------------------------------------------
     INITIALIZATION ON PAGE LOAD (RESTORE SESSION)
  -------------------------------------------------------------------------- */
  function init() {
    const hasSaved = loadState();

    if (hasSaved && state.status === "in_progress") {
      // Cek apakah waktu sudah habis saat browser ditutup/di-refresh
      if (Date.now() >= state.endTime) {
        finalizeExam("timeout");
      } else {
        enterExamMode();
        showToast(`Selamat datang kembali, ${state.studentName}! Progres ujian dipulihkan.`);
      }
    } else if (hasSaved && state.status === "finished") {
      renderResultPage();
      switchView("result");
    } else {
      switchView("landing");
    }
  }

  init();
})();
