/* Penyimpanan progres di LocalStorage (dengan cadangan memori bila localStorage diblokir). */
const Store = {
  KEY: "smartExamSD_mtk4_v1",
  mem: null,
  load() {
    try { const r = localStorage.getItem(this.KEY); return r ? JSON.parse(r) : this.mem; }
    catch (e) { return this.mem; }
  },
  save(s) {
    this.mem = JSON.parse(JSON.stringify(s));
    try { localStorage.setItem(this.KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ }
  },
  clear() {
    this.mem = null;
    try { localStorage.removeItem(this.KEY); } catch (e) { /* abaikan */ }
  }
};
