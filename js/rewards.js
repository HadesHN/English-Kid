/* =====================================================================
   THƯỞNG SAO – ĐỔI QUÀ (bản 1.5)
   - ⭐ sao: tiến độ học (điểm cao nhất mỗi hoạt động) — không bao giờ bị trừ.
   - 🪙 xu: kiếm mỗi lần học xong (kể cả chơi lại), dùng để mở hộp quà sticker
     hoặc đổi quà thật do bố mẹ đặt.
   - Nhiệm vụ hôm nay, chuỗi ngày học 🔥 (được nghỉ 1 ngày không mất chuỗi), huy hiệu.
   Nguyên tắc: thưởng cho cố gắng và hoàn thành, không trừ thứ đã có, quà bất ngờ,
   quà thật do bố mẹ trao tận tay.
   File này chỉ khai báo hàm; dùng các hàm chung trong app.js (me, save, show…).
   ===================================================================== */
'use strict';

const BOX_COST = 10;          // giá một hộp quà sticker
const MISSION_N = 3;          // số bài mỗi ngày để xong nhiệm vụ
const MISSION_COINS = 5;
const NEW_BONUS = 2;          // thưởng thêm khi làm một hoạt động lần đầu
const BADGE_COINS = 5;
const DAY_CAP = 60;           // tối đa xu kiếm được mỗi ngày (chống "cày")

const ALBUMS = [
  { id: 'animals', ico: '🐾', name: 'Động vật', items: ['🐶', '🐱', '🦊', '🐼', '🐨', '🐯', '🦁', '🐸', '🐵', '🦒', '🐘', '🦜'] },
  { id: 'sea', ico: '🌊', name: 'Biển xanh', items: ['🐙', '🐢', '🐬', '🐳', '🦀', '🐠', '🐡', '🦈', '🦭', '🐚', '🪼', '🦞'] },
  { id: 'garden', ico: '🌻', name: 'Khu vườn', items: ['🦋', '🐞', '🐝', '🌻', '🌷', '🌈', '🍄', '🐛', '🌵', '🌳', '🐌', '🌸'] },
  { id: 'food', ico: '🍦', name: 'Đồ ăn ngon', items: ['🍉', '🍦', '🍩', '🍓', '🧁', '🍕', '🍔', '🍪', '🍭', '🍌', '🍇', '🥕'] },
  { id: 'space', ico: '🚀', name: 'Vũ trụ', items: ['🚀', '⭐', '🛸', '🌙', '🪐', '☀️', '☄️', '🌍', '👽', '🛰️', '🌟', '🔭'] },
  { id: 'fun', ico: '🎈', name: 'Vui chơi', items: ['🎈', '🎨', '⚽', '🎸', '🎁', '🏆', '🧸', '🪁', '🎲', '🎺', '🎠', '🥁'] },
  { id: 'magic', ico: '🦄', name: 'Thần tiên', items: ['🦄', '👑', '💎', '🏰', '🌋', '🦖', '🐉', '🧚', '🪄', '🔮', '🎩', '🦕'] }
];
const ALL_STICKERS = ALBUMS.flatMap(a => a.items);

const BADGES = [
  { id: 'first', ico: '🎉', name: 'Bài học đầu tiên', how: 'Học xong 1 bài' },
  { id: 'stars50', ico: '⭐', name: '50 sao', how: 'Có 50 ⭐' },
  { id: 'stars100', ico: '🌟', name: '100 sao', how: 'Có 100 ⭐' },
  { id: 'stars300', ico: '💫', name: '300 sao', how: 'Có 300 ⭐' },
  { id: 'streak3', ico: '🔥', name: 'Chăm chỉ 3 ngày', how: 'Học 3 ngày liền' },
  { id: 'streak7', ico: '🔥', name: 'Chăm chỉ 7 ngày', how: 'Học 7 ngày liền' },
  { id: 'streak14', ico: '🏅', name: 'Chăm chỉ 14 ngày', how: 'Học 14 ngày liền' },
  { id: 'streak30', ico: '🥇', name: 'Chăm chỉ 30 ngày', how: 'Học 30 ngày liền' },
  { id: 'mission10', ico: '📅', name: '10 nhiệm vụ', how: 'Xong nhiệm vụ hôm nay 10 lần' },
  { id: 'st20', ico: '📒', name: 'Nhà sưu tầm', how: 'Có 20 sticker' },
  { id: 'st50', ico: '📚', name: 'Nhà sưu tầm lớn', how: 'Có 50 sticker' },
  ...ALBUMS.map(a => ({ id: 'album_' + a.id, ico: '🏆', name: 'Đủ album ' + a.name, how: `Đủ 12 sticker ${a.ico}` }))
];
const STREAK_COINS = { streak3: 10, streak7: 20, streak14: 30, streak30: 50 };

const REWARD_IDEAS = [
  ['📖', 'Bố mẹ đọc thêm 1 truyện', 15], ['🎮', 'Thêm 10 phút chơi', 20], ['🍦', 'Một cây kem', 30],
  ['🏞️', 'Đi công viên cuối tuần', 60], ['🧸', 'Một món đồ chơi nhỏ', 100]
];
const REWARD_ICONS = ['🎁', '📖', '🍦', '🏞️', '🧸', '🎮', '🍕', '🎨', '⚽', '🎬', '🚲', '🏊', '🍰', '🛝', '✏️', '💤'];

/* ---------- ngày & dữ liệu ---------- */
function dkey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function rw(p) {                       // bổ sung trường mới cho hồ sơ cũ
  if (!p) return p;
  if (p.coins === undefined) p.coins = Object.values(p.stars || {}).reduce((a, b) => a + b, 0);   // quà chào mừng: xu = số sao đã có
  if (p.freeSt === undefined) p.freeSt = (p.stickers || []).length;
  p.stickers = p.stickers || [];
  p.days = p.days || {}; p.badges = p.badges || []; p.redeem = p.redeem || []; p.mission = p.mission || {};
  if (p.playsDay !== dkey()) { p.plays = {}; p.playsDay = dkey(); p.earnedToday = 0; }
  return p;
}
function streak(p) {                   // số ngày học trong chuỗi; được nghỉ tối đa 1 ngày liền
  const days = (p && p.days) || {}; const d = new Date(); let n = 0, miss = 0;
  for (let i = 0; i < 800; i++) {
    if (days[dkey(d)]) { n++; miss = 0; } else if (i > 0 && ++miss >= 2) break;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
const todayCount = p => (p.days && p.days[dkey()]) || 0;
const missionsDone = p => Object.keys(p.mission || {}).length;
const albumGot = (p, a) => a.items.filter(x => p.stickers.includes(x)).length;

/* tặng 1 sticker chưa có (ưu tiên album chỉ định) */
function giveSticker(p, albumId) {
  const a = ALBUMS.find(x => x.id === albumId);
  let pool = (a ? a.items : ALL_STICKERS).filter(x => !p.stickers.includes(x));
  if (!pool.length) pool = ALL_STICKERS.filter(x => !p.stickers.includes(x));
  if (!pool.length) return '';
  const s = pool[Math.floor(Math.random() * pool.length)];
  p.stickers.push(s); return s;
}
function checkBadges(p) {
  const t = totalStars(p), sk = streak(p), have = new Set(p.badges), got = [];
  const test = {
    first: Object.keys(p.stars).length > 0, stars50: t >= 50, stars100: t >= 100, stars300: t >= 300,
    streak3: sk >= 3, streak7: sk >= 7, streak14: sk >= 14, streak30: sk >= 30,
    mission10: missionsDone(p) >= 10, st20: p.stickers.length >= 20, st50: p.stickers.length >= 50
  };
  ALBUMS.forEach(a => { test['album_' + a.id] = albumGot(p, a) === a.items.length; });
  BADGES.forEach(b => {
    if (test[b.id] && !have.has(b.id)) { p.badges.push(b.id); p.coins += STREAK_COINS[b.id] || BADGE_COINS; got.push(b); }
  });
  return got;
}

/* gọi trong finish(): trả về những gì con vừa nhận */
function earnRewards(p, key, stars, isNew) {
  rw(p);
  const today = dkey();
  p.days[today] = (p.days[today] || 0) + 1;
  p.plays[key] = (p.plays[key] || 0) + 1;
  const n = p.plays[key];
  let coins = n <= 3 ? stars : n <= 5 ? 1 : 0;          // chơi lại cùng bài nhiều lần trong ngày: ít xu dần
  if (isNew) coins += NEW_BONUS;
  coins = Math.max(0, Math.min(coins, DAY_CAP - (p.earnedToday || 0)));
  let mission = false;
  if (!p.mission[today] && p.days[today] >= MISSION_N) { p.mission[today] = 1; mission = true; coins += MISSION_COINS; }
  p.coins += coins; p.earnedToday = (p.earnedToday || 0) + coins;
  // sticker miễn phí: mỗi 5 ⭐ như cũ
  const free = [];
  while (p.freeSt < Math.floor(totalStars(p) / 5)) { const s = giveSticker(p); p.freeSt++; if (!s) break; free.push(s); }
  const badges = checkBadges(p);
  return { coins, mission, free, badges, done: p.days[today] };
}

/* phần hiển thị thêm trên màn Hoàn thành */
function rewardWinHtml(r, p) {
  const left = Math.max(0, MISSION_N - r.done);
  return `<div class="earn">
      ${r.coins ? `<div class="coinpop">+${r.coins} 🪙</div>` : ''}
      <div class="mission ${r.mission || !left ? 'ok' : ''}">${missionDots(r.done)} ${r.mission ? `<b>Xong nhiệm vụ hôm nay! +${MISSION_COINS} 🪙</b>` : left ? `Còn ${left} bài nữa là xong nhiệm vụ hôm nay` : 'Đã xong nhiệm vụ hôm nay ✔'}</div>
      ${r.free.map(s => `<div class="newsticker"><span>${s}</span> Con nhận được sticker mới!</div>`).join('')}
      ${r.badges.map(b => `<div class="newbadge"><span>${b.ico}</span> Huy hiệu mới: <b>${esc(b.name)}</b> +${STREAK_COINS[b.id] || BADGE_COINS} 🪙</div>`).join('')}
      <p class="lead">Con đang có <b>${p.coins} 🪙</b>${p.coins >= BOX_COST ? ' — đủ mở hộp quà rồi! 🎁' : ` · cần ${BOX_COST - p.coins} 🪙 nữa để mở hộp quà`}</p>
    </div>`;
}
const missionDots = n => '<span class="dots">' + Array.from({ length: MISSION_N }, (_, i) => `<i class="${i < n ? 'on' : ''}">${i < n ? '✔' : ''}</i>`).join('') + '</span>';

/* thẻ nhiệm vụ trên trang chính của con */
function missionCard(p) {
  rw(p);
  const n = todayCount(p), sk = streak(p), left = Math.max(0, MISSION_N - n);
  return `<button class="tile missioncard ${left ? '' : 'ok'}" data-on="rewards">
      <span class="ico">${left ? '🎯' : '🎉'}</span>
      <b>Nhiệm vụ hôm nay: ${missionDots(n)}</b>
      <small>${left ? `Học thêm ${left} bài để nhận +${MISSION_COINS} 🪙` : 'Con đã xong nhiệm vụ hôm nay. Giỏi quá!'}${sk >= 2 ? ` · 🔥 ${sk} ngày liền` : ''} · 🪙 ${p.coins} xu</small>
    </button>`;
}

function sayVi(vi, en) { const m = fbMode(); if (m === 'off') return; if (m === 'vi') talk([{ t: vi, vi: true }]); else speak(en); }

/* ================= MÀN QUÀ CỦA CON ================= */
let BOX_ALBUM = '';
function Rewards(tab = 'box') {
  const p = rw(me()); if (!p) return Profiles();
  save();
  const sk = streak(p);
  const tabs = [['box', '🎁 Hộp quà'], ['album', '📒 Album'], ['shop', '🏪 Đổi quà'], ['badge', '🏅 Huy hiệu']];
  let body = '';
  if (tab === 'box') {
    if (!BOX_ALBUM || albumGot(p, ALBUMS.find(a => a.id === BOX_ALBUM)) === 12) BOX_ALBUM = (ALBUMS.find(a => albumGot(p, a) < 12) || ALBUMS[0]).id;
    const full = p.stickers.filter(x => ALL_STICKERS.includes(x)).length >= ALL_STICKERS.length;
    body = `<div class="boxwrap"><button class="giftbox" data-on="open" ${p.coins < BOX_COST || full ? 'disabled' : ''} aria-label="Mở hộp quà">🎁</button><div id="boxres"></div></div>
      <p class="cap" id="boxcap">${full ? 'Con đã sưu tầm đủ tất cả sticker. Tuyệt vời!' : p.coins >= BOX_COST ? `Chạm hộp quà để mở: <b>${BOX_COST} 🪙</b>` : `Con cần thêm <b>${BOX_COST - p.coins} 🪙</b>. Học thêm một bài nhé!`}</p>
      <p class="cap">Sticker sẽ vào album:</p>
      <div class="albpick">${ALBUMS.map(a => { const g = albumGot(p, a); return `<button class="chip ${a.id === BOX_ALBUM ? 'on' : ''}" data-on="alb" data-arg="${a.id}" ${g === 12 ? 'disabled' : ''}>${a.ico} ${esc(a.name)} <small>${g}/12${g === 12 ? ' 🏆' : ''}</small></button>`; }).join('')}</div>`;
  } else if (tab === 'album') {
    body = `<p class="lead">Con có <b>${p.stickers.length}</b> sticker. Đủ 12 sticker một album là được 🏆.</p>` + ALBUMS.map(a => {
      const g = albumGot(p, a);
      return `<h2 class="sec">${a.ico} ${esc(a.name)} <small>${g}/12 ${g === 12 ? '🏆' : ''}</small></h2>
        <div class="book small">${a.items.map(x => p.stickers.includes(x) ? `<div class="got">${x}</div>` : '<div>?</div>').join('')}</div>`;
    }).join('') + (p.stickers.some(x => !ALL_STICKERS.includes(x)) ? `<h2 class="sec">⭐ Sticker khác</h2><div class="book small">${p.stickers.filter(x => !ALL_STICKERS.includes(x)).map(x => `<div class="got">${x}</div>`).join('')}</div>` : '');
  } else if (tab === 'shop') {
    const rs = S.rewards || [];
    const pend = p.redeem.filter(r => r.status === 'pending');
    body = (pend.length ? `<div class="note"><b>Đang chờ bố mẹ trao quà:</b> ${pend.map(r => `${r.ico} ${esc(r.name)}`).join(' · ')}</div>` : '') +
      (rs.length ? `<p class="lead">Đổi xu lấy quà thật. Bố mẹ sẽ trao quà cho con.</p><div class="grid">${rs.map(r => `<button class="tile shop" data-on="buy" data-arg="${r.id}" ${p.coins < r.cost ? 'disabled' : ''}>
          <span class="ico">${r.ico}</span><b>${esc(r.name)}</b><small>${r.cost} 🪙${p.coins < r.cost ? ` · cần thêm ${r.cost - p.coins}` : ' · đổi được!'}</small></button>`).join('')}</div>`
        : `<p class="lead">Bố mẹ chưa đặt quà nào. Con nhờ bố mẹ vào ⚙️ Góc phụ huynh → <b>Quà thật</b> để thêm quà nhé.</p>`);
  } else {
    body = `<p class="lead">Con có ${p.badges.length}/${BADGES.length} huy hiệu.</p><div class="badges">${BADGES.map(b => {
      const on = p.badges.includes(b.id);
      return `<div class="badge ${on ? 'on' : ''}"><span>${on ? b.ico : '🔒'}</span><b>${esc(b.name)}</b><small>${esc(b.how)}</small></div>`;
    }).join('')}</div>`;
  }
  show('Quà của con', `
    <div class="wallet"><span>🪙 <b>${p.coins}</b> xu</span><span>⭐ <b>${totalStars(p)}</b> sao</span><span>🔥 <b>${sk}</b> ngày</span><span>📒 <b>${p.stickers.length}</b> sticker</span></div>
    <div class="tabs">${tabs.map(([k, t]) => `<button class="${k === tab ? 'on' : ''}" data-on="tab" data-arg="${k}">${t}</button>`).join('')}</div>
    ${body}
    <details class="how"><summary>Cách kiếm xu 🪙</summary>
      <p>Mỗi ⭐ trong một bài = 1 🪙 (chơi lại cũng được, nhưng chơi một bài quá 3 lần trong ngày thì ít xu hơn) · bài mới làm lần đầu +${NEW_BONUS} 🪙 · xong nhiệm vụ hôm nay (${MISSION_N} bài) +${MISSION_COINS} 🪙 · mỗi huy hiệu mới +${BADGE_COINS} 🪙 (chuỗi ngày được nhiều hơn) · mỗi 5 ⭐ được tặng 1 sticker. Nghỉ 1 ngày không mất chuỗi 🔥, nghỉ 2 ngày liền thì chuỗi bắt đầu lại.</p></details>`, {
    tab: k => { STACK[STACK.length - 1].args = [k]; Rewards(k); },
    alb: id => { BOX_ALBUM = id; Rewards('box'); },
    open: async (_, el) => {
      const q = rw(me()); if (q.coins < BOX_COST) return;
      el.disabled = true; el.classList.add('shake'); sfx('ok');
      q.coins -= BOX_COST; const s = giveSticker(q, BOX_ALBUM); const bs = checkBadges(q); save();
      await wait(900); if (!document.body.contains(el)) return;
      el.classList.remove('shake'); el.classList.add('opened'); el.textContent = s; sfx('win');
      const sb = $('.bar .ibtn.stars'); if (sb) sb.textContent = `⭐ ${totalStars(q)} · 🪙 ${q.coins}`;
      const w = $('.wallet'); if (w) { w.children[0].innerHTML = `🪙 <b>${q.coins}</b> xu`; w.children[3].innerHTML = `📒 <b>${q.stickers.length}</b> sticker`; }
      $('#boxcap').textContent = '';
      const a = ALBUMS.find(x => x.items.includes(s));
      $('#boxres').innerHTML = `<div class="newsticker">Sticker mới cho album ${a ? a.ico + ' ' + esc(a.name) : ''}!</div>` +
        bs.map(b => `<div class="newbadge"><span>${b.ico}</span> Huy hiệu mới: <b>${esc(b.name)}</b></div>`).join('') +
        `<div class="ctrl"><button class="btn" data-on="again">${q.coins >= BOX_COST ? '🎁 Mở hộp nữa' : 'OK'}</button></div>`;
      sayVi(bs.length ? 'Oa! Con được sticker mới và huy hiệu mới!' : pick1(['Oa! Con được sticker mới!', 'Tuyệt quá! Sticker mới đây!']), 'Wow! A new sticker!');
    },
    again: () => Rewards('box'),
    buy: id => go(Redeem, id)
  });
}
function Redeem(id) {
  const p = rw(me()), r = (S.rewards || []).find(x => x.id === id);
  if (!r) return back();
  show('Đổi quà', `<div class="win">
      <div style="font-size:90px">${r.ico}</div>
      <h2>${esc(r.name)}</h2>
      <p class="lead">Đổi <b>${r.cost} 🪙</b>? Con còn lại ${p.coins - r.cost} 🪙. Bố mẹ sẽ trao quà cho con.</p>
      <div class="ctrl"><button class="btn ghost" data-on="no">Để sau</button><button class="btn" data-on="yes" ${p.coins < r.cost ? 'disabled' : ''}>✔ Đổi quà</button></div>
    </div>`, {
    no: () => back(),
    yes: () => {
      if (p.coins < r.cost) return;
      p.coins -= r.cost; p.redeem.push({ id: 'r' + Date.now(), rid: r.id, name: r.name, ico: r.ico, cost: r.cost, at: Date.now(), status: 'pending' });
      save(); sfx('win');
      sayVi('Con đã đổi quà! Con nhờ bố mẹ trao quà nhé.', 'Great! Ask your parents for your prize.');
      show('Đổi quà', `<div class="win"><div style="font-size:90px">${r.ico}</div><h2>Con đã đổi quà!</h2>
        <p class="lead">Con nhờ bố mẹ trao <b>${esc(r.name)}</b> nhé.</p><div class="ctrl"><button class="btn" data-on="ok">OK</button></div></div>`,
        { ok: () => back() });
    }
  });
}

/* ================= PHỤ HUYNH: QUÀ THẬT ================= */
let REDIT = null;   // id quà đang được sửa
function parentRewardsHtml() {
  const rs = S.rewards || [];
  const pend = S.profiles.flatMap(p => (p.redeem || []).filter(r => r.status === 'pending').map(r => ({ p, r })));
  return `<h2 class="sec">🎁 Quà thật (đổi bằng 🪙 xu)</h2>
    <div class="form">
      <div class="note">Con kiếm xu khi học xong mỗi bài, xong nhiệm vụ hôm nay và khi có huy hiệu mới; con dùng xu mở hộp quà sticker hoặc đổi quà thật bố mẹ đặt ở đây. Nên chọn quà là <b>trải nghiệm cùng con</b> (đọc truyện, đi công viên) và luôn kèm lời khen về sự cố gắng. Gợi ý giá: con chăm học mỗi ngày kiếm khoảng 10–20 🪙.</div>
      ${pend.length ? `<b>Quà con đang chờ trao:</b>${pend.map(({ p, r }) => `<div class="grow"><span>${p.avatar} ${esc(p.name)}: ${r.ico} ${esc(r.name)} (${r.cost} 🪙) · ${new Date(r.at).toLocaleDateString('vi-VN')}</span>
        <span><button class="mini" data-on="rgive" data-arg="${p.id}|${r.id}">✔ Đã trao</button> <button class="mini" data-on="rback" data-arg="${p.id}|${r.id}">Hoàn xu</button></span></div>`).join('')}` : ''}
      ${rs.length ? `<b>Danh sách quà:</b>${rs.map(r => r.id === REDIT ? `<div class="grow edit"><div class="addrw">
          <select id="rei" aria-label="Hình quà">${[...new Set([r.ico, ...REWARD_ICONS])].map(i => `<option ${i === r.ico ? 'selected' : ''}>${i}</option>`).join('')}</select>
          <input id="ren" type="text" maxlength="40" value="${esc(r.name)}" aria-label="Tên quà">
          <input id="rec" type="number" min="1" max="999" value="${r.cost}" aria-label="Giá xu">
          <button class="btn" data-on="rsave" data-arg="${r.id}">✔ Lưu</button><button class="btn ghost" data-on="rcancel">Hủy</button></div></div>`
        : `<div class="grow"><span>${r.ico} ${esc(r.name)} — ${r.cost} 🪙</span><span><button class="mini" data-on="redit" data-arg="${r.id}">✏️ Sửa</button> <button class="mini" data-on="rdel" data-arg="${r.id}">Xóa</button></span></div>`).join('')}` : '<p class="cap" style="text-align:left">Chưa có quà nào.</p>'}
      <label>Thêm quà</label>
      <div class="addrw">
        <select id="rwi">${REWARD_ICONS.map(i => `<option>${i}</option>`).join('')}</select>
        <input id="rwn" type="text" maxlength="40" placeholder="Tên quà, ví dụ: Đi công viên">
        <input id="rwc" type="number" min="1" max="999" value="30" aria-label="Giá xu">
        <button class="btn" data-on="radd">＋ Thêm</button>
      </div>
      <div class="ideas">Gợi ý: ${REWARD_IDEAS.map((x, j) => `<button class="mini" data-on="ridea" data-arg="${j}">${x[0]} ${esc(x[1])} · ${x[2]}🪙</button>`).join(' ')}</div>
      ${S.profiles.length ? `<b>Xu của các con:</b>${S.profiles.map(p => { rw(p); return `<div class="grow"><span>${p.avatar} ${esc(p.name)}: ${p.coins} 🪙 · 🔥 ${streak(p)} ngày · ${p.badges.length} huy hiệu</span><span><button class="mini" data-on="rgift" data-arg="${p.id}">＋10 🪙 thưởng thêm</button></span></div>`; }).join('')}` : ''}
    </div>`;
}
function parentRewardsHandlers() {
  const find = a => { const [pid, rid] = a.split('|'); const p = S.profiles.find(x => x.id === pid); return { p, r: p && p.redeem.find(x => x.id === rid) }; };
  const add = (ico, name, cost) => {
    name = String(name || '').trim(); cost = Math.round(+cost);
    if (!name) { toast('Bố mẹ nhập tên quà nhé.'); return; }
    if (!(cost >= 1 && cost <= 999)) { toast('Giá quà từ 1 đến 999 xu.'); return; }
    S.rewards = S.rewards || []; S.rewards.push({ id: 'g' + Date.now(), ico, name, cost }); save(); redo();
  };
  return {
    radd: () => add($('#rwi').value, $('#rwn').value, $('#rwc').value),
    ridea: j => { const x = REWARD_IDEAS[+j]; add(x[0], x[1], x[2]); },
    redit: id => { REDIT = id; redo(); },
    rcancel: () => { REDIT = null; redo(); },
    rsave: id => {
      const r = (S.rewards || []).find(x => x.id === id); if (!r) { REDIT = null; return redo(); }
      const name = $('#ren').value.trim(), cost = Math.round(+$('#rec').value);
      if (!name) return toast('Bố mẹ nhập tên quà nhé.');
      if (!(cost >= 1 && cost <= 999)) return toast('Giá quà từ 1 đến 999 xu.');
      r.ico = $('#rei').value; r.name = name; r.cost = cost; REDIT = null; save(); toast('Đã lưu thay đổi.'); redo();
    },
    rdel: id => { const r = (S.rewards || []).find(x => x.id === id); if (r && !confirm(`Xóa quà "${r.name}"?`)) return; S.rewards = (S.rewards || []).filter(x => x.id !== id); if (REDIT === id) REDIT = null; save(); redo(); },
    rgive: a => { const { r } = find(a); if (r) { r.status = 'given'; r.done = Date.now(); save(); redo(); } },
    rback: a => { const { p, r } = find(a); if (r && confirm(`Hoàn ${r.cost} xu cho ${p.name} và hủy quà "${r.name}"?`)) { r.status = 'refunded'; p.coins += r.cost; save(); redo(); } },
    rgift: id => { const p = rw(S.profiles.find(x => x.id === id)); p.coins += 10; save(); toast(`Đã thưởng thêm 10 🪙 cho ${p.name}.`); redo(); }
  };
}
