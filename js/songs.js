/* =====================================================================
   BÀI HÁT TIẾNG ANH — nghe giai điệu, chữ chạy sáng theo nhạc, hát theo
   - 10 bài đồng dao truyền thống. Nhạc được tạo bằng Web Audio: không cần file mp3,
     không cần internet.
   - Cách thêm bài: mỗi câu = [lời, nghĩa tiếng Việt, nốt].
       lời : các âm tiết cách nhau bằng dấu cách; âm tiết trong cùng một từ nối bằng "-"
       nốt : mỗi âm tiết một nốt, dạng  C4  (1 phách)  hoặc  C4:2  (2 phách), C4:.5 (nửa phách)
   ===================================================================== */
'use strict';

const SONGS = [
  { id: 'twinkle', icon: '⭐', title: 'Twinkle, Twinkle, Little Star', vi: 'Ngôi sao nhỏ lấp lánh', bpm: 100, lines: [
    ['Twin-kle, twin-kle, lit-tle star,', 'Lấp lánh, lấp lánh, ngôi sao nhỏ,', 'C4 C4 G4 G4 A4 A4 G4:2'],
    ['How I won-der what you are!', 'Em tự hỏi bạn là gì thế!', 'F4 F4 E4 E4 D4 D4 C4:2'],
    ['Up a-bove the world so high,', 'Ở trên thế gian cao thật cao,', 'G4 G4 F4 F4 E4 E4 D4:2'],
    ['Like a dia-mond in the sky.', 'Như viên kim cương trên bầu trời.', 'G4 G4 F4 F4 E4 E4 D4:2'],
    ['Twin-kle, twin-kle, lit-tle star,', 'Lấp lánh, lấp lánh, ngôi sao nhỏ,', 'C4 C4 G4 G4 A4 A4 G4:2'],
    ['How I won-der what you are!', 'Em tự hỏi bạn là gì thế!', 'F4 F4 E4 E4 D4 D4 C4:2'] ] },
  { id: 'abc', icon: '🔤', title: 'The ABC Song', vi: 'Bài hát bảng chữ cái', bpm: 100, lines: [
    ['A B C D E F G,', 'A B C D E F G,', 'C4 C4 G4 G4 A4 A4 G4:2'],
    ['H I J K L M N O P,', 'H I J K L M N O P,', 'F4 F4 E4 E4 D4:.5 D4:.5 D4:.5 D4:.5 C4:2'],
    ['Q R S, T U V,', 'Q R S, T U V,', 'G4 G4 F4:2 E4 E4 D4:2'],
    ['W, X, Y and Z.', 'W, X, Y và Z.', 'G4:2 F4:2 E4 E4 D4:2'],
    ['Now I know my A B Cs,', 'Giờ em đã thuộc A B C,', 'C4 C4 G4 G4 A4 A4 G4:2'],
    ["Next time won't you sing with me?", 'Lần sau bạn hát cùng em nhé?', 'F4 F4 E4 E4 D4 D4 C4:2'] ] },
  { id: 'mary', icon: '🐑', title: 'Mary Had a Little Lamb', vi: 'Mary có chú cừu nhỏ', bpm: 108, lines: [
    ['Ma-ry had a lit-tle lamb,', 'Mary có một chú cừu nhỏ,', 'E4 D4 C4 D4 E4 E4 E4:2'],
    ['Lit-tle lamb, lit-tle lamb.', 'Chú cừu nhỏ, chú cừu nhỏ.', 'D4 D4 D4:2 E4 G4 G4:2'],
    ['Ma-ry had a lit-tle lamb,', 'Mary có một chú cừu nhỏ,', 'E4 D4 C4 D4 E4 E4 E4'],
    ['Its fleece was white as snow.', 'Lông chú trắng như tuyết.', 'E4 D4 D4 E4 D4 C4:4'] ] },
  { id: 'row', icon: '🚣', title: 'Row, Row, Row Your Boat', vi: 'Chèo thuyền nào', bpm: 100, lines: [
    ['Row, row, row your boat,', 'Chèo, chèo, chèo thuyền nào,', 'C4:1.5 C4:1.5 C4 D4:.5 E4:1.5'],
    ['Gent-ly down the stream.', 'Nhẹ nhàng xuôi dòng suối.', 'E4 D4:.5 E4 F4:.5 G4:3'],
    ['Mer-ri-ly, mer-ri-ly, mer-ri-ly, mer-ri-ly,', 'Vui quá, vui quá, vui quá, vui quá,', 'C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5'],
    ['Life is but a dream.', 'Đời như một giấc mơ.', 'G4 F4:.5 E4 D4:.5 C4:3'] ] },
  { id: 'london', icon: '🌉', title: 'London Bridge', vi: 'Cầu London', bpm: 108, lines: [
    ['Lon-don Bridge is fall-ing down,', 'Cầu London đang đổ xuống,', 'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2'],
    ['Fall-ing down, fall-ing down.', 'Đổ xuống, đổ xuống.', 'D4 E4 F4:2 E4 F4 G4:2'],
    ['Lon-don Bridge is fall-ing down,', 'Cầu London đang đổ xuống,', 'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2'],
    ['My fair la-dy!', 'Cô nương xinh đẹp ơi!', 'D4:2 G4:2 E4 C4:3'] ] },
  { id: 'sleeping', icon: '😴', title: 'Are You Sleeping?', vi: 'Bạn còn ngủ à?', bpm: 112, lines: [
    ['Are you sleep-ing?', 'Bạn đang ngủ à?', 'C4 D4 E4 C4'],
    ['Are you sleep-ing?', 'Bạn đang ngủ à?', 'C4 D4 E4 C4'],
    ['Bro-ther John,', 'Anh John ơi,', 'E4 F4 G4:2'],
    ['Bro-ther John?', 'Anh John ơi?', 'E4 F4 G4:2'],
    ['Morn-ing bells are ring-ing,', 'Chuông sáng đang reo,', 'G4:.5 A4:.5 G4:.5 F4:.5 E4 C4'],
    ['Morn-ing bells are ring-ing.', 'Chuông sáng đang reo.', 'G4:.5 A4:.5 G4:.5 F4:.5 E4 C4'],
    ['Ding, dang, dong!', 'Kính, coong, boong!', 'C4 G3 C4:2'],
    ['Ding, dang, dong!', 'Kính, coong, boong!', 'C4 G3 C4:2'] ] },
  { id: 'buns', icon: '🥐', title: 'Hot Cross Buns', vi: 'Bánh nóng đây', bpm: 100, lines: [
    ['Hot cross buns!', 'Bánh nóng đây!', 'E4 D4 C4:2'],
    ['Hot cross buns!', 'Bánh nóng đây!', 'E4 D4 C4:2'],
    ['One a pen-ny, two a pen-ny,', 'Một xu một cái, một xu hai cái,', 'C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5'],
    ['Hot cross buns!', 'Bánh nóng đây!', 'E4 D4 C4:2'] ] },
  { id: 'farm', icon: '🐮', title: 'Old MacDonald Had a Farm', vi: 'Bác MacDonald có nông trại', bpm: 112, lines: [
    ['Old Mac-Don-ald had a farm,', 'Bác MacDonald có một nông trại,', 'G4 G4 G4 D4 E4 E4 D4:2'],
    ['E I E I O!', 'I ai i ai ô!', 'B4 B4 A4 A4 G4:3'],
    ['And on that farm he had a cow,', 'Ở trại đó bác có một con bò,', 'D4 G4 G4 G4 D4 E4 E4 D4:2'],
    ['E I E I O!', 'I ai i ai ô!', 'B4 B4 A4 A4 G4:3'],
    ['With a moo moo here,', 'Ụm bò ở đây,', 'D4:.5 D4:.5 G4 G4 G4:2'],
    ['And a moo moo there!', 'Và ụm bò ở kia!', 'D4:.5 D4:.5 G4 G4 G4:2'],
    ['Old Mac-Don-ald had a farm,', 'Bác MacDonald có một nông trại,', 'G4 G4 G4 D4 E4 E4 D4:2'],
    ['E I E I O!', 'I ai i ai ô!', 'B4 B4 A4 A4 G4:3'] ] },
  { id: 'jingle', icon: '🔔', title: 'Jingle Bells', vi: 'Chuông ngân vang (Giáng sinh)', bpm: 120, lines: [
    ['Jin-gle bells,', 'Chuông leng keng,', 'E4 E4 E4:2'],
    ['Jin-gle bells,', 'Chuông leng keng,', 'E4 E4 E4:2'],
    ['Jin-gle all the way!', 'Ngân suốt dọc đường!', 'E4 G4 C4:1.5 D4:.5 E4:4'],
    ['Oh what fun it is to ride', 'Ôi vui biết bao khi được ngồi', 'F4 F4 F4:1.5 F4:.5 F4 E4 E4'],
    ['In a one-horse o-pen sleigh, hey!', 'Trên xe trượt tuyết ngựa kéo, hey!', 'E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2'],
    ['Jin-gle bells,', 'Chuông leng keng,', 'E4 E4 E4:2'],
    ['Jin-gle bells,', 'Chuông leng keng,', 'E4 E4 E4:2'],
    ['Jin-gle all the way!', 'Ngân suốt dọc đường!', 'E4 G4 C4:1.5 D4:.5 E4:4'],
    ['Oh what fun it is to ride', 'Ôi vui biết bao khi được ngồi', 'F4 F4 F4:1.5 F4:.5 F4 E4 E4'],
    ['In a one-horse o-pen sleigh!', 'Trên xe trượt tuyết ngựa kéo!', 'E4:.5 E4:.5 G4 G4 F4 D4 C4:4'] ] },
  { id: 'birthday', icon: '🎂', title: 'Happy Birthday to You', vi: 'Chúc mừng sinh nhật', bpm: 92, lines: [
    ['Hap-py birth-day to you,', 'Chúc mừng sinh nhật bạn,', 'G4:.75 G4:.25 A4 G4 C5 B4:2'],
    ['Hap-py birth-day to you,', 'Chúc mừng sinh nhật bạn,', 'G4:.75 G4:.25 A4 G4 D5 C5:2'],
    ['Hap-py birth-day dear my friend,', 'Chúc mừng sinh nhật bạn thân yêu,', 'G4:.75 G4:.25 G5 E5 C5 B4 A4:2'],
    ['Hap-py birth-day to you!', 'Chúc mừng sinh nhật bạn!', 'F5:.75 F5:.25 E5 C5 D5 C5:3'] ] }
];

/* ---------------- Phân tích lời + nốt ---------------- */
function noteFreq(n) {
  const m = /^([A-G])(\d)$/.exec(n);
  const semi = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (+m[2] + 1) * 12;
  return 440 * Math.pow(2, (semi - 69) / 12);
}
function parseLine([text, vi, notes]) {
  const ns = notes.trim().split(/\s+/).map(s => { const [n, d] = s.split(':'); return { f: noteFreq(n), d: d ? +d : 1 }; });
  const words = text.split(' ').map(w => w.split('-'));
  return { words, vi, notes: ns, plain: text.replace(/-/g, '') };
}

/* ---------------- Phát nhạc ---------------- */
let SONG_RUN = null;               // lượt phát đang chạy: { nodes, raf, timers, end }
function stopSong() {
  const r = SONG_RUN; if (!r) return;
  SONG_RUN = null;
  cancelAnimationFrame(r.raf);
  r.nodes.forEach(o => { try { o.stop(); o.disconnect(); } catch (e) {} });
  app.querySelectorAll('.sy.on').forEach(el => el.classList.remove('on'));
  app.querySelectorAll('.sline').forEach(el => el.classList.remove('on', 'you'));
}
function tone(run, f, t, dur, vol) {
  const g = AC.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.025);
  g.gain.exponentialRampToValueAtTime(vol * 0.45, t + dur * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(AC.destination);
  [[1, 'triangle', 1], [2, 'sine', 0.25]].forEach(([mul, type, amp]) => {
    const o = AC.createOscillator(), og = AC.createGain();
    o.type = type; o.frequency.value = f * mul; og.gain.value = amp;
    o.connect(og).connect(g); o.start(t); o.stop(t + dur + 0.02);
    run.nodes.push(o);
  });
}
/* ---------------- Nhạc đệm (4.3): trống, bass, hợp âm chạy theo giai điệu ---------------- */
const BACK_MODES = [['band', '🥁 Có trống'], ['soft', '🎹 Nhẹ nhàng'], ['off', '🔇 Chỉ giai điệu']];
const CHORDS = { C: [0, 4, 7], F: [5, 9, 0], G: [7, 11, 2] };
let NOISE = null;
function backMode() { return ((S.settings || {}).songBack) || 'band'; }
function chordFor(f, prev) {
  const pc = ((Math.round(12 * Math.log2(f / 440)) + 9) % 12 + 12) % 12;
  if (prev && CHORDS[prev].includes(pc)) return prev;
  return ['C', 'G', 'F'].find(c => CHORDS[c].includes(pc)) || 'C';
}
const ROOT_SEMI = { C: 0, F: 5, G: 7 };
const semiFreq = s => 440 * Math.pow(2, (s - 57) / 12);       // s: số nửa cung tính từ C4 = 0... (A4 = 9)
function env(run, type, f, t, dur, vol) {
  const g = AC.createGain(), o = AC.createOscillator();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.type = type; o.frequency.value = f; o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.02); run.nodes.push(o);
}
function kick(run, t, vol) {
  const g = AC.createGain(), o = AC.createOscillator();
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.2); run.nodes.push(o);
}
function hat(run, t, vol) {
  if (!NOISE) { NOISE = AC.createBuffer(1, AC.sampleRate * 0.1, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = AC.createBufferSource(), hp = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = NOISE; hp.type = 'highpass'; hp.frequency.value = 7000;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  s.connect(hp).connect(g).connect(AC.destination); s.start(t); s.stop(t + 0.08); run.nodes.push(s);
}
/* xếp nhạc đệm cho một câu: from..to là giờ (giây) bắt đầu/kết thúc câu; notes đã có thời gian a, b */
function planBack(run, mode, from, to, beat, marks, scale) {
  if (mode === 'off') return;
  let prev = null;
  for (let b = 0, tt = from; tt < to - 0.01; b++, tt += beat) {
    const m = marks.find(x => tt >= x.a - 0.001 && tt < x.b - 0.001) || marks.filter(x => x.a <= tt).pop();
    const f = m ? m.f : 261.63;
    const ch = chordFor(f, prev); prev = ch;
    const root = ROOT_SEMI[ch], beat4 = b % 4;
    if (beat4 === 0 || beat4 === 2) run.back.push(() => env(run, 'triangle', semiFreq(root + 36), tt0(tt), beat * 0.9, 0.17 * scale));
    if (beat4 === 1 || beat4 === 3 || mode === 'soft') CHORDS[ch].forEach((s, k) => run.back.push(() => env(run, 'sine', semiFreq(s + 48), tt0(tt) + k * 0.012, beat * 0.8, 0.05 * scale)));
    if (mode === 'band') {
      if (beat4 === 0 || beat4 === 2) run.back.push(() => kick(run, tt0(tt), 0.22 * scale));
      run.back.push(() => hat(run, tt0(tt), (beat4 % 2 ? 0.05 : 0.03) * scale));
      run.back.push(() => hat(run, tt0(tt) + beat / 2, 0.022 * scale));
    }
  }
}
let T0 = 0; const tt0 = a => T0 + a;
/* steps: [{ i: số câu, vol: âm lượng giai điệu, you: true nếu là lượt của con }] */
function playSteps(lines, steps, bpm, onEnd) {
  stopSpeak();
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== 'running') AC.resume();
  } catch (e) { toast('Máy không phát được nhạc'); return; }
  const run = { nodes: [], raf: 0, plan: [], back: [] }, mode = backMode();
  SONG_RUN = run;
  const beat = 60 / bpm, marks = [], spans = [];
  let t = 0.25;
  steps.forEach(st => {
    const from = t;
    lines[st.i].notes.forEach((n, k) => {
      const dur = n.d * beat;
      marks.push({ a: t, b: t + dur, i: st.i, k, f: n.f });
      run.plan.push([n.f, t, dur * 0.96, st.vol]);
      t += dur;
    });
    planBack(run, mode, from, t, beat, marks.filter(x => x.a >= from && x.a < t), st.you ? 1.2 : 1);
    spans.push({ a: from, b: t, i: st.i, you: !!st.you });
    t += beat;
  });
  const t0 = AC.currentTime;
  T0 = t0;
  run.plan.forEach(([f, a, d, v]) => tone(run, f, t0 + a, d, v));
  run.back.forEach(fn => fn());
  let curLine = -1, curMark = null, curSpan = null;
  const frame = () => {
    if (SONG_RUN !== run) return;
    const now = AC.currentTime - t0;
    const sp = spans.find(s => now >= s.a - 0.15 && now < s.b + beat - 0.15) || null;
    if (sp !== curSpan) {
      curSpan = sp;
      app.querySelectorAll('.sline').forEach((el, j) => {
        el.classList.toggle('on', !!sp && j === sp.i && !sp.you);
        el.classList.toggle('you', !!sp && j === sp.i && sp.you);
      });
      if (sp && sp.i !== curLine) {
        curLine = sp.i;
        const el = app.querySelectorAll('.sline')[curLine];
        if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      const turn = $('#turn');
      if (turn) turn.textContent = !sp ? '' : sp.you ? '🎤 Đến lượt con hát!' : '👂 Con nghe nhé';
    }
    const mk = marks.find(m => now >= m.a && now < m.b) || null;
    if (mk !== curMark) {
      curMark = mk;
      app.querySelectorAll('.sy.on').forEach(el => el.classList.remove('on'));
      if (mk) { const el = app.querySelector(`.sy[data-p="${mk.i}-${mk.k}"]`); if (el) el.classList.add('on'); }
    }
    if (now > t) { stopSong(); const turn = $('#turn'); if (turn) turn.textContent = ''; onEnd && onEnd(); return; }
    run.raf = requestAnimationFrame(frame);
  };
  run.raf = requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSong(); });

/* ---------------- Màn hình ---------------- */
function SongList() {
  show('Bài hát tiếng Anh', `
    <p class="lead">Con chọn một bài để nghe và hát theo nhé!</p>
    <div class="grid wide">${SONGS.map((s, i) => `<button class="tile" data-on="open" data-arg="${i}">${starStr(best(`SONG|${s.id}`))}
      <span class="ico">${s.icon}</span><b>${esc(s.title)}</b><small>${esc(s.vi)}</small></button>`).join('')}</div>`,
  { open: i => go(SongPage, +i) });
}
function SongPage(idx) {
  const s = SONGS[idx], lines = s.lines.map(parseLine), key = `SONG|${s.id}`;
  let slow = false, heard = false;
  const got = () => { heard = true; };
  const bpm = () => s.bpm * (slow ? 0.75 : 1);
  const all = f => lines.flatMap((_, i) => f(i));
  const lineHtml = (l, i) => {
    let k = 0;
    const en = l.words.map(syl => `<span class="sw">${syl.map(x => `<span class="sy" data-p="${i}-${k++}">${esc(x)}</span>`).join('')}</span>`).join(' ');
    return `<button class="sline" data-on="one" data-arg="${i}"><span class="en">${en}</span><small class="vi">${esc(l.vi)}</small></button>`;
  };
  const read = () => {
    stopSong(); stopSpeak();
    speakSeq(lines.map(l => l.plain), () => got() || app.querySelectorAll('.sline').forEach(el => el.classList.remove('on')),
      i => app.querySelectorAll('.sline').forEach((el, j) => el.classList.toggle('on', j === i)));
  };
  show(s.title, `
    <div class="stage">
      <div class="songtop"><span class="songico">${s.icon}</span><b id="turn"></b></div>
      <div class="ctrl songctrl">
        <button class="btn sun" data-on="listen">▶️ Nghe nhạc</button>
        <button class="btn" data-on="echo">🦜 Hát theo từng câu</button>
        <button class="btn mic" data-on="karaoke">🎤 Con tự hát</button>
        <button class="btn ghost" data-on="read">🗣️ Nghe đọc lời</button>
        <button class="btn ghost" data-on="stop">⏹ Dừng</button>
      </div>
      <div class="ctrl songopts">
        <button class="mini" data-on="speed">🐰 Tốc độ thường</button>
        <button class="mini" data-on="back">${BACK_MODES.find(m => m[0] === backMode())[1]}</button>
        <button class="mini" data-on="vi">🇻🇳 Ẩn nghĩa</button>
      </div>
      <div class="lines slines">${lines.map(lineHtml).join('')}</div>
      <p class="cap">Chạm vào một câu để nghe riêng câu đó. “Con tự hát”: nhạc nhỏ, chữ sáng đến đâu con hát đến đó.</p>
      <button class="btn" data-on="done">✔ Con hát xong rồi</button>
    </div>`, {
    listen: () => playSteps(lines, all(i => [{ i, vol: 0.22 }]), bpm(), got),
    echo: () => playSteps(lines, all(i => [{ i, vol: 0.22 }, { i, vol: 0.06, you: true }]), bpm(), got),
    karaoke: () => playSteps(lines, all(i => [{ i, vol: 0.07, you: true }]), bpm(), got),
    one: i => playSteps(lines, [{ i: +i, vol: 0.22 }], bpm()),
    read,
    back: (_, el) => { const i = (BACK_MODES.findIndex(m => m[0] === backMode()) + 1) % BACK_MODES.length; S.settings.songBack = BACK_MODES[i][0]; save(); el.textContent = BACK_MODES[i][1]; toast('Nhạc đệm: ' + BACK_MODES[i][1].replace(/^\S+\s/, '')); },
    stop: () => { stopSpeak(); const t = $('#turn'); if (t) t.textContent = ''; },
    speed: (_, el) => { slow = !slow; stopSpeak(); el.textContent = slow ? '🐢 Tốc độ chậm' : '🐰 Tốc độ thường'; },
    vi: (_, el) => { const off = $('.slines').classList.toggle('novi'); el.textContent = off ? '🇻🇳 Hiện nghĩa' : '🇻🇳 Ẩn nghĩa'; },
    done: () => heard ? finish(key, 3, [SongPage, idx]) : toast('Con nghe hoặc hát hết bài một lần đã nhé')
  });
}
