/* =====================================================================
   2.9 — Phòng trò chơi cho bé 3–6 tuổi (L1–L4)
   Mỗi trò là một "giao diện" khác của khung chọn đáp án PickGame, nên sao, xu,
   từ hay sai và lời khen vẫn tính như các bài khác. Bé chỉ cần chạm, không có
   đồng hồ đếm giờ, không bị thua. Hình và từ lấy từ chính các Unit của bé.
   ===================================================================== */
'use strict';
const isGameL = L => !!lvl(L);
const GAME_K = { L1: 3, L2: 4, L3: 5, L4: 5, L5: 5, L6: 5, L7: 5, L8: 5 };                    // số hình để chọn
const COUNT_MAX = { L1: 5, L2: 8, L3: 10, L4: 10 };
const CHARS = ['🐸', '🐵', '🐻', '🐰', '🐼', '🦊', '🐯', '🐨'];
const FOODS = new Set(['apple', 'banana', 'orange', 'milk', 'water', 'rice', 'cake', 'egg', 'eggs', 'bread', 'noodles', 'chicken', 'fish', 'carrot', 'carrots', 'ice cream', 'juice', 'mango', 'watermelon', 'grapes', 'tomato', 'potato', 'sweets', 'sausage', 'ham', 'pie', 'jam', 'corn', 'lunch']);
const GAMES = [
  ['bubble', '🫧', 'Bong bóng', 'Nghe từ, chạm bong bóng có hình đúng'],
  ['spy', '🔎', 'Tìm trong tranh', 'Tìm đúng đồ vật giữa nhiều hình'],
  ['shadow', '🌗', 'Bóng của ai?', 'Nhìn cái bóng, đoán là hình gì'],
  ['feed', '🐸', 'Cho bạn ăn', 'Đưa đúng món ăn cho bạn thú'],
  ['count', '🔢', 'Đếm cùng bé', 'Đếm hình rồi chọn số đúng']
];
const isGameId = m => GAMES.some(g => g[0] === m);

/* ---------- Kho hình: chỉ lấy từ có hình emoji, bỏ hình trùng nhau để không bị hai đáp án giống hệt ---------- */
/* mặt cười, mặt buồn… trông quá giống nhau nên bé không phân biệt được trong trò chơi chọn hình */
const isFace = p => { const c = (p || '').codePointAt(0); return (c >= 0x1F600 && c <= 0x1F64F) || (c >= 0x1F910 && c <= 0x1F92F) || (c >= 0x1F970 && c <= 0x1F97F); };
const dedupeP = a => { const s = new Set(); return a.filter(x => x.p && !isFace(x.p) && !s.has(x.p) && s.add(x.p)); };
function gamePool(L, n) {
  if (lvl(L).kind === 'phonics') return n ? [] : dedupeP(levelPool(L).map(x => ({ w: x.w, p: EMO[x.w.toLowerCase()] || '' })));
  const us = unitsOf(L);
  return dedupeP((n ? [us[n - 1]] : us).flatMap(u => u.items).filter(x => x.t ? x.t === 'e' : true));
}
const picLv = L => +L.slice(1) <= 8;          // trò chơi hình chỉ hợp Level 1–8 (Level 9+ hình chỉ để minh họa)
const feedPool = L => gamePool(L).filter(x => FOODS.has(x.w.toLowerCase()));
const gameOk = (L, m) => m === 'feed' ? feedPool(L).length >= 6 : gamePool(L).length >= 6;
const LN = L => +L.slice(1);
/* Trò nào có ở Level nào */
const ROOM_IDS = L => {
  const n = LN(L), a = [];
  if (n <= 6) a.push('simon');
  if (n <= 8) a.push('bingo', 'bubble', 'spy', 'shadow');
  if (n <= 4) a.push('feed', 'count');
  if (n >= 4) a.push('spell', 'match', 'tf');
  if (n >= 6) a.push('speed');
  if (n >= 9) a.push('cloze');
  return a;
};
const ROOM_INFO = {
  simon: ['🧑‍🏫', 'Simon nói', 'Nghe lệnh tiếng Anh, vận động cùng bé'], bingo: ['🎟️', 'Lô tô', 'Nghe từ, đóng dấu vào hình trên vé'],
  bubble: ['🫧', 'Bong bóng', 'Nghe từ, chạm bong bóng có hình đúng'], spy: ['🔎', 'Tìm trong tranh', 'Tìm đúng đồ vật giữa nhiều hình'],
  shadow: ['🌗', 'Bóng của ai?', 'Nhìn cái bóng, đoán là hình gì'], feed: ['🐸', 'Cho bạn ăn', 'Đưa đúng món ăn cho bạn thú'],
  count: ['🔢', 'Đếm cùng bé', 'Đếm hình rồi chọn số đúng'], spell: ['🔤', 'Xếp chữ', 'Chạm các chữ cái theo đúng thứ tự để ghép từ'],
  match: ['🧩', 'Nối cặp', 'Nối từ tiếng Anh với nghĩa của nó'], tf: ['✅', 'Đúng hay sai?', 'Xem từ và nghĩa, nói đúng hay sai'],
  speed: ['⚡', 'Thử thách 60 giây', 'Trả lời được càng nhiều từ càng tốt'], cloze: ['✏️', 'Điền từ vào câu', 'Chọn từ còn thiếu trong câu']
};
const roomOk = (L, m) => {
  if (['bubble', 'spy', 'shadow', 'feed', 'count'].includes(m)) return gameOk(L, m) && (m !== 'count' || LN(L) <= 4);
  if (m === 'bingo') return gameOk(L, 'bubble');
  if (m === 'simon') return true;
  return textPool(L).length >= 8 && (m !== 'cloze' || clozePool(L).length >= 8);
};
const roomIds = L => ROOM_IDS(L).filter(m => roomOk(L, m));

const gOpts = (a, dp, k, cls) => shuffle([a, ...pickN(dp.filter(o => o.p !== a.p && o.w !== a.w), Math.min(k, dp.length) - 1)]).map(o => ({ html: o.p, ok: o === a, cls }));

const GAME_BUILD = {
  bubble: (L, n) => {
    const tp = gamePool(L, n), dp = gamePool(L);
    return pickN(tp, Math.min(6, tp.length)).map(a => ({ w: a.w, say: a.w, prompt: 'Chạm bong bóng có hình đúng', after: a.w, opts: gOpts(a, dp, GAME_K[L], 'bub') }));
  },
  spy: (L, n) => {
    const tp = gamePool(L, n), dp = gamePool(L);
    return pickN(tp, Math.min(6, tp.length)).map(a => ({ w: a.w, say: a.w, prompt: 'Tìm hình máy vừa nói', after: a.w, opts: gOpts(a, dp, GAME_K[L] + 3, 'scn') }));
  },
  shadow: (L, n) => {
    const tp = gamePool(L, n), dp = gamePool(L);
    return pickN(tp, Math.min(6, tp.length)).map(a => ({ w: a.w, say: 'What is it?', prompt: `<span class="shd">${a.p}</span>`, after: a.w, opts: gOpts(a, dp, GAME_K[L], '') }));
  },
  feed: L => {
    const fp = feedPool(L), dp = fp.length >= 8 ? fp : gamePool(L);
    return pickN(fp, Math.min(6, fp.length)).map(a => {
      const who = pickN(CHARS, 1)[0], line = `I want the ${a.w}, please!`;
      return { w: a.w, say: line, prompt: `<span class="chr">${who}</span><span class="said">${esc(line)}</span>`, after: 'Yum! Thank you!', opts: gOpts(a, dp, GAME_K[L], '') };
    });
  },
  count: L => {
    const dp = gamePool(L), max = COUNT_MAX[L], range = Array.from({ length: max }, (_, i) => i + 1);
    return pickN(range, Math.min(6, max)).map(num => {
      const obj = pickN(dp, 1)[0], k = L === 'L1' ? 2 : 3;
      const near = range.filter(x => x !== num && Math.abs(x - num) <= 3), far = range.filter(x => x !== num && Math.abs(x - num) > 3);
      const pool = [...pickN(near, k), ...pickN(far, k)].slice(0, k);      // ưu tiên số gần số đúng để bé phải đếm thật
      const opts = [num, ...pool].sort((a, b) => a - b).map(v => ({ html: String(v), ok: v === num, cls: 'txt cnum' }));
      return { say: 'How many?', prompt: `<div class="cntw"><span>Đếm xem có mấy hình?</span><div class="cnt">${Array(num).fill(`<span>${obj.p}</span>`).join('')}</div></div>`, after: `${NUMW.slice(1, num + 1).join(', ')}. ${NUMW[num]}!`, opts };
    });
  }
};

function gameCfg(L, m, n) {
  const key = n && !/^(bubble|spy|shadow|count)$/.test(m) ? gKey(L, n, m) : n ? `${L}|u${n}|${m}` : `${L}|game|${m}`;
  const make = () => ({ key, skin: m, rounds: GAME_BUILD[m](L, n), make });
  return make();
}
function playGame(L, m, n) {
  const cfg = gameCfg(L, m, n);
  if (!cfg.rounds.length) return toast('Trò chơi này chưa có đủ hình để chơi');
  go(PickGame, cfg);
}

/* ---------- Trong trang Unit (chỉ Unit có đủ hình) ---------- */
function unitGameActs(L, n) {
  const kind = lvl(L).kind, it = unitsOf(L)[n - 1].items, ids = [];
  if (kind === 'words' || kind === 'vocab') { if (gamePool(L, n).length >= 4) ids.push('bubble', 'spy', 'shadow'); }
  if (kind === 'words' && it.some(i => i.t === 'n')) ids.push('count');
  if (kind !== 'words') {
    const tp = textPool(L, n);
    if (spellPool(L, n).length >= 4) ids.push('spell');
    if (tp.length >= 4) ids.push('match', 'tf');
    if (kind === 'teen' && clozePool(L, n).length >= 4) ids.push('cloze');
  }
  return ids.map(m => [m === 'count' || ['bubble', 'spy', 'shadow'].includes(m) ? m : 'g_' + m, ROOM_INFO[m][0], ROOM_INFO[m][1], ROOM_INFO[m][2]]);
}
/* ---------- Thẻ trên trang chính + Phòng trò chơi ---------- */
function roomCard(L, h) {
  const ids = roomIds(L); if (!ids.length) return '';
  h.room = () => go(GameRoom, L);
  const stars = ids.reduce((a, m) => a + best(`${L}|game|${m}`), 0);
  return `<button class="nextcard room" data-on="room"><span class="nico">🎮</span><span class="ntext"><small>Chơi mà học</small><b>Phòng trò chơi</b><em>${ids.length} trò chơi vui · chơi bao nhiêu lần cũng được${stars ? ` · ⭐ ${stars}` : ''}</em></span><span class="ngo">▶</span></button>`;
}
function GameRoom(L) {
  const ids = roomIds(L), teen = LN(L) >= 9;
  show('Phòng trò chơi', `
    <p class="lead">${teen ? 'Chơi để nhớ từ lâu hơn. Trò nào cũng tính sao như bài học.' : 'Chơi mà học! Trò nào cũng nghe được tiếng Anh, bé chỉ cần chạm.'}</p>
    <div class="grid">${ids.map(m => { const [ico, t, d] = ROOM_INFO[m]; return `<button class="tile gametile" data-on="play" data-arg="${m}">${starStr(best(`${L}|game|${m}`))}<span class="ico">${ico}</span><b>${t}</b><small>${d}</small></button>`; }).join('')}</div>`, {
    play: m => startGame(L, m)
  });
}
/* ================= LÔ TÔ =================
   Bé có một tấm vé hình. Máy gọi từng từ, bé tìm và chạm đúng hình trên vé để đóng dấu.
   Có một dòng ba hình thẳng hàng thì được hô "BINGO!". Đóng hết vé là xong. Không bị thua. */
const BINGO_N = { L1: 4, L2: 6 }, BINGO_COLS = { L1: 2, L2: 3 }, bingoN = L => BINGO_N[L] || 9, bingoCols = L => BINGO_COLS[L] || 3;
const LINES3 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function BingoGame(L, st) {
  if (!st) {
    const cells = pickN(gamePool(L), bingoN(L));
    st = { cells, order: shuffle(cells.map((_, i) => i)), i: 0, done: new Set(), miss: 0, bingo: false, wrong: false };
  }
  keep(BingoGame, L, st);
  const n = st.cells.length, cur = st.order[st.i], r = st.cells[cur];
  if (st.i >= n) return finish(`${L}|game|bingo`, scoreBy(st.miss, n), [BingoGame, L]);
  const H0tag = {};
  show(`Lô tô ${st.i + 1}/${n}`, `
    <div class="stage sk-bingo">
      <button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>
      <p class="bcall">Nghe từ máy gọi, rồi chạm đúng hình trên vé</p>
      <div class="bcard" style="--cols:${bingoCols(L)}">${st.cells.map((c, i) => `<button class="bcell${st.done.has(i) ? ' got' : ''}" data-on="tap" data-arg="${i}" ${st.done.has(i) ? 'disabled' : ''}><span>${c.p}</span>${st.done.has(i) ? '<i>⭐</i>' : ''}</button>`).join('')}</div>
      <p class="simonfb" id="sfb">${st.bingo ? '🎉 BINGO! Đã có một hàng thẳng!' : ''}</p>
      <span class="count">${'●'.repeat(st.i)}${'○'.repeat(n - st.i)}</span>
    </div>`, {
    say: () => speak(r.w, null, 0.85),
    tap: async i => {
      i = +i; if (st.busy) return;
      const H0 = H, fb = $('#sfb');
      if (i !== cur) {
        sfx('no'); if (!st.wrong) { st.wrong = true; st.miss++; noteWord(L, r.w, false); }
        const b = app.querySelectorAll('.bcell')[i]; if (b) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); }
        if (fb) fb.textContent = 'Chưa đúng. Nghe lại nhé: ' + r.w; speak(r.w, null, 0.85);
        st.wrongCount = (st.wrongCount || 0) + 1;
        const c = app.querySelectorAll('.bcell')[cur]; if (c && st.wrongCount >= 2) c.classList.add('hint');
        return;
      }
      st.busy = true; sfx('ok'); if (!st.wrong) noteWord(L, r.w, true);
      st.done.add(i); const b = app.querySelectorAll('.bcell')[i]; if (b) { b.classList.add('got'); b.insertAdjacentHTML('beforeend', '<i>⭐</i>'); }
      const first = !st.bingo && n === 9 && LINES3.some(l => l.every(x => st.done.has(x)));
      if (first) { st.bingo = true; if (fb) fb.textContent = '🎉 BINGO! Đã có một hàng thẳng!'; speak('Bingo!', null, 0.9); await wait(1500); }
      else { await sayGame('gOk'); await wait(500); }
      if (H !== H0) return;
      st.i++; st.wrong = false; st.wrongCount = 0; st.busy = false; BingoGame(L, st);
    }
  });
  const H0 = H; setTimeout(() => { if (H === H0) speak(r.w, null, 0.85); }, 350);
}

/* ================= SIMON NÓI =================
   Máy đọc lệnh bằng tiếng Anh, bé làm động tác thật rồi bấm ✅. Ở Level 2–4 có lệnh "bẫy":
   không nói "Simon says" thì bé phải đứng yên và bấm ✋. App không nhìn thấy bé, nên đây là
   trò nghe hiểu có vận động: điểm chỉ phản ánh bé có nghe ra "Simon says" hay không. */
const SIMON = [  // [lệnh, hình, tiếng Việt, mức Level tối thiểu]
  ['touch your nose', '👃', 'Chạm vào mũi', 1], ['touch your head', '🧑', 'Chạm vào đầu', 1], ['touch your toes', '🦶', 'Chạm vào ngón chân', 1],
  ['clap your hands', '👏', 'Vỗ tay', 1], ['wave hello', '👋', 'Vẫy tay chào', 1], ['stamp your feet', '🥾', 'Giậm chân', 1],
  ['jump up', '🤸', 'Nhảy lên', 1], ['turn around', '🔄', 'Xoay một vòng', 1], ['sit down', '🪑', 'Ngồi xuống', 1],
  ['stand up', '🧍', 'Đứng lên', 1], ['hands up', '🙌', 'Giơ hai tay lên', 1], ['touch your ears', '👂', 'Chạm vào hai tai', 1],
  ['open your mouth', '👄', 'Mở miệng', 1], ['close your eyes', '🙈', 'Nhắm mắt lại', 1],
  ['hop like a bunny', '🐰', 'Nhảy như con thỏ', 2], ['walk like a duck', '🦆', 'Đi như con vịt', 2], ['roar like a lion', '🦁', 'Gầm như sư tử', 2],
  ['swim like a fish', '🐟', 'Bơi như con cá', 2], ['dance', '💃', 'Nhảy múa', 2], ['touch your knees', '🦵', 'Chạm vào đầu gối', 2],
  ['shake your hands', '🤲', 'Lắc hai tay', 2], ['hug yourself', '🤗', 'Tự ôm mình', 2], ['blow a kiss', '😘', 'Thổi một nụ hôn', 2],
  ['raise your right hand', '✋', 'Giơ tay phải lên', 3], ['touch your left knee', '🦵', 'Chạm vào đầu gối trái', 3], ['clap three times', '👏', 'Vỗ tay ba cái', 3],
  ['jump five times', '🤸', 'Nhảy năm cái', 3], ['pretend to brush your teeth', '🪥', 'Giả vờ đánh răng', 3], ['pretend to drink water', '💧', 'Giả vờ uống nước', 3],
  ['sleep like a baby', '😴', 'Ngủ như em bé', 3], ['fly like a bird', '🐦', 'Bay như chú chim', 3]
];
const SIMON_LV = { L1: 1, L2: 2, L3: 3, L4: 3, L5: 3, L6: 3 }, SIMON_TRICK = { L1: 0, L2: 0.2, L3: 0.35, L4: 0.35, L5: 0.4, L6: 0.4 };

function SimonIntro(L) {
  const trick = SIMON_TRICK[L] > 0;
  show('Simon nói', `
    <div class="stage sk-simon">
      <div class="simonpic">🧑‍🏫</div>
      <div class="gbox"><b>Cách chơi (bố mẹ đọc cho bé)</b>
        <ul><li>Máy nói lệnh bằng tiếng Anh, ví dụ <i>“Simon says, touch your nose!”</i> (Simon nói: chạm vào mũi).</li>
        <li>Bé làm động tác thật, rồi bấm nút <b>✅ Làm xong</b>.</li>
        ${trick ? '<li><b>Chú ý:</b> nếu máy <b>không</b> nói “Simon says” thì bé <b>đứng yên</b> và bấm <b>✋ Đứng yên</b>.</li>' : ''}
        <li>Nên chơi ở chỗ rộng, không có vật nhọn xung quanh. Bố mẹ chơi cùng bé cho vui nhé.</li></ul>
        <small>App không nhìn thấy bé nên bé tự bấm nút. Bố mẹ xem bé làm đúng nhé.</small></div>
      <button class="btn check" data-on="go">▶ Bắt đầu</button>
    </div>`, { go: () => { STACK.pop(); go(SimonGame, L); } });
}
function SimonGame(L, st) {
  const tricky = SIMON_TRICK[L], n = L === 'L1' ? 6 : 8;
  if (!st) {
    const cmds = pickN(SIMON.filter(c => c[3] <= SIMON_LV[L]), n);
    const tricks = new Set(tricky ? pickN(Array.from({ length: n - 2 }, (_, i) => i + 2), Math.max(1, Math.round(n * tricky))) : []);
    st = { list: cmds.map((c, i) => ({ c, simon: !tricks.has(i) })), i: 0, miss: 0 };
  }
  keep(SimonGame, L, st);
  if (st.i >= st.list.length) return finish(`${L}|game|simon`, scoreBy(st.miss, st.list.length), [SimonGame, L]);
  const r = st.list[st.i], line = (r.simon ? 'Simon says, ' : '') + r.c[0] + '!';
  let locked = true;
  show(`Simon nói ${st.i + 1}/${st.list.length}`, `
    <div class="stage sk-simon">
      <div class="simonpic">${r.c[1]}</div>
      <div class="simoncmd">${esc(Cap(r.c[0]))}</div>
      <small class="simonvi">${esc(r.c[2])}</small>
      <button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button>
      <div class="simonbtns">
        <button class="sbtn go" data-on="ans" data-arg="do" disabled>✅<span>Làm xong</span></button>
        ${tricky ? '<button class="sbtn stay" data-on="ans" data-arg="stay" disabled>✋<span>Đứng yên</span></button>' : ''}
      </div>
      <p class="simonfb" id="sfb">Nghe kỹ nhé…</p>
      <span class="count">${'●'.repeat(st.i)}${'○'.repeat(st.list.length - st.i)}</span>
    </div>`, {
    say: () => speak(line, null, 0.85),
    ans: async k => {
      if (locked) return; locked = true;
      const ok = (k === 'do') === r.simon, H0 = H, fb = $('#sfb');
      app.querySelectorAll('.sbtn').forEach(b => b.disabled = true);
      if (ok) { sfx('ok'); fb.textContent = r.simon ? 'Đúng rồi! Giỏi quá!' : 'Đúng rồi! Simon không nói “Simon says” nên mình đứng yên!'; await sayGame('gOk'); }
      else { st.miss++; sfx('no'); fb.textContent = r.simon ? 'Simon có nói “Simon says” nên mình phải làm theo nhé!' : 'Simon không nói “Simon says” nên mình phải đứng yên nhé!'; speak(r.simon ? 'Simon said!' : "Simon didn't say!", null, 0.85); await wait(1800); }
      if (H !== H0) return;
      await wait(ok ? 700 : 900); if (H !== H0) return;
      st.i++; SimonGame(L, st);
    }
  });
  const H0 = H, unlock = () => { if (H !== H0 || !locked) return; locked = false; app.querySelectorAll('.sbtn').forEach(b => b.disabled = false); const f = $('#sfb'); if (f) f.textContent = r.simon ? 'Làm động tác rồi bấm ✅' : 'Bé làm gì nhỉ?'; };
  /* cho bé có thời gian làm động tác trước khi bấm */
  let done = false; const after = () => { if (done) return; done = true; setTimeout(unlock, r.simon ? 2200 : 1200); };
  setTimeout(() => { if (H !== H0) return; speak(line, after, 0.85); setTimeout(after, 7000); }, 350);
}

/* ================= TRÒ CHƠI TỪ VỰNG (Level 4–15) =================
   Xếp chữ, Nối cặp, Đúng hay sai, Thử thách 60 giây, Điền từ vào câu. Từ lấy từ chính Level của con;
   Level 4–5 dùng hình emoji làm gợi ý, từ Level 6 trở lên dùng nghĩa tiếng Việt. */
function textPool(L, n) {
  const k = lvl(L).kind;
  const a = k === 'phonics' ? levelPool(L).map(x => ({ w: x.w, m: '', p: EMO[x.w.toLowerCase()] || '' })).filter(x => x.p && !isFace(x.p)) : (n ? unitsOf(L)[n - 1].items : levelPool(L)).filter(x => x.m);
  const sw = new Set(), sm = new Set();
  return a.filter(x => { const key = x.m || x.p; if (sw.has(x.w) || sm.has(key)) return false; sw.add(x.w); sm.add(key); return true; });
}
const lab = x => x.m ? esc(x.m) : x.p;                                         // nhãn "nghĩa": tiếng Việt hoặc hình
const clue = x => x.m ? `${x.p ? `<span class="e">${x.p}</span> ` : ''}${esc(x.m)}` : `<span class="e big">${x.p}</span>`;
const spellPool = (L, n) => textPool(L, n).filter(x => /^[a-z]{3,10}$/i.test(x.w));
function clozeRe(w) { return new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*', 'i'); }
const clozePool = (L, n) => textPool(L, n).filter(x => x.ex && clozeRe(x.w).test(x.ex));

/* Đúng hay sai + Điền từ: dùng khung PickGame */
GAME_BUILD.tf = (L, n) => {
  const tp = textPool(L, n), dp = tp.length >= 6 ? tp : textPool(L);
  return pickN(tp, Math.min(8, tp.length)).map((a, i) => {
    const t = i % 2 === 0, o = t ? a : pickN(dp.filter(x => (x.m || x.p) !== (a.m || a.p)), 1)[0];
    return { w: a.w, say: a.w, prompt: `<div class="tfq"><b>${esc(a.w)}</b><span>=</span><b>${lab(o)}</b></div>`, after: `${a.w} — ${a.m || ''}`.replace(/ — $/, ''), opts: [{ html: '✅ Đúng', ok: t, cls: 'txt tfo' }, { html: '❌ Sai', ok: !t, cls: 'txt tfo' }] };
  });
};
GAME_BUILD.cloze = (L, n) => {
  const cp = clozePool(L, n), tp = textPool(L);
  return pickN(cp, Math.min(8, cp.length)).map(a => ({
    w: a.w, say: '', after: a.ex,
    prompt: `<div class="clq">${esc(a.ex.replace(clozeRe(a.w), '_____'))}<small>${esc(a.m)}</small></div>`,
    opts: shuffle([a, ...pickN(tp.filter(x => x.w !== a.w), 3)]).map(o => ({ html: esc(o.w), ok: o === a, cls: 'txt' }))
  }));
};

/* Xếp chữ */
const spellInit = (L, n) => ({ list: pickN(spellPool(L, n), 6), i: 0, miss: 0, n });
const matchInit = (L, n) => { const pr = pickN(textPool(L, n), 6); return { pr, left: shuffle(pr.map((_, i) => i)), right: shuffle(pr.map((_, i) => i)), done: new Set(), sel: null, miss: 0, bad: new Set(), n }; };
const gKey = (L, n, m) => n ? `${L}|u${n}|g_${m}` : `${L}|game|${m}`;
function startGame(L, m, n) {
  if (m === 'simon') return go(SimonIntro, L);
  if (m === 'bingo') return go(BingoGame, L);
  if (m === 'speed') return go(SpeedGame, L);
  if (m === 'spell') return go(SpellGame, L, spellInit(L, n));
  if (m === 'match') return go(MatchGame, L, matchInit(L, n));
  return playGame(L, m, n);
}
function SpellGame(L, st) {
  if (!st || !st.list) st = spellInit(L, st && st.n);
  keep(SpellGame, L, st);
  const n = st.list.length;
  if (st.i >= n) return finish(gKey(L, st.n, 'spell'), scoreBy(st.miss, n), [SpellGame, L, { n: st.n }]);
  const r = st.list[st.i], word = r.w.toLowerCase(), ch = word.split('');
  let tiles = shuffle(ch.map((c, k) => k)); for (let t = 0; t < 8 && tiles.every((x, k) => ch[x] === ch[k]); t++) tiles = shuffle(tiles);
  let pos = 0, wrongs = 0, wrongWord = false, busy = false; const used = new Set();
  show(`Xếp chữ ${st.i + 1}/${n}`, `
    <div class="stage sk-spell">
      <div class="spclue">${clue(r)}</div>
      <button class="btn big sun" data-on="say" aria-label="Nghe từ">🔊</button>
      <div class="spslots" id="sps">${ch.map(() => '<span class="slot"></span>').join('')}</div>
      <div class="sptiles" id="spt">${tiles.map((k, j) => `<button class="ltr" data-on="tap" data-arg="${j}">${ch[k]}</button>`).join('')}</div>
      <span class="count">${'●'.repeat(st.i)}${'○'.repeat(n - st.i)}</span>
    </div>`, {
    say: () => speak(r.w, null, 0.85),
    tap: async (j, el) => {
      j = +j; if (busy || used.has(j)) return;
      const c = ch[tiles[j]];
      if (c !== ch[pos]) {
        sfx('no'); wrongs++; if (!wrongWord) { wrongWord = true; st.miss++; noteWord(L, r.w, false); }
        el.classList.remove('no'); void el.offsetWidth; el.classList.add('no');
        if (wrongs >= 2) { const g = [...document.querySelectorAll('#spt .ltr')].find((b, x) => !used.has(x) && ch[tiles[x]] === ch[pos]); if (g) g.classList.add('hint'); }
        return;
      }
      used.add(j); el.disabled = true; el.classList.remove('hint'); const s = document.querySelectorAll('#sps .slot')[pos]; s.textContent = c; s.classList.add('f'); pos++; sfx('ok');
      document.querySelectorAll('#spt .hint').forEach(b => b.classList.remove('hint')); wrongs = 0;
      if (pos < ch.length) return;
      busy = true; if (!wrongWord) noteWord(L, r.w, true);
      const H0 = H; await sayGame('gOk', null, r.w); await wait(600); if (H !== H0) return;
      st.i++; SpellGame(L, st);
    }
  });
  const H0 = H; setTimeout(() => { if (H === H0) speak(r.w, null, 0.85); }, 300);
}

/* Nối cặp */
function MatchGame(L, st) {
  if (!st || !st.pr) st = matchInit(L, st && st.n);
  keep(MatchGame, L, st);
  const n = st.pr.length;
  show('Nối cặp', `
    <div class="stage sk-match">
      <p class="bcall">Chạm một từ, rồi chạm nghĩa của nó</p>
      <div class="mcols">
        <div class="mcol">${st.left.map(i => `<button class="mbtn en" data-on="tapL" data-arg="${i}">${esc(st.pr[i].w)}</button>`).join('')}</div>
        <div class="mcol">${st.right.map(i => `<button class="mbtn vi" data-on="tapR" data-arg="${i}">${lab(st.pr[i])}</button>`).join('')}</div>
      </div>
      <p class="simonfb" id="sfb">Đã nối <b id="mc">0</b>/${n}</p>
    </div>`, {
    tapL: (i, el) => pick('L', +i, el), tapR: (i, el) => pick('R', +i, el)
  });
  const q = (s, i) => document.querySelector(`.mbtn[data-on="tap${s}"][data-arg="${i}"]`);
  function pick(side, i, el) {
    if (st.done.has(i)) return;
    if (side === 'L') speak(st.pr[i].w, null, 0.9);
    if (!st.sel || st.sel.side === side) {
      if (st.sel) q(st.sel.side, st.sel.i).classList.remove('sel');
      st.sel = { side, i }; el.classList.add('sel'); return;
    }
    const a = st.sel; st.sel = null; document.querySelectorAll('.mbtn.sel').forEach(b => b.classList.remove('sel'));
    const li = side === 'R' ? a.i : i, ri = i;
    if (a.i === i) {
      st.done.add(i); sfx('ok'); noteWord(L, st.pr[i].w, !st.bad.has(i));
      [q('L', i), q('R', i)].forEach(b => { b.classList.add('got'); b.disabled = true; });
      document.getElementById('mc').textContent = st.done.size;
      if (st.done.size === n) { const H0 = H; setTimeout(() => { if (H === H0) finish(gKey(L, st.n, 'match'), scoreBy(st.miss, n), [MatchGame, L, { n: st.n }]); }, 900); }
    } else {
      sfx('no'); st.miss++; const wl = side === 'L' ? i : a.i; st.bad.add(wl);
      [q('L', side === 'L' ? i : a.i), q('R', side === 'R' ? i : a.i)].forEach(b => { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); });
    }
  }
}

/* Thử thách 60 giây */
function SpeedGame(L) {
  const tp = textPool(L), SEC = 60;
  show('Thử thách 60 giây', `
    <div class="stage sk-speed"><div class="simonpic">⚡</div>
      <div class="gbox"><b>Cách chơi</b><ul><li>Có <b>${SEC} giây</b>. Mỗi câu có một từ tiếng Anh và bốn nghĩa.</li><li>Chọn nghĩa đúng, trả lời được càng nhiều càng tốt.</li><li>Chọn sai thì sang câu mới, không bị trừ giờ. Mục tiêu: <b>10 câu đúng</b> để được 3 sao.</li></ul></div>
      <button class="btn check" data-on="go">▶ Bắt đầu</button></div>`, { go: () => { STACK.pop(); go(SpeedRun, L); } });
}
function SpeedRun(L) {
  const tp = textPool(L), SEC = 60; let score = 0, t = SEC, cur, locked = false, bag = [];
  const next = () => {
    if (!bag.length) bag = shuffle(tp.slice()); cur = bag.pop();
    const ops = shuffle([cur, ...pickN(tp.filter(x => (x.m || x.p) !== (cur.m || cur.p)), 3)]); locked = false;
    document.getElementById('sq').innerHTML = `<div class="spw">${esc(cur.w)}</div><div class="spo">${ops.map(o => `<button class="opt txt vi sp" data-on="ans" data-ok="${o === cur ? 1 : 0}">${lab(o)}</button>`).join('')}</div>`;
    speak(cur.w, null, 1);
  };
  show('Thử thách 60 giây', `<div class="stage sk-speed">
    <div class="sphead"><span class="sptime" id="st">${SEC}</span><span class="spscore">✅ <b id="ss">0</b></span></div>
    <div class="spbar"><i id="sb"></i></div><div id="sq"></div></div>`, {
    ans: (_, el) => {
      if (locked) return; locked = true; const ok = el.dataset.ok === '1';
      noteWord(L, cur.w, ok); el.classList.add(ok ? 'ok' : 'no'); sfx(ok ? 'ok' : 'no');
      if (ok) { score++; document.getElementById('ss').textContent = score; }
      else document.querySelectorAll('.sp').forEach(b => { if (b.dataset.ok === '1') b.classList.add('hint'); });
      setTimeout(() => { if (H === H0 && t > 0) next(); }, ok ? 350 : 900);
    }
  });
  const H0 = H; next();
  const iv = setInterval(() => {
    if (H !== H0) return clearInterval(iv);
    t--; const e = document.getElementById('st'); if (e) e.textContent = Math.max(t, 0);
    const b = document.getElementById('sb'); if (b) b.style.width = Math.max(t, 0) / SEC * 100 + '%';
    if (t <= 0) { clearInterval(iv); finish(`${L}|game|speed`, score >= 10 ? 3 : score >= 6 ? 2 : 1, [SpeedGame, L]); toast(`Con trả lời đúng ${score} câu!`); }
  }, 1000);
}
/* ================= BẢNG CHỮ CÁI ABC (Level 1–3, bé dưới 6 tuổi) =================
   Thẻ chữ cái A–Z: bấm để nghe tên chữ và từ mở đầu. Trò chơi: nghe chữ tìm chữ, nhìn hình đoán chữ đầu,
   ghép chữ hoa với chữ thường. Level 1 chỉ học 13 chữ đầu (A–M) cho đỡ nặng. */
const abcAll = () => PHON.L3.split(',').map(s => { const [c, p, w] = s.split('|'); return { c, p, w }; }).sort((a, b) => a.c.localeCompare(b.c));
const ABC_N = { L1: 13, L2: 26, L3: 26 };
const abcSet = L => abcAll().slice(0, ABC_N[L] || 26);
function abcSection(L, h) {
  h.abc = () => go(AbcCards, L); h.abcg = () => go(PickGame, abcCfg(L));
  const last = abcSet(L).slice(-1)[0].c.toUpperCase();
  return `<h2 class="sec">🔤 Bảng chữ cái ABC</h2><div class="grid">
    <button class="tile" data-on="abc"><span class="ico">🔠</span><b>Chữ cái A–${last}</b><small>Bấm vào chữ để nghe tên chữ và từ</small></button>
    <button class="tile" data-on="abcg">${starStr(best(`${L}|abc|game`))}<span class="ico">🎯</span><b>Chơi với chữ cái</b><small>Nghe chữ, tìm chữ, đoán chữ đầu</small></button></div>`;
}
function AbcCards(L) {
  const a = abcSet(L);
  show('Chữ cái ABC', `<p class="lead">Bấm vào chữ cái để nghe. Bố mẹ đọc cùng bé nhé!</p>
    <div class="abcgrid">${a.map((x, i) => `<button class="abccard" data-on="say" data-arg="${i}"><b>${x.c.toUpperCase()}${x.c}</b><span>${x.p}</span><small>${esc(x.w)}</small></button>`).join('')}</div>`, {
    say: (i, el) => { const x = a[+i]; speak(`${x.c.toUpperCase()}. ${x.w}.`, null, 0.8); el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 600); }
  });
}
function abcRounds(L) {
  const set = abcSet(L), k = L === 'L1' ? 3 : 4, K = x => ({ html: esc(x), cls: 'txt cnum' });
  return pickN(set, 8).map((a, i) => {
    const type = L === 'L1' ? i % 2 : i % 3, others = pickN(set.filter(x => x !== a), k - 1), mk = f => shuffle([a, ...others]).map(o => ({ ...K(f(o)), ok: o === a }));
    if (type === 0) return { w: '', say: a.c.toUpperCase(), prompt: 'Nghe và chạm vào chữ cái đúng', after: a.c.toUpperCase(), opts: mk(o => o.c.toUpperCase()) };
    if (type === 1) return { w: '', say: a.w, prompt: `<span class="abcpic">${a.p}</span>`, after: `${a.c.toUpperCase()} is for ${a.w}`, opts: mk(o => o.c.toUpperCase()) };
    return { w: '', say: '', prompt: `<span class="abcbig">${a.c.toUpperCase()}</span>`, after: a.c.toUpperCase(), opts: mk(o => o.c) };
  });
}
function abcCfg(L) { const key = `${L}|abc|game`, make = () => ({ key, rounds: abcRounds(L), make }); return make(); }