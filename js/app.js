/* =====================================================================
   ENGLISH KIDS — web app học tiếng Anh 3–10 tuổi (chạy offline)
   ===================================================================== */
'use strict';

/* ---------------- Lưu trữ ---------------- */
const KEY = 'englishkids_v1';
let S = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.profiles) return s; } catch (e) {}
  return { profiles: [], current: null, settings: { rate: 0.85, voice: '', sfx: true } };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const me = () => S.profiles.find(p => p.id === S.current);
const totalStars = p => Object.values(p.stars).reduce((a, b) => a + b, 0);
const best = (k) => (me() && me().stars[k]) || 0;

/* ---------------- Tiện ích ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const lvl = id => LEVELS.find(l => l.id === id);
const starStr = n => '<span class="st">' + '<i>★</i>'.repeat(n) + '★'.repeat(3 - n) + '</span>';
const wait = ms => new Promise(r => setTimeout(r, ms));
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

/* ---------------- Giọng đọc (Web Speech, có sẵn trong Windows/Chrome/Edge) ---------------- */
let VOICES = [];
function loadVoices() { if ('speechSynthesis' in window) VOICES = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function voice() {
  return VOICES.find(v => v.name === S.settings.voice) ||
    VOICES.find(v => /en[-_]GB/i.test(v.lang) && /natural|online/i.test(v.name)) ||
    VOICES.find(v => /en[-_](GB|US)/i.test(v.lang)) || VOICES[0] || null;
}
let speakToken = 0;
function speak(text, onend, rate, pitch) {
  const tok = ++speakToken;
  const done = () => { if (tok === speakToken && onend) onend(); };
  if (!('speechSynthesis' in window)) { setTimeout(done, 600); return; }
  speechSynthesis.cancel();
  const clean = String(text).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}★⭐]/gu, '').replace(/\s+/g, ' ').trim();
  if (!clean) { setTimeout(done, 100); return; }
  const u = new SpeechSynthesisUtterance(clean);
  const v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
  u.rate = (rate || 1) * S.settings.rate;
  if (pitch) u.pitch = pitch;
  let fired = false;
  const fin = () => { if (fired) return; fired = true; clearTimeout(guard); done(); };
  // Android/Chrome đôi khi không báo onend → tự kết thúc sau thời gian dự kiến
  const guard = setTimeout(fin, 3000 + clean.length * 150 / ((rate || 1) * S.settings.rate));
  u.onend = fin; u.onerror = fin;
  setTimeout(() => { if (tok === speakToken) { if (speechSynthesis.paused) speechSynthesis.resume(); speechSynthesis.speak(u); } }, 40);
}
/* đọc nhiều câu liên tiếp (tránh lỗi Chrome cắt câu dài) */
function speakSeq(parts, onend, onstep) {
  let i = 0; const tok = speakToken + 1;
  const next = () => {
    if (i >= parts.length) { onend && onend(); return; }
    onstep && onstep(i); speak(parts[i++], () => { if (speakToken === tok + i - 1) next(); });
  };
  next();
}
const sentences = t => (t.match(/[^.!?]+[.!?]*["”]?/g) || [t]).map(s => s.trim()).filter(Boolean);
function stopSpeak() { speakToken++; if (typeof stopSong === 'function') stopSong(); if ('speechSynthesis' in window) speechSynthesis.cancel(); if (typeof stopListen === 'function') stopListen(); }

/* ---------------- Âm thanh hiệu ứng ---------------- */
let AC = null;
function sfx(kind) {
  if (!S.settings.sfx) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = kind === 'ok' ? [660, 880] : kind === 'win' ? [523, 659, 784, 1047] : [220, 180];
    notes.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * 0.11;
      o.type = kind === 'no' ? 'square' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === 'no' ? 0.05 : 0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.25);
    });
  } catch (e) {}
}

/* ---------------- Mở khóa âm thanh (iPhone/iPad) ----------------
   Safari trên iPhone/iPad chỉ cho phát giọng đọc và Web Audio sau khi đã có một lần phát
   trong lúc người dùng chạm màn hình. Lời khen phát ra sau khi micro nghe xong (không còn
   trong cú chạm) nên bị chặn im lặng. Cách xử lý: mỗi lần chạm, phát ngay một câu đọc
   không tiếng để "mở khóa", đánh thức Web Audio, và đặt phiên âm thanh ở chế độ phát
   (loa ngoài, vẫn kêu khi gạt chế độ im lặng — nếu trình duyệt hỗ trợ navigator.audioSession). */
let TTS_UNLOCKED = false, MIC_ON = false;
function setSession(t) { try { if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch (e) {} }
function wakeAudio() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== 'running') AC.resume();
    const s = AC.createBufferSource(); s.buffer = AC.createBuffer(1, 1, 22050); s.connect(AC.destination); s.start(0);
  } catch (e) {}
}
function unlockAudio() {
  if (!MIC_ON) setSession('playback');
  wakeAudio();
  if (!('speechSynthesis' in window) || speechSynthesis.speaking) return;
  if (TTS_UNLOCKED && !IS_IOS) return;               // máy khác chỉ cần mở khóa một lần
  try {
    if (speechSynthesis.paused) speechSynthesis.resume();
    const u = new SpeechSynthesisUtterance('.'); u.volume = 0; u.rate = 2; u.lang = 'en-US';
    speechSynthesis.speak(u); TTS_UNLOCKED = true;
  } catch (e) {}
}
['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, { capture: true, passive: true }));
/* gọi trước khi bật micro và sau khi micro tắt (xem listen() trong speech.js) */
function micBefore() {
  MIC_ON = true;
  if (!IS_IOS) return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  setSession('auto');                                  // để Safari tự chọn chế độ thu âm
}
async function micAfter() {
  MIC_ON = false;
  if (!IS_IOS) return;
  await new Promise(r => setTimeout(r, 350));          // đợi iPhone nhả micro
  setSession('playback'); setSession('auto'); setSession('playback');   // đổi qua lại để iPhone chuyển tiếng về loa ngoài
  wakeAudio();
  if ('speechSynthesis' in window && speechSynthesis.paused) speechSynthesis.resume();
}

/* ---------------- Dữ liệu dẫn xuất ---------------- */
function items(str) {   // "word|x|type" -> {w,p,t}
  return str.split(',').map(s => { const [w, p, t] = s.split('|'); return { w, p: p || '', t: t || 'e' }; });
}
function items2(str) {  // "word|nghĩa|emoji" -> {w,m,p}
  return str.split(',').map(s => { const [w, m, p] = s.split('|'); return { w, m, p: p || '' }; });
}
const unitsOf = L => TEEN[L] ? TEEN[L].map((u, i) => ({ n: i + 1, name: u.name, items: u.words })) : (VOCAB[L] || VOCAB2[L] || []).map(([name, s], i) => ({ n: i + 1, name, items: VOCAB[L] ? items(s) : items2(s) }));

/* từ điển hình cho truyện */
const EMO = {};
Object.values(VOCAB).forEach(us => us.forEach(([, s]) => items(s).forEach(i => { if (i.t === 'e' && !EMO[i.w.toLowerCase()]) EMO[i.w.toLowerCase()] = i.p; })));
Object.values(VOCAB2).forEach(us => us.forEach(([, s]) => items2(s).forEach(i => { if (i.p && !EMO[i.w.toLowerCase()]) EMO[i.w.toLowerCase()] = i.p; })));
Object.assign(EMO, {
  teddy: '🧸', bunny: '🐰', owl: '🦉', professor: '🦉', mum: '👩', mummy: '👩', dad: '👨', daddy: '👨', mai: '👧', bin: '👦',
  pup: '🐶', ant: '🐜', frog: '🐸', crab: '🦀', plum: '🫐', ship: '🚢', box: '📦', sun: '☀️', kitten: '🐱', rabbit: '🐇',
  lake: '🏞️', rain: '🌧️', moon: '🌙', pie: '🥧', sea: '🌊', beach: '🏖️', cloud: '☁️', thunder: '⛈️', game: '🎲', net: '🥅',
  sock: '🧦', clock: '⏰', sink: '🚰', bed: '🛏️', tent: '⛺', lamp: '💡', sand: '🏖️', lunch: '🍱', ham: '🍖', grass: '🌿',
  barn: '🛖', farm: '🚜', pet: '🐾', pets: '🐾', tank: '🐠', hill: '⛰️', mat: '🟫', star: '⭐', stars: '✨', night: '🌙',
  rainbow: '🌈', sky: '🌤️', leaf: '🍃', tower: '🗼', blocks: '🧱', coins: '🪙', coin: '🪙', list: '📝', doctor: '🧑‍⚕️',
  soap: '🧼', garden: '🌷', tummy: '🤢', snow: '❄️', city: '🏙️', zoo: '🦓', map: '🗺️', light: '🚦', birthday: '🎂',
  water: '💧', flowers: '🌸', leaves: '🍂', hug: '🤗', hugs: '🤗', thunderstorm: '⛈️', boom: '💥', yawn: '🥱', paint: '🎨',
  treat: '🍭', book: '📖', crown: '👑', lost: '❓', bag: '🎒', tail: '🐾', carrot: '🥕', carrots: '🥕', drum: '🥁',
  breakfast: '🥞', dressed: '👕', homework: '📚', dinner: '🍽️', bath: '🛁', desk: '📝', home: '🏠', door: '🚪', line: '🧍‍♂️',
  coat: '🧥', wind: '🌬️', duck: '🦆', joan: '👧', lily: '👧', kim: '👧', max: '🐈‍⬛', jay: '👦', may: '👧', ted: '🐜', seth: '🧑', sam: '🐱', pip: '🐶'
});
const STOP = new Set(['tall', 'kind', 'quiet', 'brave', 'funny', 'change', 'win', 'team', 'name', 'see', 'help', 'play', 'share', 'up', 'can']);
function scene(text) {
  const t = (text.toLowerCase().match(/[a-z]+/g) || []);
  const out = [];
  const add = e => { if (e && !out.includes(e) && out.length < 4) out.push(e); };
  for (let i = 0; i < t.length; i++) {
    const two = t[i] + ' ' + (t[i + 1] || '');
    if (EMO[two]) { add(EMO[two]); i++; continue; }
    const w = t[i]; if (STOP.has(w)) continue;
    add(EMO[w] || EMO[w.replace(/es$/, '')] || EMO[w.replace(/s$/, '')]);
  }
  return out.join(' ') || '📖';
}

/* ---------------- Hình của một từ ---------------- */
function pic(it, cls = '') {
  if (it.t === 'c') return `<span class="swatch ${cls}" style="background:${it.p}"></span>`;
  if (it.t === 'n') {
    const n = +it.p;
    return `<span class="num">${n}${n <= 10 ? '<span class="dots">' + '<i></i>'.repeat(n) + '</span>' : ''}</span>`;
  }
  if (it.t === 's') {
    const sh = { circle: '<circle cx="50" cy="50" r="40"/>', square: '<rect x="12" y="12" width="76" height="76" rx="4"/>', triangle: '<polygon points="50,10 92,88 8,88"/>' }[it.p];
    return `<svg viewBox="0 0 100 100" width="1em" height="1em" fill="#7b6cf6" stroke="#3b2a9e" stroke-width="5">${sh}</svg>`;
  }
  return it.p || '';
}

/* ---------------- Khung màn hình + điều hướng ---------------- */
const app = $('#app'), bar = $('#bar');
let H = {};
let STACK = [];
app.addEventListener('click', e => {
  const t = e.target.closest('[data-on]'); if (!t || t.disabled) return;
  const f = H[t.dataset.on]; if (f) f(t.dataset.arg, t, e);
});
bar.addEventListener('click', e => {
  const t = e.target.closest('[data-nav]'); if (!t) return;
  const n = t.dataset.nav;
  if (n === 'back') back(); else if (n === 'home') { STACK = []; go(me() ? Levels : Profiles); }
  else if (n === 'book') go(Rewards, 'box'); else if (n === 'parent') go(ParentGate);
});
function go(fn, ...args) { stopSpeak(); STACK.push({ fn, args }); fn(...args); window.scrollTo(0, 0); }
function back() { stopSpeak(); if (STACK.length > 1) STACK.pop(); const s = STACK[STACK.length - 1]; if (s) s.fn(...s.args); else Profiles(); window.scrollTo(0, 0); }
/* ghi lại vị trí đang làm vào STACK, để mở ⚙️ rồi quay lại thì làm tiếp chứ không về câu 1 */
function keep(fn, ...args) { const t = STACK[STACK.length - 1]; if (t && t.fn === fn) t.args = args; }
/* chưa xem/nghe đủ lâu thì chưa cho qua (chống bấm lướt lấy sao) */
function dwell(ms, msg) { const t0 = Date.now(); return () => { if (Date.now() - t0 >= ms) return true; toast(msg); return false; }; }
function redo() { const s = STACK[STACK.length - 1]; stopSpeak(); s.fn(...s.args); }
function show(title, html, handlers = {}, opt = {}) {
  H = handlers;
  const p = me();
  bar.classList.toggle('sub', STACK.length > 1);
  document.body.classList.toggle('teen', isTeen());
  bar.innerHTML =
    (STACK.length > 1 ? `<button class="ibtn" data-nav="back" aria-label="Quay lại">◀</button>` : '') +
    `<h1>${esc(title)}</h1>` +
    (p && !opt.noProfile ? `<button class="ibtn me" data-nav="home" aria-label="Về trang chính">${p.avatar}<span class="nm">${esc(p.name)}</span></button>
      <button class="ibtn stars" data-nav="book" aria-label="Quà của con: sao, xu, sticker">⭐ ${totalStars(p)} · 🪙 ${rw(p).coins}</button>` : '') +
    `<button class="ibtn" data-nav="parent" aria-label="Góc phụ huynh">⚙️</button>`;
  app.innerHTML = html;
  renderTabs();
}

/* ================= HỒ SƠ ================= */
function Profiles() {
  if (!S.profiles.length) return NewProfile();
  show('English Kids', `
    <p class="lead">Ai học hôm nay?</p>
    <div class="who">
      ${S.profiles.map(p => `<div class="wcard"><button class="tile" data-on="pick" data-arg="${p.id}"><span class="ico">${p.avatar}</span><b>${esc(p.name)}</b><small>${lvl(p.level).name} · ⭐ ${totalStars(p)}</small></button><button class="wedit" data-on="edit" data-arg="${p.id}" aria-label="Sửa tên và hình của ${esc(p.name)}">✏️ Sửa tên, hình</button></div>`).join('')}
      <button class="tile wadd" data-on="add"><span class="ico">➕</span><b>Thêm bạn học</b></button>
    </div>`, {
    pick: id => { S.current = id; save(); STACK = []; go(Levels); },
    add: () => go(NewProfile),
    edit: id => go(ProfileForm, id)
  }, { noProfile: true });
}
function NewProfile() { ProfileForm(); }
/* Thêm bạn học mới (không có id) hoặc sửa tên và hình con vật của bạn đã có (có id) */
function ProfileForm(id) {
  const old = id ? S.profiles.find(p => p.id === id) : null;
  if (id && !old) return back();
  let av = old ? old.avatar : AVATARS[0], lv = old ? old.level : 'L1';
  show(old ? 'Sửa bạn học' : 'Thêm bạn học', `
    <div class="form pform">
      <div class="pfprev"><span id="pfav">${av}</span><b id="pfnm">${old ? esc(old.name) : 'Tên của con'}</b></div>
      <label for="nm">Tên của con</label>
      <input id="nm" type="text" maxlength="20" placeholder="Ví dụ: Bin" autocomplete="off" value="${old ? esc(old.name) : ''}">
      <label>Chọn con vật</label>
      <div class="pick avs" id="avs">${AVATARS.map(a => `<button class="${a === av ? 'sel' : ''}" data-on="av" data-arg="${a}" aria-label="${a}">${a}</button>`).join('')}</div>
      ${old ? '' : `<label>Con đang học Level nào?</label>
      <div class="pick lv" id="lvs">${LEVELS.map((l, i) => `<button class="${i ? '' : 'sel'}" data-on="lv" data-arg="${l.id}">${l.icon} <b>${l.name}</b><br><small>${l.age} tuổi · ${l.vi}</small></button>`).join('')}</div>`}
      <div class="ctrl" style="justify-content:flex-start"><button class="btn" data-on="ok">${old ? '✔ Lưu thay đổi' : 'Bắt đầu học'}</button>${old ? '<button class="btn ghost" data-on="cancel">Hủy</button>' : ''}</div>
    </div>`, {
    av: (a, el) => { av = a; $('#avs .sel') && $('#avs .sel').classList.remove('sel'); el.classList.add('sel'); $('#pfav').textContent = a; },
    lv: (l, el) => { lv = l; $('#lvs .sel').classList.remove('sel'); el.classList.add('sel'); },
    cancel: () => back(),
    ok: () => {
      const name = $('#nm').value.trim();
      if (!name) { $('#nm').focus(); toast('Nhập tên của con trước nhé'); return; }
      if (old) { old.name = name; old.avatar = av; save(); toast('Đã lưu thay đổi'); return back(); }
      const p = { id: 'p' + Date.now(), name, avatar: av, level: lv, stars: {}, stickers: [], last: Date.now() };
      S.profiles.push(p); S.current = p.id; save(); STACK = []; go(Levels);
    }
  }, { noProfile: true });
  $('#nm').addEventListener('input', () => { $('#pfnm').textContent = $('#nm').value.trim() || 'Tên của con'; });
  if (!old) setTimeout(() => $('#nm') && $('#nm').focus(), 50);
}
/* ================= LEVEL ================= */
function levelStars(L, p = me()) { return Object.entries(p.stars).filter(([k]) => k.startsWith(L + '|')).reduce((a, [, v]) => a + v, 0); }
/* Trang chính: hiện thẳng Level của con. Các Level khác nằm ở trang riêng (OtherLevels). */
function Levels() {
  const p = me(); if (!p) return Profiles();
  LevelPage(p.level, true);
}
function OtherLevels() {
  const p = me(); if (!p) return Profiles();
  const mine = lvl(p.level);
  show('Các Level khác', `
    <button class="backmine" data-on="mine"><span>${mine.icon}</span><span><b>🏠 Về Level của con</b><small>${mine.id} · ${mine.name}</small></span></button>
    <p class="lead">Đây là các Level <b>không phải</b> Level của con. Bố mẹ muốn đổi Level cho con thì vào ⚙️ Góc phụ huynh.</p>
    <div class="grid">
      ${LEVELS.filter(l => l.id !== p.level).map(l => `<button class="tile cover" style="--c:${l.color}" data-on="open" data-arg="${l.id}">
        <span class="ico">${l.icon}</span>
        <span class="label"><b>${l.id} · ${l.name}</b><small>${l.age} tuổi · ${l.vi} · ⭐ ${levelStars(l.id)}</small></span>
      </button>`).join('')}
    </div>`, { open: L => go(LevelPage, L), mine: () => { STACK = []; go(Levels); } });
}

function LevelPage(L, home = false) {
  const l = lvl(L);
  const P = me(); P.last = Date.now(); save();
  const mine = L === P.level, ml = lvl(P.level);
  let html = mine ? `<div class="hero" style="--c:${l.color}">
      <span class="heroico">${l.icon}</span>
      <span class="herotext"><small>Level của con</small><b>${l.id} · ${l.name}</b><span>${l.age} tuổi · ${l.vi} · ⭐ ${levelStars(L)}</span></span>
    </div>`
    : `<div class="otherwarn"><b>👀 Đây không phải Level của con</b><span>${l.icon} ${l.id} · ${l.name} · dành cho bé ${l.age} tuổi</span>
      <button class="btn sun" data-on="mine">🏠 Về Level của con (${ml.id})</button></div>`;
  const h = { mine: () => { STACK = []; go(Levels); } };
  if (home) {
    html += pathCard(L) + reviewCard(L);
    h.step = () => runStep(L); h.review = () => startReview(L);
    if (l.kind === 'teen') { html += srsCard(L); h.srs = () => go(SrsReview, L); }
    /* 4.2: bài học lên trước; Học qua tranh và Phòng trò chơi nằm dưới phần bài học (xem cuối hàm) */
    html += `<div class="grid wide homerow">${missionCard(P)}</div>` + (l.kind === 'teen' || L === 'L8' ? examTiles(L, h) : '') + (l.kind === 'teen' ? '<h2 class="sec">📚 Các Unit</h2>' : '<h2 class="sec">📚 Bài học của con</h2>');
    h.body = () => go(BodyHome);
    h.scenes = () => go(SceneHome);
    h.rewards = () => go(Rewards, 'box');
    h.others = () => go(OtherLevels);
  }
  const hard = micShown() && !micGate() ? hardWords(P) : [];
  if (hard.length >= 3) {
    html += `<div class="grid"><button class="tile mictile" data-on="hard"><span class="ico">🎤</span><b>Từ con cần luyện lại</b><small>${hard.slice(0, 4).map(esc).join(' · ')}${hard.length > 4 ? '…' : ''}</small></button></div>`;
    h.hard = () => go(SpeakGame, hard.map(w => ({ w, p: EMO[w] || '' })), `${L}|hard|say`, { model: 'auto', max: 8, title: 'Luyện lại' });
  }
  if (l.kind === 'words' || l.kind === 'vocab' || l.kind === 'teen') {
    html += `<div class="grid wide">${unitsOf(L).map(u => {
      const steps = unitSteps(L, u.n), done = steps.filter(k => k in P.stars).length;
      const pv = u.items.slice(0, 3).map(i => i.t === 'e' || !i.t ? i.p : (i.t === 'c' ? '🎨' : i.t === 'n' ? '🔢' : '🔷')).join(' ');
      return `<button class="tile" data-on="unit" data-arg="${u.n}"><span class="ico">${pv || '📘'}</span><b>${(P.certs || {})[`${L}|${u.n}`] ? '🏅 ' : ''}Unit ${u.n}: ${esc(u.name)}</b><small>${u.items.length} từ · ${done === steps.length ? '✅ đã xong' : `xong ${done}/${steps.length} bài`}</small><span class="prog-bar"><i style="width:${done / steps.length * 100}%"></i></span></button>`;
    }).join('')}</div>`;
    h.unit = n => go(UnitPage, L, +n);
  }
  if (L === 'L1' || L === 'L2' || L === 'L3') html += abcSection(L, h);
  if (L === 'L3' || l.kind === 'phonics') {
    html += `<h2 class="sec">Âm và chữ cái</h2><div class="grid">
      <button class="tile" data-on="cards"><span class="ico">🔤</span><b>Thẻ âm</b><small>${PHON[L].split(',').length} thẻ · bấm để nghe</small></button>
      <button class="tile" data-on="sgame">${starStr(best(`${L}|snd|game`))}<span class="ico">👂</span><b>Nghe – chọn âm</b><small>8 câu</small></button>
    </div>`;
    h.cards = () => go(SoundCards, L); h.sgame = () => go(SoundGame, L);
  }
  if (l.kind === 'phonics') {
    const sets = WORDS.filter(w => w[0] === L);
    html += `<h2 class="sec">Ghép âm – đọc từ (theo tuần)</h2><div class="grid">${sets.map((s, i) => {
      const ms = micShown() ? ['blend', 'pick', 'build', 'speak'] : ['blend', 'pick', 'build'];
      const st = ms.reduce((a, m) => a + best(`${L}|w${s[1]}|${m}`), 0);
      return `<button class="tile" data-on="set" data-arg="${i}"><span class="st"><i>★</i>${st}/${ms.length * 3}</span><span class="ico gph" style="font-size:34px;min-height:0">${esc(s[2])}</span><small>Tuần ${s[1]} · ${s[3].split(',').length} từ</small></button>`;
    }).join('')}</div>
    <h2 class="sec">Từ thường gặp</h2><div class="grid">${chunk(HFW[L].split(','), 10).map((c, i) =>
      `<button class="tile" data-on="hfw" data-arg="${i}">${starStr(best(`${L}|hfw${i}|pick`))}<span class="ico" style="font-family:var(--kid);font-size:24px;color:var(--ink)">${c.slice(0, 3).join(' ')}…</span><b>Nhóm ${i + 1}</b><small>${c.length} từ</small></button>`).join('')}</div>
    <h2 class="sec">Truyện tập đọc</h2><div class="grid wide">${DECODABLE.filter(d => d.level === L).map(d =>
      `<button class="tile" data-on="dec" data-arg="${DECODABLE.indexOf(d)}">${starStr(best(`${L}|dec|${DECODABLE.indexOf(d)}`))}<span class="ico">${scene(d.pages[0]).split(' ')[0]}</span><b>${esc(d.title)}</b><small>Tuần ${d.week} · âm: ${esc(d.sounds)}</small></button>`).join('')}</div>`;
    h.set = i => go(WordSet, L, +i);
    h.hfw = i => go(HfwPage, L, +i);
    h.dec = i => go(StoryRead, DECODABLE[+i], `${L}|dec|${i}`, true);
  }
  const sentOk = sentencePool(L).length >= 6, fillOk = fillPool(L).length >= 6;
  if (sentOk || fillOk) {
    html += `<h2 class="sec">Luyện nghe câu</h2><div class="grid">
      ${fillOk ? `<button class="tile" data-on="fill">${starStr(best(`${L}|fill|listen`))}<span class="ico">🎧</span><b>Nghe và điền</b><small>Nghe câu, điền từ còn thiếu</small></button>` : ''}
      ${sentOk ? `<button class="tile" data-on="sent">${starStr(best(`${L}|sent|build`))}<span class="ico">🧱</span><b>Xếp câu</b><small>Nghe câu, xếp các từ cho đúng thứ tự</small></button>` : ''}
    </div>`;
    h.fill = () => go(FillGame, L);
    h.sent = () => go(SentGame, L);
  }
  if (home && l.kind !== 'teen') html += `
      <h2 class="sec">🖼️ Học qua tranh</h2>
      <div class="grid wide"><button class="tile bodytile" data-on="body"><span class="ico">🧒</span><b>Cơ thể của bé</b><small>Tóc, mắt, mũi, tay, chân… chạm vào tranh để nghe</small></button>
        <button class="tile bodytile" data-on="scenes"><span class="ico">🖼️</span><b>Tranh khám phá</b><small>Phòng ngủ, nhà bếp, nông trại, sở thú… chạm đồ vật để nghe, rồi tìm trong tranh</small></button></div>`;
  if (home && isGameL(L)) html += roomCard(L, h);
  if (home) html += `<button class="otherbtn" data-on="others"><span>🗂️</span><span><b>Các Level khác</b><small>Bấm vào đây nếu muốn xem Level khác</small></span><i>›</i></button>`;
  show(home ? '🏠' : `${L} · ${l.name}`, html, h);
}
const chunk = (a, n) => a.reduce((r, x, i) => (i % n ? r[r.length - 1].push(x) : r.push([x]), r), []);

/* ================= UNIT ================= */
function UnitPage(L, n) {
  const l = lvl(L), u = unitsOf(L)[n - 1];
  const k = m => `${L}|u${n}|${m}`;
  const acts = l.kind === 'words' ? [
    ['learn', '📖', 'Học từ', 'Xem tranh, nghe và nói theo'],
    ['listen', '👂', 'Nghe và chọn', 'Nghe từ, chạm đúng hình'],
    ['memory', '🃏', 'Lật hình', L === 'L1' ? 'Tìm 2 hình giống nhau' : 'Ghép hình với chữ'],
    ['chant', '🎵', 'Chant', 'Nghe và nói theo nhịp']
  ] : [
    ['learn', '📖', 'Học từ', 'Từ, nghĩa và cách đọc'],
    ['quiz', '❓', 'Đố nghĩa', 'Chọn nghĩa đúng'],
    ['spell', '✍️', 'Chính tả', 'Nghe và xếp chữ cái']
  ];
  if (l.kind === 'teen') return TeenUnit(L, n);
  const story = l.kind === 'words' ? BIGBOOK.find(b => b.level === L && b.unit === n) : null;
  const read = l.kind === 'vocab' ? READING.find(b => b.level === L && b.unit === n) : null;
  if (micShown()) acts.push(['speak', '🎤', 'Luyện phát âm', l.kind === 'words' ? 'Nghe mẫu, nói theo, máy chấm' : 'Đọc từ, máy chấm phát âm']);
  if (story) acts.push(['story', '📚', story.title, 'Truyện tranh của Unit']);
  if (read) acts.push(['read', '📰', read.title, 'Bài đọc và câu hỏi']);
  acts.push(...unitGameActs(L, n));
  acts.push(['test', '🏅', 'Kiểm tra cuối Unit', 'Đúng từ 80% là được giấy khen']);
  show(`Unit ${n}: ${u.name}`, `
    <p class="lead">${u.items.map(i => esc(i.w)).join(' · ')}</p>
    <div class="grid">${acts.map(([m, ico, t, d]) => `<button class="tile" data-on="go" data-arg="${m}">${starStr(best(k(m)))}<span class="ico">${ico}</span><b>${esc(t)}</b><small>${d}</small></button>`).join('')}</div>`, {
    go: m => {
      const its = u.items;
      if (m.startsWith('g_')) return startGame(L, m.slice(2), n);
      if (isGameId(m)) return playGame(L, m, n);
      if (m === 'learn') go(Learn, its, k(m), l.kind === 'vocab');
      if (m === 'listen') go(PickGame, { key: k(m), rounds: buildPicRounds(its, L === 'L1' ? 3 : 4) });
      if (m === 'memory') go(Memory, its, k(m), L === 'L1');
      if (m === 'chant') go(Chant, CHANTS[L][n - 1], k(m), u.name);
      if (m === 'quiz') go(PickGame, { key: k(m), rounds: buildMeanRounds(its) });
      if (m === 'spell') go(Spell, its, k(m));
      if (m === 'speak') go(SpeakGame, its.map(it => ({ w: it.w, p: l.kind === 'words' ? pic(it) : it.p, m: it.m })), k(m), { model: l.kind === 'words' ? 'auto' : 'hint' });
      if (m === 'story') go(StoryRead, story, k(m), false);
      if (m === 'read') go(Reading, read, k(m));
      if (m === 'test') go(PickGame, testCfg(L, n));
    }
  });
}

/* ================= LỘ TRÌNH "HỌC TIẾP" ================= */
function unitSteps(L, n) {
  if (lvl(L).kind === 'teen') return ['words', 'grammar', 'read', 'listen', 'write'].map(m => `${L}|u${n}|${m}`);
  const words = lvl(L).kind === 'words';
  const ms = words ? ['learn', 'listen', 'memory', 'chant'] : ['learn', 'quiz', 'spell'];
  if (words && BIGBOOK.some(b => b.level === L && b.unit === n)) ms.push('story');
  if (!words && READING.some(b => b.level === L && b.unit === n)) ms.push('read');
  return ms.map(m => `${L}|u${n}|${m}`);
}
/* Danh sách bài theo thứ tự nên học của một Level (không tính phần micro vì có máy không dùng được) */
function pathOf(L) {
  const l = lvl(L), out = [];
  if (l.kind === 'words' || l.kind === 'vocab' || l.kind === 'teen') {
    const names = { words: ['📖', 'Từ vựng'], grammar: ['🧩', 'Ngữ pháp'], write: ['✍️', 'Viết'], learn: ['📖', 'Học từ'], listen: l.kind === 'teen' ? ['🎧', 'Nghe hội thoại'] : ['👂', 'Nghe và chọn'], memory: ['🃏', 'Lật hình'], chant: ['🎵', 'Chant'], story: ['📚', 'Đọc truyện'], quiz: ['❓', 'Đố nghĩa'], spell: ['✍️', 'Chính tả'], read: l.kind === 'teen' ? ['📰', 'Đọc hiểu'] : ['📰', 'Bài đọc'] };
    unitsOf(L).forEach(u => unitSteps(L, u.n).forEach(key => {
      const m = key.split('|')[2];
      out.push({ key, icon: names[m][0], title: names[m][1], sub: `Unit ${u.n}: ${u.name}`, open: () => { go(UnitPage, L, u.n); H.go(m); } });
    }));
  } else if (l.kind === 'phonics') {
    const names = { blend: ['👆', 'Chạm âm – đọc từ'], pick: ['👂', 'Nghe – chọn từ'], build: ['🧩', 'Xếp từ'] };
    const decs = DECODABLE.filter(d => d.level === L), used = new Set();
    const addDec = d => { const i = DECODABLE.indexOf(d); used.add(d); out.push({ key: `${L}|dec|${i}`, icon: '📖', title: 'Truyện tập đọc', sub: d.title, open: () => go(StoryRead, d, `${L}|dec|${i}`, true) }); };
    WORDS.filter(w => w[0] === L).forEach((s, si) => {
      Object.keys(names).forEach(m => out.push({ key: `${L}|w${s[1]}|${m}`, icon: names[m][0], title: names[m][1], sub: `Tuần ${s[1]}: ${s[2]}`, open: () => { go(WordSet, L, si); H[m](); } }));
      decs.filter(d => !used.has(d) && +d.week === +s[1]).forEach(addDec);
    });
    decs.filter(d => !used.has(d)).forEach(addDec);
  }
  return out;
}
function nextStep(L) { const p = me(); return pathOf(L).find(s => !(s.key in p.stars)) || null; }
function runStep(L) {
  const s = nextStep(L);
  STACK = []; go(Levels);
  if (s) s.open();
}
function pathCard(L) {
  const all = pathOf(L); if (!all.length) return '';
  const p = me(), done = all.filter(s => s.key in p.stars).length, s = nextStep(L);
  const bar = `<span class="prog-bar"><i style="width:${done / all.length * 100}%"></i></span>`;
  if (!s) return `<div class="nextcard done"><span class="nico">🏆</span><span class="ntext"><b>Con học xong hết Level này rồi!</b><em>Con chơi lại bài nào con thích nhé</em>${bar}</span></div>`;
  return `<button class="nextcard" data-on="step"><span class="nico">${s.icon}</span><span class="ntext"><small>${done ? 'Học tiếp' : 'Bắt đầu học'}</small><b>${esc(s.title)}</b><em>${esc(s.sub)}</em>${bar}<small>Đã xong ${done}/${all.length} bài</small></span><span class="ngo">▶</span></button>`;
}

/* ================= ÔN TỪ HAY SAI ================= */
function noteWord(L, w, good) {
  const p = me(); if (!p) return;
  p.weak = p.weak || {}; const m = p.weak[L] = p.weak[L] || {};
  p.wk = p.wk || {}; const t = p.wk[dkey()] = p.wk[dkey()] || [0, 0]; if (good) t[0]++; t[1]++;
  if (!good) m[w] = 2;                                  // sai: cần đúng ngay 2 lần nữa mới coi là thuộc
  else if (m[w] && --m[w] <= 0) delete m[w];
  save();
}
function levelPool(L) {
  if (lvl(L).kind !== 'phonics') return unitsOf(L).flatMap(u => u.items);
  const ws = [...WORDS.filter(w => w[0] === L).flatMap(w => w[3].split(',')).map(plain), ...HFW[L].split(',')];
  return [...new Set(ws)].map(w => ({ w }));
}
function weakItems(L) {
  const m = ((me().weak || {})[L]) || {}, seen = new Set();
  return levelPool(L).filter(it => m[it.w] && !seen.has(it.w) && seen.add(it.w));
}
function reviewCard(L) {
  const ws = weakItems(L); if (ws.length < 3) return '';
  return `<button class="nextcard review" data-on="review"><span class="nico">🔁</span><span class="ntext"><b>Ôn lại từ con hay quên</b><em>${ws.length} từ · chơi 2 phút</em></span><span class="ngo">▶</span></button>`;
}
function startReview(L) {
  const kind = lvl(L).kind, pool = levelPool(L), k = L === 'L1' ? 3 : 4;
  const rounds = pickN(weakItems(L), 8).map(ans => {
    const look = x => kind === 'words' ? pic(x) : kind === 'vocab' || kind === 'teen' ? x.m : x.w;
    const seen = new Set([ans.w]), looks = new Set([look(ans)]);
    const others = shuffle(pool).filter(x => !seen.has(x.w) && !looks.has(look(x)) && seen.add(x.w) && looks.add(look(x))).slice(0, k - 1);
    const opts = shuffle([ans, ...others]);
    if (kind === 'words') return { w: ans.w, say: ans.w, opts: opts.map(o => ({ html: pic(o), ok: o === ans })) };
    if (kind === 'vocab' || kind === 'teen') return { w: ans.w, say: ans.w, prompt: `<span class="oly word sm" style="padding:0 18px">${esc(ans.w)}</span>`, opts: opts.map(o => ({ html: esc(o.m), ok: o === ans, cls: 'txt vi' })) };
    return { w: ans.w, say: ans.w, opts: opts.map(o => ({ html: esc(o.w), ok: o === ans, cls: 'txt' })) };
  });
  if (rounds.length) go(PickGame, { key: `${L}|review|pick`, rounds });
}

/* ================= KIỂM TRA CUỐI UNIT ================= */
function testCfg(L, n) {
  const u = unitsOf(L)[n - 1], its = u.items, words = lvl(L).kind === 'words';
  const rounds = pickN(its, Math.min(10, its.length)).map((ans, i) => {
    const seen = new Set([ans.w]), mean = new Set([ans.m]);
    const others = shuffle(its).filter(x => !seen.has(x.w) && (words || !mean.has(x.m)) && seen.add(x.w) && mean.add(x.m)).slice(0, L === 'L1' ? 2 : 3);
    const opts = shuffle([ans, ...others]);
    if (words) return { w: ans.w, say: ans.w, opts: opts.map(o => ({ html: pic(o), ok: o === ans })) };
    return i % 2 === 0
      ? { w: ans.w, say: ans.w, prompt: `<span class="oly word sm" style="padding:0 18px">${esc(ans.w)}</span>`, opts: opts.map(o => ({ html: esc(o.m), ok: o === ans, cls: 'txt vi' })) }
      : { w: ans.w, say: '', after: ans.w, prompt: `<span style="font-size:26px">${ans.p || ''} ${esc(ans.m)}</span>`, opts: opts.map(o => ({ html: esc(o.w), ok: o === ans, cls: 'txt' })) };
  });
  return { key: `${L}|u${n}|test`, rounds, test: { L, n }, bad: 0 };
}
function testDone({ L, n }, total, bad) {
  const p = me(), u = unitsOf(L)[n - 1], right = total - bad, need = Math.ceil(total * 0.8);
  const pass = right >= need, stars = !pass ? 1 : bad ? 2 : 3;
  if (pass) {
    p.certs = p.certs || {};
    p.certs[`${L}|${n}`] = new Date().toLocaleDateString('vi-VN'); save(); sfx('win');
  }
  show(pass ? 'Giấy khen' : 'Gần được rồi', pass ? `
    <div class="stage">
      <div class="cert">
        <span class="certico">🏅</span>
        <small>GIẤY KHEN</small>
        <b>${p.avatar} ${esc(p.name)}</b>
        <p>đã học giỏi<br><strong>Unit ${n}: ${esc(u.name)}</strong></p>
        <p>Đúng ${right}/${total} câu · ${p.certs[`${L}|${n}`]}</p>
      </div>
      <p class="cap">Con đưa cho bố mẹ xem nào!</p>
      <div class="ctrl"><button class="btn" data-on="ok">Nhận sao ▶</button></div>
    </div>` : `
    <div class="stage">
      <div class="cert try">
        <span class="certico">💪</span>
        <b>Con đúng ngay ${right}/${total} câu</b>
        <p>Đúng ${need} câu là được giấy khen.<br>Con ôn thêm rồi thi lại nhé!</p>
      </div>
      <div class="ctrl"><button class="btn" data-on="ok">Tiếp tục ▶</button></div>
    </div>`, { ok: () => finish(`${L}|u${n}|test`, stars, [PickGame, testCfg(L, n)], true) });
}

/* ================= XẾP TỪ THÀNH CÂU (L4–L8) ================= */
function sentencePool(L) {
  if (!['L4', 'L5', 'L6', 'L7', 'L8'].includes(L)) return [];
  const texts = [...DECODABLE.filter(d => d.level === L).flatMap(d => d.pages.map(p => p.text || p)), ...READING.filter(r => r.level === L).flatMap(r => r.paras)];
  const all = texts.flatMap(t => (t.match(/[^.!?]+[.!?]+/g) || []).map(s => s.trim()));
  return [...new Set(all)].filter(s => { const k = s.split(/\s+/).length; return k >= 3 && k <= (L === 'L4' ? 6 : 9) && !/["“”:;()\d]/.test(s); });
}
function SentGame(L, st) {
  st = st || { list: pickN(sentencePool(L), 6), i: 0, miss: 0 };
  keep(SentGame, L, st);
  const list = st.list, key = `${L}|sent|build`;
  const round = () => {
    if (st.i >= list.length) return finish(key, scoreBy(st.miss, list.length * 2), [SentGame2, L]);
    const s = list[st.i], want = s.split(/\s+/);
    let tiles = shuffle(want);
    for (let t = 0; t < 8 && tiles.join(' ') === s; t++) tiles = shuffle(want);
    let pos = 0, wrong = 0;
    show(`Xếp câu ${st.i + 1}/${list.length}`, `
      <div class="stage">
        <div class="prompt"><button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>Nghe và chạm từng từ theo thứ tự</div>
        <div class="sent">${want.map((_, j) => `<span class="sslot" id="s${j}"></span>`).join('')}</div>
        <div class="tiles">${tiles.map((w, j) => `<button class="tilebtn wordtile" data-on="t" data-arg="${j}">${esc(w)}</button>`).join('')}</div>
      </div>`, {
      say: () => speak(s, null, 0.85),
      t: async (j, el) => {
        if (pos >= want.length || el.classList.contains('used')) return;
        const btns = [...app.querySelectorAll('.wordtile')];
        btns.forEach(b => b.classList.remove('hint'));
        if (tiles[+j] === want[pos]) {
          $('#s' + pos).textContent = want[pos]; $('#s' + pos).classList.add('full'); el.classList.add('used'); pos++; wrong = 0;
          if (pos === want.length) {
            st.i++;
            sfx('ok'); const H0 = H; await sayGame('gOk', s); if (H !== H0) return; await wait(500); if (H !== H0) return;
            round();
          }
        } else {
          st.miss++; wrong++; sfx('no'); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); tileNo();
          if (wrong >= 2) { const b = btns.find((b, x) => tiles[x] === want[pos] && !b.classList.contains('used')); if (b) b.classList.add('hint'); }
        }
      }
    });
    setTimeout(() => speak(s, null, 0.85), 250);
  };
  round();
}
function SentGame2(L) { SentGame(L); }

/* ================= BÁO CÁO TUẦN ================= */
function weekReport(p) {
  const d = new Date(), days = [];
  d.setDate(d.getDate() - 6);
  for (let j = 0; j < 7; j++) { const k = dkey(d); days.push({ n: (p.days || {})[k] || 0, t: (p.wk || {})[k] || [0, 0], lab: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] }); d.setDate(d.getDate() + 1); }
  const active = days.filter(x => x.n).length, acts = days.reduce((a, x) => a + x.n, 0);
  const ok = days.reduce((a, x) => a + x.t[0], 0), all = days.reduce((a, x) => a + x.t[1], 0);
  const certs = Object.keys(p.certs || {}).length;
  const tip = !active ? 'Tuần này con chưa học. Bố mẹ rủ con học 10 phút hôm nay nhé.'
    : active < 4 ? 'Học ít mà đều sẽ nhớ lâu hơn. Thử đặt mục tiêu 4–5 ngày mỗi tuần.'
    : all >= 10 && ok / all < 0.6 ? 'Con học đều nhưng còn sai nhiều. Cho con chơi mục 🔁 Ôn lại trước khi học bài mới.'
    : 'Con đang học rất đều. Bố mẹ nhớ khen con nhé!';
  return `<div class="week"><b>${p.avatar} ${esc(p.name)}</b>
    <div class="wdays">${days.map(x => `<span class="${x.n ? 'on' : ''}"><i>${x.n || ''}</i>${x.lab}</span>`).join('')}</div>
    <div class="wstats"><span><b>${active}/7</b>ngày có học</span><span><b>${acts}</b>bài đã làm</span><span><b>${all ? Math.round(ok / all * 100) + '%' : '—'}</b>trả lời đúng ngay</span><span><b>${certs}</b>giấy khen</span></div>
    <p>${tip}</p></div>`;
}

/* ================= KẾT QUẢ ================= */
/* chọn sai chữ cái liên tục: chỉ nhắc bằng lời nếu lần nhắc trước đã cách 2,5 giây (tránh nói dồn) */
function tileNo() { if (Date.now() - GAME_FB_AT > 2500) sayGame('gTile'); }
function finish(key, stars, again, quiet, more) {
  const p = rw(me()); const before = totalStars(p), isNew = !(key in p.stars);
  if (stars > (p.stars[key] || 0)) p.stars[key] = stars;
  const after = totalStars(p);
  const R = earnRewards(p, key, stars, isNew);
  addPoints(p, key, stars);
  p.last = Date.now(); save(); sfx('win');
  const msg = ['Cố lên nào!', 'Giỏi lắm!', 'Rất giỏi!', 'Xuất sắc!'][stars];
  if (!quiet) {
    const m = fbMode();
    if (m === 'vi') talk([{ t: ['Con cố gắng thêm nhé!', 'Giỏi lắm!', 'Con giỏi quá!', 'Xuất sắc! Con giỏi quá!'][stars], vi: true }]);
    else speak(['Good try!', 'Good job!', 'Great job!', 'Excellent!'][stars]);
  }
  const L0 = key.split('|')[0];
  const nx = L0 === p.level && pathOf(L0).some(s => s.key === key) ? nextStep(L0) : null;
  const render = () => show('Hoàn thành', `
    <div class="win">
      <div class="big-stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? 'on' : ''}">★</span>`).join('')}</div>
      <h2>${msg}</h2>
      <p class="lead">${after > before ? `+${after - before} ⭐ · ` : ''}Tổng cộng ${after} ⭐${R.free.length ? '' : ` · còn ${5 - after % 5} ⭐ nữa được tặng sticker`}</p>
      ${rewardWinHtml(R, p)}
      <div class="ctrl"><button class="btn ghost" data-on="again">↻ Chơi lại</button>${p.coins >= BOX_COST ? '<button class="btn sun" data-on="gift">🎁 Mở quà</button>' : ''}<button class="btn ${nx ? 'ghost' : ''}" data-on="next">Tiếp tục</button>${more ? `<button class="btn sun" data-on="more">${esc(more.label)}</button>` : ''}${nx ? '<button class="btn" data-on="step">Bài tiếp theo ▶</button>' : ''}</div>
    </div>`, { more: () => { STACK.pop(); go(...more.go); }, again: () => { STACK.pop(); go(...again); }, next: () => back(), step: () => runStep(L0), gift: () => { STACK.pop(); go(Rewards, 'box'); } });
  const top = STACK[STACK.length - 1];
  if (top) { top.fn = render; top.args = []; }
  render();
}
const scoreBy = (miss, n) => miss <= Math.max(1, n * 0.15) ? 3 : miss <= n * 0.5 ? 2 : 1;

/* ================= HỌC TỪ ================= */
function Learn(its, key, vocab, i = 0) {
  const it = its[i], seen = dwell(1500, 'Con nghe và nói theo từ này đã nhé');
  keep(Learn, its, key, vocab, i);
  show(`Học từ ${i + 1}/${its.length}`, `
    <div class="stage">
      <div class="card">
        ${vocab ? (it.p ? `<div class="pic" data-on="say">${it.p}</div>` : '') : `<div class="pic" data-on="say">${pic(it)}</div>`}
        <div class="oly word ${it.w.length > 9 ? 'sm' : ''}" data-on="say">${esc(it.w)}</div>
        ${vocab ? `<div class="mean">${esc(it.m)}</div>` : ''}
        ${it.ex ? `<button class="fex" data-on="ex">🔊 ${esc(it.ex)}</button>` : ''}
      </div>
      <div class="ctrl">
        <button class="btn ghost big" data-on="prev" ${i ? '' : 'disabled'} aria-label="Từ trước">◀</button>
        <button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>
        ${micShown() && !micGate() ? `<button class="btn big mic" data-on="mic" aria-label="Con nói thử">🎤</button>` : ''}
        ${i < its.length - 1 ? `<button class="btn big" data-on="next" aria-label="Từ tiếp">▶</button>` : `<button class="btn" data-on="done">✔ Học xong</button>`}
      </div>
      <span class="count">${'●'.repeat(i + 1)}${'○'.repeat(its.length - i - 1)}</span>
    </div>`, {
    say: () => speak(it.w, null, 0.9),
    ex: () => speak(it.ex, null, 0.9),
    mic: (_, el) => quickSay(it.w, el, key.split('|')[0]),
    prev: () => Learn(its, key, vocab, i - 1),
    next: () => { if (seen()) Learn(its, key, vocab, i + 1); },
    done: () => { if (seen()) finish(key, 3, [Learn, its, key, vocab]); }
  });
  speak(it.w, null, 0.9);
}

/* ================= TRÒ CHƠI CHỌN (dùng chung) =================
   round = { say, prompt (html), opts:[{html, ok, cls}], after (đọc sau khi đúng) } */
function buildPicRounds(its, k) {
  return pickN(its, Math.min(8, its.length)).map(ans => ({
    w: ans.w, say: ans.w, prompt: '', after: '',
    opts: shuffle([ans, ...pickN(its.filter(x => x.w !== ans.w), k - 1)]).map(o => ({ html: pic(o), ok: o.w === ans.w }))
  }));
}
function buildMeanRounds(its) {
  const r = pickN(its, Math.min(8, its.length));
  return r.map((ans, i) => {
    const others = pickN(its.filter(x => x.w !== ans.w), 3);
    return i % 2 === 0
      ? { w: ans.w, say: ans.w, prompt: `<span class="oly word sm" style="padding:0 18px">${esc(ans.w)}</span>`, opts: shuffle([ans, ...others]).map(o => ({ html: esc(o.m), ok: o === ans, cls: 'txt vi' })) }
      : { w: ans.w, say: '', after: ans.w, prompt: `<span style="font-size:26px">${ans.p || ''} ${esc(ans.m)}</span>`, opts: shuffle([ans, ...others]).map(o => ({ html: esc(o.w), ok: o === ans, cls: 'txt' })) };
  });
}
function PickGame(cfg, i = 0, miss = 0) {
  if (!cfg.base) cfg = { ...cfg, base: cfg.rounds, rounds: cfg.rounds.slice() };
  const r = cfg.rounds[i], L0 = cfg.key.split('|')[0];
  let locked = false, wrong = r.wrong || 0;
  r.tried = r.tried || [];
  keep(PickGame, cfg, i, miss);
  const fresh = rs => shuffle(rs).map(({ wrong, tried, done, ...x }) => x);
  const advance = () => {
    if (i + 1 < cfg.rounds.length) return PickGame(cfg, i + 1, miss);
    if (cfg.test) {
      const top = STACK[STACK.length - 1], args = [cfg.test, cfg.base.length, cfg.bad];
      if (top) { top.fn = testDone; top.args = args; }
      return testDone(...args);
    }
    if (cfg.quiz) {
      if (miss > 3) { toast('Con đọc lại bài rồi trả lời lại nhé'); return back(); }
      STACK.splice(STACK.length - 2, 1);                // xong thì "Tiếp tục" về thẳng Unit
      return finish(cfg.key, miss === 0 ? 3 : miss <= 2 ? 2 : 1, cfg.quiz);
    }
    finish(cfg.key, scoreBy(miss, cfg.base.length), [PickGame, cfg.make ? cfg.make() : { key: cfg.key, skin: cfg.skin, rounds: fresh(cfg.base) }]);
  };
  if (r.done) return advance();
  show(`Câu ${i + 1}/${cfg.rounds.length}`, `
    <div class="stage ${cfg.skin ? 'sk-' + cfg.skin : ''}">
      ${cfg.test ? '<p class="retry">🏅 Bài kiểm tra · con nghĩ kỹ rồi hãy chọn nhé</p>' : ''}
      ${r.retry ? '<p class="retry">🔁 Câu này lúc nãy khó, mình thử lại nhé</p>' : ''}
      <div class="prompt">${r.say ? `<button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>` : ''}${r.prompt || (r.say ? 'Nghe và chạm vào hình đúng' : '')}</div>
      <div class="opts">${r.opts.map((o, j) => `<button class="opt ${o.cls || ''}" ${r.tried.includes(j) ? 'disabled' : ''} data-on="pick" data-arg="${j}">${o.html}</button>`).join('')}</div>
      <span class="count">${'●'.repeat(i)}${'○'.repeat(cfg.rounds.length - i)}</span>
    </div>`, {
    say: () => speak(r.say, null, 0.9),
    pick: async (j, el) => {
      if (locked) return;
      if (r.opts[+j].ok) {
        locked = true; r.done = true; el.classList.add('ok'); sfx('ok');
        if (!r.retry) {
          if (wrong && !cfg.test) cfg.rounds.push({ ...r, retry: true, wrong: 0, tried: [], done: false, opts: shuffle(r.opts) });
          if (r.w) noteWord(L0, r.w, !wrong);
        }
        const H0 = H, t0 = Date.now();
        await sayGame('gOk', null, r.after || '');
        if (H !== H0) return;                          // con đã rời trang
        await wait(Math.max(300, 800 - (Date.now() - t0)));
        if (H !== H0) return;
        advance();
      } else {
        if (cfg.test && !wrong) cfg.bad++;             // kiểm tra: tính số câu không đúng ngay
        wrong++; if (!r.retry) miss++;                 // làm lại thì không trừ sao
        r.wrong = wrong; r.tried.push(+j); keep(PickGame, cfg, i, miss);
        if (wrong >= 2 && !cfg.test) app.querySelectorAll('.opt')[r.opts.findIndex(o => o.ok)].classList.add('hint');
        sfx('no'); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no');
        el.disabled = true;                            // không chọn lại đáp án đã sai
        await wait(200);
        if (!locked) sayGame(r.say ? 'gNoListen' : 'gNo', null, r.say || '');
      }
    }
  });
  if (r.say) setTimeout(() => speak(r.say, null, 0.9), 250);
}

/* ================= LẬT HÌNH ================= */
function Memory(its, key, picPic, st) {
  const n = Math.min(picPic ? 4 : 6, its.length);
  if (!st) {
    const chosen = pickN(its, n);
    st = { moves: 0, found: 0, cards: shuffle(chosen.flatMap((it, i) => [{ i, it, face: pic(it) }, { i, it, face: picPic ? pic(it) : esc(it.w), w: !picPic }])) };
  }
  keep(Memory, its, key, picPic, st);
  const cards = st.cards, again = [Memory, its, key, picPic];
  const stars = () => st.moves <= n + 2 ? 3 : st.moves <= n * 2 ? 2 : 1;
  if (st.found === n) return finish(key, stars(), again, true);
  let open = [], busy = false;
  show('Lật hình', `
    <div class="stage">
      <p class="lead">Lật 2 thẻ giống nhau. ${picPic ? '' : 'Ghép hình với chữ.'}</p>
      <div class="mem">${cards.map((c, j) => `<button class="mcard ${c.done ? 'up done' + (c.w ? ' w' : '') : ''}" data-on="flip" data-arg="${j}" aria-label="Thẻ ${j + 1}">${c.done ? c.face : '?'}</button>`).join('')}</div>
    </div>`, {
    flip: async (j, el) => {
      const c = cards[+j];
      if (busy || c.done || open.includes(c)) return;
      el.classList.add('up'); if (c.w) el.classList.add('w'); el.innerHTML = c.face;
      c.el = el; open.push(c);
      if (open.length < 2) { speak(c.it.w); return; }
      st.moves++; busy = true;
      const [a, b] = open, H0 = H, t0 = Date.now();
      if (a.i === b.i) {
        sfx('ok'); a.done = b.done = true; st.found++;
        a.el.classList.add('done'); b.el.classList.add('done');
        await sayGame(st.found === n ? 'gWin' : 'gMatch', c.it.w);
        if (H !== H0) return;
        if (st.found === n) { await wait(400); if (H === H0) finish(key, stars(), again, true); return; }
      } else {
        sfx('no');
        await sayGame('gMiss', c.it.w);
        if (H !== H0) return;
        await wait(Math.max(0, 1100 - (Date.now() - t0)));
        [a, b].forEach(x => { x.el.classList.remove('up', 'w'); x.el.innerHTML = '?'; });
      }
      open = []; busy = false;
    }
  });
}

/* ================= CHANT ================= */
function Chant(lines, key, title, heard) {
  heard = heard || [];
  keep(Chant, lines, key, title, heard);
  const got = i => { if (!heard.includes(i)) heard.push(i); };
  show(`Chant: ${title}`, `
    <div class="stage">
      <div class="ctrl">
        <button class="btn sun" data-on="all">🔊 Nghe cả bài</button>
        <button class="btn" data-on="echo">🦜 Nói theo từng câu</button>
        ${micShown() ? '<button class="btn mic" data-on="check">🎤 Nói, máy chấm</button>' : ''}
        <button class="btn ghost" data-on="done">✔ Xong</button>
      </div>
      <div class="lines">${lines.map((t, i) => `<button class="line" data-on="one" data-arg="${i}">${esc(t)}</button>`).join('')}</div>
      <p class="cap">Chạm vào một câu để nghe riêng câu đó. Ở chế độ "Nói theo", dòng màu vàng là lượt của con.</p>
    </div>`, {
    one: i => { mark(+i, 'on'); speak(lines[+i], () => { got(+i); mark(-1); }); },
    all: () => speakSeq(lines, () => { got(lines.length - 1); mark(-1); }, i => { if (i) got(i - 1); mark(i, 'on'); }),
    echo: () => {
      const tok = speakToken + 1;
      const step = i => {
        if (i >= lines.length) return mark(-1);
        mark(i, 'on');
        speak(lines[i], async () => {
          got(i); mark(i, 'you');
          await wait(Math.max(1600, lines[i].split(' ').length * 520));
          if (speakToken === tok + i) step(i + 1);
        });
      };
      step(0);
    },
    check: () => go(SpeakGame, lines.map(t => ({ w: t })), key + 'say', { keep: true, model: 'auto', title: 'Nói theo' }),
    done: () => {
      if (heard.length < lines.length) return toast(`Con nghe hết bài chant đã nhé (${heard.length}/${lines.length} câu)`);
      finish(key, 3, [Chant, lines, key, title]);
    }
  });
  function mark(i, cls) { app.querySelectorAll('.line').forEach((el, j) => { el.classList.toggle('on', j === i && cls === 'on'); el.classList.toggle('you', j === i && cls === 'you'); }); }
}

/* ================= TRUYỆN (big book + giải mã) ================= */
const wordsHtml = t => String(t).split(/([A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z])/).map((x, i) => i % 2 ? `<span class="w" data-on="word" data-arg="${esc(x)}">${esc(x)}</span>` : esc(x)).join('');
function StoryRead(st, key, decodable, i = 0) {
  const last = i >= st.pages.length;
  keep(StoryRead, st, key, decodable, i);
  const nWords = last ? 0 : String(st.pages[i].text || st.pages[i]).split(/\s+/).length;
  const seen = dwell(Math.min(6000, 1500 + nWords * 300), 'Con đọc hết trang này đã nhé');
  const h = {
    word: (w, el) => { el.classList.add('say'); speak(w, () => el.classList.remove('say'), 0.85); },
    read: () => speak(st.pages[i].text || st.pages[i], null, decodable ? 0.85 : 0.9),
    prev: () => StoryRead(st, key, decodable, i - 1),
    next: () => { if (seen()) StoryRead(st, key, decodable, i + 1); },
    q: j => speak(st.questions[+j]),
    mic: (_, el) => readCheck(st.pages[i].text || st.pages[i], $('.ptext'), el, key.split('|')[0]),
    done: () => finish(key, 3, [StoryRead, st, key, decodable, 0])
  };
  if (last) {
    show(st.title, `
      <div class="stage">
        <h2 class="sec">Con trả lời nhé!</h2>
        <div class="qs">${st.questions.map((q, j) => `<div class="q"><button class="mini" data-on="q" data-arg="${j}" aria-label="Nghe câu hỏi">🔊</button><p>${esc(q)}</p></div>`).join('') || '<p class="lead">Con kể lại truyện cho bố mẹ nghe nhé!</p>'}</div>
        <p class="cap">Bố mẹ đọc câu hỏi, con trả lời bằng lời. Trả lời một từ cũng được.</p>
        <div class="ctrl"><button class="btn ghost" data-on="prev">◀ Trang trước</button><button class="btn" data-on="done">✔ Đọc xong</button></div>
      </div>`, h);
    return;
  }
  const pg = st.pages[i];
  const text = pg.text || pg;
  show(`${st.title} · ${i + 1}/${st.pages.length}`, `
    <div class="stage">
      <div class="card" style="width:min(820px,100%)">
        <div class="scene">${scene(text)}</div>
        ${pg.pic ? `<p class="cap">Tranh: ${esc(pg.pic)}</p>` : ''}
        <div class="ptext ${decodable ? 'oly' : ''}">${wordsHtml(text)}</div>
      </div>
      <div class="ctrl">
        <button class="btn ghost big" data-on="prev" ${i ? '' : 'disabled'} aria-label="Trang trước">◀</button>
        <button class="btn big sun" data-on="read" aria-label="Đọc trang này">🔊</button>
        ${micShown() && (decodable || !['L1', 'L2'].includes(key.split('|')[0])) ? '<button class="btn mic" data-on="mic">🎤 Con đọc</button>' : ''}
        <button class="btn big" data-on="next" aria-label="Trang sau">▶</button>
      </div>
      <p class="cap">${decodable ? 'Con tự đọc trước. Từ nào khó thì chạm vào để nghe. Bấm 🎤 để máy nghe con đọc.' : 'Chạm vào một từ để nghe từ đó.'}</p>
    </div>`, h);
  if (!decodable) setTimeout(() => speak(text, null, 0.9), 300);
}

/* ================= BÀI ĐỌC L6–L8 ================= */
function Reading(rd, key) {
  show(rd.title, `
    <div class="stage">
      <div class="reader">
        ${rd.warmup ? `<div class="warm"><b>Trước khi đọc:</b> ${esc(rd.warmup)}</div>` : ''}
        ${rd.paras.map((p, j) => p.length < 32 && !/[.!?]/.test(p) ? `<h3 style="color:var(--ink);margin:18px 0 8px">${esc(p)}</h3>` : `<div class="para"><div class="pbtns"><button class="mini" data-on="para" data-arg="${j}" aria-label="Nghe đoạn này">🔊</button>${micShown() ? `<button class="mini mic" data-on="rd" data-arg="${j}" aria-label="Con đọc đoạn này, máy chấm">🎤</button>` : ''}</div><p>${wordsHtml(p)}</p></div>`).join('')}
      </div>
      <h2 class="sec">Câu hỏi</h2>
      <div class="qs">${rd.questions.map((q, j) => `<div class="q"><button class="mini" data-on="q" data-arg="${j}" aria-label="Nghe câu hỏi">🔊</button><p>${j + 1}. ${esc(q)}</p>
        ${rd.answers[j] ? `<button class="mini" data-on="ans" data-arg="${j}">Xem đáp án</button><div class="ans" hidden id="a${j}">${esc(rd.answers[j])}</div>` : ''}</div>`).join('')}</div>
      <p class="cap">Con trả lời ra giấy hoặc nói to, sau đó mới bấm "Xem đáp án". Đọc kỹ rồi trả lời 3 câu để nhận sao.</p>
      <button class="btn" data-on="done">✔ Đọc xong, trả lời 3 câu</button>
    </div>`, {
    para: j => speakSeq(sentences(rd.paras[+j])),
    q: j => speak(rd.questions[+j]),
    ans: (j, el) => { $('#a' + j).hidden = false; el.remove(); },
    word: (w, el) => { el.classList.add('say'); speak(w, () => el.classList.remove('say'), 0.85); },
    rd: (j, el) => readCheck(rd.paras[+j], el.closest('.para').querySelector('p'), el, key.split('|')[0]),
    done: () => go(PickGame, readQuiz(rd, key))
  });
}
function readQuiz(rd, key) {
  const ok = rd.answers.map((a, j) => ({ a, j })).filter(x => x.a && !/^Tự do/.test(x.a));
  const rounds = pickN(ok, 3).map(x => ({
    say: '', prompt: `<span style="font-size:22px">${esc(rd.questions[x.j])}</span>`,
    opts: shuffle([x, ...pickN(ok.filter(y => y.a !== x.a), 2)]).map(o => ({ html: esc(o.a), ok: o.j === x.j, cls: 'txt ans-opt' }))
  }));
  return { key, rounds, quiz: [Reading, rd, key] };
}

/* ================= CHÍNH TẢ (L6–L8) ================= */
function Spell(its, key, st) {
  st = st || { list: pickN(its.filter(x => x.w.length <= 12), Math.min(6, its.length)), i: 0, miss: 0 };
  keep(Spell, its, key, st);
  const list = st.list;
  const round = () => {
    if (st.i >= list.length) return finish(key, scoreBy(st.miss, list.length * 2), [Spell, its, key]);
    const it = list[st.i];
    const chars = it.w.split('');
    const need = chars.map((c, j) => /[a-z]/i.test(c) ? j : -1).filter(j => j >= 0);
    const extra = pickN('abcdefghijklmnoprstuwy'.split('').filter(c => !it.w.includes(c)), 3);
    const tiles = shuffle([...need.map(j => chars[j].toLowerCase()), ...extra]);
    let pos = 0; const miss0 = st.miss;
    show(`Chính tả ${st.i + 1}/${list.length}`, `
      <div class="stage">
        <div class="prompt"><button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button><span>${it.p || ''} ${esc(it.m)}</span></div>
        <div class="slots">${chars.map((c, j) => `<div class="slot" id="s${j}">${/[a-z]/i.test(c) ? '' : (c === ' ' ? '&nbsp;' : esc(c))}</div>`).join('')}</div>
        <div class="tiles">${tiles.map((c, j) => `<button class="tilebtn" data-on="t" data-arg="${j}">${c}</button>`).join('')}</div>
        <button class="mini" data-on="hint">💡 Gợi ý</button>
      </div>`, {
      say: () => speak(it.w, null, 0.85),
      hint: () => {
        if (pos >= need.length) return;
        const want = chars[need[pos]].toLowerCase();
        const btns = [...app.querySelectorAll('.tilebtn')];
        const j = tiles.findIndex((c, x) => c === want && !btns[x].classList.contains('used'));
        st.miss++; H.t(String(j), btns[j]);
      },
      t: async (j, el) => {
        if (pos >= need.length) return;
        if (tiles[+j] === chars[need[pos]].toLowerCase()) {
          const s = $('#s' + need[pos]); s.textContent = chars[need[pos]]; s.style.opacity = 1; el.classList.add('used'); pos++;
          if (pos === need.length) {
            noteWord(key.split('|')[0], it.w, st.miss === miss0);
            st.i++;
            sfx('ok'); const H0 = H; await sayGame('gOk', it.w); if (H !== H0) return; await wait(300); if (H !== H0) return;
            round();
          }
        } else { st.miss++; sfx('no'); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); tileNo(); }
      }
    });
    setTimeout(() => speak(it.w, null, 0.85), 250);
  };
  round();
}

/* ================= ÂM (L3–L5) ================= */
function phonList(L) { return PHON[L].split(',').map(s => { const [g, e, k] = s.split('|'); return { g, e, k }; }); }
function hl(k, g) {
  if (g.includes('_')) {
    const a = k.indexOf(g[0]), b = k.lastIndexOf('e');
    return [...k].map((c, j) => j === a || j === b ? `<span class="hl">${c}</span>` : c).join('');
  }
  const a = k.indexOf(g); if (a < 0) return esc(k);
  return esc(k.slice(0, a)) + `<span class="hl">${esc(g)}</span>` + esc(k.slice(a + g.length));
}
function SoundCards(L, i = -1) {
  const list = phonList(L);
  if (i < 0) {
    show(`Thẻ âm ${L}`, `<p class="lead">Chạm vào một âm để xem thẻ và nghe từ khóa.</p>
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">${list.map((p, j) => `<button class="tile gph" data-on="open" data-arg="${j}">${esc(p.g)}<small>${p.e}</small></button>`).join('')}</div>`,
      { open: j => go(SoundCards, L, +j) });
    return;
  }
  const p = list[i]; const lc = L === 'L3' ? LCHANT[p.g] : null;
  const say = () => lc ? speakSeq([p.k, lc[1]]) : speak(p.k, null, 0.85);
  show(`Âm "${p.g}"`, `
    <div class="stage">
      <div class="card">
        <div class="oly word" style="font-size:120px;line-height:130px;min-height:140px">${L === 'L3' ? p.g + p.g.toUpperCase().replace(/^(.)$/, ' $1') : esc(p.g)}</div>
        <div class="pic" data-on="say">${p.e}</div>
        <div class="ptext" style="padding:0">${hl(p.k, p.g)}</div>
        ${lc ? `<div class="mean">Âm ${lc[0]} · <i>${esc(lc[1])}</i></div>` : ''}
      </div>
      <div class="ctrl">
        <button class="btn ghost big" data-on="prev" ${i ? '' : 'disabled'} aria-label="Âm trước">◀</button>
        <button class="btn big sun" data-on="say" aria-label="Nghe">🔊</button>
        <button class="btn big" data-on="next" ${i < list.length - 1 ? '' : 'disabled'} aria-label="Âm sau">▶</button>
      </div>
      <p class="cap">Máy đọc từ khóa. Con nói âm đầu (chữ màu đỏ) thật rõ, rồi nói cả từ.</p>
    </div>`, {
    say, prev: () => { STACK[STACK.length - 1].args = [L, i - 1]; SoundCards(L, i - 1); },
    next: () => { STACK[STACK.length - 1].args = [L, i + 1]; SoundCards(L, i + 1); }
  });
  say();
}
function SoundGame(L) {
  const list = phonList(L);
  const uniq = [...new Map(list.map(p => [p.g, p])).values()];
  const rounds = pickN(uniq, 8).map(ans => ({
    say: ans.k, after: '', prompt: `<span>${ans.e} Từ này có âm nào? Chạm vào âm đúng</span>`,
    opts: shuffle([ans, ...pickN(uniq.filter(x => x.g !== ans.g && !ans.k.includes(x.g.replace('_', ''))), L === 'L3' ? 2 : 3)])
      .map(o => ({ html: esc(o.g), ok: o.g === ans.g, cls: 'txt' }))
  }));
  go(PickGame, { key: `${L}|snd|game`, rounds });
  STACK.splice(STACK.length - 2, 1);
}

/* ================= BỘ TỪ GHÉP ÂM (L4–L5) ================= */
const toks = w => w.split('.').map(t => ({ g: t.replace('^', ''), r: t.startsWith('^') }));
const plain = w => w.replace(/[.^]/g, '');
function WordSet(L, si) {
  const s = WORDS.filter(w => w[0] === L)[si];
  const words = s[3].split(',');
  const k = m => `${L}|w${s[1]}|${m}`;
  show(`Tuần ${s[1]}: ${s[2]}`, `
    <p class="lead">${words.map(plain).join(' · ')}</p>
    <div class="grid">
      <button class="tile" data-on="blend">${starStr(best(k('blend')))}<span class="ico">👆</span><b>Chạm âm – đọc từ</b><small>Chạm từng âm rồi ghép lại</small></button>
      <button class="tile" data-on="pick">${starStr(best(k('pick')))}<span class="ico">👂</span><b>Nghe – chọn từ</b><small>Nghe và chạm từ đúng</small></button>
      <button class="tile" data-on="build">${starStr(best(k('build')))}<span class="ico">🧩</span><b>Xếp từ</b><small>Nghe và xếp âm thành từ</small></button>
      ${micShown() ? `<button class="tile" data-on="speak">${starStr(best(k('speak')))}<span class="ico">🎤</span><b>Con đọc – máy nghe</b><small>Tự đọc từ, máy chấm phát âm</small></button>` : ''}
    </div>`, {
    speak: () => go(SpeakGame, words.map(w => ({ w: plain(w), p: EMO[plain(w)] || '' })), k('speak'), { model: 'hint' }),
    blend: () => go(Blend, words, k('blend')),
    pick: () => {
      const pool = [...new Set(WORDS.filter(w => w[0] === L && Math.abs(w[1] - s[1]) <= 4).flatMap(w => w[3].split(',')).map(plain))];
      go(PickGame, { key: k('pick'), rounds: shuffle(words).map(w => ({ w: plain(w), say: plain(w), opts: shuffle([plain(w), ...pickN(pool.filter(x => x !== plain(w)), 2)]).map(o => ({ html: esc(o), ok: o === plain(w), cls: 'txt' })) })) });
    },
    build: () => go(Build, words, k('build'))
  });
}
function soundButtons(w, lit) {
  return `<div class="sb">${toks(w).map((t, j) => `<button class="gp ${t.r ? 'r' : ''} ${lit.has(j) ? 'lit' : ''}" data-on="tap" data-arg="${j}"><span>${esc(t.g)}</span><i class="${t.g.length > 1 ? 'dash' : 'dot'}"></i></button>`).join('')}</div>`;
}
function Blend(words, key, i = 0) {
  const w = words[i], lit = new Set();
  keep(Blend, words, key, i);
  const tapped = () => lit.size >= toks(w).length || (toast('Con chạm hết các âm của từ này đã nhé'), false);
  const render = () => {
    show(`Chạm âm – đọc từ ${i + 1}/${words.length}`, `
      <div class="stage">
        <div class="card" style="align-items:center">${soundButtons(w, lit)}</div>
        <p class="cap">Chạm từng âm từ trái sang phải và nói âm đó. Sau đó đọc nhanh cả từ.${toks(w).some(t => t.r) ? ' Hai chữ đỏ đi cùng nhau: chữ e cuối không đọc, nó làm nguyên âm đọc như tên chữ cái.' : ''}</p>
        <div class="ctrl">
          <button class="btn sun" data-on="say">🔊 Nghe cả từ</button>
          ${i < words.length - 1 ? `<button class="btn" data-on="next">Từ tiếp ▶</button>` : `<button class="btn" data-on="done">✔ Xong</button>`}
        </div>
      </div>`, {
      tap: j => { lit.add(+j); render(); },
      say: () => { toks(w).forEach((_, j) => lit.add(j)); render(); speak(plain(w), null, 0.85); },
      next: () => { if (tapped()) Blend(words, key, i + 1); },
      done: () => { if (tapped()) finish(key, 3, [Blend, words, key, 0]); }
    });
  };
  render();
}
function Build(words, key, st) {
  st = st || { list: shuffle(words), i: 0, miss: 0 };
  keep(Build, words, key, st);
  const list = st.list;
  const all = [...new Set(words.flatMap(w => toks(w).map(t => t.g)))];
  const round = () => {
    if (st.i >= list.length) return finish(key, scoreBy(st.miss, list.length * 2), [Build, words, key]);
    const w = list[st.i], T = toks(w);
    const extra = pickN(all.filter(g => !T.some(t => t.g === g)), 2);
    const tiles = shuffle([...T.map(t => t.g), ...extra]);
    let pos = 0;
    show(`Xếp từ ${st.i + 1}/${list.length}`, `
      <div class="stage">
        <div class="prompt"><button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>Nghe và xếp âm thành từ</div>
        <div class="slots">${T.map((t, j) => `<div class="slot ${t.r ? 'r' : ''}" id="s${j}"></div>`).join('')}</div>
        <div class="tiles">${tiles.map((g, j) => `<button class="tilebtn" data-on="t" data-arg="${j}">${esc(g)}</button>`).join('')}</div>
      </div>`, {
      say: () => speak(plain(w), null, 0.85),
      t: async (j, el) => {
        if (pos >= T.length) return;
        if (tiles[+j] === T[pos].g) {
          $('#s' + pos).textContent = T[pos].g; el.classList.add('used'); pos++;
          if (pos === T.length) {
            st.i++;
            sfx('ok'); const H0 = H; await sayGame('gOk', plain(w)); if (H !== H0) return; await wait(300); if (H !== H0) return;
            round();
          }
        } else { st.miss++; sfx('no'); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); tileNo(); }
      }
    });
    setTimeout(() => speak(plain(w), null, 0.85), 250);
  };
  round();
}

/* ================= TỪ THƯỜNG GẶP ================= */
function HfwPage(L, ci) {
  const ws = chunk(HFW[L].split(','), 10)[ci];
  const k = `${L}|hfw${ci}|pick`;
  show(`Từ thường gặp — nhóm ${ci + 1}`, `
    <p class="lead">Những từ này gặp rất nhiều trong sách. Con nhìn là đọc ngay, không cần ghép âm.</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${ws.map(w => `<button class="tile oly word sm" style="min-height:90px;justify-content:center" data-on="say" data-arg="${esc(w)}">${esc(w)}</button>`).join('')}</div>
    <div class="ctrl" style="margin-top:22px"><button class="btn" data-on="play">${starStr(best(k)).replace('class="st"', 'style="margin-right:8px"')}👂 Chơi: nghe – chọn từ</button>
      ${micShown() ? `<button class="btn mic" data-on="speak">${starStr(best(k + 'say')).replace('class="st"', 'style="margin-right:8px"')}🎤 Con đọc – máy nghe</button>` : ''}</div>`, {
    say: w => speak(w, null, 0.85),
    speak: () => go(SpeakGame, ws.map(w => ({ w })), k + 'say', { model: 'hint', max: 10 }),
    play: () => go(PickGame, { key: k, rounds: shuffle(ws).map(w => ({ w, say: w, opts: shuffle([w, ...pickN(ws.filter(x => x !== w), 3)]).map(o => ({ html: esc(o), ok: o === w, cls: 'txt' })) })) })
  });
}

/* ================= SỔ STICKER ================= */
function StickerBook() {
  const p = me(); if (!p) return Profiles();
  Rewards('album');                     // sổ sticker cũ → album trong màn Quà của con
}

/* ================= GÓC PHỤ HUYNH ================= */
const pinInput = (id, label) => `<label for="${id}">${label}</label>
      <input id="${id}" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••">`;
function ParentGate() {
  const s = S.settings;
  if (s.pinReset && Date.now() - s.pinReset > 864e5) { delete s.pin; delete s.pinReset; save(); }
  if (!s.pin) return PinSetup(false);
  show('Góc phụ huynh', `
    <div class="form">
      ${pinInput('pin', 'Dành cho bố mẹ và thầy cô. Nhập mã PIN 4 số')}
      <div class="ctrl" style="justify-content:flex-start"><button class="btn" data-on="ok">Vào</button><button class="btn ghost" data-on="forgot">Quên mã PIN</button></div>
    </div>`, {
    ok: () => {
      const left = Math.ceil(((s.pinLock || 0) - Date.now()) / 1000);
      if (left > 0) return toast(`Sai nhiều lần quá. Thử lại sau ${left} giây`);
      if ($('#pin').value === s.pin) { delete s.pinReset; s.pinFail = 0; save(); STACK.pop(); go(Parent); return; }
      s.pinFail = (s.pinFail || 0) + 1;
      if (s.pinFail >= 5) { s.pinFail = 0; s.pinLock = Date.now() + 60000; }
      save(); $('#pin').value = ''; toast('Mã PIN chưa đúng');
    },
    forgot: () => {
      if (s.pinReset) return toast(`Mã PIN sẽ được xóa sau khoảng ${Math.ceil((s.pinReset + 864e5 - Date.now()) / 36e5)} giờ nữa`);
      if (confirm('Để an toàn, mã PIN sẽ được xóa sau 24 giờ. Nếu trong lúc đó có người nhập đúng mã thì việc xóa bị hủy. Bắt đầu chờ?')) { s.pinReset = Date.now(); save(); toast('Bố mẹ quay lại sau 24 giờ để đặt mã mới'); }
    }
  }, { noProfile: true });
  $('#pin').addEventListener('keydown', e => { if (e.key === 'Enter') H.ok(); });
  $('#pin').focus();
}
function PinSetup(change) {
  show(change ? 'Đổi mã PIN' : 'Đặt mã PIN', `
    <div class="form">
      <div class="note"><b>Phần này dành cho bố mẹ.</b> Đặt mã 4 số để con không tự vào chỉnh xu, quà và kết quả học. Đừng cho con xem mã.</div>
      ${pinInput('p1', 'Mã PIN mới (4 số)')}
      ${pinInput('p2', 'Nhập lại mã PIN')}
      <div><button class="btn" data-on="ok">Lưu mã PIN</button></div>
    </div>`, {
    ok: () => {
      const a = $('#p1').value;
      if (!/^\d{4}$/.test(a)) return toast('Mã PIN gồm đúng 4 chữ số');
      if (a !== $('#p2').value) return toast('Hai lần nhập chưa giống nhau');
      S.settings.pin = a; delete S.settings.pinReset; S.settings.pinFail = 0; save(); toast('Đã lưu mã PIN');
      if (change) return back();
      STACK.pop(); go(Parent);
    }
  }, { noProfile: true });
  $('#p1').focus();
}
/* ================= GÓC PHỤ HUYNH (2.8) =================
   5 mục chuyển nhanh: Các con · Quà · Âm thanh · Micro · Khác. Mỗi lần chỉ vẽ một mục. */
let PTAB = 'kids';
/* 4.1: 3 mục. Cài đặt gom Mã PIN · Sao lưu · Âm thanh · Micro · Lời khuyên; "Đổi bạn học" nằm ngay đầu trang */
const PTABS = [['kids', '👧', 'Các con'], ['gift', '🎁', 'Quà'], ['set', '⚙️', 'Cài đặt']];
const PSET_OPEN = new Set();
const fold = (title, body, open) => `<details class="fold" ${open ? 'open' : ''}><summary>${title}</summary><div class="foldbody">${body}</div></details>`;

/* ===== 4.2 Theo dõi kết quả học tập ===== */
const dAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const minsOf = (p, k) => Math.round(((p.sec || {})[k] || 0) / 60);
/* n ngày liên tiếp, bắt đầu cách hôm nay `from` ngày */
function spanOf(p, from, n) {
  let act = 0, acts = 0, ok = 0, all = 0, sec = 0;
  for (let i = from; i < from + n; i++) {
    const k = dkey(dAgo(i)), c = (p.days || {})[k] || 0, t = (p.wk || {})[k] || [0, 0];
    if (c) act++; acts += c; ok += t[0]; all += t[1]; sec += (p.sec || {})[k] || 0;
  }
  return { act, acts, ok, all, min: Math.round(sec / 60), pct: all ? Math.round(ok / all * 100) : null };
}
const arrow = (a, b, unit = '') => a > b ? `<em class="up">▲ ${a - b}${unit}</em>` : a < b ? `<em class="dn">▼ ${b - a}${unit}</em>` : '<em class="eq">＝</em>';
function compareHtml(p) {
  const a = spanOf(p, 0, 7), b = spanOf(p, 7, 7);
  const row = (lab, x, y, unit) => `<tr><td>${lab}</td><td><b>${x}${unit}</b></td><td>${y}${unit}</td><td>${arrow(x, y)}</td></tr>`;
  return `<table class="prog cmp"><tr><th></th><th>Tuần này</th><th>Tuần trước</th><th></th></tr>
    ${row('Ngày học', a.act, b.act, '/7')}${row('Bài đã làm', a.acts, b.acts, '')}${row('Phút', a.min, b.min, '')}
    <tr><td>Đúng ngay</td><td><b>${a.pct == null ? '—' : a.pct + '%'}</b></td><td>${b.pct == null ? '—' : b.pct + '%'}</td><td>${a.pct != null && b.pct != null ? arrow(a.pct, b.pct, '%') : ''}</td></tr></table>
    <p class="cap" style="text-align:left">Số phút chỉ tính từ bản 4.2, khi con đang chạm vào màn hình. Những ngày trước đó chưa có số phút.</p>`;
}
function calHtml(p) {
  const dow = (new Date().getDay() + 6) % 7, start = dAgo(dow + 21), tk = dkey();
  let cells = '';
  for (let i = 0; i < 28; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const k = dkey(d), n = (p.days || {})[k] || 0, fut = k > tk;
    cells += `<button class="cd ${fut ? 'fut' : n >= 6 ? 'l3' : n >= 3 ? 'l2' : n >= 1 ? 'l1' : 'l0'} ${k === tk ? 'today' : ''}" ${fut ? 'disabled' : ''} data-on="day" data-arg="${p.id}|${k}" aria-label="${d.getDate()}/${d.getMonth() + 1}: ${n} bài">${d.getDate()}</button>`;
  }
  return `<div class="cal"><div class="calh">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<i>${x}</i>`).join('')}</div><div class="calg">${cells}</div></div>
    <p class="cap" style="text-align:left">Ô càng đậm là ngày con làm càng nhiều bài. Chạm vào một ô để xem số bài và số phút.</p>`;
}
function weeksHtml(p) {
  const w = Array.from({ length: 8 }, (_, i) => spanOf(p, 7 * (7 - i), 7)), mx = Math.max(1, ...w.map(x => x.acts));
  return `<div class="ehist wkbars">${w.map((x, i) => `<span><b>${x.acts}</b><i style="--h:${Math.max(3, Math.round(x.acts / mx * 100))}%"></i>${i === 7 ? 'Nay' : '−' + (7 - i)}</span>`).join('')}</div>
    <p class="cap" style="text-align:left">Số bài con làm mỗi tuần, 8 tuần gần nhất. “Nay” là 7 ngày vừa qua, “−1” là tuần trước đó.</p>`;
}
const CATS = [['Học từ và âm', '📖'], ['Trò chơi', '🎮'], ['Học qua tranh', '🖼️'], ['Truyện và bài đọc', '📚'], ['Luyện nói', '🎤'], ['Kiểm tra', '📝']];
function catOf(k) {
  if (/^(SCENE|BODY)\|/.test(k)) return 'Học qua tranh';
  if (/^(EXAM|PLACE|MOCK)/i.test(k) || /\|(exam|place|mock)\b/i.test(k)) return 'Kiểm tra';
  if (/\|(speak|say)$|\|hard\|/.test(k)) return 'Luyện nói';
  if (/\|(story|read)$|\|dec\|/.test(k)) return 'Truyện và bài đọc';
  if (/\|game\||\|abc\||\|(bubble|spy|shadow|count)$|\|snd\|game$/.test(k)) return 'Trò chơi';
  return 'Học từ và âm';
}
function catsHtml(p) {
  const n = {}; Object.keys(p.stars || {}).forEach(k => { const c = catOf(k); n[c] = (n[c] || 0) + 1; });
  const mx = Math.max(1, ...CATS.map(([c]) => n[c] || 0)), tot = Object.keys(p.stars || {}).length;
  if (!tot) return '<p class="cap">Chưa làm bài nào.</p>';
  return `<div class="pskills">${CATS.map(([c, ico]) => `<div class="prow"><span>${ico} ${c}</span><span class="pbar"><i style="width:${Math.round((n[c] || 0) / mx * 100)}%"></i></span><b>${n[c] || 0}</b></div>`).join('')}</div>
    <p class="cap" style="text-align:left">Số hoạt động khác nhau con đã hoàn thành (tổng ${tot}). Nhóm nào còn ít thì bố mẹ rủ con chơi thêm.</p>`;
}
function levelProgHtml(p) {
  const L = p.level, l = lvl(L); if (!l) return '';
  let units = []; try { units = unitsOf(L) || []; } catch (e) {}
  const lk = Object.keys(p.stars || {}).filter(k => k.startsWith(L + '|')).length;
  if (!units.length) return `<p><b>${esc(l.id)} · ${esc(l.name)}</b>: ${levelStars(L, p)} ⭐, đã làm ${lk} hoạt động.</p>`;
  const per = units.map(u => { const st = unitSteps(L, u.n), d = st.filter(k => k in p.stars).length; return { n: u.n, name: u.name, d, t: st.length }; });
  const doneU = per.filter(x => x.d === x.t).length, D = per.reduce((a, x) => a + x.d, 0), T = per.reduce((a, x) => a + x.t, 0) || 1;
  return `<p><b>${esc(l.id)} · ${esc(l.name)}</b>: xong <b>${doneU}/${units.length}</b> Unit, ${D}/${T} bài.</p>
    <span class="prog-bar"><i style="width:${Math.round(D / T * 100)}%"></i></span>
    <div class="ubs">${per.map(x => `<span class="ub ${x.d === x.t ? 'full' : ''}" style="--p:${Math.round(x.d / (x.t || 1) * 100)}%" title="${esc(x.name)}">U${x.n}</span>`).join('')}</div>
    <p class="cap" style="text-align:left">Màu xanh là Unit đã xong, màu vàng là đang học dở.</p>`;
}
function reportText(p) {
  const a = spanOf(p, 0, 7), b = spanOf(p, 7, 7), l = lvl(p.level) || {}, hw = hardWords(p, 8);
  return `Báo cáo English Kids: ${p.name} (${l.id || p.level} · ${l.name || ''})\n` +
    `7 ngày qua: học ${a.act}/7 ngày, ${a.acts} bài${a.min ? `, ${a.min} phút` : ''}${a.pct != null ? `, trả lời đúng ngay ${a.pct}%` : ''}.\n` +
    `7 ngày trước đó: ${b.act}/7 ngày, ${b.acts} bài.\n` +
    `Chuỗi ${streak(p)} ngày · ${totalStars(p)} sao · ${rw(p).coins} xu · ${p.stickers.length} sticker.` +
    (hw.length ? `\nCần luyện thêm: ${hw.join(', ')}.` : '');
}
const PKID_OPEN = new Set(); let PKID_INIT = false;
function parentKid(p) {
  const l = lvl(p.level) || {}, per = LEVELS.map(x => { const ks = Object.keys(p.stars).filter(k => k.startsWith(x.id + '|')); return ks.length ? `<tr><td>${x.id} · ${esc(x.name)}</td><td>${ks.length} hoạt động</td><td>${levelStars(x.id, p)} ⭐</td></tr>` : ''; }).join('');
  const ws = [...new Set(Object.values(p.weak || {}).flatMap(o => Object.keys(o)))], ex = examParentHtml(p), wk = spanOf(p, 0, 7);
  const opt = l2 => `<option value="${l2.id}" ${l2.id === p.level ? 'selected' : ''}>${l2.id} · ${esc(l2.name)} (${esc(l2.vi)})</option>`;
  return `<details class="pcard pkid" data-id="${p.id}" ${PKID_OPEN.has(p.id) ? 'open' : ''}>
    <summary class="phead"><span class="pav">${p.avatar}</span><div><b>${esc(p.name)}</b><small>${esc(l.name || p.level)} · 7 ngày qua: học ${wk.act}/7 ngày${wk.min ? `, ${wk.min} phút` : ''}</small></div></summary>
    <div class="pbody">
    <div class="ctrl" style="justify-content:flex-start"><button class="mini" data-on="pedit" data-arg="${p.id}">✏️ Sửa tên, hình</button> <button class="mini" data-on="prep" data-arg="${p.id}">📤 Sao chép báo cáo tuần</button></div>
    <div class="pstats"><span><b>${totalStars(p)}</b>⭐ sao</span><span><b>${rw(p).coins}</b>🪙 xu</span><span><b>${streak(p)}</b>🔥 ngày liền</span><span><b>${p.stickers.length}</b>🎟️ sticker</span></div>
    <label class="plv">Đang học Level
      <select class="lvsel" data-lv="${p.id}" aria-label="Level của ${esc(p.name)}">
        <optgroup label="3–10 tuổi">${LEVELS.filter(x => x.kind !== 'teen').map(opt).join('')}</optgroup>
        <optgroup label="11–18 tuổi (lớp 6–12)">${LEVELS.filter(x => x.kind === 'teen').map(opt).join('')}</optgroup>
      </select></label>
    ${fold('📊 7 ngày qua, so với tuần trước', weekReport(p) + compareHtml(p), true)}
    ${fold('📅 4 tuần gần đây', calHtml(p))}
    ${fold('📈 8 tuần gần đây', weeksHtml(p))}
    ${fold('🎯 Tiến độ Level hiện tại', levelProgHtml(p))}
    ${fold('🧩 Con hay học gì', catsHtml(p))}
    ${fold('📚 Kết quả theo Level', per ? `<table class="prog"><tr><th>Level</th><th>Đã làm</th><th>Sao</th></tr>${per}</table>` : '<p class="cap">Chưa làm bài nào.</p>')}
    ${ws.length ? fold(`❗ Từ hay chọn sai (${ws.length})`, `<p>${ws.slice(0, 30).map(esc).join(' · ')}</p>`) : ''}
    ${ex ? fold('📝 Xếp lớp và thi thử', ex.replace(/^<br>/, '')) : ''}
    ${fold('🗑️ Xóa dữ liệu', `<p class="cap" style="text-align:left">Không khôi phục được. Hãy cân nhắc trước khi bấm.</p><div class="ctrl" style="justify-content:flex-start"><button class="mini" data-on="reset" data-arg="${p.id}">Xóa điểm của ${esc(p.name)}</button> <button class="mini danger" data-on="del" data-arg="${p.id}">Xóa bạn học này</button></div>`)}
    </div></details>`;
}
/* thẻ tổng quan: mỗi bạn một dòng */
function overviewHtml() {
  if (S.profiles.length < 2) return '';
  return `<section class="pover"><b>Tổng quan 7 ngày qua</b><table class="prog"><tr><th>Bạn</th><th>Ngày học</th><th>Bài</th><th>Phút</th><th>Đúng</th></tr>${S.profiles.map(p => { const a = spanOf(p, 0, 7); return `<tr><td>${p.avatar} ${esc(p.name)}</td><td>${a.act}/7</td><td>${a.acts}</td><td>${a.min || '—'}</td><td>${a.pct == null ? '—' : a.pct + '%'}</td></tr>`; }).join('')}</table></section>`;
}

function parentPanel(tab, s) {
  if (tab === 'kids') {
    const hasData = S.profiles.some(p => Object.keys(p.stars || {}).length), days = s.lastBackup ? Math.floor((Date.now() - s.lastBackup) / 864e5) : -1;
    const nudge = hasData && (days < 0 || days >= 14) ? `<div class="note pnudge"><span><b>Bố mẹ nên sao lưu kết quả của các con.</b> ${days < 0 ? 'Chưa sao lưu lần nào.' : `Lần cuối cách đây ${days} ngày.`}</span><button class="btn sun" data-on="goset" data-arg="backup">💾 Sao lưu ngay</button></div>` : '';
    if (!PKID_INIT) { PKID_INIT = true; (S.profiles.length === 1 ? S.profiles : S.profiles.filter(p => p.id === S.current)).forEach(p => PKID_OPEN.add(p.id)); }
    return nudge + overviewHtml() + (S.profiles.length ? S.profiles.map(parentKid).join('') : '<p class="lead">Chưa có bạn học nào.</p>');
  }
  if (tab === 'gift') return parentRewardsHtml().replace(/<h2 class="sec">[^<]*<\/h2>/, '');
  const soundH = () => `<div class="form">
      <label for="vc">Giọng đọc</label>
      <select id="vc"><option value="">Tự chọn</option>${VOICES.map(v => `<option ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
      <label for="rt">Tốc độ đọc: <span id="rtv">${s.rate}</span></label>
      <input id="rt" type="range" min="0.6" max="1.1" step="0.05" value="${s.rate}">
      <label for="fb">Lời khen và nhắc khi học</label>
      <select id="fb">
        <option value="auto" ${!s.fb || s.fb === 'auto' ? 'selected' : ''}>Tự động (tiếng Việt nếu máy có giọng Việt, không thì tiếng Anh)</option>
        <option value="vi" ${s.fb === 'vi' ? 'selected' : ''}>Tiếng Việt: “Đúng rồi! Con giỏi quá!”</option>
        <option value="en" ${s.fb === 'en' ? 'selected' : ''}>Tiếng Anh: “Great job!”</option>
        <option value="off" ${s.fb === 'off' ? 'selected' : ''}>Tắt (chỉ có tiếng “ting” và chữ trên màn hình)</option>
      </select>
      <label class="chkrow"><input id="sf" type="checkbox" ${s.sfx ? 'checked' : ''}> Âm thanh “ting” khi trả lời đúng hoặc sai</label>
      <div class="ctrl" style="justify-content:flex-start"><button class="btn sun" data-on="test">🔊 Nghe thử giọng</button><button class="btn sun" data-on="fbtest">🔊 Nghe thử lời khen</button></div>
      ${VOICES.length ? '' : '<div class="note"><b>Máy chưa có giọng đọc tiếng Anh.</b> Trên Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → English. Sau đó mở lại app. Nên dùng Chrome hoặc Edge.</div>'}
      ${viVoice() ? '' : fold('Máy chưa có giọng tiếng Việt: cách cài', 'Android: Cài đặt → Hệ thống → Ngôn ngữ → Chuyển văn bản thành giọng nói → Công cụ của Google → tải “Tiếng Việt”.<br>iPad/iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt.<br>Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → Tiếng Việt.<br>Khi chưa có, lời khen sẽ bằng tiếng Anh.')}
      ${IS_IOS ? fold('iPhone/iPad không có tiếng?', '1. Gạt tắt <b>chế độ im lặng</b> và tăng âm lượng.<br>2. Chạm vào màn hình một lần rồi bấm 🔊: iPhone chỉ phát tiếng sau khi đã chạm.<br>3. Tiếng rất nhỏ sau khi dùng 🎤: khóa màn hình rồi mở lại, hoặc tải lại trang.<br>4. Cài giọng: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói.<br>5. Nên mở bằng <b>Safari</b> và cập nhật iOS mới nhất.') : ''}
    </div>`;
  const micH = () => micShown() ? `<div class="form">
      <p class="cap" id="micst" style="text-align:left">${micStatusText()}</p>
      <label for="mm">Chế độ</label>
      <select id="mm">
        <option value="off" ${s.mic ? '' : 'selected'}>Tắt</option>
        <option value="auto" ${s.mic === 'auto' ? 'selected' : ''}>Bật: chấm trên máy nếu được, không thì dùng dịch vụ trực tuyến</option>
        <option value="local" ${s.mic === 'local' ? 'selected' : ''}>Bật: chỉ chấm trên máy (không gửi giọng nói ra ngoài)</option>
      </select>
      <label for="ml">Chấm theo giọng</label>
      <select id="ml"><option value="en-US" ${s.micLang !== 'en-GB' ? 'selected' : ''}>Anh – Mỹ (en-US)</option><option value="en-GB" ${s.micLang === 'en-GB' ? 'selected' : ''}>Anh – Anh (en-GB)</option></select>
      <label for="ms">Mức chấm</label>
      <select id="ms">
        <option value="auto" ${!s.micStrict || s.micStrict === 'auto' ? 'selected' : ''}>Tự động (L1–L3 dễ, còn lại chuẩn)</option>
        <option value="easy" ${s.micStrict === 'easy' ? 'selected' : ''}>Dễ: khen khi gần đúng</option>
        <option value="normal" ${s.micStrict === 'normal' ? 'selected' : ''}>Chuẩn</option>
      </select>
      <div class="ctrl" style="justify-content:flex-start">
        <button class="btn mic" data-on="mtest">🎤 Thử micro</button>
        ${ASR.local === 'downloadable' ? '<button class="btn ghost" data-on="minst">⬇️ Tải gói nhận dạng về máy</button>' : ''}
      </div>
      <div id="mres"></div>
      ${fold('Máy nghe và lưu những gì?', 'Con bấm 🎤 và nói; trình duyệt nhận dạng giọng nói rồi app so với từ hoặc câu mẫu để báo <b>đúng, gần đúng, chưa đúng</b>.<br>App <b>không ghi âm và không lưu giọng nói</b>, chỉ lưu danh sách từ con hay đọc chưa đúng, ngay trên máy này.<br>Nếu máy không chấm được ngay trên máy, trình duyệt gửi âm thanh tới dịch vụ nhận dạng của hãng (Google với Chrome, Microsoft với Edge, Apple với Safari) và cần internet. Bố mẹ cân nhắc trước khi chọn chế độ “Bật: chấm trên máy nếu được…”. Muốn không gửi gì ra ngoài, chọn “chỉ chấm trên máy”.')}
      ${S.profiles.map(p => { const hw = hardWords(p, 20); return hw.length ? `<div class="note"><b>${p.avatar} ${esc(p.name)} cần luyện thêm:</b> ${chips(hw)} <button class="mini" data-on="mclr" data-arg="${p.id}">Xóa danh sách</button></div>` : ''; }).join('')}
    </div>` : '<div class="note">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy mở app bằng Chrome hoặc Edge trên máy tính, hoặc Safari trên iPad/iPhone.</div>';
  const pinH = () => `<p class="cap" style="text-align:left">Mã 4 số để con không tự vào Góc phụ huynh chỉnh xu, quà và kết quả học. Đừng cho con xem mã.</p>
      <div class="ctrl" style="justify-content:flex-start"><button class="btn ghost" data-on="pin">🔒 Đổi mã PIN</button></div>`;
  const backupH = () => `<p class="cap" style="text-align:left">Kết quả của các con chỉ nằm trên máy này. Sao lưu để không mất khi đổi máy, cài lại app hoặc xóa dữ liệu trình duyệt.<br>${s.lastBackup ? 'Lần sao lưu gần nhất: <b>' + esc(new Date(s.lastBackup).toLocaleString('vi-VN')) + '</b>' : '<b>Chưa sao lưu lần nào.</b>'}</p>
        <div class="ctrl" style="justify-content:flex-start"><button class="btn sun" data-on="bkcopy">📋 Sao chép mã sao lưu</button><button class="btn ghost" data-on="bkfile">⬇️ Tải file sao lưu</button></div>
        <p class="cap" style="text-align:left">Cách dễ nhất: bấm “Sao chép mã”, rồi dán vào ghi chú hoặc tin nhắn gửi cho chính mình (Zalo, Messenger, email).</p>
        <label for="bkt">Khôi phục: dán mã sao lưu vào đây</label>
        <textarea id="bkt" rows="4" placeholder="EK1:…" style="width:100%"></textarea>
        <div class="ctrl" style="justify-content:flex-start"><button class="btn" data-on="bkrestore">📥 Khôi phục từ mã</button><label class="btn ghost" style="cursor:pointer">📂 Chọn file<input id="bkf" type="file" accept=".txt,text/plain" hidden></label></div>
        <p class="cap" style="text-align:left">Khôi phục sẽ thay toàn bộ kết quả trên máy này bằng bản sao lưu. Máy sẽ giữ lại bản cũ một lần để đề phòng.</p>`;
  const tipsH = () => 'Mỗi ngày chỉ nên học 10–15 phút (3–5 tuổi), 15–20 phút (6–10 tuổi) hoặc 20–30 phút (11 tuổi trở lên). Bé dưới 6 tuổi luôn cần có người lớn ngồi cùng.<br>App dùng để ôn ở nhà, không thay cho giờ học trên lớp.<br>Kết quả lưu ngay trên trình duyệt của máy này. Nếu xóa dữ liệu trình duyệt thì kết quả cũng mất, nên hãy sao lưu thường xuyên.';
  const bkDays = s.lastBackup ? Math.floor((Date.now() - s.lastBackup) / 864e5) : -1;
  const sections = [
    ['pin', '🔒', 'Mã PIN', s.pin ? 'Đã đặt' : 'Chưa đặt', pinH()],
    ['backup', '💾', 'Sao lưu và khôi phục', bkDays < 0 ? '<em class="warn">Chưa sao lưu</em>' : bkDays === 0 ? 'Đã sao lưu hôm nay' : `Sao lưu ${bkDays} ngày trước`, backupH()],
    ['sound', '🔊', 'Âm thanh', `Tốc độ đọc ${s.rate}${s.sfx ? ' · có tiếng “ting”' : ' · tắt tiếng “ting”'}`, soundH()],
    ['mic', '🎤', 'Micro', micShown() ? (s.mic ? 'Đang bật' : 'Đang tắt') : 'Máy này chưa hỗ trợ', micH()],
    ['tips', '💡', 'Lời khuyên cho bố mẹ', '', tipsH()]
  ];
  return `<div class="pset">${sections.map(([k, ico, t, st, body]) => `<details class="fold pf" data-k="${k}" ${PSET_OPEN.has(k) ? 'open' : ''}><summary><span class="pfi">${ico}</span><span class="pft"><b>${t}</b>${st ? `<small>${st}</small>` : ''}</span></summary><div class="foldbody">${body}</div></details>`).join('')}</div>`;
}

/* Sao lưu: mã "EK1:" + dữ liệu mã hóa base64 (chỉ để không bị tin nhắn làm hỏng, không phải mật mã) */
function backupCode() {
  const json = JSON.stringify({ app: 'englishkids', v: 1, at: Date.now(), data: S });
  return 'EK1:' + btoa(unescape(encodeURIComponent(json)));
}
function restoreBackup(text) {
  let obj;
  try {
    const t = String(text || '').replace(/\s+/g, '');
    if (!t.startsWith('EK1:')) throw 0;
    obj = JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));
    if (obj.app !== 'englishkids' || !obj.data || !Array.isArray(obj.data.profiles)) throw 0;
    obj.data.profiles.forEach(p => { if (!p || !p.id || !p.name || typeof p.stars !== 'object') throw 0; });
  } catch (e) { toast('Mã sao lưu không đúng hoặc bị thiếu. Hãy dán lại đủ cả mã, bắt đầu bằng EK1:'); return; }
  const names = obj.data.profiles.map(p => p.name).join(', ') || 'chưa có bạn nào';
  const day = obj.at ? new Date(obj.at).toLocaleString('vi-VN') : '';
  if (!confirm(`Khôi phục bản sao lưu ${day}?\nCác con trong bản này: ${names}.\nKết quả hiện tại trên máy sẽ được thay bằng bản này.`)) return;
  try { localStorage.setItem(KEY + '_truoc_khoi_phuc', JSON.stringify(S)); } catch (e) {}
  S = obj.data;
  if (!S.settings) S.settings = { rate: 0.85, voice: '', sfx: true };
  save(); toast('Đã khôi phục xong.'); redo();
}

function Parent() {
  const s = S.settings, kids = S.profiles.length, cur = me();
  if (!PTABS.some(t => t[0] === PTAB)) PTAB = 'kids';
  const pend = S.profiles.reduce((n, p) => n + (p.redeem || []).filter(r => r.status === 'pending').length, 0);
  const badge = k => k === 'kids' && kids ? ` <i>${kids}</i>` : k === 'gift' && pend ? ` <i title="Quà đang chờ trao">${pend}</i>` : '';
  show('Góc phụ huynh', `
    <div class="pwho">${cur ? `<span class="pav">${cur.avatar}</span><div><small>Đang học</small><b>${esc(cur.name)}</b></div>` : '<div><small>Chưa chọn bạn học</small></div>'}<button class="btn" data-on="who">👥 Đổi bạn học</button></div>
    <nav class="ptabs" role="tablist" aria-label="Các mục">${PTABS.map(([k, ico, t]) => `<button role="tab" aria-selected="${k === PTAB}" class="${k === PTAB ? 'on' : ''}" data-on="ptab" data-arg="${k}"><span>${ico}</span>${t}${badge(k)}</button>`).join('')}</nav>
    <div class="ppanel">${parentPanel(PTAB, s)}</div>`, {
    ptab: k => { PTAB = k; Parent(); window.scrollTo(0, 0); },
    pedit: id => go(ProfileForm, id),
    day: a => { const [pid, k] = a.split('|'), p = S.profiles.find(x => x.id === pid); if (p) toast(`${k.split('-').reverse().join('/')}: ${(p.days || {})[k] || 0} bài${minsOf(p, k) ? ', ' + minsOf(p, k) + ' phút' : ''}`); },
    prep: async id => {
      const p = S.profiles.find(x => x.id === id); if (!p) return; const text = reportText(p); let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
      if (!ok) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); }
      if (ok) toast('Đã sao chép báo cáo. Dán vào Zalo hoặc tin nhắn để gửi.'); else prompt('Sao chép báo cáo này:', text);
    },
    goset: k => { PTAB = 'set'; PSET_OPEN.add(k); Parent(); window.scrollTo(0, 0); },
    test: () => { sfx('ok'); speak('Hello! I am your English friend. Let\'s learn together!'); },
    word: w => speak(w, null, 0.85),
    mtest: async (_, el) => {
      if (micGate()) { $('#mres').innerHTML = `<div class="sayres no"><p>${esc(GATE_MSG[micGate()])}</p></div>`; return; }
      stopSpeak(); el.disabled = true; el.textContent = '👂 Bố mẹ nói: “Hello, my name is Anna”';
      const H0 = H, r = await listen({ max: 6000 });
      if (H !== H0) return;
      el.disabled = false; el.textContent = '🎤 Thử micro';
      $('#mres').innerHTML = r.alts.length ? `<div class="sayres ok"><b>✅ Micro hoạt động.</b><small>Máy nghe thấy: “${esc(r.alts[0])}”${ASR.local === 'available' ? ' · chấm trên máy' : ''}</small></div>`
        : `<div class="sayres no"><p>${esc(ERR_MSG[r.err] || ERR_MSG['no-speech'])}</p></div>`;
    },
    minst: async (_, el) => {
      el.disabled = true; el.textContent = '⏳ Đang tải…';
      const ok = await installLocal(); await checkLocal();
      toast(ok && ASR.local === 'available' ? 'Đã tải xong gói nhận dạng tiếng Anh.' : 'Chưa tải được. Bố mẹ thử lại khi có internet.');
      if (H.minst) redo();
    },
    fbtest: async () => { await sayGame('gOk'); await wait(300); await sayGame('gNoListen', null, 'apple'); await wait(300); sayResult('ok'); },
    mclr: id => { const p = S.profiles.find(x => x.id === id); if (p) { p.say = {}; save(); redo(); } },
    pin: () => go(PinSetup, true),
    bkcopy: async () => {
      const code = backupCode(), t = $('#bkt'); let ok = false;
      try { await navigator.clipboard.writeText(code); ok = true; } catch (e) {}
      if (!ok) { t.value = code; t.focus(); t.select(); try { ok = document.execCommand('copy'); } catch (e) {} }
      if (ok) { S.settings.lastBackup = Date.now(); save(); }
      toast(ok ? 'Đã sao chép. Dán vào nơi an toàn nhé.' : 'Không tự sao chép được. Mã đang hiện trong ô, hãy chọn hết rồi sao chép.');
      if (!ok) t.value = code; else redo();
    },
    bkfile: () => {
      const code = backupCode(), d = new Date(), pad = n => String(n).padStart(2, '0');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' }));
      a.download = `englishkids-saoluu-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.txt`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      S.settings.lastBackup = Date.now(); save();
      toast('Đã tải file. Nếu máy không tải được, hãy dùng nút “Sao chép mã”.');
    },
    bkrestore: () => restoreBackup($('#bkt').value),
    who: () => { S.current = null; save(); STACK = []; go(Profiles); },
    reset: id => { const p = S.profiles.find(x => x.id === id); if (confirm(`Xóa toàn bộ sao, xu, sticker và huy hiệu của ${p.name}? Không khôi phục được.`)) { p.stars = {}; p.weak = {}; p.wk = {}; p.certs = {}; p.stickers = []; p.coins = 0; p.freeSt = 0; p.badges = []; p.days = {}; p.mission = {}; p.redeem = []; delete p.exams; delete p.place; save(); redo(); } },
    book: id => go(ProgressBook, null, id),
    ...parentRewardsHandlers(),
    del: id => { const p = S.profiles.find(x => x.id === id); if (confirm(`Xóa bạn học ${p.name} và toàn bộ kết quả? Không khôi phục được.`)) { S.profiles = S.profiles.filter(x => x.id !== id); if (S.current === id) S.current = null; save(); redo(); } }
  }, { noProfile: true });
  app.querySelectorAll('[data-lv]').forEach(el => el.onchange = () => {
    const p = S.profiles.find(x => x.id === el.dataset.lv);
    p.level = el.value; save(); toast(`${p.name} học ${el.value} từ bây giờ`); redo();
  });
  const on = (id, ev, f) => { const el = $(id); if (el) el[ev] = f; };
  app.querySelectorAll('details.pkid').forEach(d => d.addEventListener('toggle', () => { d.open ? PKID_OPEN.add(d.dataset.id) : PKID_OPEN.delete(d.dataset.id); }));
  app.querySelectorAll('details.pf').forEach(d => d.addEventListener('toggle', () => { d.open ? PSET_OPEN.add(d.dataset.k) : PSET_OPEN.delete(d.dataset.k); }));
  on('#bkf', 'onchange', e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { $('#bkt').value = String(r.result || ''); restoreBackup($('#bkt').value); };
    r.readAsText(f);
  });
  on('#vc', 'onchange', e => { s.voice = e.target.value; save(); });
  on('#rt', 'oninput', e => { s.rate = +e.target.value; $('#rtv').textContent = s.rate; save(); });
  on('#sf', 'onchange', e => { s.sfx = e.target.checked; save(); });
  on('#fb', 'onchange', e => { s.fb = e.target.value; save(); });
  on('#mm', 'onchange', e => { s.mic = e.target.value === 'off' ? '' : e.target.value; save(); });
  on('#ml', 'onchange', async e => { s.micLang = e.target.value; save(); await checkLocal(); if (H.mtest) redo(); });
  on('#ms', 'onchange', e => { s.micStrict = e.target.value; save(); });
}

/* ---------------- Khởi động ---------------- */
/* Cài như ứng dụng (PWA): chỉ chạy khi mở qua http(s), không chạy khi nhấp đúp file */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.IS_NATIVE) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
/* 4.2: đếm số giây con đang học mỗi ngày (chỉ khi màn hình mở, con vừa chạm trong 60 giây, và không ở Góc phụ huynh) */
let LAST_ACT = Date.now(), SEC_TICK = 0;
['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => { LAST_ACT = Date.now(); }, { passive: true }));
setInterval(() => {
  const p = me(), top = STACK[STACK.length - 1];
  if (!p || document.hidden || Date.now() - LAST_ACT > 60000) return;
  if (top && ['Parent', 'ParentGate', 'PinSetup', 'ProfileForm'].includes(top.fn.name)) return;
  p.sec = p.sec || {}; const k = dkey(); p.sec[k] = (p.sec[k] || 0) + 10;
  if (++SEC_TICK % 3 === 0) save();
}, 10000);

go(me() ? Levels : Profiles);
