/* Timer berbasis timestamp (deadline), akurat saat tab berpindah dan setelah refresh. */
const Timer = {
  id: null, deadline: 0, cb: null, warned: {}, ended: false,
  start(deadline, cb) {
    this.stop(); this.deadline = deadline; this.cb = cb; this.warned = {}; this.ended = false;
    this._vis = () => { if (!document.hidden) this.tick(); };
    document.addEventListener("visibilitychange", this._vis);
    this.tick();
    this.id = setInterval(() => this.tick(), 500);
  },
  tick(now) {
    if (this.ended) return;
    const left = Math.max(0, this.deadline - (now === undefined ? Date.now() : now));
    this.cb.tick(left);
    if (left <= 0) { this.ended = true; this.stop(); this.cb.end(); return; }
    if (left <= 60000 && !this.warned[1]) { this.warned[1] = this.warned[5] = true; this.cb.warn(1); }
    else if (left <= 300000 && !this.warned[5]) { this.warned[5] = true; this.cb.warn(5); }
  },
  stop() {
    if (this.id) clearInterval(this.id);
    this.id = null;
    if (this._vis) document.removeEventListener("visibilitychange", this._vis);
    this._vis = null;
  },
  format(ms) {
    const t = Math.ceil(ms / 1000), p = n => String(n).padStart(2, "0");
    return p(Math.floor(t / 3600)) + " : " + p(Math.floor(t % 3600 / 60)) + " : " + p(t % 60);
  }
};
