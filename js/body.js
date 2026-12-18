/* =====================================================================
   2.3 — Cơ thể của bé: tranh chạm để nghe · tìm trên người · gắn tên
   ===================================================================== */
'use strict';

/* từ, nghĩa, bên đặt nhãn (-1 trái, 1 phải), y của nhãn, điểm trên người [x, y], có trong bộ dễ cho L1–L2 */
const BODY = [
  ['hair', 'tóc', 1, 58, [222, 64], 1],
  ['head', 'đầu', -1, 76, [146, 108], 1],
  ['eye', 'mắt', 1, 116, [232, 130], 1],
  ['ear', 'tai', -1, 142, [116, 146], 1],
  ['nose', 'mũi', 1, 172, [201, 158], 1],
  ['mouth', 'miệng', -1, 198, [193, 184], 1],
  ['neck', 'cổ', 1, 226, [205, 222], 0],
  ['chest', 'ngực', -1, 266, [184, 270], 0],
  ['arm', 'cánh tay', 1, 288, [285, 298], 0],
  ['stomach', 'bụng', -1, 318, [187, 326], 0],
  ['hand', 'bàn tay', 1, 362, [326, 360], 1],
  ['leg', 'chân', -1, 440, [176, 444], 1],
  ['knee', 'đầu gối', 1, 486, [224, 488], 0],
  ['foot', 'bàn chân', -1, 536, [152, 554], 1],
  ['toe', 'ngón chân', 1, 564, [270, 563], 0]
].map(([w, m, side, ly, at, easy]) => ({ w, m, side, ly, at, easy }));
const Cap = w => w[0].toUpperCase() + w.slice(1);
const bodyPool = () => ['L1', 'L2'].includes(me().level) ? BODY.filter(x => x.easy) : BODY;
const bodyAsk = x => `Where is the ${x.w}?`;

/* hình bé (vẽ bằng SVG, chạy offline) */
const BODY_BOY = `
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M160 250 L88 342 M240 250 L312 342" stroke="#f5c29b" stroke-width="28" fill="none"/>
    <g fill="#f5c29b"><circle cx="74" cy="360" r="26"/><circle cx="326" cy="360" r="26"/></g>
    <path d="M58 366 v12 M70 371 v12 M82 371 v12 M342 366 v12 M330 371 v12 M318 371 v12" stroke="#dc9f78" stroke-width="3" fill="none"/>
    <path d="M176 410 V542 M224 410 V542" stroke="#f5c29b" stroke-width="30" fill="none"/>
    <path d="M214 486 q10 9 20 0 M166 486 q10 9 20 0" stroke="#dc9f78" stroke-width="3" fill="none"/>
    <g fill="#f5c29b">
      <ellipse cx="156" cy="556" rx="38" ry="19"/><ellipse cx="244" cy="556" rx="38" ry="19"/>
      <circle cx="123" cy="563" r="10"/><circle cx="135" cy="569" r="8"/><circle cx="148" cy="572" r="7"/>
      <circle cx="277" cy="563" r="10"/><circle cx="265" cy="569" r="8"/><circle cx="252" cy="572" r="7"/>
    </g>
    <rect x="183" y="195" width="34" height="50" rx="10" fill="#eab088"/>
    <path d="M150 232 Q200 252 250 232 L272 262 L246 290 V365 H154 V290 L128 262 Z" fill="#7b6cf6"/>
    <path d="M180 239 Q200 260 220 239" stroke="#3b2a9e" stroke-width="4" fill="none"/>
    <circle cx="200" cy="327" r="4" fill="#3b2a9e"/>
    <path d="M152 355 H248 L256 425 H206 L200 390 L194 425 H144 Z" fill="#2f9e66"/>
    <g fill="#f5c29b"><circle cx="116" cy="146" r="27"/><circle cx="284" cy="146" r="27"/></g>
    <path d="M110 134 q18 10 4 28 M290 134 q-18 10 -4 28" stroke="#dc9f78" stroke-width="4" fill="none"/>
    <circle cx="200" cy="135" r="84" fill="#f5c29b"/>
    <path d="M116 134 C98 14 302 14 284 134 C276 100 260 92 246 98 C236 72 214 82 206 96 C192 70 166 78 158 98 C142 88 124 100 116 134 Z" fill="#5a3825"/>
    <path d="M152 106 q15 -10 30 0 M218 106 q15 -10 30 0" stroke="#5a3825" stroke-width="5" fill="none"/>
    <g fill="#fff"><ellipse cx="167" cy="132" rx="19" ry="22"/><ellipse cx="233" cy="132" rx="19" ry="22"/></g>
    <g fill="#33261f"><circle cx="169" cy="136" r="12"/><circle cx="231" cy="136" r="12"/></g>
    <g fill="#fff"><circle cx="174" cy="130" r="4.5"/><circle cx="236" cy="130" r="4.5"/></g>
    <path d="M192 158 q8 11 17 0" stroke="#c9825a" stroke-width="5" fill="none"/>
    <path d="M160 176 Q200 224 240 176 Q200 190 160 176 Z" fill="#c43d4d"/>
    <path d="M168 179 Q200 190 232 179 Q200 184 168 179 Z" fill="#fff" stroke="#fff" stroke-width="3"/>
    <g fill="#f08a8a" opacity=".45"><circle cx="142" cy="175" r="15"/><circle cx="258" cy="175" r="15"/></g>
  </g>`;

/* bé gái: cùng dáng, đổi tóc buộc hai bên, nơ, áo hồng và váy */
const BODY_GIRL = BODY_BOY
  .replace('fill="#7b6cf6"', 'fill="#ff7eb6"').replace('stroke="#3b2a9e" stroke-width="4"', 'stroke="#c2307a" stroke-width="4"')
  .replace('<circle cx="200" cy="327" r="4" fill="#3b2a9e"/>', '')
  .replace(/<path d="M152 355 H248[^>]*\/>/, '<path d="M150 352 H250 L284 432 H116 Z" fill="#a259e6"/><path d="M150 352 H250" stroke="#7d3fc4" stroke-width="5" fill="none"/>')
  .replace('<path d="M152 106 q15 -10 30 0', '<path d="M120 80 C76 82 70 118 88 132 C104 120 112 108 124 100 Z M280 80 C324 82 330 118 312 132 C296 120 288 108 276 100 Z" fill="#5a3825"/><g fill="#ff4f9a"><circle cx="118" cy="96" r="7"/><circle cx="282" cy="96" r="7"/><ellipse cx="238" cy="52" rx="17" ry="10" transform="rotate(-20 238 52)"/><ellipse cx="266" cy="64" rx="17" ry="10" transform="rotate(30 266 64)"/><circle cx="252" cy="58" r="7"/></g><path d="M148 112 l-9 -7 M158 108 l-5 -10 M242 108 l5 -10 M252 112 l9 -7" stroke="#33261f" stroke-width="3.5" fill="none"/><path d="M152 106 q15 -10 30 0');
const bodyArt = () => (me() && me().gender === 'girl') ? BODY_GIRL : BODY_BOY;

/* o: { labels: hiện nhãn, on: từ đang chọn, dots: hiện chấm, ok / no / hint: từ cần tô } */
function bodySvg(o) {
  const marks = BODY.map(x => {
    const [px, py] = x.at;
    let out = '';
    if (o.labels) {
      const on = o.on === x.w, l = x.side < 0 ? -92 : 376;
      out += `<g class="blabel ${on ? 'on' : ''} ${(o.seen || []).includes(x.w) ? 'seen' : ''}">
        <line x1="${x.side < 0 ? l + 116 : l}" y1="${x.ly}" x2="${px}" y2="${py}"/>
        <rect x="${l}" y="${x.ly - 19}" width="116" height="38" rx="12"/>
        <text x="${l + 58}" y="${x.ly + 7}" text-anchor="middle">${Cap(x.w)}</text></g>`;
    }
    const cls = o.ok === x.w ? 'ok' : o.no === x.w ? 'no' : o.hint === x.w || o.on === x.w ? 'hint' : '';
    if (cls || (o.dots && (!o.pool || o.pool.includes(x)))) out += `<circle class="bdot ${cls}" cx="${px}" cy="${py}" r="${cls ? 21 : 14}"/>`;
    return out;
  }).join('');
  return `<svg class="bodysvg ${o.labels ? '' : 'nolabel'}" data-on="tap" viewBox="${o.labels ? '-98 22 596 572' : '30 30 340 562'}" role="img" aria-label="Tranh cơ thể của bé">${bodyArt()}${marks}</svg>`;
}
/* điểm chạm → bộ phận gần nhất (tính cả nhãn), xa quá thì bỏ qua */
function bodyHit(e, list, labels) {
  const svg = app.querySelector('.bodysvg'), m = svg && svg.getScreenCTM();
  if (!m) return null;
  const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
  if (labels) {
    const t = list.find(x => Math.abs(q.y - x.ly) <= 21 && (x.side < 0 ? q.x <= 30 : q.x >= 370));
    if (t) return t;
  }
  let bestX = null, bd = 48;
  list.forEach(x => {
    // tay, tai, chân... có hai bên: tính cả điểm đối xứng
    [x.at[0], 400 - x.at[0]].forEach(px => {
      const d = Math.hypot(q.x - px, q.y - x.at[1]);
      if (d < bd) { bd = d; bestX = x; }
    });
  });
  return bestX;
}

function BodyHome() {
  const acts = [
    ['learn', '👆', 'Chạm và nghe', 'Chạm vào tên hoặc vào người bé để nghe'],
    ['find', '🔎', 'Tìm trên người bé', 'Máy hỏi “Where is the nose?”, con chạm cho đúng'],
    ['name', '🏷️', 'Đây là gì?', 'Nhìn chấm vàng, chọn đúng tên']
  ];
  if (micShown()) acts.push(['say', '🎤', 'Con nói tên', 'Nghe mẫu, nói theo, máy chấm']);
  const g = me().gender === 'girl' ? 'girl' : 'boy';
  show('Cơ thể của bé', `
    <div class="kidpick"><button class="kp ${g === 'boy' ? 'on' : ''}" data-on="kid" data-arg="boy"><span>👦</span>Bé trai</button><button class="kp ${g === 'girl' ? 'on' : ''}" data-on="kid" data-arg="girl"><span>👧</span>Bé gái</button></div>
    <div class="bodyprev">${bodySvg({})}</div>
    <div class="grid wide">${acts.map(([m, ico, t, d]) => `<button class="tile" data-on="go" data-arg="${m}">${starStr(best(`BODY|${m}`))}<span class="ico">${ico}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div>`, {
    tap: () => {},
    kid: x => { me().gender = x; save(); redo(); },
    go: m => {
      if (m === 'learn') go(BodyLearn);
      else if (m === 'say') go(SpeakGame, bodyPool().map(x => ({ w: x.w, p: '' })), 'BODY|say', { model: 'auto', max: 8, title: 'Con nói tên' });
      else go(BodyGame, m);
    }
  });
}

function BodyLearn(st) {
  st = st || { i: 0, seen: [] };
  keep(BodyLearn, st);
  const x = BODY[st.i];
  const hear = () => speak(x.w, null, 0.8);
  const pick = i => {
    st.i = (i + BODY.length) % BODY.length;
    const w = BODY[st.i].w;
    if (!st.seen.includes(w)) st.seen.push(w);
    draw(); speak(w, null, 0.8);
  };
  const draw = () => {
    const c = BODY[st.i], all = st.seen.length === BODY.length;
    show('Chạm và nghe', `
      <div class="stage bodystage">
        ${bodySvg({ labels: true, on: c.w, seen: st.seen })}
        <div class="bword"><b>${Cap(c.w)}</b><span>${c.m}</span></div>
        <div class="ctrl">
          <button class="btn ghost big" data-on="prev" aria-label="Từ trước">◀</button>
          <button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>
          <button class="btn big" data-on="next" aria-label="Từ tiếp">▶</button>
        </div>
        ${all ? '<button class="btn check" data-on="done">✔ Học xong</button>' : `<p class="cap">Con đã nghe ${st.seen.length}/${BODY.length} từ. Nghe hết là được sao.</p>`}
      </div>`, {
      tap: (_, __, e) => { const t = bodyHit(e, BODY, true); if (t) pick(BODY.indexOf(t)); },
      prev: () => pick(st.i - 1), next: () => pick(st.i + 1),
      say: () => speak(c.w, null, 0.8),
      done: () => finish('BODY|learn', 3, [BodyLearn])
    });
  };
  if (!st.seen.includes(x.w)) st.seen.push(x.w);
  draw();
  setTimeout(hear, 250);
}

function BodyGame(mode, st) {
  const pool = bodyPool(), key = `BODY|${mode}`, find = mode === 'find';
  st = st || { list: pickN(pool, 8), i: 0, miss: 0, cur: null };
  keep(BodyGame, mode, st);
  let locked = false;
  const round = () => {
    if (st.i >= st.list.length) return finish(key, scoreBy(st.miss, st.list.length), [BodyGame, mode]);
    const x = st.list[st.i];
    const c = st.cur = st.cur || { wrong: 0, tried: [], opts: shuffle([x, ...pickN(pool.filter(o => o.w !== x.w), me().level === 'L1' ? 2 : 3)]).map(o => o.w) };
    locked = false;
    const ask = () => speak(find ? bodyAsk(x) : 'What is this?', null, 0.85);
    const draw = (mark = {}) => show(`${find ? 'Tìm trên người bé' : 'Đây là gì?'} ${st.i + 1}/${st.list.length}`, `
      <div class="stage bodystage">
        <div class="prompt"><button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button><span class="bask">${find ? bodyAsk(x) : 'What is this?'}</span></div>
        ${bodySvg(find ? { dots: true, pool, hint: c.wrong >= 2 ? x.w : null, ...mark } : { on: x.w, ...mark })}
        ${find ? '<p class="cap">Con chạm vào đúng chỗ trên người bé.</p>'
          : `<div class="bopts">${c.opts.map(w => `<button class="opt txt" data-on="pick" data-arg="${w}" ${c.tried.includes(w) ? 'disabled' : ''}>${w}</button>`).join('')}</div>`}
      </div>`, {
      say: ask,
      tap: (_, __, e) => { if (!find) return; const t = bodyHit(e, pool, false); if (t) answer(t.w); },
      pick: w => answer(w)
    });
    const answer = async w => {
      if (locked) return;
      if (w === x.w) {
        locked = true; sfx('ok'); draw({ ok: x.w, on: null });
        st.i++; st.cur = null;
        const H0 = H; await sayGame('gOk', x.w); if (H !== H0) return;
        await wait(500); if (H !== H0) return;
        round();
      } else {
        st.miss++; c.wrong++; if (!find) c.tried.push(w);
        sfx('no'); draw(find ? { no: w } : {});
        sayGame('gNoListen', null, find ? bodyAsk(x) : '');
      }
    };
    draw();
    setTimeout(ask, 250);
  };
  round();
}
