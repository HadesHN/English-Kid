/* =====================================================================
   2.6–2.7 — Kiểm tra xếp lớp, Phòng thi thử, Sổ tiến bộ (lứa 11–18 tuổi, L9–L15)
   Câu hỏi lấy ngẫu nhiên từ nội dung các Unit (js/levels/*.js), không có nội dung ngoài.
   ===================================================================== */
'use strict';
const TEEN_LV = ['L9', 'L10', 'L11', 'L12', 'L13', 'L14', 'L15'];
/* cấu trúc đề: v từ vựng, g ngữ pháp, a sắp xếp câu, r số bài đọc (mỗi bài 4 câu), min phút */
const EXAM_CFG = {
  def: { name: 'Phòng thi thử', v: 10, g: 12, a: 0, r: 2, min: 30 },
  L12: { name: 'Đề thi thử vào lớp 10', v: 10, g: 14, a: 3, r: 2, min: 45 },
  L15: { name: 'Đề thi thử tốt nghiệp THPT', v: 8, g: 16, a: 4, r: 3, min: 50 }
};
const examCfg = L => EXAM_CFG[L] || EXAM_CFG.def;
const examTotal = c => c.v + c.g + c.a + c.r * 4;

/* câu hỏi chung: { q, opts:[{t, ok}], sec, ctx? (số thứ tự bài đọc) } */
const exItem = (q, o, sec, extra) => ({ q, sec, opts: shuffle(o.map((t, j) => ({ t, ok: !j }))), ...extra });
const vocabItem = (all, x) => exItem(`Chọn nghĩa đúng của từ: “${x.w}”`, [x.m, ...pickN(all.filter(y => y.m !== x.m && y.w !== x.w), 3).map(y => y.m)], 'Từ vựng');
const gramItem = d => exItem(d.q, d.o, 'Ngữ pháp');
const qHtml = q => tesc(q).replace('___', '<b class="gap">_____</b>').replace(/\n/g, '<br>');
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const vnum = x => String(x).replace('.', ',');

/* Sắp xếp câu (giống dạng bài trong đề tốt nghiệp): lấy 4 câu đầu của một đoạn văn trong bài đọc,
   xáo trộn, gắn nhãn a–d. Đáp án đúng là thứ tự gốc. */
const splitSent = t => t.split(/(?<=[.!?])\s+(?=[A-Z"“])/).map(s => s.trim()).filter(Boolean);
function arrangeItem(read) {
  const paras = read.text.split('\n').map(splitSent).filter(s => s.length >= 4 && s.slice(0, 4).every(x => x.length <= 160 && (x.match(/"/g) || []).length % 2 === 0 && (x.match(/“/g) || []).length === (x.match(/”/g) || []).length));
  if (!paras.length) return null;
  const sents = pickN(paras, 1)[0].slice(0, 4), lab = 'abcd';
  const mix = shuffle([0, 1, 2, 3]);                       // mix[k] = câu gốc thứ mấy đứng ở nhãn k
  const order = perm => perm.map(i => lab[mix.indexOf(i)]).join(' – ');
  const right = order([0, 1, 2, 3]), wrong = new Set();
  while (wrong.size < 3) { const p = order(shuffle([0, 1, 2, 3])); if (p !== right) wrong.add(p); }
  const q = 'Sắp xếp các câu sau thành đoạn văn hợp lý:\n' + mix.map((i, k) => `${lab[k]}. ${sents[i]}`).join('\n');
  return exItem(q, [right, ...wrong], 'Sắp xếp câu');
}

/* ---------- Thẻ trên trang chính ---------- */
function examTiles(L, h) {
  const p = me(), pl = p.place, ex = (p.exams || {})[L], c = examCfg(L);
  h.place = () => go(PlaceIntro);
  let html = `<h2 class="sec">🎯 Kiểm tra & tiến bộ</h2><div class="grid">
    <button class="tile" data-on="place"><span class="ico">🧭</span><b>Kiểm tra xếp lớp</b><small>${pl ? `Lần trước gợi ý: ${pl.rec} (${new Date(pl.date).toLocaleDateString('vi-VN')})` : 'Khoảng 15 phút · biết mình hợp Level nào'}</small></button>`;
  if (TEEN[L]) {
    h.exam = () => go(ExamIntro, L);
    h.book = () => go(ProgressBook, L);
    html += `<button class="tile" data-on="exam"><span class="ico">📝</span><b>${c.name}</b><small>${ex ? `Điểm cao nhất: ${vnum(ex.best)}/10 · đã thi ${ex.n} lần` : `${examTotal(c)} câu · ${c.min} phút · chấm điểm thang 10`}</small></button>
      <button class="tile" data-on="book"><span class="ico">📈</span><b>Sổ tiến bộ</b><small>Kỹ năng nào đã vững, mình làm được gì theo chuẩn CEFR</small></button>`;
  }
  return html + '</div>';
}
function examParentHtml(p) {
  const out = [];
  if (p.place) out.push(`🧭 Xếp lớp: gợi ý <b>${p.place.rec}</b> (${new Date(p.place.date).toLocaleDateString('vi-VN')})`);
  Object.entries(p.exams || {}).forEach(([L, e]) => out.push(`📝 Thi thử ${L}: cao nhất ${vnum(e.best)}/10, lần cuối ${vnum(e.last)}/10`));
  if (TEEN[p.level]) out.push(`<button class="mini" data-on="book" data-arg="${p.id}">📈 Sổ tiến bộ</button>`);
  return out.length ? '<br>' + out.join('<br>') : '';
}

/* ================= KIỂM TRA XẾP LỚP =================
   Mỗi Level 4 câu (3 ngữ pháp + 1 từ vựng), đi từ L9 lên L15.
   Đúng ≥ 3/4 là qua Level đó. Đúng ≤ 1/4 thì dừng sớm cho đỡ mệt. */
function PlaceIntro() {
  show('Kiểm tra xếp lớp', `
    <div class="teenpage">
      <div class="gbox"><b>Bài kiểm tra này để làm gì?</b>
        <ul><li>Giúp biết bạn nên học Level nào trong lộ trình lớp 6 → lớp 12 (L9 → L15).</li>
        <li>Câu hỏi đi từ dễ đến khó, mỗi Level 4 câu, tối đa 28 câu. Thấy khó quá thì bài tự dừng.</li>
        <li>App <b>không báo đúng sai</b> trong lúc làm. Bạn chọn đáp án mình nghĩ là đúng, đừng đoán bừa.</li>
        <li>Làm xong, app chỉ <b>gợi ý</b>. Bố mẹ quyết định đổi Level trong ⚙️ Góc phụ huynh.</li></ul></div>
      <button class="btn check" data-on="go">Bắt đầu ▶</button>
    </div>`, {
    go: () => {
      const items = TEEN_LV.flatMap(L => {
        const us = TEEN[L], all = us.flatMap(u => u.words);
        return [...pickN(us, 3).map(u => gramItem(pickN(u.grammar.drill, 1)[0])), vocabItem(all, pickN(all, 1)[0])].map(x => ({ ...x, lv: L }));
      });
      STACK.pop(); go(PlaceRun, { items, i: 0, ok: [] });
    }
  });
}
function PlaceRun(st) {
  keep(PlaceRun, st);
  const x = st.items[st.i], blk = Math.floor(st.i / 4);
  show(`Câu ${st.i + 1}`, `
    <div class="stage">
      <p class="retry">🧭 Phần ${blk + 1}/${TEEN_LV.length} · câu ${st.i % 4 + 1}/4</p>
      <div class="prompt"><span class="gq">${qHtml(x.q)}</span></div>
      <div class="opts">${x.opts.map((o, j) => `<button class="opt txt ans-opt" data-on="pick" data-arg="${j}">${tesc(o.t)}</button>`).join('')}</div>
      <span class="count">${'●'.repeat(blk + 1)}${'○'.repeat(TEEN_LV.length - blk - 1)}</span>
    </div>`, {
    pick: (j, el) => {
      if (st.lock) return; st.lock = true;
      el.classList.add('sel');
      st.ok[st.i] = !!x.opts[+j].ok;
      setTimeout(() => {
        st.lock = false;
        if (st.i % 4 === 3) {
          const c = st.ok.slice(st.i - 3, st.i + 1).filter(Boolean).length;
          if (c <= 1 || st.i + 1 >= st.items.length) return placeEnd(st);
        }
        st.i++; PlaceRun(st);
      }, 250);
    }
  });
}
function placeEnd(st) {
  const scores = TEEN_LV.map((L, b) => { const a = st.ok.slice(b * 4, b * 4 + 4); return a.length < 4 ? null : a.filter(Boolean).length; });
  const k = scores.findIndex(c => c === null || c < 3);
  const rec = k < 0 ? 'L15' : TEEN_LV[k];
  const p = me(); p.place = { date: Date.now(), rec, scores }; save();
  const top = STACK[STACK.length - 1];
  if (top) { top.fn = PlaceDone; top.args = []; }
  PlaceDone();
}
function PlaceDone() {
  const p = me(), r = p.place, l = lvl(r.rec), cur = lvl(p.level);
  const low = r.rec === 'L9' && (r.scores[0] || 0) <= 1;
  show('Kết quả xếp lớp', `
    <div class="teenpage">
      <div class="hero" style="--c:${l.color}"><span class="heroico">${l.icon}</span>
        <span class="herotext"><small>Level gợi ý cho ${tesc(p.name)}</small><b>${l.id} · ${tesc(l.name)}</b><span>${l.age} tuổi · ${tesc(l.vi)}</span></span></div>
      <table class="prog"><tr><th>Level</th><th>Đúng</th><th></th></tr>
        ${TEEN_LV.map((L, b) => `<tr><td>${L} · ${tesc(lvl(L).vi)}</td><td>${r.scores[b] === null ? '—' : r.scores[b] + '/4'}</td><td>${r.scores[b] === null ? 'chưa làm' : r.scores[b] >= 3 ? '✅ vững' : '📚 cần học'}</td></tr>`).join('')}</table>
      <div class="note">${low ? 'Phần lớp 6 còn khó. Nên ôn lại <b>L7–L8</b> (lớp 4–5) trước rồi học L9.' : `Bạn đã vững các Level trước ${l.id}, nên bắt đầu học từ <b>${l.id}</b>.`}
        ${r.rec === p.level ? ' Đây cũng là Level bạn đang học, không cần đổi.' : ` Bạn đang học <b>${cur.id}</b>. Muốn đổi, bố mẹ vào ⚙️ Góc phụ huynh và chọn Level mới.`}
        Kết quả chỉ để tham khảo: 4 câu mỗi Level chưa đủ để đánh giá chắc chắn.</div>
      <div class="ctrl" style="justify-content:flex-start">
        ${r.rec === p.level ? '' : '<button class="btn sun" data-on="parent">⚙️ Bố mẹ đổi Level</button>'}
        <button class="btn" data-on="home">Về trang chính</button></div>
    </div>`, { parent: () => go(ParentGate), home: () => { STACK = []; go(Levels); } });
}

/* ================= PHÒNG THI THỬ =================
   Trong lúc thi không báo đúng sai, được quay lại sửa. Hết giờ thì tự nộp. */
function ExamIntro(L) {
  const l = lvl(L), ex = (me().exams || {})[L], c = examCfg(L);
  show(c.name, `
    <div class="teenpage">
      <div class="gbox"><b>${l.id} · ${tesc(l.name)} (${tesc(l.vi)})</b>
        <ul><li>${examTotal(c)} câu trắc nghiệm, làm trong <b>${c.min} phút</b>: ${c.v} câu từ vựng, ${c.g} câu ngữ pháp${c.a ? `, ${c.a} câu sắp xếp câu thành đoạn văn` : ''}, ${c.r} bài đọc hiểu.</li>
        <li>Câu hỏi lấy ngẫu nhiên từ cả 12 Unit, nên mỗi lần thi là một đề khác.</li>
        <li>Trong lúc thi app không báo đúng sai. Bạn được quay lại sửa câu trước. Hết giờ, bài tự nộp.</li>
        <li>Nộp bài xong sẽ có điểm thang 10 và xem lại các câu sai.</li></ul>
        ${ex ? `<small>Điểm cao nhất: ${vnum(ex.best)}/10 · lần cuối: ${vnum(ex.last)}/10 · đã thi ${ex.n} lần</small>` : ''}</div>
      <div class="note">${L === 'L15' ? 'Số câu và thời gian giống đề tốt nghiệp (40 câu, 50 phút), nhưng nội dung lấy từ bài học của app, <b>không phải đề thi thật</b> và chưa có đủ mọi dạng bài của đề Bộ. ' : L === 'L12' ? 'Mỗi tỉnh, thành ra đề vào 10 theo cách riêng, nên số câu và thời gian ở đây chỉ là ước lượng. Nội dung lấy từ bài học của app, <b>không phải đề thi thật</b>. ' : ''}Nên làm khi đã học xong phần lớn các Unit.</div>
      <button class="btn check" data-on="go">📝 Bắt đầu thi</button>
    </div>`, {
    go: () => { STACK.pop(); go(ExamRun, examBuild(L)); }
  });
}
function examBuild(L) {
  const c = examCfg(L), us = TEEN[L], all = us.flatMap(u => u.words);
  const ru = pickN(us, c.r), reads = ru.map(u => u.read);
  const arr = pickN(us.filter(u => !ru.includes(u)), 12).map(u => arrangeItem(u.read)).filter(Boolean).slice(0, c.a);
  const items = [
    ...pickN(all, c.v).map(x => vocabItem(all, x)),
    ...pickN(us.flatMap(u => u.grammar.drill), c.g).map(gramItem),
    ...arr,
    ...reads.flatMap((r, ri) => pickN(r.qs, 4).map((d, j) => exItem(d.q, d.o, 'Đọc hiểu', { ctx: ri, first: !j })))
  ];
  return { L, items, reads: reads.map(r => ({ title: r.title, text: r.text })), ans: [], i: 0, end: Date.now() + c.min * 60000 };
}
function ExamRun(st) {
  keep(ExamRun, st);
  const x = st.items[st.i], n = st.items.length, left = () => Math.max(0, Math.round((st.end - Date.now()) / 1000));
  if (!left()) return examSubmit(st);
  const r = x.ctx !== undefined ? st.reads[x.ctx] : null;
  show(`Câu ${st.i + 1}/${n}`, `
    <div class="teenpage">
      <div class="ehead"><span class="retry">${x.sec}</span><span class="eclock" id="eclock">⏱ ${mmss(left())}</span></div>
      ${r ? `<details class="epass" ${x.first ? 'open' : ''}><summary>📰 ${tesc(r.title)} <small>${x.first ? '(đọc bài rồi trả lời)' : '(bấm để xem lại bài đọc)'}</small></summary>
        <div class="teenreader">${r.text.split('\n').map(t => `<p>${tesc(t)}</p>`).join('')}</div></details>` : ''}
      <div class="prompt"><span class="gq ${x.sec === 'Sắp xếp câu' ? 'garr' : ''}">${qHtml(x.q)}</span></div>
      <div class="opts">${x.opts.map((o, j) => `<button class="opt txt ans-opt ${st.ans[st.i] === j ? 'sel' : ''}" data-on="pick" data-arg="${j}">${tesc(o.t)}</button>`).join('')}</div>
      <div class="ctrl">
        <button class="btn ghost" data-on="nav" data-arg="-1" ${st.i ? '' : 'disabled'}>◀ Câu trước</button>
        ${st.i < n - 1 ? '<button class="btn" data-on="nav" data-arg="1">Câu sau ▶</button>' : '<button class="btn sun" data-on="sub">✔ Nộp bài</button>'}
      </div>
      <div class="edots">${st.items.map((_, j) => `<button class="${j === st.i ? 'on' : ''} ${st.ans[j] !== undefined ? 'done' : ''}" data-on="jump" data-arg="${j}" aria-label="Câu ${j + 1}">${j + 1}</button>`).join('')}</div>
      <p class="cap">Đã làm ${st.ans.filter(a => a !== undefined).length}/${n} câu${st.i < n - 1 ? ' · <button class="mini" data-on="sub">Nộp bài sớm</button>' : ''}</p>
    </div>`, {
    pick: j => { st.ans[st.i] = +j; if (st.i < n - 1) setTimeout(() => { if (H === H0) { st.i++; ExamRun(st); window.scrollTo(0, 0); } }, 250); else ExamRun(st); },
    nav: d => { st.i += +d; ExamRun(st); window.scrollTo(0, 0); },
    jump: j => { st.i = +j; ExamRun(st); window.scrollTo(0, 0); },
    sub: () => {
      const miss = n - st.ans.filter(a => a !== undefined).length;
      if (miss && !confirm(`Còn ${miss} câu chưa làm. Vẫn nộp bài?`)) return;
      examSubmit(st);
    }
  });
  const H0 = H;
  clearInterval(ExamRun.t);
  ExamRun.t = setInterval(() => {
    if (H !== H0) return clearInterval(ExamRun.t);
    const s = left(), el = $('#eclock');
    if (el) { el.textContent = `⏱ ${mmss(s)}`; el.classList.toggle('low', s <= 120); }
    if (!s) { clearInterval(ExamRun.t); toast('Hết giờ! Bài đã được nộp'); examSubmit(st); }
  }, 1000);
}
function examSubmit(st) {
  clearInterval(ExamRun.t);
  const n = st.items.length, right = st.items.filter((x, j) => st.ans[j] !== undefined && x.opts[st.ans[j]].ok).length;
  const score = Math.round(right / n * 100) / 10;
  const p = me(); p.exams = p.exams || {};
  const e = p.exams[st.L] || { best: 0, n: 0, hist: [] };
  p.exams[st.L] = { best: Math.max(e.best, score), last: score, n: e.n + 1, date: Date.now(), hist: [...(e.hist || []), score].slice(-10) };
  const stars = score >= 8 ? 3 : score >= 6.5 ? 2 : score >= 5 ? 1 : 0, key = `${st.L}|exam|x`;
  if (stars > (p.stars[key] || 0)) p.stars[key] = stars;
  p.last = Date.now(); save(); sfx('win');
  const res = { L: st.L, right, n, score, prev: e.best, items: st.items, ans: st.ans, reads: st.reads };
  const top = STACK[STACK.length - 1];
  if (top) { top.fn = ExamDone; top.args = [res]; }
  ExamDone(res);
}
function ExamDone(res) {
  const secs = ['Từ vựng', 'Ngữ pháp', 'Sắp xếp câu', 'Đọc hiểu'].map(s => {
    const js = res.items.map((x, j) => j).filter(j => res.items[j].sec === s);
    return [s, js.filter(j => res.ans[j] !== undefined && res.items[j].opts[res.ans[j]].ok).length, js.length];
  }).filter(x => x[2]);
  const wrong = res.items.map((x, j) => ({ x, a: res.ans[j] })).filter(({ x, a }) => a === undefined || !x.opts[a].ok);
  const msg = res.score >= 8 ? 'Rất tốt! Bạn nắm chắc kiến thức Level này.' : res.score >= 6.5 ? 'Khá tốt. Xem lại các câu sai bên dưới nhé.' : res.score >= 5 ? 'Đạt. Bạn nên ôn lại các phần còn yếu.' : 'Chưa đạt. Học lại các Unit rồi thi lại nhé.';
  show('Kết quả thi thử', `
    <div class="teenpage">
      <div class="escore"><b>${vnum(res.score)}</b><span>/10</span><small>Đúng ${res.right}/${res.n} câu${res.score > res.prev && res.prev ? ` · cao hơn lần trước (${vnum(res.prev)})` : ''}</small></div>
      <p class="lead">${msg}</p>
      <table class="prog"><tr><th>Phần</th><th>Đúng</th></tr>${secs.map(([s, a, b]) => `<tr><td>${s}</td><td>${a}/${b}${a / b < 0.6 ? ' · cần ôn' : ''}</td></tr>`).join('')}</table>
      ${wrong.length ? `<h2 class="sec">Xem lại ${wrong.length} câu sai</h2>
      <div class="ereview">${wrong.map(({ x, a }) => `<div class="gbox"><small>${x.sec}${x.ctx !== undefined ? ' · ' + tesc(res.reads[x.ctx].title) : ''}</small><div>${qHtml(x.q)}</div>
        ${a === undefined ? '<div class="ebad">✘ Chưa làm</div>' : `<div class="ebad">✘ ${tesc(x.opts[a].t)}</div>`}<div class="egood">✔ ${tesc(x.opts.find(o => o.ok).t)}</div></div>`).join('')}</div>` : '<p class="lead">🎉 Không sai câu nào!</p>'}
      <div class="ctrl" style="justify-content:flex-start">
        <button class="btn" data-on="again">📝 Thi đề khác</button>
        <button class="btn ghost" data-on="home">Về trang chính</button></div>
    </div>`, {
    again: () => { STACK.pop(); go(ExamIntro, res.L); },
    home: () => { STACK = []; go(Levels); }
  });
}

/* ================= SỔ TIẾN BỘ =================
   Tiến độ theo kỹ năng, thẻ từ, điểm thi thử và các mục "làm được gì" theo CEFR.
   Một mục được tính "đã đạt" khi đã làm xong kỹ năng đó ở ít nhất 70% số Unit (9/12). */
const CANDO = {
  L9: ['A2-', [['read', 'Đọc hiểu email, đoạn văn ngắn về trường lớp, gia đình, khu phố.'], ['listen', 'Nghe hiểu hội thoại ngắn hằng ngày khi người nói chậm và rõ.'], ['write', 'Viết email ngắn 50–70 từ kể về bản thân và cuộc sống hằng ngày.'], ['talk', 'Nói khoảng 1 phút về bản thân, sở thích, trường học.'], ['grammar', 'Dùng đúng hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, so sánh.']]],
  L10: ['A2', [['read', 'Đọc hiểu thông báo, tin nhắn, bài viết ngắn về chủ đề quen thuộc.'], ['listen', 'Nghe hiểu ý chính và chi tiết trong hội thoại về sở thích, ăn uống, lễ hội.'], ['write', 'Viết đoạn 60–100 từ có mở đầu, ý chính và kết luận.'], ['talk', 'Kể lại một trải nghiệm hoặc mô tả một sự kiện đơn giản.'], ['grammar', 'Dùng được bị động hiện tại đơn, although / however, hiện tại hoàn thành cơ bản.']]],
  L11: ['B1-', [['read', 'Đọc bài dài hơn, tìm được ý chính và thông tin chi tiết.'], ['listen', 'Nghe hiểu hội thoại về môi trường, phong tục, công nghệ.'], ['write', 'Viết đoạn 80 từ trở lên nêu ý kiến và lý do.'], ['talk', 'Trình bày ý kiến về một vấn đề quen thuộc, có lý do và ví dụ.'], ['grammar', 'Dùng câu điều kiện, câu tường thuật, quá khứ tiếp diễn, tương lai tiếp diễn.']]],
  L12: ['B1', [['read', 'Đọc hiểu bài báo, bài giới thiệu du lịch, nhận ra quan điểm của người viết.'], ['listen', 'Nghe hiểu ý chính của cuộc trò chuyện về nghề nghiệp, du lịch, công nghệ.'], ['write', 'Viết bài 100 từ trở lên: thư, bài kể chuyện, bài nêu ý kiến.'], ['talk', 'Nói 1–2 phút về kinh nghiệm, mong muốn và kế hoạch của bản thân.'], ['grammar', 'Dùng mệnh đề quan hệ, câu ước, bị động, câu điều kiện loại 2 (trọng tâm thi vào 10).']]],
  L13: ['B1+', [['read', 'Đọc lướt để nắm ý chính và đọc tìm thông tin cụ thể.'], ['listen', 'Nghe hiểu hội thoại về gia đình, xã hội, môi trường, giáo dục.'], ['write', 'Viết bài 120 từ trở lên có bố cục rõ ràng.'], ['talk', 'Trình bày ngắn về một chủ đề, nêu ưu điểm và nhược điểm.'], ['grammar', 'Dùng câu tường thuật đầy đủ, câu hỏi đuôi, tương lai hoàn thành.']]],
  L14: ['B2-', [['read', 'Hiểu bài đọc về vấn đề xã hội, khoa học; phân biệt sự kiện và ý kiến.'], ['listen', 'Theo dõi được cuộc trao đổi có nhiều ý kiến khác nhau.'], ['write', 'Viết bài luận 140 từ trở lên có lập luận và dẫn chứng.'], ['talk', 'Thảo luận, đồng ý hoặc phản biện ý kiến người khác một cách lịch sự.'], ['grammar', 'Dùng câu chẻ, danh động từ hoàn thành, bị động tường thuật, suy đoán với must / can\'t have.']]],
  L15: ['B2', [['read', 'Đọc hiểu văn bản thực tế (thông báo, quảng cáo, email) và bài đọc dạng đề tốt nghiệp.'], ['listen', 'Nghe hiểu ý chính và thái độ của người nói trong tình huống học tập, công việc.'], ['write', 'Viết thư trang trọng, thư xin việc, bài luận 150–180 từ.'], ['talk', 'Trình bày và bảo vệ quan điểm về nghề nghiệp, công nghệ, xã hội.'], ['grammar', 'Dùng đảo ngữ, câu điều kiện hỗn hợp, mệnh đề quan hệ rút gọn, viết lại câu.']]]
};
const SKILLS = [['words', '📖 Từ vựng'], ['grammar', '🧩 Ngữ pháp'], ['read', '📰 Đọc hiểu'], ['listen', '🎧 Nghe'], ['write', '✍️ Viết'], ['talk', '🗣️ Nói'], ['test', '🏅 Kiểm tra Unit']];
function skillDone(p, L, m) {
  return TEEN[L].filter((u, i) => {
    const k = s => `${L}|u${i + 1}|${s}` in p.stars;
    return m === 'test' ? !!(p.certs || {})[`${L}|${i + 1}`] : m === 'talk' ? k('talk') || k('speak') : k(m);
  }).length;
}
function ProgressBook(L, pid) {
  const p = pid ? S.profiles.find(x => x.id === pid) : me();
  L = L || p.level;
  if (!TEEN[L]) return back();
  const N = TEEN[L].length, l = lvl(L), cd = CANDO[L];
  const sk = Object.fromEntries(SKILLS.map(([m]) => [m, skillDone(p, L, m)]));
  const bar = (a, b) => `<span class="pbar"><i style="width:${Math.round(a / b * 100)}%"></i></span>`;
  const srs = TEEN[L].flatMap(u => u.words).map(x => (p.srs || {})[x.w]).filter(Boolean);
  const box = [srs.filter(c => c.b <= 1).length, srs.filter(c => c.b >= 2 && c.b <= 3).length, srs.filter(c => c.b >= 4).length];
  const ex = (p.exams || {})[L], hist = ex ? ex.hist || [ex.last] : [];
  const mic = micShown();
  show(`Sổ tiến bộ · ${L}`, `
    <div class="teenpage">
      <div class="hero" style="--c:${l.color}"><span class="heroico">${p.avatar}</span>
        <span class="herotext"><small>${tesc(p.name)} · mục tiêu ${cd[0]}</small><b>${l.id} · ${tesc(l.name)}</b><span>${tesc(l.vi)} · ⭐ ${levelStars(L, p)}</span></span></div>
      <h2 class="sec">Kỹ năng <small>(số Unit đã làm xong)</small></h2>
      <div class="pskills">${SKILLS.map(([m, t]) => `<div class="prow"><span>${t}</span>${bar(sk[m], N)}<b>${sk[m]}/${N}</b></div>`).join('')}</div>
      ${mic ? '' : '<p class="cap" style="text-align:left">Máy này chưa dùng được micro nên phần Nói chưa tính được.</p>'}
      <h2 class="sec">Thẻ từ ôn tập</h2>
      <div class="gbox">${srs.length ? `${srs.length}/${N * 12} từ của Level đã vào hộp thẻ: <b>${box[0]}</b> từ mới học · <b>${box[1]}</b> từ đang nhớ · <b>${box[2]}</b> từ đã nhớ lâu.` : 'Chưa có thẻ nào. Học bài “Từ vựng” của mỗi Unit để có thẻ ôn hằng ngày.'}</div>
      <h2 class="sec">Thi thử</h2>
      ${hist.length ? `<div class="ehist">${hist.map(s => `<span style="--h:${Math.max(4, s * 10)}%"><i></i><b>${vnum(s)}</b></span>`).join('')}</div><p class="cap">${hist.length} lần thi gần nhất · cao nhất ${vnum(ex.best)}/10</p>` : '<div class="gbox">Chưa thi thử lần nào.</div>'}
      ${p.place ? `<p class="cap" style="text-align:left">🧭 Kiểm tra xếp lớp ngày ${new Date(p.place.date).toLocaleDateString('vi-VN')}: gợi ý ${p.place.rec}.</p>` : ''}
      <h2 class="sec">Làm được gì theo chuẩn ${cd[0]}</h2>
      <div class="cando">${cd[1].map(([m, t]) => { const r = sk[m] / N; return `<div class="cdi ${r >= 0.7 ? 'ok' : r >= 0.25 ? 'mid' : ''}"><span>${r >= 0.7 ? '✅' : r >= 0.25 ? '🔶' : '⬜'}</span><span>${tesc(t)}<small>${r >= 0.7 ? 'Đã luyện đủ' : r >= 0.25 ? 'Đang luyện' : 'Chưa luyện'} · ${sk[m]}/${N} Unit</small></span></div>`; }).join('')}</div>
      <div class="note">“Đã luyện đủ” nghĩa là đã làm xong phần đó ở ít nhất 9/12 Unit của app. Đây là ước lượng theo bài đã làm, <b>không phải chứng chỉ</b>. Muốn biết chắc trình độ, nên thi thử đề Cambridge hoặc làm bài kiểm tra ở trường.</div>
    </div>`, {});
}
