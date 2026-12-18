/* ================= HỌC QUA TRANH: cảnh tranh lớn (3.7) =================
   Mỗi cảnh là một bức tranh có 10 đồ vật. Bé chạm vào đồ vật để nghe từ, rồi chơi "Tìm trong tranh".
   Hình là emoji xếp trên nền vẽ bằng CSS, nên chạy offline và không cần ảnh. */
const SC_POS = [[17, 14], [50, 11], [83, 15], [27, 36], [70, 38], [15, 60], [48, 58], [84, 62], [30, 83], [70, 84]];
const SCENES = [
  { id: 'bedroom', ico: '🛏️', name: 'Phòng ngủ', en: 'Bedroom', items: '🪟|window|cửa sổ,⏰|clock|đồng hồ,💡|lamp|đèn,🧸|teddy|gấu bông,📖|book|sách,🎒|bag|cặp,🛏️|bed|giường,🧦|sock|tất,🚪|door|cửa,👟|shoe|giày' },
  { id: 'kitchen', ico: '🍳', name: 'Nhà bếp', en: 'Kitchen', items: '🥛|milk|sữa,🍞|bread|bánh mì,🧀|cheese|phô mai,🍎|apple|táo,🍌|banana|chuối,🥚|egg|trứng,🍲|pot|nồi,🥄|spoon|thìa,🍽️|plate|đĩa,🎂|cake|bánh kem' },
  { id: 'garden', ico: '🌷', name: 'Khu vườn', en: 'Garden', items: '☀️|sun|mặt trời,☁️|cloud|đám mây,🐦|bird|con chim,🦋|butterfly|con bướm,🐝|bee|con ong,🌸|flower|bông hoa,🌳|tree|cái cây,🐌|snail|ốc sên,🐞|ladybird|bọ rùa,🐸|frog|con ếch' },
  { id: 'farm', ico: '🚜', name: 'Nông trại', en: 'Farm', items: '🌈|rainbow|cầu vồng,🐔|hen|gà mái,🦆|duck|con vịt,🐄|cow|con bò,🐖|pig|con heo,🐑|sheep|con cừu,🐴|horse|con ngựa,🚜|tractor|máy kéo,🐕|dog|con chó,🐈|cat|con mèo' },
  { id: 'zoo', ico: '🦁', name: 'Sở thú', en: 'Zoo', items: '🦜|parrot|vẹt,🐒|monkey|con khỉ,🐍|snake|con rắn,🦒|giraffe|hươu cao cổ,🐘|elephant|con voi,🦁|lion|sư tử,🐯|tiger|con hổ,🦓|zebra|ngựa vằn,🐼|panda|gấu trúc,🐻|bear|con gấu' },
  { id: 'park', ico: '🛝', name: 'Công viên', en: 'Park', items: '🎈|balloon|bóng bay,🪁|kite|con diều,🌳|tree|cái cây,⚽|ball|quả bóng,🚲|bike|xe đạp,🍦|ice cream|kem,🐕|dog|con chó,👦|boy|bạn trai,👧|girl|bạn gái,🚌|bus|xe buýt' },
  { id: 'sea', ico: '🏖️', name: 'Bãi biển', en: 'Beach', items: '☀️|sun|mặt trời,🌴|palm tree|cây dừa,⛵|boat|thuyền,🐋|whale|cá voi,🐬|dolphin|cá heo,🐟|fish|con cá,🐙|octopus|bạch tuộc,🦀|crab|con cua,🐢|turtle|con rùa,🐚|shell|vỏ sò' },
  { id: 'class', ico: '🏫', name: 'Lớp học', en: 'Classroom', items: '⏰|clock|đồng hồ,🌍|globe|quả địa cầu,🧑‍🏫|teacher|cô giáo,📖|book|sách,✏️|pencil|bút chì,📏|ruler|thước,✂️|scissors|cái kéo,🎒|bag|cặp,🎨|paint|màu vẽ,🖍️|crayon|bút sáp' },
  { id: 'shop', ico: '🛒', name: 'Siêu thị', en: 'Supermarket', items: '🍇|grapes|nho,🍊|orange|quả cam,🍓|strawberry|dâu tây,🥕|carrot|cà rốt,🍅|tomato|cà chua,🥦|broccoli|súp lơ xanh,🥔|potato|khoai tây,🍉|watermelon|dưa hấu,🧃|juice|nước ép,🛒|cart|xe đẩy' },
  { id: 'street', ico: '🚗', name: 'Đường phố', en: 'Vehicles', items: '✈️|plane|máy bay,🚁|helicopter|trực thăng,🚀|rocket|tên lửa,🚗|car|ô tô,🚌|bus|xe buýt,🚂|train|tàu hỏa,🚒|fire engine|xe cứu hỏa,🚑|ambulance|xe cứu thương,🚓|police car|xe cảnh sát,🚢|ship|tàu thủy' },
  { id: 'weather', ico: '🌦️', name: 'Thời tiết', en: 'Weather', items: '☀️|sun|mặt trời,☁️|cloud|đám mây,🌈|rainbow|cầu vồng,🌧️|rain|mưa,💨|wind|gió,⛈️|thunder|sấm sét,❄️|snow|tuyết,⛄|snowman|người tuyết,☂️|umbrella|cái ô,🧥|coat|áo khoác' },
  { id: 'jobs', ico: '🧑‍⚕️', name: 'Nghề nghiệp', en: 'Jobs', items: '🧑‍✈️|pilot|phi công,🧑‍🏫|teacher|cô giáo,🧑‍⚕️|doctor|bác sĩ,🧑‍🍳|cook|đầu bếp,🧑‍🌾|farmer|nông dân,👮|police officer|chú công an,🧑‍🚒|firefighter|lính cứu hỏa,👷|builder|thợ xây,🧑‍🎨|artist|họa sĩ,🧑‍🔧|mechanic|thợ máy' }
];
SCENES.forEach(s => { s.list = s.items.split(',').map((t, i) => { const [e, w, m] = t.split('|'); return { e, w, m, x: SC_POS[i][0], y: SC_POS[i][1] }; }); });
const scCap = w => w.charAt(0).toUpperCase() + w.slice(1);
const scById = id => SCENES.find(s => s.id === id);

function scHtml(sc, opt = {}) {
  return `<div class="scn sc-${sc.id}">${sc.list.map((o, i) => `<button class="sitem ${opt.done && opt.done.includes(i) ? 'seen' : ''} ${opt.ok === i ? 'good' : ''} ${opt.hint === i ? 'hint' : ''} ${opt.no === i ? 'shake' : ''}" style="left:${o.x}%;top:${o.y}%" data-on="pick" data-arg="${i}" aria-label="${esc(o.w)}" ${opt.lock ? 'disabled' : ''}>${o.e}</button>`).join('')}</div>`;
}
function scFit() { document.querySelectorAll('.scn').forEach(el => el.style.setProperty('--w', el.clientWidth + 'px')); }
window.addEventListener('resize', scFit);

function SceneHome() {
  show('Học qua tranh', `
    <p class="lead">Chọn một bức tranh. Chạm vào đồ vật để nghe, rồi chơi trò tìm đồ vật.</p>
    <div class="grid wide">${SCENES.map(s => `<button class="tile bodytile" data-on="open" data-arg="${s.id}">${starStr(Math.max(best(`SCENE|${s.id}|learn`), best(`SCENE|${s.id}|find`)))}<span class="ico">${s.ico}</span><b>${s.name}</b><small>${s.en} · ${s.list.length} đồ vật</small></button>`).join('')}</div>`, {
    open: id => go(SceneMenu, id)
  });
}

function SceneMenu(id) {
  const sc = scById(id);
  show(sc.name, `
    <div class="scnprev">${scHtml(sc, { lock: true })}</div>
    <div class="grid wide">
      <button class="tile" data-on="go" data-arg="learn">${starStr(best(`SCENE|${id}|learn`))}<span class="ico">👆</span><b>Chạm và nghe</b><small>Chạm vào đồ vật trong tranh để nghe tên</small></button>
      <button class="tile" data-on="go" data-arg="find">${starStr(best(`SCENE|${id}|find`))}<span class="ico">🔎</span><b>Tìm trong tranh</b><small>Máy nói “Find the cow!”, con chạm cho đúng</small></button>
    </div>`, { go: m => go(m === 'learn' ? SceneLearn : SceneGame, id) });
  scFit();
}

function SceneLearn(id, st) {
  const sc = scById(id); st = st || { seen: [] };
  keep(SceneLearn, id, st);
  const n = sc.list.length;
  show(`${sc.name} · Chạm và nghe`, `
    <div class="stage">
      <div id="sw" class="sword"><b>Chạm vào một đồ vật</b><span>Con sẽ nghe tên bằng tiếng Anh</span></div>
      ${scHtml(sc, { done: st.seen })}
      <p class="cap" id="scnt">Con đã nghe ${st.seen.length}/${n} từ.</p>
      <button class="btn check" id="sdone" data-on="done" style="${st.seen.length === n ? '' : 'display:none'}">✔ Học xong</button>
    </div>`, {
    pick: (i, el) => {
      const o = sc.list[+i];
      if (!st.seen.includes(+i)) st.seen.push(+i);
      speak(o.w, null, 0.8);
      $('#sw').innerHTML = `<b>${o.e} ${scCap(o.w)}</b><span>${esc(o.m)}</span>`;
      el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce', 'seen');
      $('#scnt').textContent = `Con đã nghe ${st.seen.length}/${n} từ.`;
      if (st.seen.length === n) $('#sdone').style.display = '';
    },
    done: () => finish(`SCENE|${id}|learn`, 3, [SceneLearn, id])
  });
  scFit();
}

function SceneGame(id, st) {
  const sc = scById(id);
  st = st || { list: shuffle(sc.list.map((_, i) => i)).slice(0, 8), i: 0, miss: 0, wrong: 0, tried: [] };
  keep(SceneGame, id, st);
  if (st.i >= st.list.length) return finish(`SCENE|${id}|find`, scoreBy(st.miss, st.list.length), [SceneGame, id]);
  const t = st.list[st.i], o = sc.list[t];
  let locked = false;
  const ask = () => speak(`Find the ${o.w}!`, null, 0.85);
  const draw = mark => show(`${sc.name} · ${st.i + 1}/${st.list.length}`, `
    <div class="stage">
      <div class="prompt"><button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button><span class="bask">Find the <b>${esc(o.w)}</b>!</span></div>
      ${scHtml(sc, { hint: st.wrong >= 2 ? t : -1, ...mark })}
      <p class="cap">Con chạm vào đúng đồ vật trong tranh.${st.wrong >= 2 ? ` Gợi ý: ${esc(o.m)}.` : ''}</p>
    </div>`, {
    say: ask,
    pick: async i => {
      if (locked) return; i = +i;
      if (i === t) {
        locked = true; sfx('ok'); draw({ ok: t, lock: true });
        scFit();
        st.i++; st.wrong = 0;
        const H0 = H; await sayGame('gOk', o.w); if (H !== H0) return;
        await wait(450); if (H !== H0) return;
        SceneGame(id, st);
      } else {
        st.miss++; st.wrong++; sfx('no'); draw({ no: i }); scFit();
        sayGame('gNoListen', null, `Find the ${o.w}!`);
      }
    }
  });
  draw({}); scFit();
  setTimeout(ask, 250);
}
