/* ================= HỌC QUA TRANH: cảnh tranh lớn (3.7, nâng cấp 4.0) =================
   Mỗi cảnh có nhiều "tranh", mỗi tranh đúng 10 đồ vật. Bé học và tìm hết 10 đồ vật thì sang tranh 10 đồ vật tiếp theo.
   Muốn thêm đồ vật: thêm một chuỗi 10 mục vào `sets` của cảnh (tối đa 5 tranh = 50 đồ vật mỗi cảnh).
   Mỗi mục: emoji|từ tiếng Anh|nghĩa. Năm mục đầu nằm nửa trên của tranh (trời, tường), năm mục sau nằm nửa dưới.
   Hình là emoji xếp trên nền vẽ bằng CSS, nên chạy offline và không cần ảnh. */
const SC_POS = [[17, 14], [50, 11], [83, 15], [27, 36], [70, 38], [15, 60], [48, 58], [84, 62], [30, 83], [70, 84]];
const SC_MAX_SETS = 5;
const SCENES = [
  { id: 'bedroom', ico: '🛏️', name: 'Phòng ngủ', en: 'Bedroom', sets: [
    '🪟|window|cửa sổ,⏰|clock|đồng hồ,💡|lamp|đèn,🧸|teddy|gấu bông,📖|book|sách,🎒|bag|cặp,🛏️|bed|giường,🧦|sock|tất,🚪|door|cửa,👟|shoe|giày',
    '🖼️|picture|bức tranh,⌚|watch|đồng hồ đeo tay,🎹|piano|đàn piano,🥁|drum|cái trống,🧩|puzzle|xếp hình,👕|shirt|áo sơ mi,👖|pants|quần dài,👗|dress|váy,🧢|cap|mũ lưỡi trai,👓|glasses|kính',
    '📺|TV|ti vi,📻|radio|đài,📱|phone|điện thoại,🔑|key|chìa khóa,🎸|guitar|đàn ghi-ta,🎁|present|món quà,🎮|video game|trò chơi điện tử,🛋️|sofa|ghế sofa,🧹|broom|cái chổi,🎻|violin|đàn vi-ô-lông'] },
  { id: 'kitchen', ico: '🍳', name: 'Nhà bếp', en: 'Kitchen', sets: [
    '🥛|milk|sữa,🍞|bread|bánh mì,🧀|cheese|phô mai,🍎|apple|táo,🍌|banana|chuối,🥚|egg|trứng,🍲|pot|nồi,🥄|spoon|thìa,🍽️|plate|đĩa,🎂|cake|bánh kem',
    '🍕|pizza|bánh pizza,🍔|hamburger|bánh hamburger,🍟|fries|khoai tây chiên,🍪|cookie|bánh quy,🍫|chocolate|sô cô la,🍯|honey|mật ong,🍚|rice|cơm,🍜|noodles|mì,🥣|bowl|cái bát,🧃|juice|nước ép',
    '🥐|croissant|bánh sừng bò,🥞|pancakes|bánh kếp,🍩|donut|bánh vòng,🥗|salad|salad,🍳|fried egg|trứng ốp la,🥓|bacon|thịt xông khói,🍗|chicken leg|đùi gà,🍿|popcorn|bắp rang,🥜|peanut|đậu phộng,🍵|tea|trà',
    '🍴|fork|cái nĩa,🔪|knife|con dao,🥢|chopsticks|đôi đũa,🧂|salt|muối,🥫|can|đồ hộp,🍼|baby bottle|bình sữa,🥤|drink|nước uống,☕|coffee|cà phê,🍨|sundae|kem ly,🥧|pie|bánh nướng'] },
  { id: 'garden', ico: '🌷', name: 'Khu vườn', en: 'Garden', sets: [
    '☀️|sun|mặt trời,☁️|cloud|đám mây,🐦|bird|con chim,🦋|butterfly|con bướm,🐝|bee|con ong,🌸|flower|bông hoa,🌳|tree|cái cây,🐌|snail|ốc sên,🐞|ladybird|bọ rùa,🐸|frog|con ếch',
    '🌈|rainbow|cầu vồng,🌻|sunflower|hoa hướng dương,🌹|rose|hoa hồng,🌼|daisy|hoa cúc,🍄|mushroom|cây nấm,🐛|caterpillar|sâu bướm,🕷️|spider|con nhện,🐜|ant|con kiến,🍃|leaf|chiếc lá,🌱|sprout|mầm cây',
    '🌷|tulip|hoa tulip,🌺|hibiscus|hoa dâm bụt,🍀|clover|cỏ ba lá,🌵|cactus|xương rồng,🌿|grass|cỏ,🐇|rabbit|con thỏ,🦔|hedgehog|con nhím,🐿️|squirrel|con sóc,🦗|cricket|con dế,🐢|turtle|con rùa'] },
  { id: 'farm', ico: '🚜', name: 'Nông trại', en: 'Farm', sets: [
    '🌈|rainbow|cầu vồng,🐔|hen|gà mái,🦆|duck|con vịt,🐄|cow|con bò,🐖|pig|con heo,🐑|sheep|con cừu,🐴|horse|con ngựa,🚜|tractor|máy kéo,🐕|dog|con chó,🐈|cat|con mèo',
    '☀️|sun|mặt trời,🐓|rooster|gà trống,🐥|chick|gà con,🦃|turkey|gà tây,🌽|corn|bắp ngô,🌾|wheat|lúa mì,🐐|goat|con dê,🐇|rabbit|con thỏ,🐁|mouse|con chuột,🥚|egg|trứng',
    '🏡|house|ngôi nhà,🌳|tree|cái cây,🐦|bird|con chim,🍎|apple|quả táo,🌻|sunflower|hoa hướng dương,🐃|buffalo|con trâu,🦌|deer|con nai,🦙|llama|lạc đà không bướu,🐝|bee|con ong,🐌|snail|ốc sên'] },
  { id: 'zoo', ico: '🦁', name: 'Sở thú', en: 'Zoo', sets: [
    '🦜|parrot|vẹt,🐒|monkey|con khỉ,🐍|snake|con rắn,🦒|giraffe|hươu cao cổ,🐘|elephant|con voi,🦁|lion|sư tử,🐯|tiger|con hổ,🦓|zebra|ngựa vằn,🐼|panda|gấu trúc,🐻|bear|con gấu',
    '🦉|owl|cú mèo,🦅|eagle|đại bàng,🐨|koala|gấu túi koala,🐧|penguin|chim cánh cụt,🦘|kangaroo|chuột túi,🐊|crocodile|cá sấu,🦏|rhino|tê giác,🦛|hippo|hà mã,🐺|wolf|chó sói,🦊|fox|con cáo',
    '🦇|bat|con dơi,🦢|swan|thiên nga,🦚|peacock|con công,🦎|lizard|thằn lằn,🐫|camel|lạc đà,🐆|leopard|con báo,🐗|boar|lợn rừng,🦌|deer|con nai,🐃|buffalo|con trâu,🐿️|squirrel|con sóc'] },
  { id: 'park', ico: '🛝', name: 'Công viên', en: 'Park', sets: [
    '🎈|balloon|bóng bay,🪁|kite|con diều,🌳|tree|cái cây,⚽|ball|quả bóng,🚲|bike|xe đạp,🍦|ice cream|kem,🐕|dog|con chó,👦|boy|bạn trai,👧|girl|bạn gái,🚌|bus|xe buýt',
    '🏠|house|ngôi nhà,🚗|car|ô tô,🦆|duck|con vịt,🐿️|squirrel|con sóc,🐦|bird|con chim,🏀|basketball|bóng rổ,🎾|tennis ball|bóng tennis,🛴|scooter|xe trượt,🛹|skateboard|ván trượt,🥪|sandwich|bánh mì kẹp',
    '🎡|ferris wheel|đu quay,🎠|carousel|ngựa quay,☀️|sun|mặt trời,☁️|cloud|đám mây,🌷|flower|bông hoa,🏃|runner|người chạy,🛝|slide|cầu trượt,🧺|basket|giỏ,🍎|apple|quả táo,🥤|drink|nước uống'] },
  { id: 'sea', ico: '🏖️', name: 'Bãi biển', en: 'Beach', sets: [
    '☀️|sun|mặt trời,🌴|palm tree|cây dừa,⛵|boat|thuyền,🐋|whale|cá voi,🐬|dolphin|cá heo,🐟|fish|con cá,🐙|octopus|bạch tuộc,🦀|crab|con cua,🐢|turtle|con rùa,🐚|shell|vỏ sò',
    '⚓|anchor|mỏ neo,🌊|wave|sóng,🕶️|sunglasses|kính râm,🍦|ice cream|kem,⛱️|beach umbrella|dù che nắng,🦈|shark|cá mập,🐠|tropical fish|cá nhiệt đới,🦑|squid|con mực,🐡|pufferfish|cá nóc,🦐|shrimp|con tôm',
    '🐳|blue whale|cá voi xanh,🦞|lobster|tôm hùm,🏝️|island|hòn đảo,🌅|sunset|hoàng hôn,🚤|speedboat|ca nô,🏄|surfer|người lướt sóng,🏊|swimmer|người bơi,🧜|mermaid|nàng tiên cá,🏰|sandcastle|lâu đài cát,⛺|tent|cái lều'] },
  { id: 'class', ico: '🏫', name: 'Lớp học', en: 'Classroom', sets: [
    '⏰|clock|đồng hồ,🌍|globe|quả địa cầu,🧑‍🏫|teacher|cô giáo,📖|book|sách,✏️|pencil|bút chì,📏|ruler|thước,✂️|scissors|cái kéo,🎒|bag|cặp,🎨|paint|màu vẽ,🖍️|crayon|bút sáp',
    '🗺️|map|bản đồ,📅|calendar|lịch,🔔|bell|cái chuông,💻|computer|máy tính,📚|books|những quyển sách,📝|notebook|vở,🖊️|pen|bút bi,📎|paper clip|kẹp giấy,🔍|magnifier|kính lúp,🪑|chair|cái ghế',
    '🔬|microscope|kính hiển vi,🧪|test tube|ống nghiệm,🏆|trophy|cúp,🎤|microphone|micro,🧲|magnet|nam châm,📐|triangle ruler|thước êke,📌|pushpin|ghim,📋|clipboard|bảng kẹp giấy,🎵|music note|nốt nhạc,🥇|medal|huy chương'] },
  { id: 'shop', ico: '🛒', name: 'Siêu thị', en: 'Supermarket', sets: [
    '🍇|grapes|nho,🍊|orange|quả cam,🍓|strawberry|dâu tây,🥕|carrot|cà rốt,🍅|tomato|cà chua,🥦|broccoli|súp lơ xanh,🥔|potato|khoai tây,🍉|watermelon|dưa hấu,🧃|juice|nước ép,🛒|cart|xe đẩy',
    '🍌|banana|chuối,🍎|apple|táo,🍋|lemon|chanh,🍍|pineapple|quả dứa,🥭|mango|xoài,🍑|peach|quả đào,🍒|cherry|anh đào,🥒|cucumber|dưa chuột,🌽|corn|bắp ngô,🍞|bread|bánh mì',
    '🍐|pear|quả lê,🥑|avocado|quả bơ,🍆|eggplant|cà tím,🌶️|chili|quả ớt,🥬|lettuce|xà lách,🍄|mushroom|nấm,🥜|peanut|đậu phộng,🥥|coconut|quả dừa,🥖|baguette|bánh mì que,🥚|egg|trứng',
    '🥛|milk|sữa,🧀|cheese|phô mai,🍬|candy|kẹo,🍭|lollipop|kẹo mút,🍪|cookie|bánh quy,🍫|chocolate|sô cô la,🍿|popcorn|bắp rang,🥤|drink|nước uống,🧁|cupcake|bánh cupcake,🍩|donut|bánh vòng'] },
  { id: 'street', ico: '🚗', name: 'Đường phố', en: 'Vehicles', sets: [
    '✈️|plane|máy bay,🚁|helicopter|trực thăng,🚀|rocket|tên lửa,🚢|ship|tàu thủy,🚦|traffic light|đèn giao thông,🚗|car|ô tô,🚌|bus|xe buýt,🚂|train|tàu hỏa,🚒|fire engine|xe cứu hỏa,🚑|ambulance|xe cứu thương',
    '⛵|boat|thuyền buồm,🚤|speedboat|ca nô,🛸|UFO|đĩa bay,🛰️|satellite|vệ tinh,🚡|cable car|cáp treo,🚓|police car|xe cảnh sát,🚕|taxi|xe taxi,🚛|truck|xe tải,🚜|tractor|máy kéo,🚐|van|xe tải nhỏ',
    '🚄|bullet train|tàu cao tốc,🚃|tram|tàu điện,🛶|canoe|xuồng,⛽|petrol pump|trạm xăng,🚏|bus stop|trạm xe buýt,🚲|bike|xe đạp,🛵|motorbike|xe máy,🛴|scooter|xe trượt,🛹|skateboard|ván trượt,🏎️|race car|xe đua'] },
  { id: 'weather', ico: '🌦️', name: 'Thời tiết', en: 'Weather', sets: [
    '☀️|sun|mặt trời,☁️|cloud|đám mây,🌈|rainbow|cầu vồng,🌧️|rain|mưa,💨|wind|gió,⛈️|thunder|sấm sét,❄️|snow|tuyết,⛄|snowman|người tuyết,☂️|umbrella|cái ô,🧥|coat|áo khoác',
    '🌙|moon|mặt trăng,⭐|star|ngôi sao,🌫️|fog|sương mù,🌡️|thermometer|nhiệt kế,⚡|lightning|tia chớp,👒|hat|cái mũ,🕶️|sunglasses|kính râm,🧣|scarf|khăn quàng,🧤|gloves|găng tay,👢|boots|ủng',
    '🌸|blossom|hoa anh đào,🍁|maple leaf|lá phong,🎄|christmas tree|cây thông Noel,💧|water drop|giọt nước,🧊|ice|đá,🥶|cold|lạnh,🥵|hot|nóng,🏖️|beach|bãi biển,🔥|fire|lửa,🌞|sunny|trời nắng'] },
  { id: 'jobs', ico: '🧑‍⚕️', name: 'Nghề nghiệp', en: 'Jobs', sets: [
    '🧑‍✈️|pilot|phi công,🧑‍🏫|teacher|cô giáo,🧑‍⚕️|doctor|bác sĩ,🧑‍🍳|cook|đầu bếp,🧑‍🌾|farmer|nông dân,👮|police officer|chú công an,🧑‍🚒|firefighter|lính cứu hỏa,👷|builder|thợ xây,🧑‍🎨|artist|họa sĩ,🧑‍🔧|mechanic|thợ máy',
    '🧑‍🔬|scientist|nhà khoa học,🧑‍🚀|astronaut|phi hành gia,🧑‍🎤|singer|ca sĩ,🧑‍💼|office worker|nhân viên văn phòng,🧑‍💻|programmer|lập trình viên,🧑‍🎓|student|học sinh,🏋️|weightlifter|người cử tạ,🏊|swimmer|người bơi,🕵️|detective|thám tử,🧑‍🏭|factory worker|công nhân',
    '🤴|prince|hoàng tử,👸|princess|công chúa,🧙|wizard|phù thủy,🧚|fairy|bà tiên,🦸|superhero|siêu anh hùng,🤡|clown|chú hề,🤹|juggler|người tung hứng,💂|guard|lính gác,🧑‍⚖️|judge|thẩm phán,🎅|Santa|ông già Noel'] }
];
SCENES.forEach(s => {
  s.sets = s.sets.slice(0, SC_MAX_SETS).map(str => str.split(',').map((t, i) => { const [e, w, m] = t.split('|'); return { e, w, m, x: SC_POS[i][0], y: SC_POS[i][1] }; }));
  s.total = s.sets.reduce((a, l) => a + l.length, 0);
});
const scCap = w => w.charAt(0).toUpperCase() + w.slice(1);
const scById = id => SCENES.find(s => s.id === id);
const scKey = (id, m, k) => `SCENE|${id}|${m}|${k}`;
const scDone = (id, k) => scKey(id, 'learn', k) in me().stars && scKey(id, 'find', k) in me().stars;
const SC_CUR = {};
/* tranh nên mở trước: tranh đầu tiên chưa xong cả hai trò */
const scNext = sc => { const k = sc.sets.findIndex((_, i) => !scDone(sc.id, i)); return k < 0 ? 0 : k; };

function scHtml(sc, k, opt = {}) {
  const list = sc.sets[k];
  return `<div class="scn sc-${sc.id}">${list.map((o, i) => `<button class="sitem ${opt.done && opt.done.includes(i) ? 'seen' : ''} ${opt.ok === i ? 'good' : ''} ${opt.hint === i ? 'hint' : ''} ${opt.no === i ? 'shake' : ''}" style="left:${o.x}%;top:${o.y}%" data-on="pick" data-arg="${i}" aria-label="${esc(o.w)}" ${opt.lock ? 'disabled' : ''}>${o.e}</button>`).join('')}</div>`;
}
function scFit() { document.querySelectorAll('.scn').forEach(el => el.style.setProperty('--w', el.clientWidth + 'px')); }
window.addEventListener('resize', scFit);
/* nút "Tranh tiếp theo" trên màn thưởng, chỉ có khi còn tranh sau */
const scMore = (sc, k, fn) => k + 1 < sc.sets.length ? { label: `Tranh tiếp theo ${k + 2}/${sc.sets.length} ▶`, go: [fn, sc.id, k + 1] } : null;

function SceneHome() {
  show('Học qua tranh', `
    <p class="lead">Chọn một cảnh. Mỗi cảnh có nhiều tranh, mỗi tranh 10 đồ vật. Chạm để nghe, rồi chơi trò tìm đồ vật.</p>
    <div class="grid wide">${SCENES.map(s => {
      const d = s.sets.filter((_, k) => scDone(s.id, k)).length;
      return `<button class="tile bodytile" data-on="open" data-arg="${s.id}"><span class="ico">${s.ico}</span><b>${s.name}</b><small>${s.en} · ${s.total} đồ vật · ${s.sets.length} tranh · ${d === s.sets.length ? '✅ đã xong' : `xong ${d}/${s.sets.length}`}</small></button>`;
    }).join('')}</div>`, {
    open: id => go(SceneMenu, id)
  });
}

function SceneMenu(id, k) {
  const sc = scById(id);
  if (k == null) k = SC_CUR[id] != null ? SC_CUR[id] : scNext(sc);
  SC_CUR[id] = k;
  show(sc.name, `
    <div class="scset">${sc.sets.map((_, i) => `<button class="scchip ${i === k ? 'on' : ''}" data-on="set" data-arg="${i}">${scDone(id, i) ? '✅' : '🖼️'} Tranh ${i + 1}</button>`).join('')}</div>
    <div class="scnprev">${scHtml(sc, k, { lock: true })}</div>
    <div class="grid wide">
      <button class="tile" data-on="go" data-arg="learn">${starStr(best(scKey(id, 'learn', k)))}<span class="ico">👆</span><b>Chạm và nghe</b><small>Chạm vào 10 đồ vật trong tranh để nghe tên</small></button>
      <button class="tile" data-on="go" data-arg="find">${starStr(best(scKey(id, 'find', k)))}<span class="ico">🔎</span><b>Tìm trong tranh</b><small>Máy nói “Find the cow!”, con chạm cho đúng</small></button>
    </div>`, { set: i => { SC_CUR[id] = +i; SceneMenu(id, +i); }, go: m => go(m === 'learn' ? SceneLearn : SceneGame, id, k) });
  scFit();
}

function SceneLearn(id, k, st) {
  const sc = scById(id), list = sc.sets[k]; st = st || { seen: [] };
  keep(SceneLearn, id, k, st);
  const n = list.length;
  show(`${sc.name} · Tranh ${k + 1}/${sc.sets.length}`, `
    <div class="stage">
      <div id="sw" class="sword"><b>Chạm vào một đồ vật</b><span>Con sẽ nghe tên bằng tiếng Anh</span></div>
      ${scHtml(sc, k, { done: st.seen })}
      <p class="cap" id="scnt">Con đã nghe ${st.seen.length}/${n} từ.</p>
      <button class="btn check" id="sdone" data-on="done" style="${st.seen.length === n ? '' : 'display:none'}">✔ Học xong</button>
    </div>`, {
    pick: (i, el) => {
      const o = list[+i];
      if (!st.seen.includes(+i)) st.seen.push(+i);
      speak(o.w, null, 0.8);
      $('#sw').innerHTML = `<b>${o.e} ${scCap(o.w)}</b><span>${esc(o.m)}</span>`;
      el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce', 'seen');
      $('#scnt').textContent = `Con đã nghe ${st.seen.length}/${n} từ.`;
      if (st.seen.length === n) $('#sdone').style.display = '';
    },
    done: () => { SC_CUR[id] = k; finish(scKey(id, 'learn', k), 3, [SceneLearn, id, k], false, scMore(sc, k, SceneLearn)); }
  });
  scFit();
}

function SceneGame(id, k, st) {
  const sc = scById(id), list = sc.sets[k];
  st = st || { order: shuffle(list.map((_, i) => i)), i: 0, miss: 0, wrong: 0 };
  keep(SceneGame, id, k, st);
  if (st.i >= st.order.length) { SC_CUR[id] = k; return finish(scKey(id, 'find', k), scoreBy(st.miss, st.order.length), [SceneGame, id, k], false, scMore(sc, k, SceneGame)); }
  const t = st.order[st.i], o = list[t];
  let locked = false;
  const ask = () => speak(`Find the ${o.w}!`, null, 0.85);
  const draw = mark => show(`${sc.name} · Tranh ${k + 1} · ${st.i + 1}/${st.order.length}`, `
    <div class="stage">
      <div class="prompt"><button class="btn big sun" data-on="say" aria-label="Nghe lại">🔊</button><span class="bask">Find the <b>${esc(o.w)}</b>!</span></div>
      ${scHtml(sc, k, { hint: st.wrong >= 2 ? t : -1, ...mark })}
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
        SceneGame(id, k, st);
      } else {
        st.miss++; st.wrong++; sfx('no'); draw({ no: i }); scFit();
        sayGame('gNoListen', null, `Find the ${o.w}!`);
      }
    }
  });
  draw({}); scFit();
  setTimeout(ask, 250);
}
