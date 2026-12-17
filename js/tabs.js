/* =====================================================================
   2.2 — Thanh tab dưới · Phát âm · Nghe và điền · Thi đua
   ===================================================================== */
'use strict';

/* ---------------- Thanh tab dưới ----------------
   Chỉ hiện ở trang gốc của từng tab; khi con đang làm bài thì ẩn để không bấm nhầm. */
const TABS = [
  { ico: '🏠', label: 'Học', fn: () => Levels },
  { ico: '👄', label: 'Phát âm', fn: () => Sounds },
  { ico: '🎵', label: 'Bài hát', fn: () => SongList },
  { ico: '🏆', label: 'Thi đua', fn: () => Race },
  { ico: '🎁', label: 'Quà', fn: () => Rewards }
];
const tabNav = document.createElement('nav');
tabNav.className = 'tabbar'; tabNav.hidden = true; tabNav.setAttribute('aria-label', 'Chức năng');
document.body.appendChild(tabNav);
tabNav.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]'); if (!t) return;
  STACK = []; go(TABS[+t.dataset.tab].fn());
});
function renderTabs() {
  const root = STACK.length === 1 && me() ? TABS.findIndex(t => t.fn() === STACK[0].fn) : -1;
  tabNav.hidden = root < 0;
  document.body.classList.toggle('has-tabs', root >= 0);
  if (root < 0) return;
  tabNav.innerHTML = TABS.map((t, i) => `<button data-tab="${i}" class="${i === root ? 'on' : ''}" ${i === root ? 'aria-current="page"' : ''}><span>${t.ico}</span>${t.label}</button>`).join('');
}

/* ---------------- Phát âm: bảng âm tiếng Anh ----------------
   [ký hiệu, từ mẫu, cách đặt miệng, "từ|hình,...", ký hiệu các âm dễ lẫn] */
const VOWELS = [
  ['ɑ', 'hot', 'Há miệng to, như khi bác sĩ bảo “a”.', 'hot|🔥,dog|🐶,box|📦,sock|🧦,clock|⏰,mop|🧹', 'ʌ oʊ'],
  ['æ', 'cat', 'Miệng bẹt và mở rộng, âm ở giữa “a” và “e”.', 'cat|🐱,hat|🎩,bag|🎒,ant|🐜,map|🗺️,pan|🍳', 'ɛ ʌ'],
  ['ʌ', 'cup', 'Âm “ă” ngắn, miệng mở vừa.', 'cup|☕,sun|☀️,bus|🚌,duck|🦆,nut|🥜,bug|🐞', 'æ ɑ'],
  ['ɛ', 'bed', 'Âm “e” ngắn.', 'bed|🛏️,egg|🥚,pen|🖊️,red|🔴,ten|🔟,leg|🦵', 'æ eɪ'],
  ['eɪ', 'say', 'Giống “ây”: bắt đầu “ê” rồi trượt sang “i”.', 'cake|🎂,rain|🌧️,train|🚆,snail|🐌,game|🎲,face|😊', 'ɛ'],
  ['ɪ', 'ship', 'Âm “i” ngắn, miệng thả lỏng. Nói nhanh.', 'ship|🚢,pig|🐷,fish|🐟,six|6️⃣,lip|👄,milk|🥛', 'i'],
  ['i', 'sheep', 'Âm “i” dài. Cười thật tươi và kéo dài.', 'sheep|🐑,bee|🐝,tree|🌳,leaf|🍃,key|🔑,sea|🌊', 'ɪ'],
  ['oʊ', 'boat', 'Giống “âu”: bắt đầu “ơ” rồi chu môi lại.', 'boat|⛵,goat|🐐,nose|👃,bone|🦴,snow|❄️,soap|🧼', 'ɑ u'],
  ['ʊ', 'foot', 'Âm “u” ngắn, môi hơi tròn.', 'foot|🦶,book|📕,cook|🧑‍🍳,hook|🪝,wood|🪵,look|👀', 'u'],
  ['u', 'food', 'Âm “u” dài. Chu môi và kéo dài.', 'food|🍱,moon|🌙,shoe|👟,spoon|🥄,boot|🥾,zoo|🦓', 'ʊ oʊ'],
  ['aʊ', 'cow', 'Giống “ao”.', 'cow|🐮,house|🏠,mouse|🐭,owl|🦉,mouth|👄,cloud|☁️', 'oʊ ɔɪ'],
  ['ɔɪ', 'boy', 'Giống “oi”.', 'boy|👦,toy|🧸,coin|🪙,oil|🛢️,soil|🌱,point|👉', 'aʊ eɪ']
];
const CONSONANTS = [
  ['b', 'book', 'Mím hai môi rồi bật ra, cổ họng rung.', 'book|📕,ball|⚽,bear|🐻,bird|🐦,banana|🍌,bus|🚌', 'p v'],
  ['tʃ', 'chair', 'Gần giống “ch” nhưng chu môi và bật hơi mạnh.', 'chair|🪑,cheese|🧀,chick|🐤,cherry|🍒,child|🧒,chin|🙂', 'ʃ dʒ t'],
  ['d', 'day', 'Đầu lưỡi chạm lợi trên rồi bật ra, cổ họng rung.', 'day|🌤️,dog|🐶,duck|🦆,door|🚪,doll|🪆,desk|🗄️', 't ð'],
  ['f', 'fish', 'Răng trên chạm môi dưới, thổi hơi. Giống “ph”.', 'fish|🐟,fan|🪭,foot|🦶,frog|🐸,fork|🍴,five|5️⃣', 'v p θ'],
  ['g', 'go', 'Gần giống “g”, bật ra từ cuống lưỡi.', 'go|🟢,goat|🐐,girl|👧,gift|🎁,game|🎲,grapes|🍇', 'k'],
  ['h', 'home', 'Thở hơi ra nhẹ, như hà hơi vào kính.', 'home|🏠,hat|🎩,hand|✋,horse|🐴,hen|🐔,heart|❤️', 'f'],
  ['dʒ', 'job', 'Chu môi rồi bật ra, cổ họng rung.', 'job|💼,jam|🍓,juice|🧃,jump|🤸,jeep|🚙,jet|✈️', 'tʃ z'],
  ['k', 'key', 'Gần giống “c/k” nhưng bật hơi.', 'key|🔑,cat|🐱,cake|🎂,king|🤴,kite|🪁,car|🚗', 'g t'],
  ['l', 'leg', 'Đầu lưỡi chạm lợi trên, giống “l”. Cuối từ cũng phải giữ lưỡi.', 'leg|🦵,lion|🦁,lamp|💡,lemon|🍋,leaf|🍃,ball|⚽', 'r n'],
  ['m', 'moon', 'Mím môi, hơi ra đằng mũi: “mmm”.', 'moon|🌙,mouse|🐭,milk|🥛,monkey|🐵,map|🗺️,mango|🥭', 'n b'],
  ['n', 'nose', 'Đầu lưỡi chạm lợi trên, hơi ra đằng mũi.', 'nose|👃,net|🥅,nine|9️⃣,nut|🥜,nest|🪺,night|🌃', 'ŋ m l'],
  ['ŋ', 'sing', 'Giống “ng” ở cuối từ “vàng”.', 'sing|🎤,king|🤴,ring|💍,song|🎵,wing|🪽,long|📏', 'n'],
  ['p', 'pig', 'Mím môi rồi bật hơi mạnh, cổ họng không rung.', 'pig|🐷,pen|🖊️,pan|🍳,pizza|🍕,panda|🐼,pear|🍐', 'b f'],
  ['r', 'red', 'Cong lưỡi lên, không chạm vào đâu, môi hơi tròn. Không rung lưỡi.', 'red|🔴,rain|🌧️,ring|💍,rabbit|🐰,rose|🌹,robot|🤖', 'l w'],
  ['s', 'see', 'Giống “x”: xì hơi qua kẽ răng như con rắn.', 'see|👀,sun|☀️,sock|🧦,snake|🐍,soap|🧼,six|6️⃣', 'ʃ z θ'],
  ['ʃ', 'shoe', 'Chu môi và xuỵt: “suỵt, em bé ngủ”.', 'shoe|👟,ship|🚢,sheep|🐑,shell|🐚,shirt|👕,shop|🏪', 's tʃ'],
  ['t', 'time', 'Đầu lưỡi chạm lợi trên rồi bật hơi.', 'time|⏰,ten|🔟,toy|🧸,tiger|🐯,table|🍽️,two|2️⃣', 'd θ tʃ'],
  ['ð', 'then', 'Đặt đầu lưỡi giữa hai hàm răng, cổ họng rung.', 'then|➡️,this|👇,that|👉,they|👫,there|📍,mother|👩', 'd θ z'],
  ['θ', 'think', 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi.', 'think|🤔,three|3️⃣,thumb|👍,thin|📏,bath|🛁,teeth|🦷', 't s f'],
  ['v', 'very', 'Răng trên chạm môi dưới, cổ họng rung.', 'very|💯,van|🚐,vest|🦺,violin|🎻,vase|🏺,five|5️⃣', 'f b w'],
  ['w', 'water', 'Chu môi tròn rồi mở ra: “uơ”.', 'water|💧,whale|🐳,window|🪟,watch|⌚,web|🕸️,wolf|🐺', 'v r'],
  ['j', 'you', 'Giống “d” của giọng miền Nam: “da”.', 'you|🫵,yellow|🟡,yoyo|🪀,yes|✅,yard|🏡,yawn|🥱', 'dʒ'],
  ['z', 'zoo', 'Như “s” nhưng cổ họng rung, như con ong kêu.', 'zoo|🦓,zip|🤐,zero|0️⃣,zebra|🦓,nose|👃,rose|🌹', 's dʒ ð']
];
const SOUNDS = [...VOWELS, ...CONSONANTS].map(([s, ex, tip, ws, near]) => ({
  s, ex, tip, near: near.split(' '), key: `IPA|${s}|game`,
  words: ws.split(',').map(x => { const [w, p] = x.split('|'); return { w, p }; })
}));

function Sounds() {
  const grid = (list, from) => `<div class="ipagrid">${list.map((_, j) => {
    const x = SOUNDS[from + j], st = best(x.key);
    return `<button class="ipa ${st ? 'done' : ''}" data-on="open" data-arg="${from + j}" aria-label="Âm ${x.s}, như trong ${x.ex}, ${st} sao">
      <b>${x.s}</b><small>${x.ex}</small><span class="prog-bar"><i style="width:${st / 3 * 100}%"></i></span></button>`;
  }).join('')}</div>`;
  const next = SOUNDS.findIndex(x => !best(x.key));
  show('Phát âm', `
    <p class="lead">Chạm vào một âm để nghe và luyện. Thanh xanh đầy là con đã nghe giỏi âm đó.</p>
    <button class="nextcard" data-on="open" data-arg="${Math.max(0, next)}"><span class="nico">👄</span><span class="ntext"><small>${next > 0 ? 'Học tiếp' : next ? 'Chơi lại' : 'Bắt đầu'}</small><b>Âm /${SOUNDS[Math.max(0, next)].s}/ như trong “${SOUNDS[Math.max(0, next)].ex}”</b></span><span class="ngo">▶</span></button>
    <h2 class="sec">Nguyên âm</h2>${grid(VOWELS, 0)}
    <h2 class="sec">Phụ âm</h2>${grid(CONSONANTS, VOWELS.length)}`,
  { open: i => go(SoundPage, +i) });
}
function soundRounds(x) {
  const all = SOUNDS.flatMap(o => o.words);
  return shuffle(x.words).map(ans => {
    const seen = new Set([ans.w]);
    const near = SOUNDS.filter(o => x.near.includes(o.s)).flatMap(o => o.words);
    const others = [...shuffle(near), ...shuffle(all)]
      .filter(o => !x.words.some(m => m.w === o.w) && !seen.has(o.w) && seen.add(o.w)).slice(0, 2);
    return {
      say: ans.w, prompt: '<span>Con nghe thấy từ nào?</span>',
      opts: shuffle([ans, ...others]).map(o => ({ html: `<span class="owp">${o.p}</span><span>${esc(o.w)}</span>`, ok: o === ans, cls: 'txt withpic' }))
    };
  });
}
function SoundPage(i) {
  const x = SOUNDS[i];
  show(`Âm /${x.s}/`, `
    <div class="stage">
      <div class="card ipacard">
        <div class="ipabig">/${x.s}/</div>
        <p class="iptip">👄 ${esc(x.tip)}</p>
        <div class="ipawords">${x.words.map((o, j) => `<button data-on="say" data-arg="${j}"><span>${o.p}</span>${esc(o.w)}</button>`).join('')}</div>
      </div>
      <p class="cap">Chạm từng từ để nghe, rồi nói theo.</p>
      <div class="ctrl">
        <button class="btn" data-on="play">👂 Chơi: nghe và chọn</button>
        ${micShown() ? '<button class="btn mic" data-on="mic">🎤 Con nói, máy chấm</button>' : ''}
      </div>
      ${i < SOUNDS.length - 1 ? '<button class="btn ghost" data-on="next">Âm tiếp theo ▶</button>' : ''}
    </div>`, {
    say: j => speak(x.words[+j].w, null, 0.8),
    play: () => go(PickGame, { key: x.key, rounds: soundRounds(x) }),
    mic: () => go(SpeakGame, x.words.map(o => ({ w: o.w, p: o.p })), `IPA|${x.s}|say`, { model: 'auto', max: 6, title: `Nói âm /${x.s}/` }),
    next: () => { keep(SoundPage, i + 1); stopSpeak(); SoundPage(i + 1); window.scrollTo(0, 0); }
  });
}

/* ---------------- Nghe và điền ---------------- */
function fillPool(L) {
  const s = sentencePool(L);
  if (s.length >= 6) return s;
  return [...new Set((CHANTS[L] || []).flat())].filter(t => { const k = t.split(/\s+/).length; return k >= 3 && k <= 10; });
}
function fillRound(L, s, pool) {
  const parts = s.split(/\s+/).map(t => {
    const m = t.match(/^([^A-Za-z]*)([A-Za-z]+(?:['’][A-Za-z]+)*)(.*)$/);
    return m ? { pre: m[1], w: m[2], post: m[3] } : { pre: t, w: '', post: '' };
  });
  let can = parts.map((p, j) => p.w.length >= 2 ? j : -1).filter(j => j >= 0);
  if (!can.length) can = parts.map((p, j) => p.w ? j : -1).filter(j => j >= 0);
  const n = ['L1', 'L2', 'L3'].includes(L) ? 1 : ['L4', 'L5'].includes(L) ? 2 : 3;
  const blanks = pickN(can, Math.min(n, can.length)).sort((a, b) => a - b);
  const used = new Set(parts.map(p => p.w.toLowerCase()));
  const extra = pickN([...new Set(pool.join(' ').match(/[A-Za-z]{2,}/g).map(w => w.toLowerCase()))].filter(w => !used.has(w)), 2);
  return { s, parts, blanks, bank: shuffle([...blanks.map(j => parts[j].w), ...extra]), fill: blanks.map(() => -1) };
}
function FillGame(L, st) {
  const pool = fillPool(L), key = `${L}|fill|listen`;
  st = st || { list: pickN(pool, 6), i: 0, miss: 0, cur: null };
  keep(FillGame, L, st);
  let locked = false;
  const round = () => {
    if (st.i >= st.list.length) return finish(key, scoreBy(st.miss, st.list.length * 2), [FillGame, L]);
    const r = st.cur = st.cur || fillRound(L, st.list[st.i], pool);
    locked = false;
    const draw = () => {
      show(`Nghe và điền ${st.i + 1}/${st.list.length}`, `
        <div class="stage">
          <div class="prompt fillsay">
            <button class="btn big sun" data-on="say" aria-label="Nghe câu">🔊</button>
            <button class="btn ghost" data-on="slow">🐢 Chậm</button>
          </div>
          <div class="fillline">${r.parts.map((p, j) => {
            const b = r.blanks.indexOf(j);
            if (b < 0) return `<span>${esc(p.pre + p.w + p.post)}</span>`;
            const t = r.fill[b];
            return `<span>${esc(p.pre)}<button class="blank ${t >= 0 ? 'full' : ''}" data-on="clear" data-arg="${b}" aria-label="${t >= 0 ? 'Bỏ từ này ra' : 'Ô trống'}">${t >= 0 ? esc(r.bank[t]) : ''}</button>${esc(p.post)}</span>`;
          }).join(' ')}</div>
          <div class="tiles">${r.bank.map((w, j) => `<button class="tilebtn wordtile ${r.fill.includes(j) ? 'used' : ''}" data-on="t" data-arg="${j}">${esc(w)}</button>`).join('')}</div>
          <p class="cap">Nghe câu, chạm từ để điền vào ô trống. Chạm vào ô để lấy từ ra.</p>
          <button class="btn check" data-on="check" ${r.fill.includes(-1) ? 'disabled' : ''}>Kiểm tra</button>
        </div>`, {
        say: () => speak(r.s, null, 0.85),
        slow: () => speak(r.s, null, 0.6),
        t: j => {
          const b = r.fill.indexOf(-1);
          if (locked || b < 0 || r.fill.includes(+j)) return;
          r.fill[b] = +j; draw();
        },
        clear: b => { if (locked || r.fill[+b] < 0) return; r.fill[+b] = -1; draw(); },
        check: async () => {
          if (locked || r.fill.includes(-1)) return;
          const bad = r.blanks.map((j, b) => r.bank[r.fill[b]].toLowerCase() === r.parts[j].w.toLowerCase() ? -1 : b).filter(b => b >= 0);
          if (bad.length) {
            st.miss += bad.length; bad.forEach(b => { r.fill[b] = -1; });
            sfx('no'); draw();
            bad.forEach(b => app.querySelectorAll('.blank')[b].classList.add('no'));
            sayGame('gNoListen', null, r.s);
            return;
          }
          locked = true; sfx('ok');
          app.querySelectorAll('.blank').forEach(el => el.classList.add('ok'));
          st.i++; st.cur = null;
          const H0 = H; await sayGame('gOk', r.s); if (H !== H0) return;
          await wait(500); if (H !== H0) return;
          round();
        }
      });
    };
    draw();
    setTimeout(() => speak(r.s, null, 0.85), 250);
  };
  round();
}

/* ---------------- Thi đua ----------------
   Điểm tuần: mỗi ⭐ làm được = 5 điểm; một bài chỉ tính 3 lần mỗi ngày. Tính lại từ thứ Hai.
   Chỉ so giữa các bạn học trên máy này, không gửi gì lên mạng. */
const CUPS = [[100, '🥉', 'Cúp Đồng'], [250, '🥈', 'Cúp Bạc'], [450, '🥇', 'Cúp Vàng'], [700, '💎', 'Cúp Kim cương']];
function addPoints(p, key, stars) {
  const d = dkey();
  p.xp = p.xp || {};
  if (p.xpDay !== d) { p.xpDay = d; p.xpKeys = {}; }
  const n = p.xpKeys[key] = (p.xpKeys[key] || 0) + 1;
  if (n <= 3) p.xp[d] = (p.xp[d] || 0) + stars * 5;
}
function weekDays() {
  const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return Array.from({ length: 7 }, () => { const k = dkey(d); d.setDate(d.getDate() + 1); return k; });
}
const weekPoints = p => weekDays().reduce((a, k) => a + ((p.xp || {})[k] || 0), 0);
function Race() {
  const p = me(); if (!p) return Profiles();
  const mine = weekPoints(p), next = CUPS.find(c => mine < c[0]);
  const left = 7 - (new Date().getDay() + 6) % 7;
  const rank = S.profiles.map(x => ({ x, n: weekPoints(x) })).sort((a, b) => b.n - a.n);
  show('Thi đua', `
    <p class="lead">⏱ Tuần này còn <b>${left} ngày</b>. Học bài nào cũng được điểm: mỗi ⭐ = 5 điểm.</p>
    <div class="cups">${CUPS.map(([need, ico, name]) => `<div class="cup ${mine >= need ? 'on' : ''}"><span>${mine >= need ? ico : '🔒'}</span><b>${name}</b><small>${need} điểm</small></div>`).join('')}</div>
    <div class="racebox">
      <b>${next ? `Còn ${next[0] - mine} điểm nữa là được ${next[1]} ${next[2]}` : '💎 Con đã lấy đủ 4 cúp tuần này!'}</b>
      <span class="prog-bar"><i style="width:${next ? mine / next[0] * 100 : 100}%"></i></span>
    </div>
    <h2 class="sec">Bảng xếp hạng cả nhà</h2>
    <div class="rank">${rank.map((r, i) => `<div class="rrow ${r.x.id === p.id ? 'me' : ''}">
      <i>${r.n ? ['🥇', '🥈', '🥉'][i] || i + 1 : i + 1}</i><span class="rav">${r.x.avatar}</span>
      <span class="rname"><b>${esc(r.x.name)}</b><small>${lvl(r.x.level).name} · 🔥 ${streak(r.x)} ngày</small></span>
      <em>${r.n} điểm</em></div>`).join('')}</div>
    ${S.profiles.length < 2 ? '<div class="note">Thêm anh chị em hoặc bố mẹ làm bạn học (⚙️ → Đổi bạn học → Thêm bạn học) để cả nhà cùng đua.</div>' : ''}`);
}
