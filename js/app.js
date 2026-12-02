/* Pengelolaan tampilan, navigasi, dan alur ujian. */
const App = (() => {
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fx = t => String(t).replace(/\{(\d+)\/(\d+)\}/g, '<span class="fr"><b>$1</b><b>$2</b></span>');
  const TYPE = { pg: "Pilihan Ganda", pgk: "Pilihan Ganda Kompleks", match: "Menjodohkan", isian: "Isian Singkat", uraian: "Uraian" };
  const L = "ABCDE";
  let S = null, cur = 0;

  function show(v) {
    ["landing", "exam", "result"].forEach(n => { $("#view-" + n).hidden = n !== v; });
    window.scrollTo(0, 0);
  }
  function toast(msg, cls) {
    const t = $("#toast"); t.textContent = msg; t.className = "toast " + (cls || ""); t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 6000);
  }
  function modal(html, buttons) {
    $("#modal-box").innerHTML = html + '<div class="modal-actions">' + buttons.map((b, i) => `<button class="btn ${b.cls || ""}" data-i="${i}">${b.label}</button>`).join("") + "</div>";
    $("#modal").hidden = false;
    $("#modal-box").querySelectorAll("button").forEach(btn => btn.onclick = () => { $("#modal").hidden = true; const f = buttons[btn.dataset.i].fn; if (f) f(); });
  }
  const save = () => Store.save(S);

  /* ---------- Landing ---------- */
  function landing() {
    const M = EXAM_META, n = QUESTIONS.length;
    let action;
    if (S && S.status === "running") {
      action = `<div class="info warn">Ujian atas nama <b>${esc(S.name)}</b> sedang berjalan.</div>
        <button class="btn primary big" id="btn-resume">LANJUTKAN UJIAN</button>
        <button class="btn link" id="btn-reset">Mulai sesi baru (hapus data)</button>`;
    } else if (S && S.status === "finished") {
      action = `<div class="info">Sesi atas nama <b>${esc(S.name)}</b> sudah selesai.</div>
        <button class="btn primary big" id="btn-result">LIHAT HASIL</button>
        <button class="btn link" id="btn-reset">Mulai sesi baru (hapus data)</button>`;
    } else {
      action = `<label>Nama peserta<input id="in-name" maxlength="60" autocomplete="off" placeholder="Tulis namamu"></label>
        <label>Kelas<input id="in-kelas" maxlength="20" value="IV" autocomplete="off"></label>
        <div class="err" id="err" hidden></div>
        <button class="btn primary big" id="btn-start">MULAI UJIAN</button>`;
    }
    $("#view-landing").innerHTML = `
      <div class="hero"><div class="logo" aria-hidden="true">📚</div><div class="brand">${M.aplikasi}</div>
      <p class="tag">Interactive Learning &amp; Online Examination</p>
      <h1>SELAMAT DATANG, PEJUANG PRESTASI!</h1><div class="deco" aria-hidden="true">✏️ ⭐ 📏 🏆</div></div>
      <div class="card landing-card">
        <h2>${M.mapel} · Kelas ${M.kelas}</h2>
        <ul class="facts"><li><b>Semester</b>${M.semester}</li><li><b>Jumlah soal</b>${n} butir</li><li><b>Waktu</b>${M.durasiMenit} menit</li><li><b>Kurikulum</b>${M.kurikulum}</li></ul>
        <div class="guide"><b>Petunjuk:</b><ol><li>Isi namamu, lalu tekan MULAI UJIAN. Waktu baru berjalan setelah itu.</li><li>Soal ada 5 jenis: pilihan ganda, pilihan ganda kompleks (boleh lebih dari satu jawaban), menjodohkan, isian, dan uraian.</li><li>Jawaban tersimpan otomatis dan boleh diubah sebelum selesai.</li><li>Soal uraian dinilai oleh guru.</li></ol></div>
        ${action}
      </div>`;
    const on = (id, f) => { const e = $(id); if (e) e.onclick = f; };
    on("#btn-start", startExam); on("#btn-resume", () => enterExam()); on("#btn-result", showResult);
    on("#btn-reset", () => modal("<h3>Mulai sesi baru?</h3><p>Semua jawaban dan hasil sesi sebelumnya akan dihapus.</p>",
      [{ label: "Batal" }, { label: "Ya, hapus", cls: "danger", fn: () => { Timer.stop(); Store.clear(); S = null; landing(); show("landing"); } }]));
    show("landing");
  }
  function startExam() {
    const name = $("#in-name").value.trim(), kelas = $("#in-kelas").value.trim();
    const err = $("#err");
    if (name.length < 2) { err.textContent = "Nama peserta wajib diisi."; err.hidden = false; return; }
    if (!kelas) { err.textContent = "Kelas wajib diisi."; err.hidden = false; return; }
    const now = Date.now();
    S = { name, kelas, start: now, deadline: now + EXAM_META.durasiMenit * 60000, answers: {}, manual: {}, status: "running", finishedAt: null, result: null };
    save(); enterExam();
  }

  /* ---------- Ujian ---------- */
  function enterExam() {
    cur = 0; renderExamShell(); renderQuestion(); show("exam");
    Timer.start(S.deadline, {
      tick: ms => { const e = $("#timer"); if (!e) return; e.textContent = Timer.format(ms); e.parentElement.className = "timer" + (ms <= 60000 ? " danger" : ms <= 300000 ? " warn" : ""); },
      warn: m => toast(m === 5 ? "⏰ Waktu tersisa 5 menit!" : "⚠️ Waktu tersisa 1 menit! Segera selesaikan.", m === 1 ? "danger" : "warn"),
      end: () => finish(true)
    });
  }
  function renderExamShell() {
    $("#view-exam").innerHTML = `
      <header class="exam-head"><div class="who"><b>${esc(S.name)}</b><span>${EXAM_META.mapel} · Kelas ${esc(S.kelas)}</span></div>
        <div class="timer"><small>Sisa waktu</small><span id="timer">--</span></div></header>
      <div class="progress" aria-hidden="true"><i id="bar"></i></div>
      <div class="exam-body"><article class="card q-card" id="q-card"></article>
        <aside class="card side"><h3>Daftar Soal</h3><div class="grid" id="grid"></div>
          <ul class="legend"><li><i class="dot done"></i>Dijawab</li><li><i class="dot"></i>Belum</li><li><i class="dot now"></i>Aktif</li></ul>
          <div class="stats" id="stats"></div>
          <button class="btn primary" id="btn-finish">SELESAI UJIAN</button></aside></div>`;
    $("#btn-finish").onclick = confirmFinish;
  }
  function figHTML(f) {
    if (!f) return "";
    let h = "";
    if (f.bars) h += '<div class="bars">' + f.bars.map(b => {
      const cells = Array.from({ length: b.d }, (_, i) => `<i class="${i < b.n ? "on" : ""}"></i>`).join("");
      return `<div class="barrow"><div class="bar" style="--d:${b.d}">${cells}</div><span>${fx(b.label)}</span></div>`;
    }).join("") + "</div>";
    if (f.svg) h += '<div class="svgwrap">' + f.svg + "</div>";
    return h;
  }
  function renderQuestion() {
    const q = QUESTIONS[cur], a = S.answers[q.no], lock = S.status !== "running";
    let body = "";
    if (q.type === "pg") body = q.options.map((o, i) => `<label class="opt ${a === i ? "sel" : ""}"><input type="radio" name="o" value="${i}" ${a === i ? "checked" : ""}><b>${L[i]}</b><span>${fx(esc(o))}</span></label>`).join("");
    else if (q.type === "pgk") body = q.options.map((o, i) => `<label class="opt ${(a || []).includes(i) ? "sel" : ""}"><input type="checkbox" value="${i}" ${(a || []).includes(i) ? "checked" : ""}><b>${L[i]}</b><span>${fx(esc(o))}</span></label>`).join("");
    else if (q.type === "match") body = q.left.map((l, i) => `<div class="mrow"><div class="ml">${i + 1}. ${fx(esc(l))}</div><select data-i="${i}"><option value="">— pilih pasangan —</option>${q.choices.map((c, k) => `<option value="${k}" ${a && a[i] === k ? "selected" : ""}>${fx(esc(c))}</option>`).join("")}</select></div>`).join("");
    else if (q.type === "isian") body = `<input class="txt" id="txt" autocomplete="off" value="${esc(a || "")}" placeholder="Tulis jawabanmu di sini"><small class="hint">${esc(q.hint || "")}</small>`;
    else body = `<textarea class="txt" id="txt" rows="6" placeholder="Tulis jawaban dan penjelasanmu di sini">${esc(a || "")}</textarea><small class="hint">Soal uraian dinilai oleh guru.</small>`;
    const multi = q.type === "pgk" ? '<div class="note">Boleh memilih lebih dari satu jawaban.</div>' : "";
    $("#q-card").innerHTML = `<div class="q-top"><span class="badge">Soal ${q.no} dari ${QUESTIONS.length}</span><span class="badge soft">${TYPE[q.type]}</span></div>
      <div class="q-text">${fx(q.text)}</div>${figHTML(q.fig)}${multi}<div class="answers">${body}</div>
      <div class="nav"><button class="btn" id="prev" ${cur === 0 ? "disabled" : ""}>◀ Sebelumnya</button>
      <button class="btn primary" id="next" ${cur === QUESTIONS.length - 1 ? "disabled" : ""}>Selanjutnya ▶</button></div>`;
    const card = $("#q-card");
    if (q.type === "pg") card.querySelectorAll("input").forEach(e => e.onchange = () => setAnswer(q.no, +e.value, true));
    else if (q.type === "pgk") card.querySelectorAll("input").forEach(e => e.onchange = () => {
      const v = [...card.querySelectorAll("input:checked")].map(x => +x.value).sort(); setAnswer(q.no, v, true);
    });
    else if (q.type === "match") card.querySelectorAll("select").forEach(e => e.onchange = () => {
      const v = (S.answers[q.no] || q.left.map(() => null)).slice(); v[+e.dataset.i] = e.value === "" ? null : +e.value; setAnswer(q.no, v);
    });
    else { const t = $("#txt"); t.oninput = () => setAnswer(q.no, t.value); }
    $("#prev").onclick = () => go(cur - 1); $("#next").onclick = () => go(cur + 1);
    updateSide();
  }
  function setAnswer(no, val, rerender) {
    if (!S || S.status !== "running") return;
    S.answers[no] = val; save(); updateSide();
    if (rerender) { const y = window.scrollY; renderQuestion(); window.scrollTo(0, y); }
  }
  function go(i) { if (i < 0 || i >= QUESTIONS.length) return; cur = i; renderQuestion(); window.scrollTo(0, 0); }
  function counts() {
    const d = QUESTIONS.filter(q => Grading.hasAnswer(q, S.answers[q.no])).length;
    return { total: QUESTIONS.length, done: d, left: QUESTIONS.length - d };
  }
  function updateSide() {
    const c = counts();
    $("#grid").innerHTML = QUESTIONS.map((q, i) => `<button class="num ${Grading.hasAnswer(q, S.answers[q.no]) ? "done" : ""} ${i === cur ? "now" : ""}" data-i="${i}" aria-label="Soal ${q.no}">${q.no}</button>`).join("");
    $("#grid").querySelectorAll("button").forEach(b => b.onclick = () => go(+b.dataset.i));
    $("#stats").innerHTML = `<div><b>${c.total}</b>Total</div><div><b>${c.done}</b>Dijawab</div><div><b>${c.left}</b>Belum</div>`;
    $("#bar").style.width = (c.done / c.total * 100) + "%";
  }
  function confirmFinish() {
    const c = counts();
    modal(`<h3>Selesaikan ujian?</h3><p>Soal terjawab: <b>${c.done}</b><br>Soal belum terjawab: <b>${c.left}</b></p><p>Setelah selesai, jawaban tidak dapat diubah.</p>`,
      [{ label: "Kembali mengerjakan" }, { label: "Selesaikan ujian", cls: "primary", fn: () => finish(false) }]);
  }
  function finish(auto) {
    if (!S || S.status !== "running") return;
    Timer.stop(); S.status = "finished"; S.finishedAt = Math.min(Date.now(), S.deadline); S.autoEnded = !!auto;
    S.result = Grading.grade(QUESTIONS, S.answers, S.manual); save();
    $("#modal").hidden = true;
    if (auto) toast("⏱️ Waktu habis. Ujian diselesaikan otomatis.", "danger");
    showResult();
  }

  /* ---------- Hasil ---------- */
  function fmtAns(q, a) {
    if (!Grading.hasAnswer(q, a)) return "<i>(tidak dijawab)</i>";
    if (q.type === "pg") return `${L[a]}. ${fx(esc(q.options[a]))}`;
    if (q.type === "pgk") return a.map(i => `${L[i]}. ${fx(esc(q.options[i]))}`).join("<br>");
    if (q.type === "match") return a.map((v, i) => `${i + 1}. → ${v === null ? "<i>kosong</i>" : fx(esc(q.choices[v]))}`).join("<br>");
    return esc(a).replace(/\n/g, "<br>");
  }
  function fmtKey(q) {
    if (q.type === "pg") return `${L[q.answer]}. ${fx(esc(q.options[q.answer]))}`;
    if (q.type === "pgk") return q.answer.map(i => `${L[i]}. ${fx(esc(q.options[i]))}`).join("<br>");
    if (q.type === "match") return q.answer.map((v, i) => `${i + 1}. → ${fx(esc(q.choices[v]))}`).join("<br>");
    if (q.type === "isian") return esc(q.accept[0]);
    return fx(esc(q.answer));
  }
  function showResult() {
    const r = Grading.grade(QUESTIONS, S.answers, S.manual); S.result = r; save();
    const mins = Math.max(0, Math.round((S.finishedAt - S.start) / 60000));
    const label = r.manualDone ? "NILAI AKHIR" : "NILAI SEMENTARA";
    const note = r.manualDone ? "" : `<div class="info warn">Nilai ini baru dari soal objektif (maks. ${r.autoMax} poin). ${r.jumlahUraian} soal uraian bernilai ${r.jumlahUraian * EXAM_META.bobotPerSoal} poin menunggu penilaian guru. Nilai belum final.</div>`;
    const items = QUESTIONS.map((q, i) => {
      const it = r.items[i], st = it.status;
      const tag = st === "benar" ? ["benar", "Benar"] : st === "salah" ? ["salah", "Salah"] : st === "manual" ? ["manual", "Dinilai guru"] : ["kosong", "Tidak dijawab"];
      const poin = q.type === "uraian" ? `<label class="manual">Skor guru (0–${it.max}): <input type="number" min="0" max="${it.max}" step="0.5" data-no="${q.no}" value="${typeof S.manual[q.no] === "number" ? S.manual[q.no] : ""}"></label>`
        : `<div class="pts">Poin: ${it.got} / ${it.max}</div>`;
      const rub = q.type === "uraian" ? `<div class="rub"><b>Rubrik penilaian:</b><ul>${q.rubrik.map(x => `<li>${fx(esc(x))}</li>`).join("")}</ul></div>` : "";
      return `<article class="card corr ${tag[0]}"><div class="q-top"><span class="badge">Soal ${q.no}</span><span class="status ${tag[0]}">${tag[1]}</span></div>
        <div class="q-text">${fx(q.text)}</div>${figHTML(q.fig)}
        <div class="cmp"><div><b>Jawabanmu</b><p>${fmtAns(q, S.answers[q.no])}</p></div><div><b>Kunci jawaban</b><p>${fmtKey(q)}</p></div></div>
        ${poin}${rub}<div class="explain"><b>Pembahasan:</b> ${fx(esc(q.explain))}</div></article>`;
    }).join("");
    $("#view-result").innerHTML = `
      <div class="hero small"><div class="brand">HASIL UJIAN ANDA</div></div>
      <div class="card score-card"><div class="ident"><b>${esc(S.name)}</b> · Kelas ${esc(S.kelas)}<br>${EXAM_META.mapel} · Status: Selesai${S.autoEnded ? " (waktu habis)" : ""} · Waktu pengerjaan: ${mins} menit</div>
        <div class="score-label">${label}</div><div class="score"><span id="score-num">0</span> / 100</div>${note}
        <div class="stats big"><div><b>${r.benar}</b>Benar</div><div><b>${r.salah}</b>Salah</div><div><b>${r.kosong}</b>Tidak dijawab</div><div><b>${r.total / EXAM_META.bobotPerSoal}</b>Total soal</div></div>
        <p class="small-note">Dari ${r.jumlahObjektif} soal objektif. Soal uraian: ${r.uraianDiisi} diisi, ${r.uraianKosong} kosong.</p>
        <div class="actions"><button class="btn primary" id="b-corr">LIHAT KOREKSI</button><button class="btn" id="b-print">CETAK HASIL</button><button class="btn" id="b-home">KEMBALI KE BERANDA</button></div></div>
      <section id="koreksi"><h2 class="sec">Koreksi &amp; Pembahasan</h2>${items}</section>`;
    $("#b-corr").onclick = () => $("#koreksi").scrollIntoView({ behavior: "smooth" });
    $("#b-print").onclick = () => window.print();
    $("#b-home").onclick = () => { landing(); };
    document.querySelectorAll(".manual input").forEach(e => e.onchange = () => {
      const max = EXAM_META.bobotPerSoal; let v = parseFloat(e.value);
      if (isNaN(v)) delete S.manual[e.dataset.no]; else S.manual[e.dataset.no] = Math.min(max, Math.max(0, v));
      save(); const y = window.scrollY; showResult(); window.scrollTo(0, y);
    });
    show("result");
    animate($("#score-num"), r.nilai);
  }
  function animate(el, to) {
    const t0 = performance.now(), dur = 900;
    const f = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = (to * p).toFixed(Number.isInteger(to) ? 0 : 1); if (p < 1) requestAnimationFrame(f); else el.textContent = String(to); };
    requestAnimationFrame(f);
  }

  /* ---------- Init ---------- */
  function init() {
    S = Store.load();
    if (S && S.status === "running") {
      if (Date.now() >= S.deadline) { finish(true); return; }
      landing(); return;
    }
    landing();
  }
  document.addEventListener("DOMContentLoaded", init);
  return { setAnswer, finish, init, get state() { return S; } };
})();
