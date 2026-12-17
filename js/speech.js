/* =====================================================================
   LUYỆN PHÁT ÂM — dùng nhận dạng giọng nói có sẵn của trình duyệt (Web Speech API)
   - TẮT mặc định. Phụ huynh bật trong Góc phụ huynh.
   - Ưu tiên chấm ngay trên máy (processLocally) khi trình duyệt hỗ trợ.
   - App không ghi âm, không lưu giọng nói: chỉ nhận lại dòng chữ máy nghe được để so sánh.
   - Đây là kiểu chấm "máy có nghe ra đúng từ không", chưa phải chấm từng âm như giáo viên.
   ===================================================================== */
'use strict';

const SRC = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
const ASR = { local: null };          // 'available' | 'downloadable' | 'downloading' | 'unavailable' | null (không rõ)
let REC = null;                        // phiên nhận dạng đang chạy
const UA = navigator.userAgent || '';
const IS_ANDROID = /Android/i.test(UA);
const IS_IOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let LISTEN_STOP = null;                // gọi để kết thúc lượt đọc dài (nút ⏹)

/* ---------------- Cài đặt ---------------- */
function micSet() {
  const s = (typeof S !== 'undefined' && S.settings) || {};
  return { mode: s.mic || 'off', lang: s.micLang || 'en-US', strict: s.micStrict || 'auto' };
}
function strictFor(L) {
  const st = micSet().strict;
  if (st !== 'auto') return st;
  return ['L1', 'L2', 'L3'].includes(L) ? 'easy' : 'normal';
}
async function checkLocal() {
  const R = SRC(); ASR.local = null;
  if (!R) return;
  try {
    if (typeof R.available === 'function') ASR.local = await R.available({ langs: [micSet().lang], processLocally: true });
    else if (typeof R.availableOnDevice === 'function') ASR.local = await R.availableOnDevice(micSet().lang);
  } catch (e) { ASR.local = null; }
}
async function installLocal() {
  const R = SRC();
  try {
    if (typeof R.install === 'function') return await R.install({ langs: [micSet().lang], processLocally: true });
    if (typeof R.installOnDevice === 'function') return await R.installOnDevice(micSet().lang);
  } catch (e) {}
  return false;
}
const micShown = () => !!SRC();
function micGate() {                   // '' = dùng được
  if (!SRC()) return 'nosupport';
  const m = micSet().mode;
  if (m === 'off') return 'off';
  if (m === 'local' && ASR.local !== 'available') return 'nolocal';
  return '';
}
function micStatusText() {
  if (!SRC()) return 'Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy dùng Chrome (Android, máy tính), Edge (máy tính) hoặc Safari (iPad/iPhone).';
  if (IS_ANDROID && !window.isSecureContext) return '⚠️ Android chỉ cho dùng micro khi app được mở qua địa chỉ <b>https://</b> (hoặc đã cài app). Xem hướng dẫn cài trên Android trong HUONG_DAN.md.';
  if (ASR.local === 'available') return '✅ Máy này chấm được <b>ngay trên máy</b>: không cần internet, giọng nói không gửi ra ngoài.';
  if (ASR.local === 'downloadable') return '⬇️ Có thể tải gói nhận dạng tiếng Anh về máy (tải một lần). Sau khi tải, app chấm ngay trên máy, không cần internet.';
  if (ASR.local === 'downloading') return '⏳ Đang tải gói nhận dạng tiếng Anh về máy…';
  return 'ℹ️ Trình duyệt này chỉ chấm được bằng <b>dịch vụ trực tuyến</b> của trình duyệt (cần internet).' + (IS_ANDROID ? ' Trên Android, nhận dạng do dịch vụ giọng nói của Google thực hiện; nếu điện thoại đã tải gói “Nhận dạng giọng nói ngoại tuyến” tiếng Anh thì có thể chạy cả khi mất mạng.' : '');
}
const GATE_MSG = {
  nosupport: 'Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Bố mẹ mở app bằng Chrome (điện thoại Android hoặc máy tính), Edge (máy tính) hoặc Safari (iPad/iPhone).',
  off: 'Bố mẹ cần bật “Luyện phát âm” trong ⚙️ Góc phụ huynh trước nhé.',
  nolocal: 'Máy chưa có gói nhận dạng tiếng Anh để chấm ngay trên máy. Bố mẹ vào ⚙️ Góc phụ huynh để tải gói, hoặc cho phép dùng dịch vụ trực tuyến.'
};
const ERR_MSG = {
  'no-speech': 'Máy chưa nghe thấy gì. Con nói to và rõ hơn một chút nhé.',
  'audio-capture': 'Không tìm thấy micro. Bố mẹ kiểm tra micro của máy nhé.',
  'not-allowed': IS_ANDROID
    ? 'Chưa được dùng micro. Bố mẹ bấm 🔒 cạnh địa chỉ trang → Quyền → Micrô → Cho phép. Nếu vẫn lỗi: Cài đặt điện thoại → Ứng dụng → Chrome → Quyền → Micrô → Cho phép.'
    : IS_IOS ? 'Chưa được dùng micro. Bố mẹ bấm “aA” (hoặc ⋯) trên thanh địa chỉ Safari → Cài đặt trang web → Micrô → Cho phép. Hoặc: Cài đặt → Ứng dụng → Safari → Micrô → Cho phép.'
    : 'Trình duyệt chưa cho dùng micro. Bố mẹ bấm biểu tượng 🔒 hoặc 🎤 trên thanh địa chỉ và chọn “Cho phép”.',
  'service-not-allowed': IS_IOS
    ? 'iPhone chưa bật nhận dạng giọng nói. Bố mẹ vào Cài đặt → Cài đặt chung → Bàn phím → bật “Đọc chính tả”, và kiểm tra Cài đặt → Thời gian sử dụng → Giới hạn nội dung & quyền riêng tư không chặn Siri & Đọc chính tả. Nên mở app bằng Safari.'
    : 'Trình duyệt chưa cho dùng nhận dạng giọng nói. Bố mẹ kiểm tra quyền micro của trang này.',
  'network': IS_ANDROID
    ? 'Không kết nối được dịch vụ nhận dạng. Bố mẹ bật mạng, hoặc tải gói nhận dạng ngoại tuyến tiếng Anh: Cài đặt → Google → Giọng nói (Voice) → Nhận dạng giọng nói ngoại tuyến → English.'
    : 'Không kết nối được dịch vụ nhận dạng. Chế độ trực tuyến cần có internet.',
  'language-not-supported': 'Máy chưa hỗ trợ nhận dạng tiếng Anh. Bố mẹ thử đổi “Chấm theo giọng” trong ⚙️.',
  'start': 'Micro đang bận. Con đợi một chút rồi bấm lại nhé.'
};

/* ---------------- Nghe ----------------
   Android (Chrome) khác máy tính ở mấy điểm, nên xử lý riêng:
   - Chế độ nghe liên tục (continuous) hay tự tắt sau một quãng lặng ngắn và có thể lặp lại chữ đã nghe.
     → Trên Android, đọc cả đoạn được chia thành nhiều lượt nghe ngắn nối tiếp, rồi ghép chữ lại.
   - Micro bật chậm hơn (kèm tiếng bíp); trẻ hay nói trước khi micro sẵn sàng nên mất từ đầu.
     → Màn hình chỉ hiện "Nói đi!" khi micro đã thật sự bắt đầu thu (sự kiện audiostart).
   - Thường chỉ trả về 1 phương án (maxAlternatives bị bỏ qua) → chấm dựa vào phương án đó. */

function stopListen() { LISTEN_STOP = null; if (REC) { const r = REC; REC = null; try { r.abort(); } catch (e) {} } }
function listenOnce({ continuous = false, max = 6000, onInterim = null, onReady = null } = {}) {
  return new Promise(resolve => {
    const R = SRC();
    if (!R) { resolve({ alts: [], err: 'nosupport' }); return; }
    if (REC) { try { REC.abort(); } catch (e) {} REC = null; }
    const r = new R(); REC = r;
    r.lang = micSet().lang; r.interimResults = !!onInterim; r.continuous = continuous; r.maxAlternatives = continuous ? 1 : 5;
    if (ASR.local === 'available') { try { r.processLocally = true; } catch (e) {} }
    const alts = [], finals = []; let err = '', ready = false;
    const markReady = () => { if (!ready) { ready = true; onReady && onReady(); } };
    r.onaudiostart = markReady; r.onstart = () => { if (!IS_ANDROID) markReady(); else setTimeout(markReady, 1200); };
    r.onresult = e => {
      let live = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (!res.isFinal) { live += res[0].transcript; continue; }
        if (continuous) finals.push(res[0].transcript);
        else for (let j = 0; j < res.length; j++) alts.push(res[j].transcript);
      }
      if (onInterim) onInterim((continuous ? finals.join(' ') + ' ' : (alts[0] ? alts[0] + ' ' : '')) + live);
    };
    r.onerror = e => { err = e.error || 'error'; };
    const timer = setTimeout(() => { try { r.stop(); } catch (e) {} }, max);
    r.onend = () => {
      clearTimeout(timer); if (REC === r) REC = null;
      const out = continuous ? (finals.length ? [dedupeJoin(finals)] : []) : alts;
      resolve({ alts: out.map(s => s.trim()).filter(Boolean), err: err || (out.length ? '' : 'no-speech') });
    };
    try { r.start(); } catch (e) { clearTimeout(timer); REC = null; resolve({ alts: [], err: 'start' }); }
  });
}
/* ghép các đoạn chữ, bỏ phần bị lặp (Android hay trả lại cả câu cũ kèm phần mới) */
function mergeChunk(acc, t) {
  acc = acc.trim(); t = t.trim();
  if (!acc) return t; if (!t) return acc;
  const a = acc.toLowerCase(), b = t.toLowerCase();
  if (b.startsWith(a)) return t;
  if (a.endsWith(b) || a.includes(b)) return acc;
  return acc + ' ' + t;
}
const dedupeJoin = parts => parts.reduce(mergeChunk, '');

/* bọc ngoài: chuẩn bị âm thanh trước khi bật micro và trả tiếng về loa sau khi tắt (iPhone) */
async function listen(opts = {}) {
  micBefore();
  try { return await listenCore(opts); } finally { await micAfter(); }
}
async function listenCore(opts = {}) {
  if (!opts.continuous || !IS_ANDROID) {
    LISTEN_STOP = opts.continuous ? () => { try { REC && REC.stop(); } catch (e) {} } : null;
    const r = await listenOnce(opts); LISTEN_STOP = null; return r;
  }
  // Android: nhiều lượt nghe ngắn nối tiếp
  const t0 = Date.now(), max = opts.max || 30000;
  let acc = '', empties = 0, stopped = false, first = true;
  LISTEN_STOP = () => { stopped = true; try { REC && REC.stop(); } catch (e) {} };
  const myStop = LISTEN_STOP;
  while (!stopped && Date.now() - t0 < max) {
    const r = await listenOnce({
      continuous: false, max: Math.min(15000, max - (Date.now() - t0)),
      onInterim: opts.onInterim ? t => opts.onInterim(mergeChunk(acc, t)) : null,
      onReady: first ? opts.onReady : null
    });
    first = false;
    if (LISTEN_STOP !== myStop) return { alts: [], err: 'aborted' };   // đã rời màn hình
    if (r.err === 'aborted') break;
    if (r.alts.length) { acc = mergeChunk(acc, r.alts[0]); empties = 0; }
    else if (r.err === 'no-speech') { empties++; if (acc || empties >= 2) break; }
    else if (r.err) { LISTEN_STOP = null; return acc ? { alts: [acc], err: '' } : r; }
  }
  LISTEN_STOP = null;
  return acc ? { alts: [acc], err: '' } : { alts: [], err: 'no-speech' };
}

/* ---------------- Phản hồi bằng giọng nói ----------------
   Sau khi chấm, app nói lại kết quả: "Chính xác!", "Gần đúng rồi…", "Chưa đúng, con nghe lại nhé" + đọc mẫu.
   Giọng tiếng Việt cần máy có giọng vi-VN (Android: Google TTS thường có sẵn; Windows: cài thêm "Tiếng Việt").
   Không có giọng tiếng Việt thì tự dùng câu tiếng Anh. */
const pick1 = a => a[Math.floor(Math.random() * a.length)];
const FB = {
  vi: {
    ok: ['Chính xác! Giỏi lắm!', 'Đúng rồi! Tuyệt vời!', 'Con nói đúng rồi!', 'Chính xác! Hay quá!'],
    pass: ['Gần đúng rồi! Giỏi lắm!', 'Khá lắm! Gần đúng rồi!'],
    close: ['Gần đúng rồi! Con nghe lại và thử thêm lần nữa nhé.', 'Sắp đúng rồi, cố lên! Con nghe lại nhé.'],
    no: ['Chưa đúng rồi. Con nghe lại nhé.', 'Chưa đúng. Mình thử lại nào, con nghe nhé.'],
    none: 'Máy chưa nghe rõ. Con nói to hơn một chút nhé.',
    read: (n, t) => `Con đọc đúng ${n} trên ${t} từ.`,
    readOk: ['Con đọc rất tốt!', 'Tuyệt vời!'],
    practise: 'Con luyện thêm các từ này nhé:',
    // trò chơi chọn đáp án, xếp chữ, lật hình
    gOk: ['Đúng rồi! Con giỏi quá!', 'Giỏi lắm!', 'Chính xác!', 'Tuyệt vời!', 'Đúng rồi!', 'Con giỏi quá!'],
    gNo: ['Sai rồi, con chọn lại nhé.', 'Chưa đúng, con thử lại nào!', 'Chưa đúng rồi, con chọn lại nhé.'],
    gNoListen: ['Sai rồi, con nghe lại và chọn lại nhé.', 'Chưa đúng. Con nghe lại nhé.'],
    gTile: ['Chưa đúng, con thử chữ khác nhé.', 'Sai rồi, con chọn lại nhé.'],
    gMatch: ['Giống nhau rồi! Giỏi quá!', 'Đúng một cặp rồi!', 'Tìm được rồi! Giỏi lắm!'],
    gMiss: ['Chưa giống nhau, con nhớ vị trí và thử lại nhé.', 'Không giống rồi, lật lại nào!'],
    gWin: ['Con hoàn thành rồi! Giỏi quá!', 'Xong rồi! Con làm tốt lắm!']
  },
  en: {
    ok: ['Excellent!', 'Great job!', 'Perfect!', 'Well done!'],
    pass: ['Almost! Good job!', 'Nearly perfect! Well done!'],
    close: ['Almost! Listen and try again.', 'Nearly there! Listen again.'],
    no: ['Not quite. Listen again.', "Let's try again. Listen."],
    none: "I can't hear you. Please speak a little louder.",
    read: (n, t) => `You read ${n} out of ${t} words.`,
    readOk: ['Great reading!', 'Excellent reading!'],
    practise: "Let's practise these words:",
    gOk: ['Yes! Well done!', 'Great job!', "That's right!", 'Excellent!', 'Super!', 'Good job!'],
    gNo: ['Oops! Try again.', 'Not quite. Try again!', 'Try again!'],
    gNoListen: ['Oops! Listen and try again.', 'Not quite. Listen again.'],
    gTile: ['Not that one. Try again!', 'Oops! Try another one.'],
    gMatch: ['A match! Well done!', 'You found a pair!', 'Great! A pair!'],
    gMiss: ['Not a match. Try again!', 'Oops! Remember and try again.'],
    gWin: ['You did it! Well done!', 'All done! Great job!']
  }
};
function viVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices().filter(v => /^vi[-_]/i.test(v.lang));
  return vs.find(v => /natural|online|google/i.test(v.name)) || vs[0] || null;
}
function fbMode() {                    // 'vi' | 'en' | 'off'
  const f = (typeof S !== 'undefined' && S.settings.fb) || 'auto';
  if (f === 'off' || f === 'en') return f;
  if (typeof isTeen === 'function' && isTeen()) return 'en';   // học sinh lớp 6+: khen bằng tiếng Anh, không "Con giỏi quá"
  return viVoice() ? 'vi' : 'en';
}
/* nói lần lượt các phần [{t, vi:true|false, rate}] — trả Promise; dừng nếu có lệnh nói/dừng khác */
function talk(parts) {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window) || !parts.length) { resolve(); return; }
    const tok = ++speakToken; speechSynthesis.cancel();
    let i = 0;
    const next = () => {
      if (tok !== speakToken) { resolve(); return; }
      if (i >= parts.length) { resolve(); return; }
      if (speechSynthesis.paused) speechSynthesis.resume();
      const p = parts[i++], u = new SpeechSynthesisUtterance(p.t);
      const v = p.vi ? viVoice() : voice();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = p.vi ? 'vi-VN' : 'en-GB';
      u.rate = (p.rate || 1) * (p.vi ? 1 : S.settings.rate);
      let done = false;
      const fin = () => { if (done) return; done = true; clearTimeout(guard); setTimeout(next, 120); };
      const guard = setTimeout(fin, 2500 + p.t.length * 120);   // Android đôi khi không báo onend
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    };
    setTimeout(next, 60);
  });
}
/* kind: 'ok' | 'pass' | 'close' | 'no' | 'none'; model: từ/câu mẫu để đọc lại khi chưa đúng */
function sayResult(kind, model) {
  const m = fbMode(); if (m === 'off') return Promise.resolve();
  const d = FB[m], vi = m === 'vi';
  const parts = [{ t: kind === 'none' ? d.none : pick1(d[kind]), vi }];
  if ((kind === 'close' || kind === 'no') && model) parts.push({ t: model, rate: 0.8 });
  return talk(parts);
}
/* Phản hồi trong trò chơi. kind: gOk | gNo | gNoListen | gTile | gMatch | gMiss | gWin
   pre: từ tiếng Anh đọc TRƯỚC lời khen (vd. từ trên thẻ vừa lật); post: đọc SAU (vd. từ mẫu để con nghe lại).
   Tắt phản hồi thì vẫn đọc pre/post. Trả Promise để trò chơi đợi nói xong mới sang câu. */
let GAME_FB_AT = 0;
function sayGame(kind, pre, post) {
  const m = fbMode(), parts = [];
  if (pre) parts.push({ t: pre, rate: 0.9 });
  if (m !== 'off') parts.push({ t: pick1(FB[m][kind]), vi: m === 'vi' });
  if (post) parts.push({ t: post, rate: 0.85 });
  GAME_FB_AT = Date.now();
  return talk(parts);
}
function sayReading(level, n, total, miss) {
  const m = fbMode(); if (m === 'off') return Promise.resolve();
  const d = FB[m], vi = m === 'vi';
  const parts = [{ t: (level === 'ok' ? pick1(d.readOk) + ' ' : '') + d.read(n, total), vi }];
  if (level !== 'ok' && miss.length) { parts.push({ t: d.practise, vi }); miss.slice(0, 3).forEach(w => parts.push({ t: w, rate: 0.8 })); }
  return talk(parts);
}

/* ---------------- Chuẩn hóa & so khớp ---------------- */
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const CONTR = {
  "i'm": 'i am', "it's": 'it is', "that's": 'that is', "what's": 'what is', "he's": 'he is', "she's": 'she is', "there's": 'there is',
  "where's": 'where is', "who's": 'who is', "let's": 'let us', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
  "can't": 'can not', cannot: 'can not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "won't": 'will not', "haven't": 'have not', "hasn't": 'has not', "couldn't": 'could not', "shouldn't": 'should not',
  "mustn't": 'must not', "i've": 'i have', "we've": 'we have', "they've": 'they have', "you've": 'you have', "you're": 'you are',
  "we're": 'we are', "they're": 'they are', "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will',
  "we'll": 'we will', "it'll": 'it will', "i'd": 'i would'
};
/* từ đồng âm: phát âm giống nhau nên nói đúng là được */
const HOMO = {};
[['two', 'to', 'too'], ['four', 'for'], ['one', 'won'], ['eight', 'ate'], ['i', 'eye'], ['sea', 'see', 'c'], ['bee', 'be', 'b'],
 ['pear', 'pair'], ['right', 'write'], ['sun', 'son'], ['flower', 'flour'], ['here', 'hear'], ['there', 'their'], ['no', 'know'],
 ['blue', 'blew'], ['meat', 'meet'], ['night', 'knight'], ['tail', 'tale'], ['dear', 'deer'], ['where', 'wear'], ['new', 'knew'],
 ['hi', 'high'], ['bye', 'by', 'buy'], ['red', 'read'], ['mum', 'mom'], ['mummy', 'mommy'], ['bear', 'bare'], ['whole', 'hole'],
 ['week', 'weak'], ['road', 'rode'], ['plane', 'plain'], ['piece', 'peace'], ['sail', 'sale'], ['nose', 'knows'], ['ok', 'okay'],
 ['tea', 't'], ['you', 'u'], ['are', 'r'], ['why', 'y'], ['oh', 'o'], ['ant', 'aunt'], ['grey', 'gray'], ['whale', 'wail'],
 ['would', 'wood'], ['pyjamas', 'pajamas'], ['ice-cream', 'icecream'], ['mr', 'mister'], ['mrs', 'missus', 'misses'],
 ['tv', 'television'], ['favorite', 'favourite'], ['mustache', 'moustache'], ['tire', 'tyre'], ['jewelry', 'jewellery']]
  .forEach(g => g.forEach(w => { HOMO[w] = g[0]; }));
const spWords = t => String(t).match(/[A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z]|\d+/g) || [];
function spNorm(word) {                 // 1 từ -> mảng token đã chuẩn hóa
  let w = String(word).toLowerCase().replace(/’/g, "'");
  if (/^\d+$/.test(w)) return [NUMW[+w] || w];
  if (CONTR[w]) return CONTR[w].split(' ');
  return w.replace(/'/g, '').split('-').filter(Boolean).map(canon);
}
function canon(t) {
  t = HOMO[t] || t;
  t = t.replace(/our/g, 'or').replace(/([^aeiou])re$/, '$1er');   // colour/color, centre/center
  return HOMO[t] || t;
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const sim = (a, b) => (a || b) ? 1 - lev(a, b) / Math.max(a.length, b.length) : 1;
function pkey(w) {                      // khóa "gần âm" rất đơn giản
  w = String(w).toLowerCase().replace(/[^a-z]/g, '');
  w = w.replace(/^kn|^gn/, 'n').replace(/^wr/, 'r').replace(/^wh/, 'w').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/gh/g, '')
    .replace(/tch/g, 'ch').replace(/dge/g, 'j').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/q/g, 'k').replace(/x/g, 'ks')
    .replace(/z/g, 's').replace(/([a-z])\1+/g, '$1');
  if (w.length > 3) w = w.replace(/([^aeiou])e$/, '$1');
  return w.replace(/[aeiouy]+/g, 'a');
}

/* căn từng từ của câu mẫu với câu máy nghe được (LCS) */
function alignWords(words, heard, strict) {
  const T = []; words.forEach((w, i) => spNorm(w).forEach(t => T.push({ t, i })));
  const Hh = spWords(heard).flatMap(spNorm);
  const th = strict === 'easy' ? 0.75 : 0.85;
  const eq = (a, b) => a === b || (a.length >= 5 && b.length >= 4 && sim(a, b) >= th);
  const n = T.length, m = Hh.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let a = n - 1; a >= 0; a--) for (let b = m - 1; b >= 0; b--) dp[a][b] = eq(T[a].t, Hh[b]) ? dp[a + 1][b + 1] + 1 : Math.max(dp[a + 1][b], dp[a][b + 1]);
  const hit = new Set(); let a = 0, b = 0;
  while (a < n && b < m) {
    if (eq(T[a].t, Hh[b]) && dp[a][b] === dp[a + 1][b + 1] + 1) { hit.add(a); a++; b++; }
    else if (dp[a + 1][b] >= dp[a][b + 1]) a++; else b++;
  }
  const ok = words.map((_, i) => T.every((x, k) => x.i !== i || hit.has(k)));
  return { ok, ratio: words.length ? ok.filter(Boolean).length / words.length : 0 };
}
/* chấm 1 từ / cụm 2 từ */
function judgeWord(target, alts, strict) {
  const tw = spWords(target).flatMap(spNorm), tj = tw.join('');
  const top = strict === 'easy' ? 5 : 2;          // số phương án đầu của máy được tính là "đúng"
  let bestS = 0, bestH = alts[0] || '';
  for (let k = 0; k < alts.length; k++) {
    const h = alts[k], hw = spWords(h).flatMap(spNorm), hj = hw.join('');
    if (!hj) continue;
    const exact = hj === tj || (tw.length === 1 ? hw.includes(tw[0]) : hj.includes(tj));
    if (exact && k < top) return { level: 'ok', heard: h };
    const s = exact ? 0.9 : Math.max(sim(tj, hj), sim(pkey(tj), pkey(hj)) - 0.05);
    if (s > bestS) { bestS = s; bestH = h; }
  }
  return { level: bestS >= (strict === 'easy' ? 0.6 : 0.75) ? 'close' : 'no', heard: bestH };
}
/* chấm 1 câu */
function judgeLine(target, alts, strict) {
  const words = spWords(target).filter(w => !/^\d+$/.test(w));
  let best = null;
  for (const h of alts) { const a = alignWords(words, h, strict); if (!best || a.ratio > best.ratio) best = { ...a, heard: h }; }
  if (!best) best = { ok: words.map(() => false), ratio: 0, heard: '' };
  const [okT, closeT] = strict === 'easy' ? [0.7, 0.5] : [0.85, 0.6];
  best.level = best.ratio >= okT ? 'ok' : best.ratio >= closeT ? 'close' : 'no';
  best.miss = [...new Set(words.filter((_, i) => !best.ok[i]).map(w => w.toLowerCase()))];
  return best;
}

/* ---------------- Gợi ý sửa lỗi (theo lỗi thường gặp của trẻ Việt) ---------------- */
function lastSound(t) {
  let w = t.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length > 3 && /[^aeiou]e$/.test(w)) w = w.slice(0, -1);
  const m = w.match(/(tch|dge|ck|ng|sh|ch|th|ss|ll|ff|zz|x|[^aeiouy])$/);
  return m ? ({ ck: 'k', ss: 's', ll: 'l', ff: 'f', zz: 'z', tch: 'ch', dge: 'j', x: 'ks' }[m[1]] || m[1]) : '';
}
function wordTip(target, heard) {
  const t = spWords(target).join(' ').toLowerCase(), h = spWords(heard).join(' ').toLowerCase();
  if (!h) return 'Máy chưa nghe rõ. Con nói to, chậm và gần micro hơn nhé.';
  if (/th/.test(t) && !/th/.test(h)) return 'Âm <b>th</b>: đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ 😛 (như <i>three, this</i>).';
  if (/sh/.test(t) && !/sh/.test(h) && /s/.test(h)) return 'Âm <b>sh</b>: chu môi ra như khi nói “suỵt” 🤫.';
  if (/^z/.test(t) && !/^z/.test(h)) return 'Âm <b>z</b>: kêu như con ong “zzz” 🐝, đặt tay lên cổ thấy rung.';
  const cl = t.match(/^(scr|spr|str|spl|squ|thr|s[ptkmnlwc]|[bcfgp][lr]|[dt]r|tw)/);
  if (cl && !h.startsWith(cl[1]) && (h[0] === cl[1][0] || h[0] === cl[1][1])) return `Hai phụ âm đầu <b>${esc(cl[1])}</b> đọc liền nhau, đừng chèn “ờ” vào giữa.`;
  if (/[^s]s$/.test(t) && h === t.slice(0, -1)) return 'Nhớ đọc âm <b>s</b> ở cuối từ nhé 🐍.';
  const kt = pkey(t), kh = pkey(h), ls = lastSound(t);
  if (ls && ((kh.length < kt.length && kt.startsWith(kh)) || (kh.length === kt.length && kh !== kt && kh.slice(0, -1) === kt.slice(0, -1))))
    return `Nhớ đọc rõ <b>âm cuối /${esc(ls)}/</b> nhé, đừng nuốt mất âm cuối.`;
  if (/(ee|ea)/.test(t) && /i/.test(h) && !/(ee|ea)/.test(h)) return 'Âm <b>ee</b> đọc <b>dài</b> hơn: “iiii” (như <i>sheep</i>).';
  if (/i/.test(t) && !/(ee|ea)/.test(t) && /(ee|ea)/.test(h)) return 'Âm <b>i</b> đọc <b>ngắn</b> và gọn (như <i>ship</i>).';
  return 'Con nghe mẫu 🔊 thêm một lần, rồi nói chậm và rõ từng âm.';
}
const chips = ws => ws.map(w => `<button class="chip" data-on="word" data-arg="${esc(w)}">${esc(w)}</button>`).join(' ');

/* ---------------- Ghi lại từ con hay đọc chưa đúng ---------------- */
function recordSay(w, ok) {
  const p = (typeof me === 'function') && me(); if (!p) return;
  w = String(w).toLowerCase(); if (w.length > 30) return;
  p.say = p.say || {};
  const r = p.say[w] || (p.say[w] = [0, 0]); r[ok ? 0 : 1]++;
  const keys = Object.keys(p.say);
  if (keys.length > 400) keys.sort((a, b) => (p.say[a][0] + p.say[a][1]) - (p.say[b][0] + p.say[b][1])).slice(0, 100).forEach(k => delete p.say[k]);
  save();
}

/* ghi kết quả đọc cả câu/đoạn: từ sai thì ghi, từ đúng chỉ ghi nếu trước đây từng sai.
   Bỏ qua từ quá ngắn (a, an, is, the…): máy hay bỏ sót, không công bằng với trẻ. */
const LINE_SKIP = new Set(['the', 'and', 'are', 'was', 'his', 'her', 'its', 'you', 'for', 'but', 'has', 'had', 'did']);
function recordLine(words, ok) {
  const p = (typeof me === 'function') && me(); if (!p) return;
  const seen = new Set();
  words.forEach((w, i) => {
    w = w.toLowerCase().replace(/’/g, "'");
    if (w.length <= 2 || LINE_SKIP.has(w) || w.includes("'") || seen.has(w)) return;
    seen.add(w);
    if (!ok[i]) recordSay(w, false); else if (p.say && p.say[w]) recordSay(w, true);
  });
}
/* từ con nói sai nhiều hơn nói đúng (nhiều lần sai nhất trước) */
function hardWords(p, n = 12) {
  const s = (p && p.say) || {};
  return Object.keys(s).filter(w => s[w][1] > s[w][0]).sort((a, b) => s[b][1] - s[a][1]).slice(0, n);
}

/* ---------------- Màn hình: luyện phát âm từng mục ----------------
   list: [{w, p (hình html, tùy chọn), m (nghĩa, tùy chọn)}]
   opt: { model: 'auto' | 'hint', keep (giữ thứ tự), max, title } */
function MicGate(why) {
  show('Luyện phát âm', `
    <div class="stage">
      <div class="card" style="text-align:center"><div class="pic">🎤</div><p class="lead" style="margin:0">${esc(GATE_MSG[why] || '')}</p></div>
      <div class="ctrl"><button class="btn ghost" data-on="back">◀ Quay lại</button>${why === 'nosupport' ? '' : '<button class="btn" data-on="parent">⚙️ Góc phụ huynh</button>'}</div>
    </div>`, { back: () => back(), parent: () => go(ParentGate) });
}
const LISTEN_HTML = '<div class="sayres wait" id="lsn"><b>⏳ Chờ micro một chút…</b><small class="live" id="live"></small></div>';
/* micro đã sẵn sàng → đổi chữ thành "Nói đi!" */
function liveReady(msg = '👂 Con nói đi!') { const b = $('#lsn b'); if (b) b.textContent = msg; const s = $('#lsn'); if (s) s.classList.add('go'); }
function liveText(t) { const s = $('#live'); if (s) s.textContent = t ? '“' + t.trim() + '”' : ''; }
function resHtml(state, res, opt) {
  if (state === 'idle') return `<p class="cap">${opt.model === 'auto' ? 'Nghe mẫu, rồi bấm 🎤 và nói theo thật rõ.' : 'Con tự đọc, rồi bấm 🎤 và nói thật rõ. Khó quá thì bấm 🔊 nghe mẫu.'}</p>`;
  if (state === 'listen') return LISTEN_HTML;
  if (state === 'err') return `<div class="sayres no"><b>🎤</b><p>${esc(res.msg)}</p></div>`;
  const head = { ok: '🎉 Tuyệt vời! Con nói đúng rồi!', close: '👍 Gần đúng rồi!', no: '💪 Chưa đúng, mình thử lại nhé!' }[res.level];
  return `<div class="sayres ${res.level}"><b>${head}</b>
    ${res.heard ? `<small>Máy nghe thấy: “${esc(res.heard)}”</small>` : ''}
    ${res.tip ? `<p>${res.tip}</p>` : ''}</div>`;
}
function markSpans(scope, ok) {
  if (!scope) return;
  scope.querySelectorAll('.w').forEach((s, i) => { s.classList.remove('good', 'miss'); if (i < ok.length) s.classList.add(ok[i] ? 'good' : 'miss'); });
}
function SpeakGame(list, key, opt = {}, st) {
  const gate = micGate(); if (gate) return MicGate(gate);
  const L = key.split('|')[0], strict = strictFor(L);
  const all = list.filter(x => x && x.w);
  st = st || { its: opt.keep ? all.slice(0, opt.max || 99) : pickN(all, Math.min(opt.max || 8, all.length)), i: 0, passed: 0 };
  keep(SpeakGame, list, key, opt, st);
  const its = st.its;
  const done = () => {
    if (!st.passed) { toast('Con thử nói đúng ít nhất 1 từ để nhận sao nhé'); return back(); }
    finish(key, st.passed / its.length >= 0.85 ? 3 : st.passed / its.length >= 0.5 ? 2 : 1, [SpeakGame, list, key, opt]);
  };
  const step = () => {
    if (st.i >= its.length) return done();
    const it = its[st.i], long = spWords(it.w).length > 2;
    let tries = 0, busy = false, lastPass = false;
    const view = (state, res) => {
      show(`${opt.title || 'Luyện phát âm'} ${st.i + 1}/${its.length}`, `
        <div class="stage">
          <div class="card">
            ${it.p ? `<div class="pic" data-on="model">${it.p}</div>` : ''}
            ${long ? `<div class="ptext">${wordsHtml(it.w)}</div>` : `<div class="oly word ${it.w.length > 9 ? 'sm' : ''}">${esc(it.w)}</div>`}
            ${it.m ? `<div class="mean">${esc(it.m)}</div>` : ''}
          </div>
          <div class="ctrl">
            <button class="btn big sun" data-on="model" aria-label="Nghe mẫu">🔊</button>
            <button class="btn mic ${state === 'listen' ? 'on' : ''}" data-on="mic" ${state === 'listen' ? 'disabled' : ''}>${state === 'listen' ? '👂 Đang nghe…' : tries ? '🎤 Nói lại' : '🎤 Con nói'}</button>
            ${(state === 'res' && !lastPass) || state === 'err' ? '<button class="btn ghost" data-on="next">Bỏ qua ▶</button>' : ''}
          </div>
          ${resHtml(state, res, opt)}
          <span class="count">${'●'.repeat(st.i)}${'○'.repeat(its.length - st.i)}</span>
        </div>`, h);
      if (res && res.ok) markSpans($('.ptext'), res.ok);
    };
    const advance = () => { st.i++; step(); };
    const h = {
      model: () => { stopListen(); speak(it.w, null, long ? 0.9 : 0.85); },
      word: (w, el) => { el.classList.add('say'); speak(w, () => el.classList.remove('say'), 0.85); },
      next: () => { if (!lastPass && !long && tries) recordSay(it.w, false); advance(); },
      mic: async () => {
        if (busy) return; busy = true; stopSpeak();
        view('listen');
        const r = await listen({ max: long ? 5000 + spWords(it.w).length * 700 : 5000, onReady: () => liveReady(), onInterim: liveText });
        busy = false;
        if (H !== h || r.err === 'aborted') return;
        if (!r.alts.length) { view('err', { msg: ERR_MSG[r.err] || ERR_MSG['no-speech'] }); if (r.err === 'no-speech') sayResult('none'); return; }
        tries++;
        const res = long ? judgeLine(it.w, r.alts, strict) : judgeWord(it.w, r.alts, strict);
        lastPass = res.level === 'ok' || (res.level === 'close' && strict === 'easy');
        if (res.level !== 'ok') res.tip = long ? (res.miss.length ? 'Nói rõ hơn các từ (chạm để nghe): ' + chips(res.miss.slice(0, 6)) : '') : wordTip(it.w, res.heard);
        view('res', res);
        if (long) recordLine(spWords(it.w).filter(w => !/^\d+$/.test(w)), res.ok);
        if (lastPass) {
          sfx('ok'); st.passed++;
          if (!long) recordSay(it.w, tries === 1);
          const t0 = Date.now();
          await sayResult(res.level === 'ok' ? 'ok' : 'pass');
          await wait(Math.max(500, (res.level === 'ok' ? 1500 : 2600) - (Date.now() - t0)));
          if (H === h) advance();
        } else { sfx('no'); await wait(250); if (H === h) sayResult(res.level, it.w); }
      }
    };
    view('idle');
    if (opt.model === 'auto') setTimeout(() => { if (H === h) speak(it.w, null, long ? 0.9 : 0.85); }, 300);
  };
  step();
}

/* ---------------- Thử nhanh 1 từ (trong thẻ Học từ) ---------------- */
async function quickSay(target, btn, L) {
  const gate = micGate(); if (gate) { toast(GATE_MSG[gate]); return; }
  stopSpeak();
  const H0 = H, box = resBox(btn.closest('.stage').querySelector('.card'));
  box.outerHTML = LISTEN_HTML; btn.classList.add('on');
  const r = await listen({ max: 5000, onReady: () => liveReady(), onInterim: liveText });
  if (H !== H0) return;
  btn.classList.remove('on');
  const lb = $('#lsn');
  if (r.err === 'aborted') { lb && lb.remove(); return; }
  if (!r.alts.length) { if (lb) lb.outerHTML = `<div class="sayres no"><p>${esc(ERR_MSG[r.err] || ERR_MSG['no-speech'])}</p></div>`; if (r.err === 'no-speech') sayResult('none'); return; }
  const res = judgeWord(target, r.alts, strictFor(L));
  if (res.level !== 'ok') res.tip = wordTip(target, res.heard);
  recordSay(target, res.level === 'ok');
  sfx(res.level === 'no' ? 'no' : 'ok');
  if (lb) lb.outerHTML = resHtml('res', res, {});
  await wait(250); if (H === H0) sayResult(res.level, target);
}
function resBox(after) {
  let b = after.nextElementSibling;
  if (!b || !b.classList.contains('sayres')) { b = document.createElement('div'); b.className = 'sayres'; after.insertAdjacentElement('afterend', b); }
  return b;
}

/* ---------------- Đọc to cả trang / đoạn (L4–L8) ----------------
   scope: phần tử chứa các <span class="w"> do wordsHtml() tạo ra */
async function readCheck(text, scope, btn, L) {
  const gate = micGate(); if (gate) { toast(GATE_MSG[gate]); return; }
  if (btn.classList.contains('on')) { if (LISTEN_STOP) LISTEN_STOP(); else if (REC) { try { REC.stop(); } catch (e) {} } return; }   // bấm lần 2 = đọc xong
  stopSpeak();
  const words = spWords(text).filter(w => !/^\d+$/.test(w));
  const box = resBox(scope), H0 = H, label = btn.innerHTML;
  markSpans(scope, []);
  btn.innerHTML = btn.classList.contains('mini') ? '⏹' : '⏹ Đọc xong'; btn.classList.add('on');
  box.className = 'sayres wait'; box.innerHTML = '<b>⏳ Chờ micro một chút…</b><small>Đọc xong thì bấm ⏹</small>';
  let lastLive = 0;
  const r = await listen({
    continuous: true, max: 8000 + words.length * 900,
    onReady: () => { const b = box.querySelector('b'); if (b) b.textContent = '👂 Con đọc to nhé!'; box.classList.add('go'); },
    onInterim: txt => {                       // tô xanh dần các từ đã đọc đúng
      const now = Date.now(); if (now - lastLive < 250) return; lastLive = now;
      const a = alignWords(words, txt, strictFor(L));
      scope.querySelectorAll('.w').forEach((s, i) => s.classList.toggle('good', !!a.ok[i]));
    }
  });
  if (H !== H0) return;
  btn.innerHTML = label; btn.classList.remove('on');
  if (r.err === 'aborted') { box.remove(); return; }
  if (!r.alts.length) { box.className = 'sayres no'; box.innerHTML = `<p>${esc(ERR_MSG[r.err] || ERR_MSG['no-speech'])}</p>`; if (r.err === 'no-speech') sayResult('none'); return; }
  const res = judgeLine(text, r.alts, strictFor(L));
  markSpans(scope, res.ok);
  recordLine(words, res.ok);
  const n = res.ok.filter(Boolean).length;
  const head = res.level === 'ok' ? '🎉 Con đọc rất tốt!' : res.level === 'close' ? '👍 Khá lắm!' : '💪 Đọc lại chậm hơn nhé!';
  sfx(res.level === 'no' ? 'no' : 'ok');
  box.className = 'sayres ' + res.level;
  box.innerHTML = `<b>${head} Đúng ${n}/${words.length} từ</b>
    ${res.miss.length ? `<p>Từ màu đỏ cần luyện (chạm để nghe): ${chips(res.miss.slice(0, 8))}</p>` : ''}
    <small>Máy nghe thấy: “${esc(res.heard.length > 220 ? res.heard.slice(0, 220) + '…' : res.heard)}”</small>`;
  await wait(250); if (H === H0) sayReading(res.level, n, words.length, res.miss);
}

window.addEventListener('DOMContentLoaded', () => { checkLocal(); });
