/* =====================================================================
   DỮ LIỆU HỌC TẬP — khớp với chương trình trong các thư mục 02–05
   ===================================================================== */

const LEVELS = [
  { id: 'L1', name: 'Little Seeds', vi: 'Mầm', age: 3, icon: '🌱', color: '#6cc070', kind: 'words' },
  { id: 'L2', name: 'Sprouts', vi: 'Chồi', age: 4, icon: '🌿', color: '#2bb3a3', kind: 'words' },
  { id: 'L3', name: 'Blossoms', vi: 'Lá', age: 5, icon: '🌸', color: '#f2709c', kind: 'words' },
  { id: 'L4', name: 'Phonics Explorers 1', vi: 'Lớp 1', age: 6, icon: '🔍', color: '#ff9f43', kind: 'phonics' },
  { id: 'L5', name: 'Phonics Explorers 2', vi: 'Lớp 2', age: 7, icon: '🚀', color: '#7b6cf6', kind: 'phonics' },
  { id: 'L6', name: 'Movers 1', vi: 'Lớp 3', age: 8, icon: '🧭', color: '#3a86ff', kind: 'vocab' },
  { id: 'L7', name: 'Movers 2', vi: 'Lớp 4', age: 9, icon: '🗺️', color: '#e85d75', kind: 'vocab' },
  { id: 'L8', name: 'Flyers', vi: 'Lớp 5', age: 10, icon: '✈️', color: '#0f9b8e', kind: 'vocab' },
  { id: 'L9', name: 'Bridge', vi: 'Lớp 6', age: 11, icon: '🌉', color: '#2d4a6b', kind: 'teen' },
  { id: 'L10', name: 'Key', vi: 'Lớp 7', age: 12, icon: '🔑', color: '#3b5b7a', kind: 'teen' },
  { id: 'L11', name: 'Preliminary 1', vi: 'Lớp 8', age: 13, icon: '📘', color: '#35606b', kind: 'teen' },
  { id: 'L12', name: 'Preliminary 2', vi: 'Lớp 9', age: 14, icon: '🎯', color: '#4a4f7a', kind: 'teen' },
  { id: 'L13', name: 'Upper 1', vi: 'Lớp 10', age: 15, icon: '🧠', color: '#2f5d50', kind: 'teen' },
  { id: 'L14', name: 'Upper 2', vi: 'Lớp 11', age: 16, icon: '🌐', color: '#5a4a6b', kind: 'teen' },
  { id: 'L15', name: 'Graduation', vi: 'Lớp 12', age: 17, icon: '🎓', color: '#6b3f3f', kind: 'teen' }
];

/* ---- L1–L3: "từ|hình" · hình = emoji; "|#màu|c" ô màu; "|số|n" số; "|tên|s" hình khối ---- */
const VOCAB = {
  L1: [
    ['Hello, Friends!', 'hello|👋,goodbye|🚶,boy|👦,girl|👧,friend|🧑‍🤝‍🧑,teacher|🧑‍🏫,happy|😀,sad|😢'],
    ['Colours', 'red|#e53935|c,blue|#1e88e5|c,yellow|#fdd835|c,green|#43a047|c,pink|#f48fb1|c,orange|#fb8c00|c,black|#212121|c,white|#ffffff|c'],
    ['Numbers & Shapes', 'one|1|n,two|2|n,three|3|n,four|4|n,five|5|n,circle|circle|s,square|square|s,triangle|triangle|s,star|⭐'],
    ['My Body', 'head|🧑,eyes|👀,ears|👂,nose|👃,mouth|👄,hands|🙌,feet|👣,shoulders|🤷,knees|🦵,toes|🦶'],
    ['Animals', 'cat|🐱,dog|🐶,duck|🦆,cow|🐮,pig|🐷,fish|🐟,bird|🐦,lion|🦁'],
    ['Food I Like', 'apple|🍎,banana|🍌,orange|🍊,milk|🥛,water|💧,rice|🍚,cake|🍰,egg|🥚'],
    ['My Family', 'mummy|👩,daddy|👨,baby|👶,brother|👦,sister|👧,grandma|👵,grandpa|👴,family|👨‍👩‍👧‍👦'],
    ['Toys & Play', 'ball|⚽,doll|🪆,car|🚗,teddy|🧸,kite|🪁,train|🚂,boat|⛵,bike|🚲'],
    ['Home Sweet Home', 'bed|🛏️,door|🚪,window|🪟,chair|🪑,lamp|💡,TV|📺,clock|🕐,key|🔑'],
    ['Sun, Moon & Rain', 'sun|☀️,moon|🌙,rain|🌧️,cloud|☁️,tree|🌳,flower|🌸,rainbow|🌈,snow|❄️']
  ],
  L2: [
    ['Me and My Friends', 'name|📛,friend|🧑‍🤝‍🧑,boy|👦,girl|👧,play|🤹,share|🤝,help|🙋,three|3|n,four|4|n,five|5|n'],
    ['Body & Feelings', 'arm|💪,leg|🦵,hair|💇,face|🙂,fingers|🖐️,happy|😀,sad|😢,angry|😠,tired|😴,hungry|😋,scared|😨'],
    ['My Family', 'mother|👩,father|👨,brother|👦,sister|👧,grandmother|👵,grandfather|👴,baby|👶,uncle|🧔,aunt|👱‍♀️'],
    ['Toys & Numbers', 'ball|⚽,doll|🪆,car|🚗,robot|🤖,kite|🪁,teddy bear|🧸,train|🚂,plane|✈️,puzzle|🧩,blocks|🧱,six|6|n,seven|7|n,eight|8|n,nine|9|n,ten|10|n'],
    ['Food & Drinks', 'bread|🍞,rice|🍚,noodles|🍜,chicken|🍗,fish|🐟,egg|🥚,carrot|🥕,ice cream|🍦,cake|🍰,milk|🥛,juice|🧃,water|💧'],
    ['Farm Animals', 'cow|🐄,horse|🐴,sheep|🐑,goat|🐐,chicken|🐔,duck|🦆,pig|🐖,dog|🐕,cat|🐈,farmer|🧑‍🌾'],
    ['Clothes & Weather', 'sunny|☀️,rainy|🌧️,windy|🌬️,cloudy|☁️,hot|🥵,cold|🥶,hat|👒,T-shirt|👕,shorts|🩳,trousers|👖,dress|👗,jacket|🧥,shoes|👟,socks|🧦,umbrella|☂️'],
    ['Transport & Town', 'car|🚗,bus|🚌,bike|🚲,motorbike|🛵,train|🚆,plane|✈️,boat|🚤,taxi|🚕,park|🏞️,shop|🏪,school|🏫,house|🏠'],
    ['In My House', 'bedroom|🛏️,kitchen|🍳,bathroom|🛁,garden|🌻,door|🚪,window|🪟,sofa|🛋️,lamp|💡,clock|🕐,key|🔑'],
    ['Bugs & Garden', 'bee|🐝,butterfly|🦋,ant|🐜,ladybird|🐞,spider|🕷️,worm|🐛,flower|🌷,tree|🌳,leaf|🍃,sun|☀️']
  ],
  L3: [
    ['All About Me', 'birthday|🎂,draw|🖍️,sing|🎤,dance|💃,swim|🏊,run|🏃,jump|🤸,climb|🧗,ride a bike|🚴'],
    ['Five Senses & Health', 'see|👀,hear|👂,smell|👃,taste|👅,touch|✋,hot|🔥,cold|🧊,sweet|🍬,sour|🍋,loud|📢,quiet|🤫,wash hands|🧼,brush teeth|🪥,sleep|😴'],
    ['Family & Jobs', 'doctor|🧑‍⚕️,nurse|👩‍⚕️,teacher|🧑‍🏫,farmer|🧑‍🌾,cook|🧑‍🍳,driver|🚌,police officer|👮,firefighter|🧑‍🚒,singer|🧑‍🎤,pilot|🧑‍✈️'],
    ['School & Numbers 11–20', 'pen|🖊️,pencil|✏️,crayon|🖍️,book|📕,bag|🎒,ruler|📏,chair|🪑,eleven|11|n,twelve|12|n,thirteen|13|n,fourteen|14|n,fifteen|15|n,sixteen|16|n,seventeen|17|n,eighteen|18|n,nineteen|19|n,twenty|20|n'],
    ['Food & Shopping', 'apple|🍎,banana|🍌,mango|🥭,watermelon|🍉,grapes|🍇,tomato|🍅,potato|🥔,carrot|🥕,sweets|🍬,bread|🍞,sausage|🌭,shop|🏪,money|💰'],
    ['Wild Animals & the Sea', 'lion|🦁,tiger|🐯,elephant|🐘,monkey|🐒,giraffe|🦒,zebra|🦓,crocodile|🐊,snake|🐍,bear|🐻,fish|🐠,shark|🦈,whale|🐳,octopus|🐙,crab|🦀'],
    ['Weather & Seasons', 'spring|🌸,summer|🌞,autumn|🍂,winter|⛄,stormy|⛈️,snowy|🌨️,coat|🧥,boots|👢,scarf|🧣,gloves|🧤,sunglasses|🕶️,swimsuit|🩱'],
    ['My Town & Transport', 'hospital|🏥,supermarket|🛒,zoo|🐾,park|🏞️,school|🏫,library|📚,police station|🚓,cinema|🎬,bus|🚌,motorbike|🛵,train|🚆,plane|✈️,on foot|🚶,left|⬅️,right|➡️'],
    ['My Day', 'wake up|⏰,get dressed|👔,eat breakfast|🥞,go to school|🎒,play|⚽,do homework|📝,have dinner|🍲,take a bath|🛁,go to bed|🛌'],
    ['Good Manners', 'please|🙏,thank you|🙇,sorry|😔,excuse me|🙋,kind|💖,wait|⏳,line up|🚸,good job|👍,listen|🎧']
  ]
};

/* ---- Chant chủ đề L1–L3 (tự sáng tác, xem 05_HOC_LIEU/02_BAI_HAT_VA_CHANT.md) ---- */
const CHANTS = {
  L1: [
    ["Hello, hello, I'm Bin!", "Hello, hello, I'm Mai!", 'Happy face, sad face,', 'Hello, friends, bye-bye!'],
    ['Red, red, red — touch something red!', 'Blue, blue, blue — touch something blue!', 'Yellow, yellow, yellow — touch something yellow!', 'Green, green, green — touch something green!'],
    ['One, two, three, jump with me!', 'Four, five — high five!', 'Circle, square, a star up there!'],
    ['Touch your nose, touch your toes,', 'Clap your hands — here we go!', 'Eyes and ears and mouth and nose,', 'Teddy says: touch your toes!'],
    ['Cat says meow, dog says woof,', 'Duck says quack on the roof!', 'Cow says moo, pig says oink,', 'Fish says blub-blub — what do you think?'],
    ['Apple, apple, yummy, yum!', 'Banana, banana, in my tum!', 'Milk and rice and cake — nice!', 'I like apples! Yum, yum, yum!'],
    ['Mummy, daddy, baby too,', 'Brother, sister, I love you!', 'Grandma, grandpa, big and small,', 'I love my family, one and all!'],
    ['Roll the ball, roll the ball,', 'Fly the kite up high and tall!', 'Choo-choo train and beep-beep car,', "Let's play toys — here we are!"],
    ['Open the door, close the door,', 'Look out the window — what do you see?', 'Sit on the chair, sleep in bed,', 'Switch off the lamp — time for bed!'],
    ['Sun is up, moon is down,', 'Rain, rain, falls on the town,', 'Cloud is white, tree is tall,', 'A rainbow, rainbow — I see it all!']
  ],
  L2: [
    ["What's your name? What's your name?", "My name's Lan, my name's Lan!", 'How old are you? How old are you?', "I'm four! I'm four! Look — one, two, three, four!"],
    ['How are you? How are you?', "I'm angry — stamp, stamp, stamp!", 'How are you? How are you?', "I'm tired — yawn, and nap!"],
    ["Who's this? Who's this?", "This is my mum, she's tall, tall, tall!", "Who's this? Who's this?", 'This is my baby, small, small, small!'],
    ['One robot, two robots, three robots — beep!', 'Four, five, six — they jump and leap!', 'Seven, eight, nine, ten robots — stop!', 'How many robots? Ten on top!'],
    ['Do you like chicken? Yes! Yes! Yes!', 'Do you like carrots? No! No! No!', 'I like ice cream, I like cake,', "I don't like fish for goodness' sake!"],
    ['Down on the farm, what do you see?', 'A big brown horse looking at me!', 'Down on the farm, what do you see?', 'A small white duck — quack, one, two, three!'],
    ["It's sunny, it's sunny — put on your hat!", "It's rainy, it's rainy — umbrella, like that!", "It's cold, it's cold — put on your coat!", "It's windy — hold on, hold on, don't float!"],
    ['Red light — stop! Green light — go!', 'The bus goes fast, the bike goes slow.', "Where's the car? Under the chair!", "Where's the plane? Up in the air!"],
    ['Where is Mummy? In the kitchen!', 'Where is Daddy? In the garden!', 'Where is baby? In the bedroom!', 'Where is me? In the bathroom — splash, splash!'],
    ['Buzz, buzz, buzz — a little bee!', 'Flap, flap, flap — a butterfly!', 'Creep, creep, creep — a tiny ant,', 'Wave bye-bye to the ladybird too!']
  ],
  L3: [
    ['I can jump, I can run,', 'I can swim in the sun!', 'Can you dance? Yes, I can!', "Can you fly? No, I can't —", "I'm not a bird, I'm a kid!"],
    ['I see with my eyes, I hear with my ears,', 'I smell with my nose — flowers here!', 'I taste with my tongue, sweet or sour?', 'I touch with my hands — soft as a flower!'],
    ["What does your mum do? She's a doctor, doctor!", "What does your dad do? He's a driver, driver!", 'What do you want to be?', 'A pilot flying high — look at me!'],
    ['Eleven, twelve — pencils on the shelf,', 'Thirteen, fourteen — I can count myself!', 'Fifteen, sixteen — crayons in a box,', 'Seventeen, eighteen, nineteen, twenty — tick-tock!'],
    ['Can I have three mangoes, please?', "Here you are! That's two coins, please!", "Thank you! Thank you! You're welcome, too!", 'Shopping, shopping, me and you!'],
    ["It's big, it's grey, it has a long nose —", 'An elephant! Everybody knows!', "It's long, it's green, it says hiss, hiss —", "A snake! A snake! Don't miss this!"],
    ['Spring, summer, autumn, winter —', 'Four seasons in a year!', 'In summer I wear shorts and a hat,', 'In winter I wear a coat — like that!'],
    ['How do you go to school?', 'By bus, by bike, by motorbike — cool!', 'Turn left, turn right, go straight ahead,', 'Here is my school — red, red, red!'],
    ['Wake up, wake up — get out of bed!', 'Wash your face and brush your teeth,', 'Eat your breakfast, go to school,', 'Play, play, play — then bed, goodnight!'],
    ['Please and thank you — magic words!', 'Sorry, excuse me — nice and kind,', 'Wait in line, listen too,', 'Good job, good job — well done, you!']
  ]
};

/* ---- Thẻ âm: "chữ|emoji|từ khóa" ---- */
const PHON = {
  L3: 's|🐍|snake,a|🍎|apple,t|🐯|tiger,i|🐛|insect,p|🐷|pig,n|👃|nose,c|🐱|cat,k|🪁|kite,e|🥚|egg,h|🎩|hat,r|🐀|rat,m|🐵|monkey,d|🐶|dog,g|👧|girl,o|🐙|octopus,u|☂️|umbrella,l|🦁|lion,f|🐟|fish,b|🍌|banana,j|🧃|juice,z|🦓|zebra,w|🐳|whale,v|🚐|van,y|💛|yellow,x|📦|box,q|👑|queen',
  L4: 'ck|🦆|duck,ff|📴|off,ll|🔔|bell,ss|😘|kiss,zz|🐝|buzz,qu|👑|queen,ch|🐥|chick,sh|🚢|ship,th|👍|thumb,ng|💍|ring,nk|🏦|bank,wh|🐳|whale,ee|🌳|tree,oo|🌙|moon,oo|📖|book,ar|🚗|car,or|🍴|fork',
  L5: 'a_e|🎂|cake,i_e|🚲|bike,o_e|🏠|home,u_e|🧊|cube,ai|🌧️|rain,ay|🎮|play,ea|🌊|sea,oa|⛵|boat,ow|❄️|snow,igh|🌃|night,ie|🥧|pie,y|🪰|fly,ue|🔵|blue,ew|🆕|new,er|🐯|tiger,ir|🐦|bird,ur|🟣|purple,ow|🐄|cow,ou|🐭|mouse,oi|🪙|coin,oy|🪀|toy,aw|🎨|draw,air|🪑|chair,ear|👂|ear,ph|📱|phone,kn|🦵|knee,wr|✍️|write,tch|⌚|watch,dge|🌉|bridge'
};

/* ---- Chant âm chữ cái L3: [âm, câu chant] ---- */
const LCHANT = {
  s: ['/s/', 'The snake slides. Sss, sss.'], a: ['/æ/', 'A, a, a. Bite the apple!'], t: ['/t/', 'Tap, tap, tap on the table.'],
  i: ['/ɪ/', 'A tiny insect. I, i, i!'], p: ['/p/', 'Pop the balloon. P, p, p!'], n: ['/n/', 'Nod, nod. Nnn, nnn.'],
  c: ['/k/', 'Kick the can. K, k, k!'], k: ['/k/', 'Kick the can. K, k, k!'], e: ['/e/', 'An egg on my bed? Eh? Eh?'],
  h: ['/h/', 'Hop, hop, hop!'], r: ['/r/', 'Row the boat. Rrr, rrr.'], m: ['/m/', 'The monkey munches. Mmm!'],
  d: ['/d/', 'Dig, dig, dig!'], g: ['/g/', 'Giggle, giggle!'], o: ['/ɒ/', 'Octopus on the rock!'],
  u: ['/ʌ/', 'Uh-oh! Under the bed!'], l: ['/l/', 'La, la, la. The lion sings.'], f: ['/f/', 'Fan, fan, fan. Fff, fff.'],
  b: ['/b/', 'Big bubbles!'], j: ['/dʒ/', 'Jump, jump, jump!'], z: ['/z/', 'Zip up your coat. Zzz!'],
  w: ['/w/', 'Wave to the whale!'], v: ['/v/', 'Violin, violin. Vvv, vvv.'], y: ['/j/', 'Yes, yes, yes!'],
  x: ['/ks/', 'A fox in a box!'], q: ['/kw/', 'Quiet, please, says the queen.']
};

/* ---- Bộ từ ghép âm L4–L5: [level, tuần, tên bộ, từ] · "." tách âm · "^" phần của e thần kỳ ---- */
const WORDS = [
  ['L4', 2, 's a t p i n', 's.a.t,t.a.p,p.i.n,n.a.p,t.i.p,p.a.n'],
  ['L4', 3, 'm d g o c k', 'd.o.g,m.o.p,c.a.t,k.i.d,d.i.g,c.o.d'],
  ['L4', 4, 'ck e u r', 'd.u.ck,r.e.d,r.u.n,s.o.ck,b.e.d,s.u.n'],
  ['L4', 5, 'h b f l', 'h.a.t,b.u.s,f.a.n,l.e.g,b.i.g,f.u.n'],
  ['L4', 6, 'ff ll ss', 'o.ff,p.u.ff,b.e.ll,d.o.ll,k.i.ss,m.e.ss'],
  ['L4', 7, 'j v w x', 'j.a.m,v.a.n,w.e.b,b.o.x,s.i.x,w.e.t'],
  ['L4', 8, 'y z zz qu', 'y.e.s,z.i.p,b.u.zz,qu.i.z,qu.i.ck'],
  ['L4', 9, 'Ôn CVC', 'c.a.t,c.o.t,c.u.t,p.i.n,p.e.n,p.a.n'],
  ['L4', 10, 'ch', 'ch.i.p,ch.o.p,m.u.ch,r.i.ch,ch.i.n'],
  ['L4', 11, 'sh', 'sh.i.p,sh.o.p,f.i.sh,d.i.sh,sh.e.ll'],
  ['L4', 12, 'th', 'th.i.n,m.o.th,b.a.th,th.i.s,th.a.t,th.e.m'],
  ['L4', 13, 'ng nk', 'r.i.ng,s.i.ng,l.o.ng,p.i.nk,b.a.nk,th.i.nk'],
  ['L4', 14, '-st -nd -mp', 'n.e.s.t,h.a.n.d,j.u.m.p,l.a.m.p,b.e.s.t'],
  ['L4', 15, '-nt -lt -lk -ft', 't.e.n.t,b.e.l.t,m.i.l.k,g.i.f.t,s.o.f.t'],
  ['L4', 16, '-sk -sp -nch', 'd.e.s.k,g.a.s.p,l.u.n.ch,b.e.n.ch'],
  ['L4', 19, 'bl cl', 'b.l.a.ck,b.l.o.ck,c.l.a.p,c.l.o.ck'],
  ['L4', 20, 'fl gl pl sl', 'f.l.a.g,g.l.a.ss,p.l.u.m,s.l.u.g'],
  ['L4', 21, 'wh', 'wh.e.n,wh.i.ch,wh.i.p,wh.i.s.k'],
  ['L4', 23, 'br cr dr', 'b.r.u.sh,c.r.a.b,d.r.u.m,d.r.e.ss'],
  ['L4', 24, 'fr gr pr tr', 'f.r.o.g,g.r.a.ss,p.r.a.m,t.r.u.ck,t.r.i.p'],
  ['L4', 25, 'sk sm sn sp st sw', 's.k.i.p,s.m.e.ll,s.n.a.ck,s.p.o.t,s.t.o.p,s.w.i.m'],
  ['L4', 26, 'scr spl str', 's.c.r.u.b,s.p.l.a.sh,s.t.r.a.p,s.t.r.i.ng'],
  ['L4', 27, '-s / -es', 'c.a.t.s,d.o.g.s,b.o.x.e.s,d.i.sh.e.s'],
  ['L4', 28, '-ing', 'j.u.m.p.i.ng,s.i.ng.i.ng,f.i.sh.i.ng,h.e.l.p.i.ng'],
  ['L4', 31, 'ee', 's.ee,t.r.ee,g.r.ee.n,sh.ee.p,f.ee.t'],
  ['L4', 32, 'oo', 'm.oo.n,f.oo.d,z.oo,b.oo.k,l.oo.k,c.oo.k'],
  ['L4', 33, 'ar', 'c.ar,p.ar.k,s.t.ar,f.ar.m,sh.ar.k'],
  ['L4', 34, 'or', 'f.or.k,s.or.t,sh.or.t,s.p.or.t,c.or.n'],
  ['L5', 2, 'a_e', 'c.^a.k.^e,n.^a.m.^e,g.^a.m.^e,p.l.^a.n.^e'],
  ['L5', 3, 'i_e', 'b.^i.k.^e,k.^i.t.^e,f.^i.v.^e,t.^i.m.^e'],
  ['L5', 4, 'o_e u_e e_e', 'h.^o.m.^e,n.^o.s.^e,b.^o.n.^e,c.^u.t.^e,th.^e.s.^e'],
  ['L5', 6, 'ai', 'r.ai.n,t.r.ai.n,p.ai.n.t,s.n.ai.l'],
  ['L5', 7, 'ay', 'p.l.ay,d.ay,s.ay,s.t.ay'],
  ['L5', 8, 'ea', 's.ea,ea.t,r.ea.d,t.ea.m'],
  ['L5', 10, 'oa', 'b.oa.t,c.oa.t,r.oa.d,g.oa.t'],
  ['L5', 11, 'ow (snow)', 's.n.ow,sh.ow,y.e.ll.ow,w.i.n.d.ow'],
  ['L5', 12, 'igh ie', 'n.igh.t,l.igh.t,r.igh.t,p.ie,t.ie'],
  ['L5', 14, 'ue ew', 'b.l.ue,g.l.ue,n.ew,g.r.ew'],
  ['L5', 15, 'er ir ur', 's.i.s.t.er,b.ir.d,g.ir.l,c.ur.l,t.ur.n'],
  ['L5', 16, 'ow ou (cow)', 'c.ow,b.r.ow.n,m.ou.th,l.ou.d,ou.t'],
  ['L5', 19, 'oi oy', 'c.oi.n,p.oi.n.t,b.oy,t.oy'],
  ['L5', 20, 'aw', 'd.r.aw,s.t.r.aw,j.aw,c.l.aw'],
  ['L5', 21, 'air ear', 'h.air,ch.air,ear,h.ear,y.ear']
];

/* ---- Từ thường gặp ---- */
const HFW = {
  L4: 'I,a,the,is,it,in,and,to,go,no,my,like,see,can,you,he,she,we,me,be,was,are,they,all,said,have,of,this,that,with,for,here,there,where,what,when,who,come,some,one,do,so,little,look,out,her,your,our,were,into',
  L5: 'people,oh,their,Mr,Mrs,looked,called,asked,could,would,should,because,any,many,again,water,after,every,everybody,friend,school,pretty,very,only,both,laugh,whose,which,how,why,about,other,mother,brother,father,love,give,live,great,eye,half,money,door,floor,old,cold,find,kind,behind,climb'
};

/* ---- L6–L8: "từ|nghĩa|emoji(tùy chọn)" ---- */
const VOCAB2 = {
  L6: [
    ['Friends & Me', 'tall|cao|🦒,curly|xoăn (tóc),straight|thẳng (tóc),glasses|kính mắt|👓,kind|tốt bụng|💗,funny|vui tính|😂,quiet|trầm lặng|🤫,brave|dũng cảm|🦸'],
    ['Healthy Me', 'headache|đau đầu|🤕,toothache|đau răng|🦷,stomach-ache|đau bụng,cold|cảm lạnh|🤧,cough|ho|😷,temperature|sốt / nhiệt độ|🤒,medicine|thuốc|💊,dentist|nha sĩ|🪥'],
    ['Wonderful Nature', 'mountain|núi|⛰️,river|sông|🏞️,lake|hồ,island|hòn đảo|🏝️,forest|rừng|🌲,waterfall|thác nước,field|cánh đồng|🌾,rainbow|cầu vồng|🌈'],
    ['Wild Animals', 'dolphin|cá heo|🐬,kangaroo|chuột túi|🦘,panda|gấu trúc|🐼,parrot|con vẹt|🦜,penguin|chim cánh cụt|🐧,bat|con dơi|🦇,whale|cá voi|🐋,snail|ốc sên|🐌'],
    ['Around Town', 'library|thư viện|📚,cinema|rạp chiếu phim|🎬,bank|ngân hàng|🏦,market|chợ|🧺,bus station|bến xe buýt|🚏,swimming pool|bể bơi|🏊,bridge|cây cầu|🌉,opposite|đối diện'],
    ['Last Weekend', 'yesterday|hôm qua|📅,weekend|cuối tuần|🗓️,visited|đã thăm|🏡,watched|đã xem|📺,played|đã chơi|⚽,cooked|đã nấu|🍳,picnic|buổi dã ngoại|🧺,grandparents|ông bà|👵'],
    ['Jobs', 'mechanic|thợ sửa máy|🧑‍🔧,vet|bác sĩ thú y|🐶,waiter|người phục vụ bàn|🍽️,firefighter|lính cứu hỏa|🧑‍🚒,pilot|phi công|🧑‍✈️,farmer|nông dân|🧑‍🌾,singer|ca sĩ|🧑‍🎤,police officer|cảnh sát|👮'],
    ["Let's Cook!", 'cheese|phô mai|🧀,soup|món súp|🍲,salad|rau trộn|🥗,pancake|bánh kếp|🥞,bowl|cái bát|🥣,spoon|cái thìa|🥄,bottle|cái chai|🧴,butter|bơ (động vật)|🧈']
  ],
  L7: [
    ['Holidays & Travel', 'holiday|kỳ nghỉ|🏖️,suitcase|va li|🧳,ticket|vé|🎫,hotel|khách sạn|🏨,airport|sân bay|🛫,map|bản đồ|🗺️,bought|đã mua|🛍️,flew|đã bay|✈️'],
    ['Sports & Free Time', 'badminton|cầu lông|🏸,volleyball|bóng chuyền|🏐,skating|trượt patin / băng|⛸️,sailing|đi thuyền buồm|⛵,climbing|leo núi|🧗,team|đội|👥,win|thắng|🏆,carefully|một cách cẩn thận'],
    ['Home & Chores', 'balcony|ban công,upstairs|ở tầng trên|⬆️,roof|mái nhà|🏠,blanket|cái chăn|🛏️,towel|khăn tắm,sweep|quét (nhà)|🧹,tidy|dọn gọn gàng,rubbish|rác|🗑️'],
    ['Stories & Legends', 'king|nhà vua|🤴,queen|hoàng hậu|👸,giant|người khổng lồ,dragon|con rồng|🐉,hero|người anh hùng|🦸,village|ngôi làng|🏘️,sword|thanh kiếm|🗡️,enemy|kẻ thù'],
    ['Science Around Us', 'seed|hạt giống|🌱,root|rễ cây,leaf|chiếc lá|🍃,grow|lớn lên / mọc,planet|hành tinh|🪐,ice|nước đá|🧊,steam|hơi nước|♨️,light|ánh sáng|💡'],
    ['Shopping & Money', 'price|giá tiền|🏷️,cheap|rẻ,expensive|đắt|💎,customer|khách hàng,scarf|khăn quàng|🧣,trainers|giày thể thao|👟,change|tiền thối lại|🪙,size|kích cỡ'],
    ['Technology', 'keyboard|bàn phím|⌨️,screen|màn hình|🖥️,email|thư điện tử|📧,password|mật khẩu|🔒,website|trang web|🌐,download|tải xuống|⬇️,message|tin nhắn|💬,online|trực tuyến'],
    ['Movers Mission', 'beautiful|đẹp|🌸,dangerous|nguy hiểm|⚠️,different|khác nhau,difficult|khó,favourite|yêu thích nhất|❤️,weather|thời tiết|🌦️,laugh|cười thành tiếng|😆,answer|câu trả lời|✅,question|câu hỏi|❓,because|bởi vì,quickly|một cách nhanh chóng|⚡,careful|cẩn thận']
  ],
  L8: [
    ['My Future', 'engineer|kỹ sư|👷,scientist|nhà khoa học|🧑‍🔬,designer|nhà thiết kế|🎨,journalist|nhà báo|📰,astronaut|phi hành gia|🧑‍🚀,robot|người máy|🤖,invent|phát minh (động từ),future|tương lai|🔮'],
    ['Our Planet', 'environment|môi trường|🌍,rubbish|rác,recycle|tái chế|♻️,plastic|nhựa,pollution|sự ô nhiễm|🏭,energy|năng lượng|⚡,protect|bảo vệ|🛡️,rainforest|rừng mưa nhiệt đới|🌳'],
    ['Space', 'rocket|tên lửa|🚀,telescope|kính thiên văn|🔭,gravity|trọng lực,alien|người ngoài hành tinh|👽,planet|hành tinh|🪐,float|trôi lơ lửng,explore|khám phá|🧭,spaceship|tàu vũ trụ|🛸'],
    ['Festivals', 'festival|lễ hội|🎎,lantern|đèn lồng|🏮,fireworks|pháo hoa|🎆,costume|trang phục hóa trang|🎭,mooncake|bánh trung thu|🥮,parade|cuộc diễu hành,tradition|truyền thống,celebrate|ăn mừng|🎉'],
    ['Adventure & Mysteries', 'treasure|kho báu|💎,compass|la bàn|🧭,clue|manh mối|🔍,detective|thám tử|🕵️,pirate|cướp biển|🏴‍☠️,cave|hang động,footprint|dấu chân|👣,torch|đèn pin|🔦'],
    ['Healthy Body, Happy Mind', 'exercise|tập thể dục|🏋️,diet|chế độ ăn uống|🥗,nervous|lo lắng,proud|tự hào,calm|bình tĩnh|😌,upset|buồn bực|😞,advice|lời khuyên|💡,habit|thói quen'],
    ['Inventions & Media', 'invention|phát minh (danh từ)|💡,wheel|bánh xe|🛞,printer|máy in|🖨️,telephone|điện thoại|☎️,useful|hữu ích,modern|hiện đại,newspaper|tờ báo|📰,advert|quảng cáo'],
    ['Flyers Mission', 'tomorrow|ngày mai|📆,competition|cuộc thi|🏅,information|thông tin|ℹ️,interesting|thú vị|🤩,important|quan trọng|❗,believe|tin / tin tưởng,borrow|mượn|🤲,exam|kỳ thi|📝,certificate|giấy chứng nhận|📜,secondary school|trường trung học cơ sở|🏫,successful|thành công|🏆,goal|mục tiêu|🎯']
  ]
};

const STICKERS = ['🐶', '🐱', '🦊', '🐼', '🐨', '🐯', '🦁', '🐸', '🐵', '🦄', '🐙', '🦋', '🐞', '🐢', '🐬', '🦖', '🚀', '🌈', '⭐', '🍉', '🍦', '🎈', '🎨', '⚽', '🏆', '👑', '💎', '🌻', '🍩', '🎁', '🐳', '🦒', '🦜', '🐝', '🍓', '🧁', '🎸', '🛸', '🏰', '🌋'];
const AVATARS = ['🐻', '🐰', '🦊', '🐼', '🐯', '🐸', '🦄', '🐵', '🐧', '🐱', '🐶', '🐨', '🦁', '🐮', '🐷', '🐭', '🐹', '🐥', '🦆', '🦉', '🦋', '🐢', '🐙', '🐬', '🐳', '🦒', '🐘', '🦓', '🐝', '🐞', '🦖', '🐲', '🐺', '🦔', '🐴', '🐑', '🦀', '🐠', '🐊', '🦜'];
