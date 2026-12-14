// <sakuga-toast>: notifikasi yang melesat masuk sebagai smear, mendarat dengan debu + ズザッ,
// bergoyang sebentar, lalu pergi dengan mengecil. Memakai window.SakugaFX (core.js) yang sudah dimuat.
//   <sakuga-toast duration="2.6"></sakuga-toast>   el.show("Tersimpan")   el.show("Teks", {duration: 5})   el.hide()
// duration = detik; 0 berarti tetap tampil sampai hide(). Event: "hide".
(() => {
const F = window.SakugaFX;
if (!F || !F.Base) { console.warn('sakuga-toast: muat core.js lebih dulu'); return; }
const { Spring } = F;
class SakugaToast extends F.Base {
  static css = `
    :host { display: block; width: max-content; max-width: min(440px, calc(100vw - 28px)); pointer-events: none; }
    .t { position: relative; display: flex; align-items: center; gap: 10px; padding: 12px 20px; border: var(--sk-bw) solid var(--sk-ink); border-radius: 26px; background: var(--sk-card); color: var(--sk-ink); box-shadow: 5px 6px 0 var(--sk-soft); font: 700 14.5px/1.35 -apple-system, "Segoe UI", system-ui, sans-serif; transform-origin: 50% 100%; visibility: hidden; will-change: transform; }
    .dot { flex: none; width: 11px; height: 11px; border-radius: 50%; background: var(--sk-acc); border: 2px solid var(--sk-ink); }
    .msg { min-width: 0; overflow-wrap: anywhere; }
  `;
  render() { return `<div class="t" part="toast" role="status" aria-live="polite"><i class="dot"></i><span class="msg"></span></div>`; }
  setup() {
    this.t = this.$('.t'); this.msg = this.$('.msg');
    this.px = new Spring(0, 330, 19); this.sx = new Spring(1, 520, 14); this.sy = new Spring(1, 520, 14); this.sc = new Spring(1, 420, 22);
    this.state = 'idle'; this.dur = 2.6; this.timer = 0;
  }
  arm() { clearTimeout(this.timer); if (this.dur > 0) this.timer = setTimeout(() => this.hide(), this.dur * 1000); }
  show(text, opts = {}) {
    this.msg.textContent = text;
    this.dur = opts.duration ?? (parseFloat(this.getAttribute('duration')) || 2.6);
    this.t.style.visibility = 'visible';
    this.sc.x = 1; this.sc.v = 0; this.sc.to = 1;
    if (this.state === 'in') return;                       // masih melesat: cukup ganti teks
    if (this.state === 'stay') { this.sy.x = 0.8; this.sy.to = 1; this.arm(); return; } // ganti teks saat tampil: pop kecil
    if (F.calm) { this.px.x = 0; this.px.to = 0; this.state = 'stay'; this.arm(); return; }
    const w = Math.min(innerWidth * 0.8, 560);
    this.px.x = -w; this.px.v = 0; this.px.to = 0; this.sx.x = 1; this.sy.x = 1;
    this.state = 'in'; this.landed = false;
  }
  hide() {
    if (this.state === 'idle' || this.state === 'out') return;
    clearTimeout(this.timer); this.state = 'out'; this.sc.to = 0;
    if (F.calm) this.sc.x = 0;
  }
  land() {
    this.sy.x = 0.6; this.sy.v = 0; this.sy.to = 1; this.sx.x = 1.12; this.sx.v = 0; this.sx.to = 1;
    const b = this.t.getBoundingClientRect(), X = b.left + b.width / 2 + scrollX, Y = b.bottom + scrollY, w = b.width;
    F.puff(X - w * 0.42, Y - 4, { n: 5, size: 11, vx: -30, vy: -12 });
    F.puff(X + w * 0.42, Y - 4, { n: 5, size: 11, vx: 30, vy: -12 });
    F.lines(X - w / 2 - 6, Y - b.height / 2, { dir: Math.PI, n: 6, len: 64, spread: b.height * 0.42 });
    F.sfx('zuza', X, Y - b.height - 26, { size: 58 });
  }
  frame(dt) {
    if (this.state === 'idle') return;
    const x = this.px.step(dt), sx = this.sx.step(dt), sy = this.sy.step(dt), sc = Math.max(0, this.sc.step(dt));
    if (this.state === 'in' && !this.landed && x >= -3) { this.landed = true; this.state = 'stay'; this.land(); this.arm(); }
    const smear = this.state === 'in' ? Math.min(0.55, Math.abs(this.px.v) / 2400) : 0;
    this.t.style.transform = `translateX(${x.toFixed(1)}px) scale(${(sx * (1 + smear) * sc).toFixed(3)}, ${(sy * sc / (1 + smear * 0.5)).toFixed(3)})`;
    if (this.state === 'out' && sc < 0.02) { this.state = 'idle'; this.t.style.visibility = 'hidden'; this.emit('hide'); }
  }
  disconnectedCallback() { clearTimeout(this.timer); super.disconnectedCallback(); }
}
F.define('sakuga-toast', SakugaToast);
})();
