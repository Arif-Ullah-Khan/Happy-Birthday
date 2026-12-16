(() => {
const C = window.KAMRAN, $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const rnd = (a, b) => a + Math.random() * (b - a), el = (t, c, txt) => Object.assign(document.createElement(t), { className: c || "", textContent: txt || "" });
$$("[data-name]").forEach(e => e.textContent = C.name);
$$("[data-date]").forEach(e => e.textContent = C.date);

/* ---------- build page from memories.js ---------- */
const ph = i => { const h = [270, 320, 20, 200][i % 4]; return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${h} 70% 40%)"/><stop offset="1" stop-color="hsl(${h + 50} 80% 25%)"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><text x="200" y="240" font-size="80" text-anchor="middle">📷</text><text x="200" y="310" fill="#fffa" font-size="22" font-family="sans-serif" text-anchor="middle">Your photo ${i + 1} goes here</text></svg>`); };
const stage = $("#gallery"), cap = $("#cap"), cards = [], hint = "Tap a photo to pick it up ✨";
let sel = -1; cap.textContent = hint;
C.memories.forEach((m, i) => {
  const c = el("button", "card"), fl = el("span", "fl"), pic = el("span", "pic"), im = new Image();
  im.loading = "lazy"; im.alt = m.caption; im.src = m.src; im.draggable = false;
  im.onerror = () => { im.onerror = null; im.src = ph(i); };
  c.style.setProperty("--i", i); c.setAttribute("aria-label", "Photo " + (i + 1) + ": " + m.caption); c._k = rnd(0.88, 1.12);
  c.onclick = () => pick(i); pic.append(im); fl.append(pic); c.append(fl); stage.append(c); cards.push(c);
});
function place() {
  const Wd = stage.clientWidth, Ht = stage.clientHeight, n = cards.length, base = Math.max(104, Math.min(190, Wd * 0.23));
  const cols = Math.ceil(Math.sqrt(n * Wd / Ht)), rows = Math.ceil(n / cols), cells = [...Array(cols * rows).keys()].sort(() => Math.random() - 0.5);
  cards.forEach((c, i) => {
    const w = base * c._k, p = (k, v) => c.style.setProperty("--" + k, v);
    let x, y, s = 1, z = 1 + Math.floor(rnd(0, n)), r = rnd(-15, 15), rx = rnd(-7, 7), ry = rnd(-9, 9);
    if (i === sel) { x = Wd / 2; y = Ht / 2; s = Math.min(Wd * 0.62, Ht * 0.62 / 1.16, 340) / w; z = 100; r = rnd(-2, 2); rx = ry = 0; }
    else if (sel >= 0) { const a = ((i - sel + n) % n - 1) / Math.max(1, n - 1) * 6.283 - 1.2; x = Wd / 2 + Math.cos(a) * Wd * 0.4; y = Ht / 2 + Math.sin(a) * Ht * 0.4; s = 0.7; z = 1 + i % 5; }
    else { const k = cells[i]; x = ((k % cols) + 0.5 + rnd(-0.28, 0.28)) / cols * Wd; y = (Math.floor(k / cols) + 0.5 + rnd(-0.28, 0.28)) / rows * Ht; }
    x = Math.max(w * s * 0.55, Math.min(Wd - w * s * 0.55, x)); y = Math.max(w * s * 0.6, Math.min(Ht - w * s * 0.6, y));
    p("w", w); p("x", x); p("y", y); p("s", s); p("r", r); p("rx", rx); p("ry", ry); c.style.zIndex = z;
  });
}
function pick(i) {
  sel = sel === i ? -1 : i; place();
  cards.forEach((c, j) => c.classList.toggle("focus", j === sel)); stage.classList.toggle("has", sel >= 0);
  cap.textContent = sel < 0 ? hint : C.memories[sel].caption; cap.style.animation = "none"; void cap.offsetWidth; cap.style.animation = "";
  if (sel >= 0) setTimeout(() => { const b = cards[sel].getBoundingClientRect(); spark(b.left + b.width / 2, b.top + b.height / 2, 46, 26, 4); }, 380);
}
stage.onclick = e => { if (e.target === stage && sel >= 0) pick(sel); };
addEventListener("resize", () => stage.clientWidth && place());
new IntersectionObserver(([e]) => stage.classList.toggle("in", e.isIntersecting), { threshold: 0.15 }).observe(stage);
const lines = (box, arr) => arr.forEach((t, i) => { const e = el(i ? "p" : "h2", (i ? "" : "grad ") + "reveal", t); e.style.transitionDelay = i * 0.9 + "s"; box.append(e); });
lines($("#fl"), C.finale);
const hb = $("#hb");
[..."HAPPY BIRTHDAY " + C.name.toUpperCase() + "!"].forEach((ch, i) => {
  if (ch === " ") return hb.append(" ");
  const s = el("span", "", ch); s.style.animationDelay = i * 0.07 + "s"; hb.append(s);
});
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.2 });
$$(".reveal").forEach(e => io.observe(e));

/* ---------- canvas: stars, confetti, fireworks ---------- */
const cv = $("#fx"), x = cv.getContext("2d"), D = Math.min(devicePixelRatio || 1, 2);
let W, H, ps = [];
const size = () => { W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; x.setTransform(D, 0, 0, D, 0, 0); };
size(); addEventListener("resize", size);
const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(0.4, 1.6), p: rnd(0, 6.3), s: rnd(0.5, 1.5) }));
const confetti = (n, ox = W / 2, oy = H * 0.6) => { for (let i = 0; i < n; i++) { const a = rnd(-Math.PI, 0), v = rnd(4, 13); ps.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.18, d: 0.99, w: rnd(5, 9), h: rnd(3, 6), r: rnd(0, 6), vr: rnd(-0.3, 0.3), c: `hsl(${rnd(0, 360)} 90% 62%)`, l: rnd(90, 150), t: 0 }); } };
const firework = (ox, oy, h = rnd(0, 360)) => { for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, v = rnd(1.5, 5); ps.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.05, d: 0.98, w: 2.4, h: 2.4, r: 0, vr: 0, c: `hsl(${h + rnd(-20, 20)} 100% 65%)`, l: rnd(45, 75), t: 0 }); } };
const spark = (ox, oy, h = 48, n = 22, sp = 3.2, sat = 100) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), v = rnd(0.5, 1) * sp; ps.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.6, g: 0.05, d: 0.96, w: rnd(2, 5), h: rnd(2, 5), r: rnd(0, 6), vr: rnd(-0.3, 0.3), c: `hsl(${h + rnd(-12, 12)} ${sat}% ${rnd(60, 78)}%)`, l: rnd(40, 75), t: 0 }); } };
(function loop(t) {
  x.clearRect(0, 0, W, H); x.fillStyle = "#fff";
  for (const s of stars) { x.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t / 1000 * s.s + s.p)); x.beginPath(); x.arc(s.x * W, s.y * H, s.r, 0, 6.283); x.fill(); }
  ps = ps.filter(p => p.t++ < p.l);
  for (const p of ps) { p.vy += p.g; p.vx *= p.d; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.globalAlpha = Math.max(0, 1 - p.t / p.l); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); }
  requestAnimationFrame(loop);
})(0);

/* ---------- floating hearts and balloons ---------- */
const hs = $("#hearts"), symbols = ["❤", "💖", "✦", "✧", "💜"];
const heart = () => { if (hs.childElementCount > 26) return; const h = el("i", "", symbols[Math.floor(rnd(0, 5))]); h.style.cssText = `left:${rnd(0, 96)}vw;font-size:${rnd(0.8, 2)}rem;animation-duration:${rnd(7, 13)}s`; hs.append(h); setTimeout(() => h.remove(), 13500); };

/* ---------- music: your mp3 if present, otherwise a built-in Happy Birthday tune ---------- */
const au = new Audio(C.music), vol = $("#vol"), btn = $("#music");
const TUNE = "7:.75 7:.25 9:1 7:1 12:1 11:2 7:.75 7:.25 9:1 7:1 14:1 12:2 7:.75 7:.25 19:1 16:1 12:1 11:1 9:1 17:.75 17:.25 16:1 12:1 14:1 12:2".split(" ");
let ctx, gain, synth = false, missing = false, playing = false, timer, endT = 0;
au.loop = true; au.volume = vol.value; au.onerror = () => { missing = true; if (playing) useSynth(); };
function tune() {
  let t = ctx.currentTime + 0.05;
  for (const s of TUNE) {
    const [n, d] = s.split(":").map(Number), o = ctx.createOscillator(), e = ctx.createGain(), len = d * 0.5;
    o.type = "triangle"; o.frequency.value = 440 * 2 ** ((n - 9) / 12);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.5, t + 0.03); e.gain.exponentialRampToValueAtTime(0.001, t + len * 0.95);
    o.connect(e).connect(gain); o.start(t); o.stop(t + len); t += len;
  }
  endT = t + 1.2; arm();
}
const arm = () => { clearTimeout(timer); timer = setTimeout(tune, Math.max(0, (endT - ctx.currentTime) * 1000)); };
function useSynth() {
  if (synth) return; synth = true; au.pause();
  ctx = new (window.AudioContext || window.webkitAudioContext)(); gain = ctx.createGain(); gain.gain.value = vol.value * 0.6; gain.connect(ctx.destination);
  if (playing) { ctx.resume(); tune(); }
}
function setPlay(on) {
  playing = on; btn.textContent = on ? "❚❚" : "♪"; btn.classList.toggle("on", on);
  if (!synth && missing) useSynth();
  if (synth) { if (on) { ctx.resume(); arm(); } else { ctx.suspend(); clearTimeout(timer); } }
  else if (on) au.play().catch(useSynth); else au.pause();
}
btn.onclick = () => setPlay(!playing);
vol.oninput = () => { au.volume = vol.value; if (gain) gain.gain.value = vol.value * 0.6; };
// Try audible autoplay on page load. Browsers that block it will retry after
// the visitor clicks the surprise button, which is an allowed user gesture.
au.play().then(() => {
  playing = true; btn.textContent = "❚❚"; btn.classList.add("on");
}).catch(() => {});

/* ---------- balloons you can pop ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hoverPop = matchMedia("(hover: hover) and (pointer: fine)").matches;
let sfx;
function popSound() {
  sfx = sfx || new (window.AudioContext || window.webkitAudioContext)(); sfx.resume();
  const t = sfx.currentTime, len = sfx.sampleRate * 0.14 | 0, buf = sfx.createBuffer(1, len, sfx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
  const src = sfx.createBufferSource(), f = sfx.createBiquadFilter(), g = sfx.createGain(), o = sfx.createOscillator(), og = sfx.createGain();
  src.buffer = buf; f.type = "highpass"; f.frequency.value = rnd(700, 1400); g.gain.value = 0.55;
  o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.09); og.gain.setValueAtTime(0.4, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
  src.connect(f).connect(g).connect(sfx.destination); o.connect(og).connect(sfx.destination); src.start(t); o.start(t); o.stop(t + 0.11);
}
function say(t, x, y) { const m = el("span", "pm", t); m.style.left = Math.max(110, Math.min(innerWidth - 110, x)) + "px"; m.style.top = y + "px"; document.body.append(m); setTimeout(() => m.remove(), 2100); }
function popB(e) {
  const b = e.currentTarget; if (b.classList.contains("pop")) return; b.classList.add("pop");
  const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.4, ms = C.popMessages || [];
  spark(cx, cy, +b.dataset.h, 34, 6, 90); popSound();
  if (ms.length && Math.random() < 0.7) say(ms[Math.floor(rnd(0, ms.length))], cx, cy - 20);
  setTimeout(() => b.remove(), 220);
}
const balloons = n => {
  if (calm) return;
  for (let i = 0; i < n; i++) {
    const b = el("b"), u = el("u"), h = Math.floor(rnd(0, 360));
    b.dataset.h = h; b.style.cssText = `left:${rnd(2, 92)}vw;--bw:${rnd(54, 88)}px;--bc:hsl(${h} 85% 58%);--dx:${rnd(-70, 70)}px;animation-delay:${rnd(0, 2.5)}s;animation-duration:${rnd(9, 16)}s`;
    u.style.setProperty("--sw", rnd(2.2, 4) + "s"); b.append(u);
    b.addEventListener("pointerdown", popB);
    if (hoverPop) b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") popB(e); });
    $("#balloons").append(b); setTimeout(() => b.remove(), 19500);
  }
};

/* ---------- wishes, revealed one by one ---------- */
const ALL = [...(C.extraWishes || []), ...C.wishes].slice(0, 5), card = $("#wcard"), box = $("#wtext"), nxt = $("#next"), dots = $("#dots");
ALL.forEach(() => dots.append(el("i")));
let wi = -1, busy = false, fin = false, tm, fw;
const lett = (b, str) => [...str].forEach((ch, i) => { if (ch === " ") return b.append(" "); const e = el("span", "lt", ch); e.style.animationDelay = i * 0.07 + "s"; b.append(e); });
if (!calm) for (let k = 0; k < 26; k++) { const m = el("i"), z = rnd(2, 5); m.style.cssText = `left:${rnd(0, 100)}%;top:${rnd(0, 100)}%;width:${z}px;height:${z}px;--t:${rnd(4, 9)}s;--mx:${rnd(-30, 30)}px;animation-delay:${rnd(-6, 0)}s`; $("#motes").append(m); }
function show(i) {
  const t = ALL[i], st = ["env", "type", "glow", "float"][i % 4];
  const go = () => {
    clearInterval(tm); card.className = ""; void card.offsetWidth; card.className = st + (t.length > 72 ? " long" : ""); box.textContent = "";
    if (st === "glow") t.split(" ").forEach((w, k) => { const sp = el("span", "w", w); sp.style.animationDelay = k * 0.16 + "s"; box.append(sp); });
    else if (st === "type" && !calm) { const ch = [...t]; let k = 0; tm = setInterval(() => { box.textContent = ch.slice(0, ++k).join(""); if (k >= ch.length) { clearInterval(tm); card.classList.add("done"); } }, 40); }
    else box.textContent = t;
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k <= i));
    const r = card.getBoundingClientRect(), cx = r.left + r.width / 2;
    spark(cx, r.top + r.height / 2, [40, 270, 48, 330][i % 4], 24, 2.4);
    if (!calm) for (let k = 0; k < 3; k++) setTimeout(heart, k * 300);
    if (i % 4 === 3) confetti(70, cx, r.bottom);
    nxt.textContent = i === ALL.length - 1 ? "Celebrate! 🎉" : "Reveal Another Wish ✨";
  };
  wi = i; if (card.className) { card.classList.add("leave"); setTimeout(go, 380); } else go();
}
function blast() {
  confetti(160, W / 2, H); confetti(90, W * 0.12, H); confetti(90, W * 0.88, H); balloons(8);
  if (calm) return;
  for (let k = 0; k < 14; k++) setTimeout(heart, k * 160);
  let n = 0; clearInterval(fw);
  fw = setInterval(() => { firework(rnd(0.1, 0.9) * W, rnd(0.1, 0.55) * H, Math.random() < 0.6 ? rnd(38, 52) : undefined); spark(rnd(0.2, 0.8) * W, rnd(0.2, 0.5) * H, 46, 30, 2.5); if (++n > 20) clearInterval(fw); }, 520);
}
function celebrate() {
  fin = true; clearInterval(tm); card.className = "leave";
  setTimeout(() => {
    card.className = ""; void card.offsetWidth; card.className = "fin"; box.textContent = "";
    const d = el("div", "deco"); ["🎈", "🎉", "🎊", "🎈", "🎁"].forEach((e, k) => { const sp = el("span", "", e); sp.style.animationDelay = k * 0.3 + "s"; d.append(sp); });
    box.append(d); lett(box, "HAPPY BIRTHDAY, " + C.name.toUpperCase() + "! 🎂❤️");
    const cs = $("#cake svg").cloneNode(true); cs.setAttribute("class", "mini"); box.append(cs);
    nxt.textContent = "Replay the Fireworks 🎆"; blast();
  }, 400);
}
nxt.onclick = () => { if (busy) return; busy = true; setTimeout(() => busy = false, 450); wi < ALL.length - 1 ? show(wi + 1) : fin ? blast() : celebrate(); };
$("#wstage").addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || calm) return; const r = card.getBoundingClientRect(); card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 9 + "deg"); card.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 9 + "deg"); });
$("#wstage").addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); show(0); } }, { threshold: 0.5 }).observe($("#wishes"));

/* ---------- footer surprise ---------- */
const surpriseLines = [
  "Love life: 404 Not Found.",
  "Phir bhi woh tujhe chhor ke chali gayi...😂",
  "Cake ko aise kaatna jaise usne tera dil kaata tha. 😂",
  "Candle aise phoonkna jaise usne teri umeedein bujhai thi 😭",
  "Cake pe naam aise likhna jaise usne tera naam block list mein likha tha.💔",
  "Cake ka woh haal karna jo usne tere dil ka kiya tha. 😢",
  "Wish aisi maangna jo teri ex kabhi poori na kar saki. 😂",
  "Aaj birthday hai tera, gift mein phir bhi single hi milega.",
  "Cake kaat le bhai, zindagi toh pehle hi tujhe kaat chuki hai.",
  "Smile aisi dena jaise abhi tak uska intezar nahi kar raha. 🤣",
  "Khush reh bhai, koi nahi mila toh kya hua, hum toh hain tujhe tang karne ke liye 😂❤️" 
];
const surpriseDialog = $("#surprise-dialog"), surpriseMessage = $("#surprise-message"), surpriseNext = $("#surprise-next");
let surpriseIndex = 0, surpriseTimer;
const showSurpriseLine = () => {
  clearTimeout(surpriseTimer);
  surpriseMessage.textContent = surpriseLines[surpriseIndex];
  surpriseNext.hidden = surpriseIndex === surpriseLines.length - 1;
  if (surpriseNext.hidden) surpriseTimer = setTimeout(() => { if (surpriseDialog.open) surpriseDialog.close(); }, 16000);
};
const surpriseOpen = $("#surprise-open");
surpriseOpen.onclick = () => { clearTimeout(surpriseTimer); surpriseIndex = 0; showSurpriseLine(); surpriseDialog.showModal(); };
function revealSurpriseAtBottom() {
  if (!document.body.classList.contains("open")) return;
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 32) {
    surpriseOpen.hidden = false;
    removeEventListener("scroll", revealSurpriseAtBottom);
    removeEventListener("resize", revealSurpriseAtBottom);
  }
}
addEventListener("scroll", revealSurpriseAtBottom, { passive: true });
addEventListener("resize", revealSurpriseAtBottom);
surpriseNext.onclick = () => {
  surpriseIndex++; showSurpriseLine();
};

/* ---------- the journey ---------- */
$("#open").onclick = () => {
  document.body.classList.replace("locked", "open"); setPlay(true);
  confetti(90, W / 2, H * 0.7); place();
  if (!calm) { setInterval(heart, 900); balloons(2); setInterval(() => { if (!document.hidden && $$("#balloons b").length < 5) balloons(1); }, 4200); setTimeout(() => say("Tap a balloon to pop it 🎈", innerWidth / 2, innerHeight * 0.75), 2600); }
  $("#memories").scrollIntoView({ behavior: "smooth" });
};
$("#wish").onclick = e => {
  const b = e.currentTarget, c = $("#cake");
  c.classList.add("out"); b.disabled = true; b.textContent = "Your wish is on its way ✨";
  confetti(160, W / 2, H * 0.5); balloons(14);
  let n = 0; const f = setInterval(() => { firework(rnd(0.15, 0.85) * W, rnd(0.15, 0.5) * H); if (++n > 7) clearInterval(f); }, 450);
  setTimeout(() => { c.classList.remove("out"); b.disabled = false; b.textContent = "Make a Wish 🎂"; }, 7000);
};
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return; o.disconnect();
  confetti(130, W / 2, H); for (let i = 0; i < 10; i++) setTimeout(heart, i * 200); setInterval(heart, 400);
}, { threshold: 0.4 }).observe($("#finale"));
})();
