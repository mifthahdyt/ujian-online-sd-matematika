/* Penilaian otomatis. Uraian dinilai guru (rubrik); poin otomatis hanya untuk bentuk objektif. */
const Grading = {
  hasAnswer(q, a) {
    if (a === undefined || a === null) return false;
    if (q.type === "pg") return typeof a === "number";
    if (q.type === "pgk") return Array.isArray(a) && a.length > 0;
    if (q.type === "match") return Array.isArray(a) && a.some(v => v !== null && v !== undefined && v !== "");
    return String(a).trim() !== "";
  },
  normIsian(s) {
    return String(s).toLowerCase().replace(/[>;\n]/g, ",").replace(/\s+/g, " ").replace(/\s*,\s*/g, ",").replace(/\s*\/\s*/g, "/").replace(/,+$/,"").replace(/^,+/,"").trim();
  },
  gradeOne(q, a) {
    const max = EXAM_META.bobotPerSoal;
    if (q.type === "uraian") return { got: 0, max, status: this.hasAnswer(q, a) ? "manual" : "kosong" };
    if (!this.hasAnswer(q, a)) return { got: 0, max, status: "kosong" };
    let frac = 0;
    if (q.type === "pg") frac = a === q.answer ? 1 : 0;
    else if (q.type === "pgk") {
      const x = [...a].sort().join(), y = [...q.answer].sort().join();
      frac = x === y ? 1 : 0;
    } else if (q.type === "match") {
      frac = q.answer.filter((k, i) => a[i] === k).length / q.answer.length;
    } else if (q.type === "isian") {
      const n = this.normIsian(a);
      frac = q.accept.some(k => this.normIsian(k) === n) ? 1 : 0;
    }
    return { got: +(max * frac).toFixed(2), max, status: frac === 1 ? "benar" : "salah" };
  },
  grade(questions, answers, manual) {
    manual = manual || {};
    const items = questions.map(q => Object.assign({ no: q.no }, this.gradeOne(q, answers[q.no])));
    const obj = items.filter((_, i) => questions[i].type !== "uraian");
    const ur = items.filter((_, i) => questions[i].type === "uraian");
    const total = items.reduce((s, i) => s + i.max, 0);
    const auto = +obj.reduce((s, i) => s + i.got, 0).toFixed(2);
    const manualDone = ur.every(i => typeof manual[i.no] === "number");
    const manualSum = ur.reduce((s, i) => s + (typeof manual[i.no] === "number" ? Math.min(i.max, Math.max(0, manual[i.no])) : 0), 0);
    const poin = auto + manualSum;
    const nilai = Math.min(100, Math.max(0, +(poin / total * 100).toFixed(1)));
    return {
      items, auto, autoMax: obj.reduce((s, i) => s + i.max, 0), total, poin, nilai, manualDone,
      benar: obj.filter(i => i.status === "benar").length,
      salah: obj.filter(i => i.status === "salah").length,
      kosong: obj.filter(i => i.status === "kosong").length,
      uraianDiisi: ur.filter(i => i.status === "manual").length,
      uraianKosong: ur.filter(i => i.status === "kosong").length,
      jumlahObjektif: obj.length, jumlahUraian: ur.length
    };
  }
};
