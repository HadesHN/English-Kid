/* =====================================================================
   2.4 — Lộ trình 11–18 tuổi: L9 Bridge (lớp 6), 2 Unit mẫu
   Nội dung tự viết, bám chủ đề lớp 6. Không chép sách giáo khoa hay đề thi.
   ===================================================================== */
'use strict';
// tesc: làm sạch chữ HTML — tự có, vì các file levels/*.js chạy trước app.js
const tesc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const isTeenL = L => (lvl(L) || {}).kind === 'teen';
const isTeen = () => !!me() && isTeenL(me().level);

/* từ: "word|nghĩa|emoji|câu ví dụ" */
const tw = s => s.split('\n').map(x => x.trim()).filter(Boolean).map(x => { const [w, m, p, ex] = x.split('|'); return { w, m, p, ex }; });
/* câu hỏi chọn: "câu hỏi|đáp án đúng|sai 1|sai 2" */
const tq = s => s.split('\n').map(x => x.trim()).filter(Boolean).map(x => { const [q, ...o] = x.split('|'); return { q, o }; });

const TEEN = {
  L9: [
    {
      name: 'My New School',
      words: tw(`
        uniform|đồng phục|👔|We wear a uniform on Mondays.
        timetable|thời khóa biểu|🗓️|Look at the timetable. We have maths now.
        subject|môn học|📚|What is your favourite subject?
        science|môn khoa học|🔬|We do experiments in science lessons.
        history|môn lịch sử|🏛️|In history, we learn about the past.
        geography|môn địa lý|🌍|We study maps in geography.
        homework|bài tập về nhà|📝|I always do my homework after dinner.
        classmate|bạn cùng lớp|🧑‍🤝‍🧑|My classmates are very friendly.
        library|thư viện|🏫|I borrow books from the school library.
        calculator|máy tính bỏ túi|🧮|Can I use a calculator in the test?
        dictionary|từ điển|📖|Look up new words in your dictionary.
        compass|com-pa|📐|You need a compass to draw a circle.
        break time|giờ ra chơi|🔔|We play football at break time.
        friendly|thân thiện|😊|The new teacher is kind and friendly.`),
      grammar: {
        title: 'Hiện tại đơn & Hiện tại tiếp diễn',
        html: `
          <div class="gbox"><b>Hiện tại đơn</b> — việc làm thường ngày, thói quen, sự thật.
            <ul><li>I / you / we / they + <u>động từ</u>: <i>They <u>walk</u> to school.</i></li>
            <li>he / she / it + <u>động từ thêm -s/-es</u>: <i>She <u>goes</u> to the library.</i></li>
            <li>Phủ định: <i>don't / doesn't + động từ</i>. Hỏi: <i>Do / Does … ?</i></li></ul>
            <small>Dấu hiệu: every day, usually, always, often, sometimes, never</small></div>
          <div class="gbox"><b>Hiện tại tiếp diễn</b> — việc <u>đang</u> xảy ra lúc nói.
            <ul><li>am / is / are + <u>động từ thêm -ing</u>: <i>I <u>am reading</u> now.</i></li>
            <li>Phủ định: <i>am not / isn't / aren't + V-ing</i>. Hỏi: <i>Is she reading?</i></li></ul>
            <small>Dấu hiệu: now, right now, at the moment, Look!, Listen!</small></div>`,
        examples: ['My brother usually plays football after school.', 'Look! The teacher is coming.', 'We don\'t have history on Fridays.', 'What are you doing right now?'],
        drill: tq(`
          She ___ to school by bike every day.|rides|is riding|ride
          Listen! Someone ___ the piano.|is playing|plays|play
          We ___ science on Mondays and Thursdays.|have|are having|has
          Look! Nam ___ his new uniform.|is wearing|wears|wear
          My father ___ coffee in the morning.|always drinks|is always drinking|always drink
          I can't talk now. I ___ my homework.|am doing|do|does
          ___ your sister study at this school?|Does|Is|Do
          They ___ lunch in the canteen at the moment.|are having|have|has
          Tom ___ like history. It's boring for him.|doesn't|isn't|don't
          What ___ you usually do at break time?|do|are|does`)
      },
      read: {
        title: 'An email from Minh',
        text: `Hi Lucy,
I'm writing to tell you about my new school. It's called Hoa Binh Secondary School, and it's much bigger than my primary school. There are thirty-two students in my class, and they are all very friendly.
Every day, I get up at six o'clock and ride my bike to school. Lessons start at seven. My favourite subject is science because we do experiments in the lab. I don't like history very much. There are too many dates to remember!
At break time, my classmates and I play football or read books in the library. We wear a uniform: a white shirt and blue trousers.
Right now, I'm sitting in my room and doing my maths homework. It's difficult, but my sister is helping me.
Write soon and tell me about your school!
Minh`,
        gloss: { secondary: 'trung học cơ sở', primary: 'tiểu học', experiments: 'thí nghiệm', lab: 'phòng thí nghiệm', dates: 'ngày tháng (năm)', remember: 'nhớ', trousers: 'quần dài', difficult: 'khó', helping: 'đang giúp' },
        qs: tq(`
          How does Minh go to school?|By bike|By bus|On foot
          How many students are there in Minh's class?|32|23|30
          What is Minh's favourite subject?|Science|History|Maths
          Why doesn't Minh like history?|There are too many dates to remember|The teacher is strict|The lessons are too long
          What is Minh doing now?|His maths homework|Playing football|Reading in the library`)
      },
      listen: {
        title: 'First day at school',
        lines: [['Tom', 'Hi! Are you new here?'], ['Mai', "Yes, I am. I'm Mai. It's my first day."], ['Tom', "I'm Tom. Welcome to class 6A!"], ['Mai', 'Thanks. What do we have now?'], ['Tom', 'We have English now, and then we have PE.'], ['Mai', 'Great! I love PE. Do I need anything special?'], ['Tom', "Yes, your sports shoes. And don't forget, we have a geography test on Friday."], ['Mai', 'Oh no! Where can I borrow a geography book?'], ['Tom', "In the library. It's next to the computer room. I can show you at break time."], ['Mai', "Thank you, Tom. You're very kind."]],
        qs: tq(`
          Which class is Mai in?|6A|6B|7A
          What lesson do they have after English?|PE|Geography|Maths
          When is the geography test?|On Friday|On Monday|Today
          Where is the library?|Next to the computer room|Next to the canteen|On the second floor`)
      },
      write: {
        task: 'Viết email 50–70 từ cho một người bạn nước ngoài, kể về trường mới của bạn.',
        tips: ['Mở đầu: Hi … / Dear …', 'Trường tên gì, to hay nhỏ, lớp có bao nhiêu bạn', 'Mỗi ngày bạn làm gì (hiện tại đơn)', 'Bây giờ bạn đang làm gì (hiện tại tiếp diễn)', 'Kết thư: Write soon! / Best wishes, + tên'],
        min: 50,
        checks: [
          ['Có lời chào mở đầu (Hi / Hello / Dear)', t => /^\s*(hi|hello|dear)\b/i.test(t)],
          ['Có nói về trường (school)', t => /\bschool\b/i.test(t)],
          ['Có câu hiện tại đơn với every day / usually / always / often', t => /\b(every day|usually|always|often|sometimes)\b/i.test(t)],
          ['Có câu hiện tại tiếp diễn (am / is / are + V-ing)', t => /\b(am|is|are|'m|'s|'re)\s+(not\s+)?[a-z]+ing\b/i.test(t)],
          ['Có lời kết (Write soon / Best wishes / Bye …)', t => /(write soon|best wishes|bye|love|see you|regards)/i.test(t)]
        ],
        model: `Hi Ben,
My new school is Nguyen Du Secondary School. It's big and beautiful. There are thirty students in my class, and my classmates are very friendly. I usually go to school by bus. My favourite subject is English because the lessons are fun. Right now, I'm writing to you in the school library.
Write soon!
Lan`
      },
      speak: ['My school is bigger than my old school.', 'I usually go to school by bike.', 'My favourite subject is science.', 'We wear a uniform on Mondays.', 'I am doing my homework right now.', 'My classmates are very friendly.']
    },
    {
      name: 'My Neighbourhood',
      words: tw(`
        neighbourhood|khu phố, khu dân cư|🏘️|My neighbourhood is quiet and green.
        crowded|đông đúc|👥|The market is very crowded on Sundays.
        quiet|yên tĩnh|🤫|The library is a quiet place.
        noisy|ồn ào|📢|The street near my house is noisy.
        modern|hiện đại|🏙️|There are many modern buildings in the city.
        historic|cổ kính, có tính lịch sử|🏯|Hoi An has many historic houses.
        convenient|tiện lợi|👍|It's convenient to live near a bus stop.
        expensive|đắt|💰|Food in the city centre is expensive.
        peaceful|thanh bình|🕊️|The village is peaceful at night.
        narrow|hẹp|↔️|The streets in the old town are narrow.
        temple|ngôi đền, chùa|🛕|There is an old temple near my school.
        square|quảng trường|⛲|People dance in the square in the evening.
        railway station|ga tàu hỏa|🚉|The railway station is next to the market.
        art gallery|phòng trưng bày tranh|🖼️|We visited an art gallery last weekend.`),
      grammar: {
        title: 'So sánh hơn của tính từ',
        html: `
          <div class="gbox"><b>Tính từ ngắn</b> (1 âm tiết, hoặc 2 âm tiết tận cùng -y): thêm <u>-er</u> + than
            <ul><li>quiet → quieter, cheap → cheaper</li>
            <li>big → bigger, hot → hotter (gấp đôi phụ âm cuối)</li>
            <li>noisy → noisier, busy → busier (y → i)</li></ul></div>
          <div class="gbox"><b>Tính từ dài</b> (từ 2 âm tiết trở lên): <u>more</u> + tính từ + than
            <ul><li>modern → more modern, expensive → more expensive</li></ul></div>
          <div class="gbox"><b>Bất quy tắc</b>: good → <u>better</u>, bad → <u>worse</u>, far → <u>farther</u></div>`,
        examples: ['My village is quieter than the city.', 'The city is more crowded than my village.', 'This café is better than that one.', 'Living in the centre is more convenient.'],
        drill: tq(`
          The city is ___ than my village.|noisier|noisyer|more noisy
          A car is ___ than a bike.|more expensive|expensiver|most expensive
          My new house is ___ than my old house.|bigger|biger|more big
          Ha Noi is ___ than my hometown.|more crowded|crowdeder|crowded
          The weather today is ___ than yesterday.|worse|badder|more bad
          The countryside is ___ than the city.|more peaceful|peacefuler|peacefulest
          This street is ___ than that one.|narrower|more narrower|narrowest
          Her English is ___ than mine.|better|gooder|more good
          Is your school ___ from home than mine?|farther|farer|more far
          The new library is ___ than the old one.|more modern|modernner|modernest`)
      },
      read: {
        title: 'Where I live',
        text: `My name is Lan, and I live in an old neighbourhood in the centre of Hoi An. The streets here are narrow, and there are many historic houses with yellow walls. In the evening, the river looks beautiful with hundreds of colourful lanterns.
My neighbourhood is very convenient. There is a market, a temple, a post office and many small cafés near my house, so I can walk everywhere. However, it is more crowded than it was ten years ago because a lot of tourists come here. In summer, it is also noisier and more expensive.
My cousin lives in a village outside the city. Her village is quieter and more peaceful than my neighbourhood, but it isn't as convenient. She rides her bike for twenty minutes to get to school.
I love my neighbourhood. I think it is the best place to grow up!`,
        gloss: { centre: 'trung tâm', walls: 'những bức tường', lanterns: 'đèn lồng', colourful: 'nhiều màu sắc', however: 'tuy nhiên', tourists: 'khách du lịch', cousin: 'anh/chị/em họ', village: 'làng', outside: 'bên ngoài', grow: 'lớn lên', everywhere: 'khắp nơi' },
        qs: tq(`
          Where does Lan live?|In the centre of Hoi An|In a village|In Ha Noi
          What colour are the walls of the historic houses?|Yellow|White|Blue
          Why is the neighbourhood more crowded now?|A lot of tourists come|A new school opened|People moved from the villages
          What is better about her cousin's village?|It is quieter and more peaceful|It is more convenient|It has more cafés
          How does her cousin get to school?|By bike|On foot|By bus`)
      },
      listen: {
        title: 'A new neighbourhood',
        lines: [['Anna', 'Nam, do you like your new neighbourhood?'], ['Nam', "Yes, I do. It's quieter than my old one, and the air is cleaner."], ['Anna', 'Is it far from the city centre?'], ['Nam', 'A little. It takes thirty minutes by bus.'], ['Anna', "What's in your neighbourhood?"], ['Nam', "There's a big park, a supermarket and a new sports centre. I go swimming there every Saturday."], ['Anna', "Sounds great! Is there anything you don't like?"], ['Nam', "Well, there aren't many restaurants, and the streets are darker at night."], ['Anna', 'Maybe I can visit you next weekend.'], ['Nam', "Sure! Let's go to the park together."]],
        qs: tq(`
          Why does Nam like his new neighbourhood?|It's quieter and the air is cleaner|It has a lot of restaurants|It's close to the city centre
          How long does it take to get to the city centre?|Thirty minutes by bus|Thirteen minutes by bike|One hour on foot
          When does Nam go swimming?|Every Saturday|Every Sunday|After school
          What doesn't Nam like?|There aren't many restaurants|It's too noisy|The park is too small`)
      },
      write: {
        task: 'Viết đoạn văn 50–70 từ tả khu phố của bạn, có so sánh với một nơi khác.',
        tips: ['Bạn sống ở đâu: I live in …', 'Có gì gần nhà: There is / There are …', 'Khu phố thế nào: quiet, noisy, convenient …', 'So sánh: … is quieter than … / more convenient than …', 'Câu kết: bạn có thích khu phố của mình không, vì sao'],
        min: 50,
        checks: [
          ['Có câu There is / There are', t => /\bthere (is|are|'s)\b/i.test(t)],
          ['Dùng ít nhất 2 câu so sánh hơn (…er than / more … than)', t => (t.match(/\b([a-z]+er|more\s+[a-z]+|better|worse|farther)\s+than\b/gi) || []).length >= 2],
          ['Dùng ít nhất 2 tính từ của bài (quiet, noisy, crowded, modern…)', t => ['crowded', 'quiet', 'nois', 'modern', 'historic', 'convenient', 'expensive', 'peaceful', 'narrow'].filter(w => new RegExp('\\b' + w, 'i').test(t)).length >= 2],
          ['Mỗi câu bắt đầu bằng chữ in hoa', t => { const s = t.split(/[.!?]\s+/).map(x => x.trim()).filter(Boolean); return s.length > 1 && s.every(x => /^[A-Z0-9"“]/.test(x)); }],
          ['Có câu kết nói cảm nghĩ (I like / I love / I think …)', t => /\bI (really )?(like|love|think|enjoy|hope)\b/i.test(t)]
        ],
        model: `I live in a modern neighbourhood in Da Nang. There are many tall buildings, a big supermarket and a beautiful park near my flat. It is more convenient than my grandparents' village because I can walk to school. However, it is noisier and more crowded than the village, especially in the evening. I love my neighbourhood because my best friends live here too.`
      },
      speak: ['My neighbourhood is quiet and peaceful.', 'There is a big park near my house.', 'The city is more crowded than my village.', 'The streets in the old town are narrow.', 'It is convenient to live near the market.', 'I think my neighbourhood is the best place.']
    }
  ]
};

/* ---------- Khuôn soạn bài gọn (dùng cho các file js/levels/*.js) ----------
   # Tên Unit
   W từ|nghĩa|emoji|câu ví dụ            G tên bài ngữ pháp
   GB Tiêu đề — mô tả   GL ý (dùng *x* để tô)   GN ghi chú nhỏ   GE câu ví dụ   GD câu ___|đúng|sai|sai
   RT tên bài đọc   R đoạn văn   RG từ=nghĩa; từ=nghĩa   RQ câu hỏi|đúng|sai|sai
   LT tên bài nghe  L Tên: lời nói   LQ câu hỏi|đúng|sai|sai
   WT đề viết  WP gợi ý  WM số từ tối thiểu  C mục kiểm tra~biểu thức~số lần  WX bài mẫu (mỗi dòng một đoạn)
   S câu để luyện nói */
const hiTxt = s => tesc(s).replace(/\*([^*]+)\*/g, '<u>$1</u>');
function teenUnits(src) {
  const out = []; let u = null, box = null;
  const add = (q, a) => { const [x, ...o] = a.split('|').map(t => t.trim()); q.push({ q: x, o }); };
  src.split('\n').forEach(raw => {
    const line = raw.trim(); if (!line) return;
    const sp = line.indexOf(' '), tag = sp < 0 ? line : line.slice(0, sp), v = sp < 0 ? '' : line.slice(sp + 1).trim();
    if (tag === '#') { u = { name: v, words: [], grammar: { title: '', boxes: [], examples: [], drill: [] }, read: { title: '', paras: [], gloss: {}, qs: [] }, listen: { title: '', lines: [], qs: [] }, write: { task: '', tips: [], min: 50, checks: [], model: [] }, speak: [] }; out.push(u); return; }
    if (!u) return;
    const g = u.grammar, r = u.read, l = u.listen, w = u.write;
    switch (tag) {
      case 'W': { const [a, m, p, ex] = v.split('|').map(t => t.trim()); u.words.push({ w: a, m, p, ex }); break; }
      case 'G': g.title = v; break;
      case 'GB': { const [t, d] = v.split(' — '); box = { t, d: d || '', li: [], n: '' }; g.boxes.push(box); break; }
      case 'GL': box && box.li.push(v); break;
      case 'GN': box && (box.n = v); break;
      case 'GE': g.examples.push(v); break;
      case 'GD': add(g.drill, v); break;
      case 'RT': r.title = v; break;
      case 'R': r.paras.push(v); break;
      case 'RG': v.split(';').forEach(x => { const [a, b] = x.split('='); if (b) r.gloss[a.trim().toLowerCase()] = b.trim(); }); break;
      case 'RQ': add(r.qs, v); break;
      case 'LT': l.title = v; break;
      case 'L': { const i = v.indexOf(':'); l.lines.push([v.slice(0, i).trim(), v.slice(i + 1).trim()]); break; }
      case 'LQ': add(l.qs, v); break;
      case 'WT': w.task = v; break;
      case 'WP': w.tips.push(v); break;
      case 'WM': w.min = +v; break;
      case 'C': { const [lab, re, n] = v.split('~'); const rx = new RegExp(re, 'gi'), k = +n || 1; w.checks.push([lab, t => (t.match(rx) || []).length >= k]); break; }
      case 'WX': w.model.push(v); break;
      case 'S': u.speak.push(v); break;
    }
  });
  out.forEach(u => {
    const g = u.grammar;
    g.html = g.boxes.map(b => `<div class="gbox"><b>${hiTxt(b.t)}</b>${b.d ? ' — ' + hiTxt(b.d) : ''}${b.li.length ? `<ul>${b.li.map(x => `<li>${hiTxt(x)}</li>`).join('')}</ul>` : ''}${b.n ? `<small>${hiTxt(b.n)}</small>` : ''}</div>`).join('');
    u.read.text = u.read.paras.join('\n');
    u.write.model = u.write.model.join('\n');
  });
  return out;
}

/* thêm câu luyện ngữ pháp: mỗi dòng "số_Unit câu ___|đúng|sai|sai" */
function teenExtra(L, src) {
  src.split('\n').map(x => x.trim()).filter(Boolean).forEach(line => {
    const sp = line.indexOf(' '), u = TEEN[L][+line.slice(0, sp) - 1];
    const [q, ...o] = line.slice(sp + 1).split('|').map(t => t.trim());
    if (u && !u.grammar.drill.some(d => d.q === q)) u.grammar.drill.push({ q, o });
  });
}

/* ---------- Trang Unit ---------- */
function TeenUnit(L, n) {
  const u = TEEN[L][n - 1], k = m => `${L}|u${n}|${m}`;
  const acts = [
    ['words', '📖', 'Từ vựng', `${u.words.length} từ · nghĩa và câu ví dụ`],
    ['grammar', '🧩', 'Ngữ pháp', u.grammar.title],
    ['read', '📰', 'Đọc hiểu', u.read.title],
    ['listen', '🎧', 'Nghe hội thoại', u.listen.title],
    ['write', '✍️', 'Viết', 'Viết đoạn văn có hướng dẫn']
  ];
  if (micShown()) acts.push(['speak', '🎤', 'Nói', 'Đọc to câu mẫu, máy chấm'], ['talk', '🗣️', 'Nói tự do', 'Nói 1–2 phút về chủ đề của Unit']);
  acts.push(...unitGameActs(L, n));
  acts.push(['test', '🏅', 'Kiểm tra cuối Unit', 'Đúng từ 80% là được giấy khen']);
  show(`Unit ${n}: ${u.name}`, `
    <p class="lead">${u.words.map(i => tesc(i.w)).join(' · ')}</p>
    <div class="grid">${acts.map(([m, ico, t, d]) => `<button class="tile" data-on="go" data-arg="${m}">${starStr(best(k(m)))}<span class="ico">${ico}</span><b>${tesc(t)}</b><small>${tesc(d)}</small></button>`).join('')}</div>`, {
    go: m => {
      if (m.startsWith('g_')) return startGame(L, m.slice(2), n);
      if (m === 'words') { srsAdd(u.words); go(Learn, u.words, k(m), true); }
      if (m === 'grammar') go(TeenGrammar, L, n);
      if (m === 'read') go(TeenRead, L, n);
      if (m === 'listen') go(TeenListen, L, n);
      if (m === 'write') go(TeenWrite, L, n);
      if (m === 'talk') go(TeenTalk, L, n);
      if (m === 'speak') go(SpeakGame, u.speak.map(w => ({ w })), k(m), { keep: true, model: 'auto', title: 'Nói' });
      if (m === 'test') go(PickGame, testCfg(L, n));
    }
  });
}

/* ---------- Bài ngữ pháp ---------- */
const drillRounds = list => shuffle(list).map(x => ({
  say: '', after: x.q.replace('___', x.o[0]),
  prompt: `<span class="gq">${tesc(x.q).replace('___', '<b class="gap">_____</b>')}</span>`,
  opts: shuffle(x.o.map((o, j) => ({ html: tesc(o), ok: !j, cls: 'txt' })))
}));
const quizRounds = list => list.map(x => ({
  say: '', prompt: `<span class="gq">${tesc(x.q)}</span>`,
  opts: shuffle(x.o.map((o, j) => ({ html: tesc(o), ok: !j, cls: 'txt ans-opt' })))
}));

function TeenGrammar(L, n) {
  const u = TEEN[L][n - 1], g = u.grammar, key = `${L}|u${n}|grammar`;
  show(g.title, `
    <div class="teenpage">
      ${g.html}
      <h2 class="sec">Ví dụ <small>(chạm để nghe)</small></h2>
      <div class="lines">${g.examples.map((e, j) => `<button class="line" data-on="ex" data-arg="${j}">🔊 ${tesc(e)}</button>`).join('')}</div>
      <button class="btn check" data-on="go">✏️ Luyện ${g.drill.length} câu</button>
    </div>`, {
    ex: j => speak(g.examples[+j], null, 0.9),
    go: () => go(PickGame, { key, rounds: drillRounds(g.drill) })
  });
}

/* ---------- Đọc hiểu ---------- */
function TeenRead(L, n) {
  const u = TEEN[L][n - 1], r = u.read, key = `${L}|u${n}|read`;
  const gl = Object.fromEntries(u.words.map(x => [x.w.toLowerCase(), x.m]));
  Object.assign(gl, r.gloss);
  const paras = r.text.split('\n');
  const seen = dwell(Math.min(40000, r.text.split(/\s+/).length * 150), 'Bạn đọc hết bài trước đã nhé');
  show(r.title, `
    <div class="teenpage">
      <p class="lead">Đọc bài. Chạm vào từ bất kỳ để nghe và xem nghĩa.</p>
      <div class="ctrl" style="justify-content:flex-start"><button class="btn sun" data-on="all">🔊 Nghe cả bài</button></div>
      <div class="reader teenreader">${paras.map(p => `<p>${wordsHtml(p)}</p>`).join('')}</div>
      <div class="gloss" id="gloss" hidden></div>
      <button class="btn check" data-on="q">Trả lời ${r.qs.length} câu hỏi ▶</button>
    </div>`, {
    all: () => speakSeq(sentences(r.text.replace(/\n/g, ' '))),
    word: (w, el) => {
      el.classList.add('say'); speak(w, () => el.classList.remove('say'), 0.85);
      const k = w.toLowerCase(), m = gl[k] || gl[k.replace(/(es|s|ed|ing)$/, '')] || gl[k.replace(/'s$/, '')];
      const box = $('#gloss'); box.hidden = false;
      box.innerHTML = `<b>${tesc(w)}</b>${m ? ` · ${tesc(m)}` : ' · <small>chưa có nghĩa trong bài, bạn tra từ điển nhé</small>'}`;
    },
    q: () => { if (seen()) go(PickGame, { key, rounds: quizRounds(r.qs), quiz: [TeenRead, L, n] }); }
  });
}

/* ---------- Nghe hội thoại ---------- */
function TeenListen(L, n, heard) {
  const u = TEEN[L][n - 1], d = u.listen, key = `${L}|u${n}|listen`;
  keep(TeenListen, L, n, heard);
  let showT = false;
  const who = [...new Set(d.lines.map(x => x[0]))];
  const draw = () => show(d.title, `
    <div class="teenpage">
      <p class="lead">Nghe hội thoại giữa ${who.join(' và ')}. Nghe hết một lần rồi trả lời câu hỏi. Khó quá thì bấm 🐢 hoặc xem lời.</p>
      <div class="ctrl" style="justify-content:flex-start">
        <button class="btn sun" data-on="play" data-arg="1">▶ Nghe</button>
        <button class="btn ghost" data-on="play" data-arg="0.7">🐢 Chậm</button>
        <button class="btn ghost" data-on="tr">${showT ? '🙈 Ẩn lời' : '👁 Xem lời'}</button>
      </div>
      <div class="dialog ${showT ? '' : 'hide'}">${d.lines.map(([s, t], j) => `<div class="dl ${s === who[0] ? 'a' : 'b'}" data-i="${j}"><b>${tesc(s)}</b><span>${showT ? tesc(t) : '••• ••• •••'}</span></div>`).join('')}</div>
      <button class="btn check" data-on="q" ${heard ? '' : 'disabled'}>Trả lời ${d.qs.length} câu hỏi ▶</button>
      ${heard ? '' : '<p class="cap">Nghe hết hội thoại một lần thì nút trả lời sẽ mở.</p>'}
    </div>`, {
    play: rate => {
      const tok = speakToken + 1;
      const step = i => {
        app.querySelectorAll('.dl').forEach((el, j) => el.classList.toggle('on', j === i));
        if (i >= d.lines.length) {
          if (!heard) { heard = true; keep(TeenListen, L, n, heard); draw(); }
          return;
        }
        speak(d.lines[i][1], () => { if (speakToken === tok + i) step(i + 1); }, +rate * 0.95, d.lines[i][0] === who[0] ? 1 : 1.25);
      };
      step(0);
    },
    tr: () => { showT = !showT; stopSpeak(); draw(); },
    q: () => go(PickGame, { key, rounds: quizRounds(d.qs), quiz: [TeenListen, L, n, true] })
  });
  draw();
}

/* ---------- Viết có hướng dẫn ---------- */
const wcount = t => (t.match(/[A-Za-z0-9'’-]+/g) || []).length;
function TeenWrite(L, n) {
  const u = TEEN[L][n - 1], w = u.write, key = `${L}|u${n}|write`, p = me();
  p.drafts = p.drafts || {};
  const res = t => w.checks.map(([label, f]) => [label, f(t)]);
  show('Viết', `
    <div class="teenpage">
      <div class="gbox"><b>Đề bài:</b> ${tesc(w.task)}
        <ul>${w.tips.map(t => `<li>${tesc(t)}</li>`).join('')}</ul></div>
      <textarea id="tw" class="twrite" rows="9" lang="en" spellcheck="true" autocapitalize="sentences" placeholder="Viết bằng tiếng Anh ở đây…">${tesc(p.drafts[key] || '')}</textarea>
      <p class="cap" id="twc" style="text-align:left"></p>
      <div class="checks" id="twk"></div>
      <div class="ctrl" style="justify-content:flex-start">
        <button class="btn" data-on="done">✔ Nộp bài</button>
        <button class="btn ghost" data-on="model">📄 Xem bài mẫu</button>
        <button class="btn ghost" data-on="read">🔊 Nghe bài của mình</button>
      </div>
      <div id="twm"></div>
      <div class="note">App chỉ kiểm tra theo danh sách trên, chưa chấm được lỗi ngữ pháp. Bạn nhờ thầy cô hoặc bố mẹ đọc giúp nhé. Bài viết chỉ lưu trên máy này.</div>
    </div>`, {
    model: () => {
      if (wcount($('#tw').value) < 20) return toast('Bạn tự viết ít nhất 20 từ rồi mới xem bài mẫu nhé');
      $('#twm').innerHTML = `<div class="gbox model"><b>Bài mẫu</b><p>${tesc(w.model).replace(/\n/g, '<br>')}</p></div>`;
    },
    read: () => { const t = $('#tw').value.trim(); if (t) speakSeq(sentences(t.replace(/\n/g, ' '))); },
    done: () => {
      const t = $('#tw').value, k = wcount(t);
      if (k < w.min) return toast(`Bài cần ít nhất ${w.min} từ (bạn đang có ${k} từ)`);
      const ok = res(t).filter(x => x[1]).length, all = w.checks.length;
      finish(key, ok === all ? 3 : ok >= all - 1 ? 2 : 1, [TeenWrite, L, n]);
    }
  });
  const ta = $('#tw');
  const upd = () => {
    const t = ta.value, k = wcount(t);
    $('#twc').innerHTML = `<b>${k}</b> từ ${k >= w.min ? '✅' : `· cần ít nhất ${w.min}`}`;
    $('#twk').innerHTML = res(t).map(([label, ok]) => `<div class="chk ${ok ? 'ok' : ''}">${ok ? '✅' : '⬜'} ${tesc(label)}</div>`).join('');
    p.drafts[key] = t; save();
  };
  ta.addEventListener('input', upd); upd();
}

/* ---------- Nói tự do 1–2 phút ----------
   Máy nghe và ghi lại chữ (không ghi âm), đếm số từ và số từ của Unit đã dùng. */
const TALK_MIN = { L9: 40, L10: 40, L11: 60, L12: 60, L13: 80, L14: 80, L15: 100 };
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function TeenTalk(L, n, said) {
  const gate = micGate(); if (gate) return MicGate(gate);
  const u = TEEN[L][n - 1], key = `${L}|u${n}|talk`, need = TALK_MIN[L] || 60;
  said = said || '';
  keep(TeenTalk, L, n, said);
  const used = t => u.words.filter(x => new RegExp('\\b' + reEsc(x.w.split(' ')[0].replace(/e$/, '')), 'i').test(t)).map(x => x.w);
  let on = false, t0 = 0, live = '';
  const stat = () => {
    const t = (said + ' ' + live).trim(), k = wcount(t), us = used(t);
    const el = $('#tstat'); if (el) el.innerHTML = `<b>${k}</b> từ ${k >= need ? '✅' : `· nên nói khoảng ${need} từ`} · dùng <b>${us.length}</b> từ của Unit ${us.length >= 3 ? '✅' : '(nên dùng ít nhất 3)'}${on ? ` · ⏱ ${mmss(Math.round((Date.now() - t0) / 1000))}` : ''}`;
    const tx = $('#ttxt'); if (tx) tx.textContent = t || '…';
    app.querySelectorAll('.tword').forEach(c => c.classList.toggle('ok', us.includes(c.dataset.w)));
  };
  const draw = () => show('Nói tự do', `
    <div class="teenpage">
      <div class="gbox"><b>Đề:</b> Nói khoảng 1–2 phút về chủ đề “${tesc(u.name)}”.
        <ul><li>Mở đầu: giới thiệu bạn sẽ nói về điều gì.</li><li>2–3 ý chính, mỗi ý có lý do hoặc ví dụ.</li>
        <li>Dùng ngữ pháp của Unit: ${tesc(u.grammar.title)}.</li><li>Kết thúc bằng ý kiến của bạn (I think … / In my opinion …).</li></ul>
        <small>Câu mẫu: ${u.speak.slice(0, 2).map(tesc).join(' · ')}</small></div>
      <div class="twords">${u.words.map(x => `<span class="tword" data-w="${tesc(x.w)}">${tesc(x.w)}</span>`).join('')}</div>
      <div class="ctrl" style="justify-content:flex-start">
        <button class="btn mic ${on ? 'on' : ''}" data-on="mic">${on ? '⏹ Dừng' : said ? '🎤 Nói tiếp' : '🎤 Bắt đầu nói'}</button>
        ${said && !on ? '<button class="btn ghost" data-on="clear">↺ Nói lại từ đầu</button><button class="btn" data-on="done">✔ Xong</button>' : ''}
      </div>
      <p class="cap" id="tstat" style="text-align:left"></p>
      <div class="teenreader ttxt" id="ttxt"></div>
      <div class="note">Máy chỉ chuyển giọng nói thành chữ để đếm từ, <b>không ghi âm và không chấm lỗi ngữ pháp</b>. Máy nghe sai vài từ là bình thường. Nếu micro tự tắt khi bạn ngừng, bấm “Nói tiếp”.</div>
    </div>`, h);
  const h = {
    mic: async () => {
      if (on) { LISTEN_STOP && LISTEN_STOP(); return; }
      stopSpeak(); on = true; live = ''; t0 = Date.now(); draw(); stat();
      const H0 = H, tick = setInterval(() => { if (H !== H0) { clearInterval(tick); stopListen(); } else stat(); }, 1000);
      const r = await listen({ continuous: true, max: 150000, onInterim: t => { live = t; stat(); } });
      clearInterval(tick); on = false;
      if (H !== H0 || r.err === 'aborted') return;
      if (r.alts.length) said = (said + ' ' + r.alts[0]).trim(); else if (r.err !== 'no-speech') toast(ERR_MSG[r.err] || 'Micro chưa nghe được');
      live = ''; keep(TeenTalk, L, n, said); draw(); stat();
    },
    clear: () => { said = ''; keep(TeenTalk, L, n, said); draw(); stat(); },
    done: () => {
      const k = wcount(said), us = used(said).length;
      if (k < 15) return toast('Bạn nói thêm một chút nữa nhé (ít nhất 15 từ)');
      finish(key, 1 + (k >= need ? 1 : 0) + (us >= 3 ? 1 : 0), [TeenTalk, L, n]);
    }
  };
  draw(); stat();
}

/* ---------- Thẻ từ ôn ngắt quãng ----------
   Hộp 1→5. Nhớ thì lên hộp và hẹn ôn sau 1, 3, 7, 14, 30 ngày. Quên thì về hộp 1, ôn lại ngay trong buổi. */
const SRS_DAYS = [0, 1, 3, 7, 14, 30];
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dkey(d); };
function srsAdd(its) {
  const p = me(); p.srs = p.srs || {};
  its.forEach(x => { if (!p.srs[x.w]) p.srs[x.w] = { b: 0, d: dkey() }; });
  save();
}
function srsDue(L) {
  const p = me(), s = p.srs || {}, today = dkey();
  const all = (TEEN[L] || []).flatMap(u => u.words);
  return all.filter(x => s[x.w] && s[x.w].d <= today);
}
function srsCard(L) {
  const p = me(), n = Object.keys(p.srs || {}).length, due = srsDue(L).length;
  if (!n) return `<div class="nextcard done srs"><span class="nico">🗂️</span><span class="ntext"><b>Thẻ từ ôn tập</b><em>Học bài "Từ vựng" của Unit 1 để có thẻ ôn mỗi ngày</em></span></div>`;
  return `<button class="nextcard srs ${due ? '' : 'done'}" data-on="srs"><span class="nico">🗂️</span><span class="ntext"><small>Thẻ từ hôm nay</small><b>${due ? `${Math.min(due, 20)} thẻ cần ôn` : 'Hôm nay ôn xong rồi'}</b><em>${n} từ trong hộp · ôn đều để nhớ lâu</em></span><span class="ngo">${due ? '▶' : '✓'}</span></button>`;
}
function SrsReview(L, st) {
  const p = me();
  st = st || { q: pickN(srsDue(L), 20), i: 0, flip: false, ok: 0 };
  keep(SrsReview, L, st);
  if (!st.q.length) { toast('Hôm nay không còn thẻ nào cần ôn'); return back(); }
  if (st.i >= st.q.length) return finish(`${L}|srs|day`, 3, [SrsReview, L], false);
  const x = st.q[st.i];
  show(`Thẻ từ ${st.i + 1}/${st.q.length}`, `
    <div class="stage">
      <div class="card fcard ${st.flip ? 'flip' : ''}" data-on="flip">
        <div class="fw">${tesc(x.w)}</div>
        ${st.flip ? `<div class="fp">${x.p || ''}</div><div class="mean">${tesc(x.m)}</div><p class="fex">${tesc(x.ex || '')}</p>` : '<p class="cap">Bạn có nhớ nghĩa không? Chạm để lật thẻ.</p>'}
      </div>
      <div class="ctrl">
        <button class="btn big sun" data-on="say" aria-label="Nghe">🔊</button>
        ${st.flip ? `<button class="btn ghost" data-on="no">😕 Chưa nhớ</button><button class="btn" data-on="yes">😀 Nhớ rồi</button>` : '<button class="btn" data-on="flip">↻ Lật thẻ</button>'}
      </div>
      <span class="count">Hộp ${p.srs[x.w].b + 1}/5</span>
    </div>`, {
    say: () => speak(st.flip && x.ex ? x.ex : x.w, null, 0.9),
    flip: () => { if (st.flip) return; st.flip = true; SrsReview(L, st); speak(x.ex || x.w, null, 0.9); },
    yes: () => {
      const c = p.srs[x.w]; c.b = Math.min(5, c.b + 1); c.d = addDays(SRS_DAYS[c.b]);
      noteWord(L, x.w, true); st.i++; st.flip = false; st.ok++; SrsReview(L, st);
    },
    no: () => {
      const c = p.srs[x.w]; c.b = 0; c.d = dkey();
      noteWord(L, x.w, false);
      st.q.push(x); st.i++; st.flip = false; save(); SrsReview(L, st);
    }
  });
  if (!st.flip) setTimeout(() => speak(x.w, null, 0.9), 200);
}
