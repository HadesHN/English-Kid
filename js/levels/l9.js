/* L9 Bridge — lớp 6 (A2-) · Unit 3–12. Nội dung tự viết theo chủ đề lớp 6. */
TEEN.L9.push(...teenUnits(String.raw`
# My Friends
W tall|cao|🧍|My best friend is tall and thin.
W short|thấp|🧒|My little brother is short.
W curly|xoăn|🌀|She has long curly hair.
W straight|thẳng|📏|He has short straight hair.
W kind|tốt bụng|💗|Mai is kind. She always helps people.
W funny|vui tính|😂|Nam is funny. He tells great jokes.
W clever|thông minh|🧠|Linh is very clever at maths.
W shy|nhút nhát|🙈|He is shy, so he doesn't talk much.
W confident|tự tin|💪|She is confident when she speaks in class.
W hard-working|chăm chỉ|📚|Hard-working students do their homework every day.
W creative|sáng tạo|🎨|My friend is creative. She draws beautiful pictures.
W patient|kiên nhẫn|⏳|A good teacher is patient.
G Tả người & hiện tại tiếp diễn chỉ kế hoạch
GB Tả ngoại hình — be + tính từ / have + đặc điểm
GL She *is* tall. He *is* short.
GL She *has* long curly hair. He *has* big brown eyes.
GB Tả tính cách — be + tính từ tính cách
GL Nam *is* funny and kind.
GN Hỏi: What is she like? (tính cách) · What does she look like? (ngoại hình)
GB Kế hoạch sắp tới — am / is / are + V-ing + thời gian
GL I *am visiting* my grandparents this weekend.
GN Dấu hiệu: tonight, tomorrow, this weekend, next Sunday
GE What does your best friend look like?
GE She has long straight hair and big eyes.
GE We are going to the cinema on Saturday.
GE He is shy but very kind.
GD My sister ___ long curly hair.|has|is|have
GD What ___ he look like?|does|is|do
GD Lan ___ very clever and creative.|is|has|does
GD We ___ a picnic this Sunday.|are having|have|has
GD What is your friend ___?|like|look|looks
GD They ___ to the zoo tomorrow.|are going|go|goes
GD My brother ___ funny. Everyone laughs with him.|is|has|are
GD ___ you meeting Tom tonight?|Are|Do|Is
RT My best friend Hoa
R My best friend is Hoa. We are in the same class, and we sit next to each other. Hoa is tall and thin, and she has long straight black hair. She always wears a red hairband.
R Hoa is very kind and hard-working. When I don't understand a maths problem, she explains it to me patiently. She is also creative. She makes birthday cards for all our classmates. Sometimes she is a little shy with new people, but she is very funny with her friends.
R This weekend, we are going to the book fair together. Hoa's mother is driving us there on Saturday morning. Then we are having lunch at my house. I'm so happy to have a friend like Hoa!
RG thin=gầy; hairband=băng đô; explains=giải thích; problem=bài toán; patiently=một cách kiên nhẫn; cards=thiệp; fair=hội chợ; driving=đang lái xe
RQ What does Hoa look like?|Tall and thin with long straight hair|Short with curly hair|Tall with short hair
RQ How does Hoa help the writer?|She explains maths problems|She makes lunch|She draws pictures for her
RQ When is Hoa shy?|With new people|With her friends|In maths lessons
RQ What are they doing on Saturday morning?|Going to the book fair|Having a birthday party|Visiting Hoa's mother
LT Planning the weekend
L Ben: Hi Lucy! Are you free this Saturday?
L Lucy: Sorry, I'm visiting my grandmother on Saturday. What about Sunday?
L Ben: Sunday is fine. I'm meeting Kevin at the park in the afternoon. Do you want to come?
L Lucy: Kevin? Is he the new boy in class 6B?
L Ben: Yes. He's tall and he has curly hair. He's a bit shy, but he's really funny.
L Lucy: OK! What time are you meeting?
L Ben: At three o'clock, near the big fountain.
L Lucy: Great. See you on Sunday!
LQ Why can't Lucy meet on Saturday?|She is visiting her grandmother|She has a test|She is going to the park
LQ What does Kevin look like?|Tall with curly hair|Short with straight hair|Tall with straight hair
LQ Where are they meeting?|Near the big fountain|At Kevin's house|At school
WT Viết đoạn văn 50–70 từ tả người bạn thân của bạn: ngoại hình, tính cách và kế hoạch cuối tuần của hai bạn.
WP Bạn thân tên gì: My best friend is …
WP Ngoại hình: He/She is … He/She has …
WP Tính cách: kind, funny, clever, shy …
WP Kế hoạch: This weekend, we are …ing …
C Có câu tả ngoại hình với has~\b(has|have)\b
C Dùng ít nhất 2 tính từ tính cách~\b(kind|funny|clever|shy|confident|hard-working|creative|patient|friendly)\b~2
C Có câu hiện tại tiếp diễn chỉ kế hoạch~\b(am|is|are|'m|'re|'s)\s+[a-z]+ing\b
C Có từ chỉ thời gian tương lai~\b(this weekend|tomorrow|tonight|next|on (saturday|sunday))\b
WM 50
WX My best friend is Duc. He is short and he has short curly hair. He is very funny and clever. He always makes me laugh, and he is good at science. He is also patient when I make mistakes. This weekend, we are playing badminton in the park on Saturday afternoon. Then we are watching a film at his house.
S My best friend is tall and thin.
S She has long straight hair.
S He is funny and very kind.
S We are going to the book fair this weekend.
S What does your best friend look like?

# My House
W living room|phòng khách|🛋️|We watch TV in the living room.
W kitchen|nhà bếp|🍳|My mother is cooking in the kitchen.
W bedroom|phòng ngủ|🛏️|My bedroom is small but tidy.
W bathroom|phòng tắm|🛁|The bathroom is next to my bedroom.
W wardrobe|tủ quần áo|🚪|My clothes are in the wardrobe.
W cupboard|tủ chạn, tủ bếp|🗄️|The cups are in the cupboard.
W fridge|tủ lạnh|🧊|There is some milk in the fridge.
W sofa|ghế sô-pha|🛋️|The cat is sleeping on the sofa.
W shelf|cái kệ|📚|There are many books on the shelf.
W apartment|căn hộ|🏢|We live in an apartment on the fifth floor.
W town house|nhà phố|🏠|My uncle lives in a town house.
W tidy|gọn gàng|✨|Please keep your room tidy.
G There is / There are & giới từ chỉ vị trí
GB There is — dùng với danh từ số ít hoặc không đếm được
GL *There is* a sofa in the living room.
GL *There is* some milk in the fridge.
GB There are — dùng với danh từ số nhiều
GL *There are* two bedrooms in my apartment.
GN Phủ định: There isn't / There aren't · Hỏi: Is there…? Are there…?
GB Giới từ chỉ vị trí
GL in (trong), on (trên), under (dưới), next to (bên cạnh), behind (phía sau), in front of (phía trước), between (ở giữa)
GE There is a big window in my bedroom.
GE Are there any chairs in the kitchen?
GE The lamp is next to the bed.
GE My cat is sleeping under the table.
GD ___ a computer in my bedroom.|There is|There are|It is
GD ___ three chairs in the kitchen.|There are|There is|They are
GD ___ there a TV in your bedroom?|Is|Are|Do
GD The books are ___ the shelf.|on|at|between
GD The bathroom is ___ the kitchen and my bedroom.|between|next|under
GD There ___ any cups in the cupboard.|aren't|isn't|not
GD The cat is hiding ___ the sofa.|behind|between|at
GD There ___ some bread on the table.|is|are|be
RT A house in the countryside
R My grandparents live in a town house in the countryside. It is old, but it is big and beautiful. In front of the house, there is a small garden with flowers and a mango tree.
R Downstairs, there is a large living room, a kitchen and a bathroom. In the living room, there is an old wooden sofa and a TV. There are many family photos on the walls. The kitchen is behind the living room. There is a big fridge next to the cupboard.
R Upstairs, there are two bedrooms. My favourite place is the small bedroom near the stairs. There is a big window, so I can see the rice fields. When I visit my grandparents in summer, I sleep in this room.
RG countryside=nông thôn; garden=khu vườn; downstairs=tầng dưới; upstairs=tầng trên; wooden=bằng gỗ; walls=những bức tường; stairs=cầu thang; fields=cánh đồng
RQ What is in front of the house?|A small garden with a mango tree|A big fridge|A rice field
RQ Where is the kitchen?|Behind the living room|Upstairs|Next to the stairs
RQ How many bedrooms are there upstairs?|Two|One|Three
RQ Why does the writer like the small bedroom?|There is a big window to see the fields|It has a TV|It is next to the kitchen
LT Where are my keys?
L Mum: Tom, are you ready? We're late!
L Tom: Almost, Mum. But I can't find my keys.
L Mum: Are they on the shelf in the living room?
L Tom: No, they aren't. I looked there.
L Mum: What about the kitchen? Look on the table next to the fridge.
L Tom: Not there either. Oh wait, maybe they're in my bedroom.
L Mum: Look under your bed. You often drop things there.
L Tom: Yes! Here they are, under the bed. Thanks, Mum!
LQ What is Tom looking for?|His keys|His bag|His phone
LQ Where does Tom look first?|On the shelf in the living room|In the fridge|In the bathroom
LQ Where are the keys?|Under the bed|Next to the fridge|On the sofa
WT Viết đoạn văn 50–70 từ tả ngôi nhà của bạn và căn phòng bạn thích nhất.
WP Nhà bạn là loại gì: I live in a town house / an apartment …
WP Có những phòng nào: There is … There are …
WP Phòng bạn thích nhất có gì, đồ đạc ở đâu (on, under, next to …)
C Có câu There is~\bthere (is|'s)\b
C Có câu There are~\bthere are\b
C Dùng ít nhất 2 giới từ chỉ vị trí~\b(in front of|next to|behind|between|under|on|in)\b~2
C Có câu kết nói cảm nghĩ~\bI (really )?(like|love|think|enjoy)\b
WM 50
WX I live in an apartment in Ha Noi. There is a living room, a kitchen and a bathroom. There are two bedrooms. My favourite room is my bedroom. There is a big bed next to the window, and there is a desk in front of the bed. My books are on the shelf above the desk. I love my bedroom because it is tidy and quiet.
S There are two bedrooms in my apartment.
S The sofa is in the living room.
S There is some milk in the fridge.
S My books are on the shelf.
S I love my bedroom because it is tidy.

# Natural Wonders
W mountain|núi|⛰️|Fansipan is the highest mountain in Viet Nam.
W waterfall|thác nước|🌊|The waterfall is very beautiful in summer.
W cave|hang động|🕳️|Son Doong is a very big cave.
W island|hòn đảo|🏝️|Phu Quoc is a large island.
W desert|sa mạc|🏜️|It is very hot in the desert.
W forest|rừng|🌳|Many animals live in the forest.
W river|dòng sông|🏞️|The Mekong is a long river.
W valley|thung lũng|🏔️|There is a small village in the valley.
W backpack|ba lô|🎒|Put some water in your backpack.
W sun cream|kem chống nắng|🧴|You must wear sun cream on the beach.
W torch|đèn pin|🔦|Take a torch when you go into the cave.
W wonder|kỳ quan|✨|Ha Long Bay is a natural wonder.
G Must / Mustn't & danh từ đếm được, không đếm được
GB must + động từ nguyên mẫu — việc bắt buộc, rất cần làm
GL You *must* take a map.
GB mustn't + động từ nguyên mẫu — việc bị cấm
GL You *mustn't* swim in the river. It's dangerous.
GB Danh từ đếm được và không đếm được
GL Đếm được: a cave, two islands → hỏi *How many…?*
GL Không đếm được: water, sun cream → hỏi *How much…?*, dùng *some / any*
GE You must bring warm clothes to the mountain.
GE We mustn't leave rubbish in the forest.
GE How much water do we need?
GE There are many islands in Ha Long Bay.
GD You ___ take enough water. It's very hot.|must|mustn't|can't
GD You ___ throw rubbish in the cave.|mustn't|must|should to
GD How ___ islands are there in Ha Long Bay?|many|much|any
GD How ___ sun cream do you have?|much|many|some
GD We ___ follow the tour guide.|must|mustn't|musts
GD Is there ___ food in the backpack?|any|many|a
GD Visitors ___ touch the animals. They can bite.|mustn't|must|don't must
GD There ___ a lot of water in the river.|is|are|be
RT Phong Nha – Ke Bang National Park
R Phong Nha – Ke Bang National Park is in Quang Binh Province. It is famous for its beautiful caves, rivers and forests. In 2003, UNESCO named it a World Heritage Site.
R The park has hundreds of caves. Son Doong is one of the biggest caves in the world. It is so big that there is a jungle and even clouds inside it! Visitors can also go by boat along the Son River to Phong Nha Cave.
R If you visit the park, there are some rules. You must stay with your guide in the caves. You mustn't write on the cave walls or take any rocks home. You must also take your rubbish with you. These rules help to protect this natural wonder for the future.
RG national park=vườn quốc gia; province=tỉnh; famous=nổi tiếng; heritage=di sản; jungle=rừng rậm; clouds=mây; inside=bên trong; rules=quy định; guide=hướng dẫn viên; rocks=đá; protect=bảo vệ; future=tương lai
RQ Where is the national park?|In Quang Binh Province|In Ha Long Bay|In Lao Cai
RQ What is special about Son Doong Cave?|It has a jungle and clouds inside|It is the oldest cave|It is under the sea
RQ How can visitors get to Phong Nha Cave?|By boat along the river|By train|On foot through the jungle
RQ Which is a rule in the caves?|Visitors mustn't take rocks home|Visitors must write their names|Visitors must go alone
LT Packing for a trip
L Dad: We're going to Sa Pa tomorrow. Is your backpack ready?
L An: Almost. I have my jacket, a torch and a map.
L Dad: Good. It's cold in the mountains, so you must take a warm hat too.
L An: OK. How much water should I take?
L Dad: Two bottles. And you must bring some snacks. We're walking for five hours.
L An: Five hours! Can I take my new camera?
L Dad: Yes, but you mustn't drop it in the waterfall!
L An: Don't worry, Dad. I'll be careful.
LQ Where are they going?|Sa Pa|Phong Nha|Ha Long Bay
LQ Why must An take a warm hat?|It is cold in the mountains|It is sunny|It is raining
LQ How long are they walking?|Five hours|Two hours|Fifty minutes
WT Viết đoạn văn 50–70 từ giới thiệu một kỳ quan thiên nhiên ở Việt Nam và những quy định khi đến thăm.
WP Tên và vị trí: … is in …
WP Nơi đó có gì đặc biệt: caves, islands, mountains …
WP Quy định: You must … You mustn't …
C Có câu với must~\bmust\b(?!n)
C Có câu với mustn't~\bmustn'?t\b|\bmust not\b
C Dùng ít nhất 2 từ thiên nhiên của bài~\b(mountain|waterfall|cave|island|desert|forest|river|valley|wonder|bay|beach)s?\b~2
WM 50
WX Ha Long Bay is in Quang Ninh Province. It is a famous natural wonder with almost two thousand islands. Some islands have beautiful caves inside. Visitors can go by boat and swim on small beaches. When you visit Ha Long Bay, you must listen to your guide. You mustn't throw rubbish into the water because it is bad for the fish.
S You must take a map and some water.
S You mustn't throw rubbish in the forest.
S Ha Long Bay is a natural wonder.
S There are many caves in the national park.
S How much water do we need?

# Tet Holiday
W celebrate|ăn mừng|🎉|We celebrate Tet with our family.
W lucky money|tiền lì xì|🧧|Children get lucky money at Tet.
W firework|pháo hoa|🎆|We watch fireworks on New Year's Eve.
W peach blossom|hoa đào|🌸|People in the north buy peach blossoms.
W apricot blossom|hoa mai|🌼|People in the south like apricot blossoms.
W sticky rice|gạo nếp|🍚|We make banh chung with sticky rice.
W decorate|trang trí|🏮|We decorate our house before Tet.
W wish|lời chúc, ước|🙏|I wish you a happy new year.
W relative|họ hàng|👨‍👩‍👧|We visit our relatives on the first day of Tet.
W pagoda|chùa|🛕|Many people go to the pagoda at Tet.
W clean|dọn dẹp|🧹|We clean the house carefully before Tet.
W shopping|mua sắm|🛍️|My mother goes shopping for Tet food.
G Should / Shouldn't & will
GB should + động từ — nên làm (lời khuyên)
GL You *should* visit your grandparents at Tet.
GB shouldn't + động từ — không nên làm
GL You *shouldn't* break things at Tet.
GB will + động từ — sẽ làm (dự định, lời hứa, dự đoán)
GL I *will* help my mother clean the house.
GL I *won't* (will not) argue with my brother.
GE You should wear new clothes on the first day.
GE We shouldn't say bad things at Tet.
GE I will give lucky money to my little cousin.
GE Will you watch the fireworks this year?
GD You ___ say nice things to people at Tet.|should|shouldn't|will not to
GD Children ___ fight at Tet. It is bad luck.|shouldn't|should|will
GD I ___ visit my grandparents tomorrow.|will|am will|shoulds
GD ___ you help me make banh chung?|Will|Should to|Do will
GD People ___ clean their houses before Tet.|should|shouldn't|will to
GD I promise I ___ be late for the party.|won't|willn't|don't will
GD We ___ watch the fireworks at midnight.|will|shall to|are will
GD You ___ eat too many sweets.|shouldn't|should|will
RT Tet in my family
R Tet is the most important holiday in Viet Nam. In my family, we start to prepare two weeks before Tet. We clean and decorate the house, and my father buys a peach blossom tree for the living room.
R The day before Tet, my grandmother and I make banh chung. We need sticky rice, green beans, pork and banana leaves. We cook the cakes for ten hours, so my brother and I stay up late with Dad and tell stories by the fire.
R On the first day of Tet, we wear new clothes and visit our relatives. We wish them health and happiness, and the children receive lucky money. My grandmother says we should say only good things at Tet. This year, I will save my lucky money to buy books.
RG important=quan trọng; prepare=chuẩn bị; beans=đậu; pork=thịt lợn; leaves=lá; stay up=thức khuya; health=sức khỏe; happiness=hạnh phúc; receive=nhận; save=để dành
RQ When does the family start to prepare for Tet?|Two weeks before Tet|One day before Tet|On the first day
RQ What do they need to make banh chung?|Sticky rice, beans, pork and leaves|Rice, eggs and milk|Flour, sugar and fruit
RQ How long do they cook the cakes?|Ten hours|Two hours|One day
RQ What will the writer do with the lucky money?|Save it to buy books|Buy sweets|Give it to his brother
LT Tet plans
L Mi: Tet is coming! What will you do this year, Long?
L Long: I'll go to Hue with my family. My grandparents live there.
L Mi: That sounds great. Will you see the fireworks?
L Long: Yes, we'll watch them by the Perfume River. What about you?
L Mi: I'll stay in Ho Chi Minh City. I'll help my mum decorate the house with apricot blossoms.
L Long: Lovely! Don't forget, you shouldn't sweep the floor on the first day.
L Mi: Really? Why not?
L Long: People say you sweep away your good luck!
LQ Where will Long go for Tet?|Hue|Ho Chi Minh City|Ha Noi
LQ What flowers will Mi use to decorate?|Apricot blossoms|Peach blossoms|Roses
LQ What shouldn't people do on the first day?|Sweep the floor|Wear new clothes|Visit relatives
WT Viết đoạn văn 50–70 từ kể về Tết của gia đình bạn: bạn làm gì, nên và không nên làm gì, và năm nay bạn sẽ làm gì.
WP Trước Tết gia đình làm gì
WP Ngày mùng Một làm gì
WP Lời khuyên: We should … We shouldn't …
WP Dự định: This year, I will …
C Có câu với should~\bshould\b(?!n)
C Có câu với shouldn't~\bshouldn'?t\b|\bshould not\b
C Có câu với will / I'll~\b(will|'ll)\b
C Dùng ít nhất 2 từ về Tết của bài~\b(lucky money|firework|peach|apricot|sticky rice|decorate|relative|pagoda|banh chung|celebrate)~2
WM 50
WX Tet is my favourite holiday. Before Tet, my family cleans and decorates the house with a peach blossom tree. On the first day, we wear new clothes and visit our relatives. Children get lucky money. My parents say we should be polite and we shouldn't argue at Tet. This year, I will help my mother cook and I will watch the fireworks with my cousins.
S We clean and decorate our house before Tet.
S Children receive lucky money.
S You should visit your relatives.
S You shouldn't sweep the floor on the first day.
S This year, I will save my lucky money.

# Television
W channel|kênh|📺|My favourite channel is VTV3.
W programme|chương trình|🎬|What's your favourite TV programme?
W cartoon|phim hoạt hình|🐭|My little sister watches cartoons every morning.
W documentary|phim tài liệu|🐘|I watched a documentary about elephants.
W game show|trò chơi truyền hình|🎲|My parents love game shows.
W news|tin tức|📰|My grandfather watches the news at seven.
W weather forecast|dự báo thời tiết|🌦️|The weather forecast says it will rain.
W remote control|điều khiển từ xa|🎛️|Where is the remote control?
W viewer|người xem|👀|The programme has millions of viewers.
W educational|mang tính giáo dục|🎓|This programme is fun and educational.
W boring|nhàm chán|🥱|I think the news is boring.
W exciting|thú vị, hấp dẫn|🤩|The football match was very exciting.
G Từ để hỏi & liên từ and / but / so / because
GB Từ để hỏi Wh-
GL *What* (cái gì) · *When* (khi nào) · *Where* (ở đâu) · *Who* (ai)
GL *Why* (tại sao) · *How* (như thế nào) · *How often* (bao lâu một lần) · *What time* (mấy giờ)
GB Liên từ nối câu
GL *and*: thêm ý — I like cartoons *and* game shows.
GL *but*: ý trái ngược — It's funny, *but* it's too long.
GL *so*: kết quả — I was tired, *so* I went to bed.
GL *because*: lý do — I watch it *because* it's educational.
GE What time does the news start?
GE How often do you watch TV?
GE I like documentaries because they are educational.
GE The film was long, but it was exciting.
GD ___ is your favourite programme? – It's Doraemon.|What|Who|Where
GD ___ does the film start? – At eight o'clock.|What time|How often|Who
GD ___ do you watch cartoons? – Because they're funny.|Why|What|When
GD ___ do you watch TV? – Twice a week.|How often|How long|What time
GD I like game shows ___ I don't like the news.|but|so|because
GD It was raining, ___ we stayed home and watched TV.|so|but|because
GD I watch the weather forecast ___ I want to know about tomorrow.|because|so|but
GD ___ presents the show? – A famous singer.|Who|Where|How
RT Screen time
R How much TV do teenagers watch? A recent survey of 200 students at our school had some surprising results.
R Most students watch TV for about one hour a day, but many of them spend three or four hours on their phones. Their favourite programmes are game shows and comedies because they are funny and relaxing. Only a few students watch the news, but many of them watch documentaries about animals and science.
R Doctors say teenagers should not spend more than two hours a day in front of screens. Too much screen time is bad for your eyes, and you don't have time for sport or reading. So what can you do? Turn off the TV during meals, and choose educational programmes. You can also go outside and play with your friends!
RG survey=cuộc khảo sát; surprising=đáng ngạc nhiên; results=kết quả; comedies=phim hài; relaxing=thư giãn; screens=màn hình; meals=bữa ăn; choose=chọn
RQ How many students answered the survey?|200|20|2,000
RQ Why do students like game shows and comedies?|They are funny and relaxing|They are educational|They are short
RQ How much screen time do doctors recommend?|Not more than two hours a day|Four hours a day|One hour a week
RQ What is one piece of advice in the text?|Turn off the TV during meals|Watch only the news|Watch TV in bed
LT What's on TV?
L Sam: What's on TV tonight, Jen?
L Jen: There's a documentary about the ocean on channel 4 at seven.
L Sam: Hmm, I'd prefer something exciting. What about the football match?
L Jen: It starts at eight thirty, but it's on channel 1.
L Sam: Great, we can watch both! The documentary first, then the match.
L Jen: OK, but I have homework, so I can only watch the documentary.
L Sam: No problem. Where's the remote control?
L Jen: It's under the sofa cushion, as usual!
LQ What is the documentary about?|The ocean|Football|Animals in the forest
LQ What time does the football match start?|At eight thirty|At seven|At nine
LQ Where is the remote control?|Under the sofa cushion|On the table|In Jen's bag
WT Viết đoạn văn 50–70 từ về chương trình TV bạn thích: tên, kênh, khi nào chiếu, vì sao bạn thích.
WP Tên chương trình và kênh
WP Chiếu khi nào, bạn xem bao lâu một lần
WP Vì sao bạn thích (because …), có điểm gì chưa hay (but …)
C Có câu với because~\bbecause\b
C Có câu với but~\bbut\b
C Có câu với and hoặc so~\b(and|so)\b
C Dùng ít nhất 2 từ về TV của bài~\b(channel|programme|cartoon|documentary|game show|news|weather forecast|viewer|educational|exciting|boring)s?\b~2
WM 50
WX My favourite TV programme is a documentary called Animal World. It is on VTV2 every Sunday morning. I watch it with my father because it is very educational. I learn a lot about animals and nature, and the pictures are beautiful. Sometimes it is a little long, but it is never boring. I think everyone should watch it.
S What's your favourite TV programme?
S I like documentaries because they are educational.
S The film was long, but it was exciting.
S How often do you watch TV?
S The news starts at seven o'clock.

# Sports and Games
W badminton|cầu lông|🏸|We play badminton after school.
W swimming|bơi lội|🏊|Swimming is good for your health.
W marathon|cuộc chạy marathon|🏃|My uncle ran a marathon last year.
W karate|võ karate|🥋|She does karate twice a week.
W chess|cờ vua|♟️|My grandfather taught me to play chess.
W match|trận đấu|🏟️|Our team won the match yesterday.
W score|ghi bàn; tỉ số|⚽|He scored two goals.
W competition|cuộc thi|🏆|I took part in a swimming competition.
W racket|cái vợt|🎾|I need a new racket.
W equipment|dụng cụ|🎒|Sports equipment can be expensive.
W fit|khỏe mạnh, cân đối|💪|Doing sport keeps you fit.
W champion|nhà vô địch|🥇|She became the school champion.
G Quá khứ đơn
GB Động từ có quy tắc — thêm -ed
GL play → *played*, watch → *watched*, stop → *stopped*, study → *studied*
GB Động từ bất quy tắc — phải học thuộc
GL go → *went*, win → *won*, do → *did*, swim → *swam*, run → *ran*, have → *had*
GB Phủ định và câu hỏi — dùng did
GL I *didn't* win. · *Did* you play chess yesterday?
GN Dấu hiệu: yesterday, last week, last year, two days ago, in 2020
GE We played football last Saturday.
GE She won a gold medal two years ago.
GE Did you watch the match last night?
GE I didn't go swimming yesterday.
GD Our team ___ the match last week.|won|win|wins
GD I ___ badminton with my dad yesterday.|played|play|plaied
GD ___ you go swimming last weekend?|Did|Do|Were
GD She ___ watch the final. She was ill.|didn't|doesn't|wasn't
GD They ___ in the sea two days ago.|swam|swimmed|swim
GD He ___ a marathon in 2023.|ran|runned|run
GD We ___ fun at the sports festival.|had|haved|have
GD What ___ you do yesterday afternoon?|did|do|were
RT The school sports day
R Last Friday, our school had its annual sports day. All the students wore their sports uniforms and came to the stadium at seven o'clock in the morning.
R There were many events, such as running, long jump, badminton and tug of war. I took part in the 100-metre race. I didn't win, but I finished third and got a bronze medal. My best friend Tuan played in the badminton final. The match was very exciting. He lost the first game, but then he won the next two games and became the school champion!
R At the end of the day, our class won the tug of war. Everyone cheered and sang songs. It was a tiring but wonderful day.
RG annual=hằng năm; stadium=sân vận động; events=nội dung thi; long jump=nhảy xa; tug of war=kéo co; race=cuộc đua; bronze=đồng; medal=huy chương; final=trận chung kết; cheered=reo hò; tiring=mệt
RQ When was the sports day?|Last Friday|Last Monday|Yesterday
RQ What did the writer win?|A bronze medal|A gold medal|Nothing
RQ What happened in the badminton final?|Tuan lost the first game but won the match|Tuan won every game easily|Tuan lost the match
RQ Which event did the writer's class win?|Tug of war|Running|Long jump
LT How was your weekend?
L Kate: Hi Mark! How was your weekend?
L Mark: Great! I went to the city sports centre with my brother.
L Kate: What did you do there?
L Mark: We played table tennis in the morning and swam in the afternoon.
L Kate: Did you win at table tennis?
L Mark: No, I didn't. My brother is much better than me. What about you?
L Kate: I had a chess competition on Sunday. I came second!
L Mark: Wow, well done!
LQ Where did Mark go?|The city sports centre|The park|The beach
LQ What did Mark do in the afternoon?|He swam|He played chess|He played football
LQ What happened in Kate's chess competition?|She came second|She won|She didn't play
WT Viết đoạn văn 50–70 từ kể về một trận đấu hoặc cuộc thi thể thao bạn đã tham gia hoặc đã xem.
WP Khi nào, ở đâu: Last … / … ago
WP Bạn đã làm gì, chuyện gì đã xảy ra (quá khứ đơn)
WP Kết quả và cảm nghĩ của bạn
C Có từ chỉ thời gian quá khứ~\b(yesterday|last|ago|in 20\d\d)\b
C Dùng ít nhất 3 động từ quá khứ bất quy tắc~\b(went|won|did|swam|ran|had|was|were|got|took|came|saw|lost|felt|made|became)\b~3
C Có ít nhất 1 động từ quá khứ có quy tắc (-ed)~\b[a-z]{2,}ed\b
WM 50
WX Last summer, I took part in a swimming competition in my city. There were twenty students from different schools. I was very nervous before the race. When the race started, I swam as fast as I could. I finished second and got a silver medal. My parents watched and cheered for me. I was tired but very happy.
S We played football last Saturday.
S I didn't win, but I finished third.
S Did you watch the match last night?
S She became the school champion.
S Doing sport keeps you fit.

# Cities of the World
W capital|thủ đô|🏛️|Ha Noi is the capital of Viet Nam.
W famous|nổi tiếng|⭐|Paris is famous for the Eiffel Tower.
W landmark|địa danh nổi bật|🗼|Big Ben is a famous landmark in London.
W population|dân số|👥|Tokyo has a very large population.
W skyscraper|nhà chọc trời|🏙️|There are many skyscrapers in New York.
W palace|cung điện|🏰|We visited an old palace in Bangkok.
W tower|tòa tháp|🗼|The tower is 300 metres tall.
W delicious|ngon|😋|The street food in Bangkok is delicious.
W busy|nhộn nhịp|🚦|New York is a busy city.
W ancient|cổ xưa|🏺|Rome is an ancient city.
W postcard|bưu thiếp|💌|I sent a postcard to my grandmother.
W journey|chuyến đi|🧳|The journey took twelve hours.
G So sánh nhất của tính từ
GB Tính từ ngắn — the + tính từ + -est
GL tall → *the tallest*, big → *the biggest*, busy → *the busiest*
GB Tính từ dài — the most + tính từ
GL famous → *the most famous*, beautiful → *the most beautiful*
GB Bất quy tắc
GL good → *the best*, bad → *the worst*, far → *the farthest*
GN So sánh nhất thường đi với: in the world, in Asia, of all
GE Tokyo is one of the biggest cities in the world.
GE The Burj Khalifa is the tallest building in the world.
GE Ha Long Bay is the most beautiful place I know.
GE Summer is the best time to visit.
GD The Burj Khalifa is ___ building in the world.|the tallest|the taller|the most tall
GD This is ___ restaurant in town.|the best|the goodest|the better
GD Paris is one of ___ cities in Europe.|the most famous|the famousest|more famous
GD Ho Chi Minh City is ___ city in Viet Nam.|the biggest|the bigest|the most big
GD Yesterday was ___ day of my holiday.|the worst|the baddest|the most bad
GD Singapore is ___ city I have ever visited.|the cleanest|the most clean|the cleaner
GD The Nile is ___ river in Africa.|the longest|the most long|the longer
GD This is ___ museum in the city.|the most interesting|the interestingest|most interesting
RT A postcard from Sydney
R Dear Grandma,
R Greetings from Sydney! We arrived here three days ago after a long journey. Sydney is the biggest city in Australia, but it isn't the capital. The capital is Canberra.
R Yesterday we visited the Sydney Opera House. It is the most famous landmark in the city, and it looks like big white sails. Then we walked across the Harbour Bridge. The view from the bridge was the best part of the day!
R The weather here is sunny and warm, and the people are very friendly. Tomorrow we are going to Bondi Beach. I will send you more photos.
R Love, Mai
RG greetings=lời chào; arrived=đã đến; sails=cánh buồm; harbour=bến cảng; across=băng qua; view=quang cảnh; part=phần
RQ Is Sydney the capital of Australia?|No, Canberra is the capital|Yes, it is|No, Melbourne is the capital
RQ What does the Opera House look like?|Big white sails|A tall tower|An old palace
RQ What was the best part of yesterday?|The view from the bridge|The beach|The food
RQ Where is Mai going tomorrow?|Bondi Beach|Canberra|The Opera House
LT A quiz about cities
L Teacher: OK class, quiz time! Which is the biggest city in Japan?
L Hung: Tokyo! It has the largest population in the world.
L Teacher: Correct. Next question: which city is famous for the Eiffel Tower?
L Anna: That's easy. Paris!
L Teacher: Well done. Now, a harder one. Which is the oldest city in Viet Nam?
L Hung: Is it Hue?
L Teacher: No, but it was the capital for a long time. Many people say it's Ha Noi. It's more than a thousand years old.
L Anna: Wow, that's ancient!
LQ Which city has the largest population?|Tokyo|Paris|Ha Noi
LQ What is Paris famous for?|The Eiffel Tower|Big Ben|The Opera House
LQ How old is Ha Noi?|More than a thousand years|About one hundred years|Five hundred years
WT Viết bưu thiếp 50–70 từ gửi người thân từ một thành phố bạn đang đến thăm (có thể tưởng tượng).
WP Lời chào: Dear …
WP Bạn đang ở đâu, thành phố đó thế nào
WP Hôm qua bạn đã đi đâu (quá khứ đơn)
WP Dùng so sánh nhất: the biggest / the most famous …
WP Lời kết: Love, … / See you soon
C Có lời chào mở đầu~^\s*(hi|hello|dear)\b
C Dùng ít nhất 1 câu so sánh nhất~\bthe (most \w+|best|worst|\w+est)\b
C Có câu quá khứ đơn~\b(visited|went|saw|ate|was|were|walked|took|bought)\b
C Có lời kết~(love|see you|best wishes|bye)
WM 50
WX Dear Dad, Greetings from Bangkok! It is the biggest city in Thailand, and it is very busy. Yesterday we visited the Grand Palace. It is the most beautiful building I have ever seen. In the evening, we went to a night market and ate delicious street food. The weather is very hot, so I drink a lot of water. See you soon! Love, Nam
S Tokyo is one of the biggest cities in the world.
S Paris is famous for the Eiffel Tower.
S The view from the bridge was the best part.
S Ha Noi is the capital of Viet Nam.
S Greetings from Sydney!

# Homes of the Future
W robot|người máy|🤖|A robot will clean our house.
W smart|thông minh (thiết bị)|📱|We have a smart TV in the living room.
W solar energy|năng lượng mặt trời|☀️|Future homes will use solar energy.
W wireless|không dây|📶|We use a wireless keyboard.
W appliance|đồ gia dụng|🔌|A fridge is a kitchen appliance.
W dishwasher|máy rửa bát|🍽️|The dishwasher washes the dishes for us.
W washing machine|máy giặt|🧺|Put your clothes in the washing machine.
W space|không gian, vũ trụ|🚀|Maybe people will live in space.
W underwater|dưới nước|🌊|Some people dream of an underwater house.
W comfortable|thoải mái|🛋️|My future home will be comfortable.
W control|điều khiển|🎛️|I can control the lights with my phone.
W environment|môi trường|🌍|Solar energy is good for the environment.
G Will & might cho tương lai
GB will + động từ — chắc chắn sẽ xảy ra (theo bạn nghĩ)
GL Robots *will* do the housework.
GL Phủ định: *won't* · Hỏi: *Will* we live in space?
GB might + động từ — có thể sẽ xảy ra (không chắc)
GL We *might* live under the sea.
GL Phủ định: *might not*
GN I think … will … · Maybe … will … · I'm not sure, but … might …
GE In the future, my house will have solar panels.
GE A robot might cook our meals.
GE We won't need keys. The door will know our faces.
GE Will people live on Mars?
GD In 2050, robots ___ all the housework.|will do|will doing|do will
GD I'm not sure, but we ___ live on the Moon.|might|will to|mights
GD My future house ___ have a swimming pool.|will|wills|is will
GD We ___ need keys in the future.|won't|willn't|don't will
GD ___ people travel to Mars in 2040?|Will|Might to|Do
GD It ___ rain tomorrow. Take an umbrella.|might|might to|mights
GD A smart fridge ___ tell us what food to buy.|will|will to|is will
GD Maybe we ___ not use cars in the future.|might|will to|won't
RT My dream house
R In the future, I will live in a house by the sea. It will be big and comfortable, with large windows so I can see the beach from every room. The house will use solar energy, so it will be good for the environment.
R My house will be a smart home. I will control everything with my voice. When I say "Lights on", the lights will turn on. A robot will cook my meals and clean the floor. There will also be a dishwasher and a washing machine that work by themselves.
R I might have an underwater room too. From there, I will watch the fish swimming around me. I think it will be the most amazing house in the world!
RG dream=mơ ước; by the sea=cạnh biển; voice=giọng nói; turn on=bật; by themselves=tự động; amazing=tuyệt vời
RQ Where will the writer's house be?|By the sea|In the mountains|In the city centre
RQ Why will the house be good for the environment?|It will use solar energy|It will have big windows|It will be underwater
RQ How will the writer control things?|With his voice|With a remote control|With a robot
RQ Which room might the writer have?|An underwater room|A cinema room|A room in space
LT Talking about the future
L Hoa: Do you think robots will do all our housework in the future?
L Peter: Yes, I do. They'll cook, clean and wash the clothes.
L Hoa: Then what will we do all day?
L Peter: We'll have more free time. We might travel more.
L Hoa: Will we travel to space for holidays?
L Peter: Maybe. But it will be very expensive at first.
L Hoa: I'd like a house on the Moon!
L Peter: I'm not sure about that. There's no air there!
LQ What does Peter think robots will do?|Cook, clean and wash clothes|Teach at school|Drive buses
LQ What will people have more of?|Free time|Money|Homework
LQ What does Hoa want?|A house on the Moon|A robot dog|A house by the sea
WT Viết đoạn văn 50–70 từ tả ngôi nhà tương lai của bạn.
WP Nhà ở đâu, trông thế nào
WP Có thiết bị gì thông minh: robot, smart TV …
WP Dùng will cho điều chắc chắn, might cho điều có thể
C Có ít nhất 2 câu với will~\b(will|'ll)\b~2
C Có câu với might~\bmight\b
C Dùng ít nhất 2 từ của bài~\b(robot|smart|solar|wireless|appliance|dishwasher|washing machine|space|underwater|comfortable|control|environment)s?\b~2
WM 50
WX My future home will be in the countryside, near a big lake. It will be a smart home with solar panels on the roof, so it will be good for the environment. A robot will clean the house and wash the dishes. I will control the lights and the TV with my phone. I might have a small garden on the roof too. It will be very comfortable.
S Robots will do the housework.
S We might live under the sea.
S My house will use solar energy.
S I will control the lights with my voice.
S Will people travel to space for holidays?

# Our Greener World
W reduce|giảm bớt|⬇️|We should reduce the amount of plastic we use.
W reuse|tái sử dụng|🔁|You can reuse glass bottles.
W recycle|tái chế|♻️|We recycle paper and cans.
W rubbish|rác|🗑️|Don't throw rubbish on the street.
W plastic bag|túi ni-lông|🛍️|Bring your own bag instead of a plastic bag.
W pollution|sự ô nhiễm|🏭|Air pollution is a big problem in big cities.
W energy|năng lượng|⚡|Turn off the lights to save energy.
W charity|tổ chức từ thiện|🤝|We gave our old clothes to charity.
W swap|trao đổi|🔄|Our class had a book swap.
W bin|thùng rác|🗑️|Put the cans in the recycling bin.
W protect|bảo vệ|🛡️|We must protect the environment.
W green|xanh, thân thiện môi trường|🌱|Our school wants to be a green school.
G Câu điều kiện loại 1
GB If + hiện tại đơn, … will + động từ — điều có thể xảy ra trong tương lai
GL *If* we *recycle* paper, we *will save* trees.
GL *If* you *don't turn off* the lights, you *will waste* energy.
GN Mệnh đề if có thể đứng sau: We will save trees if we recycle paper. (không có dấu phẩy)
GE If we use less plastic, the sea will be cleaner.
GE If you reuse your bottle, you will save money.
GE The air will be cleaner if we ride bikes.
GE If it doesn't rain, we will plant trees tomorrow.
GD If we ___ paper, we will save trees.|recycle|will recycle|recycled
GD If you throw rubbish in the river, the fish ___.|will die|die|dies
GD If we ___ bikes, the air will be cleaner.|ride|will ride|rides
GD The world ___ greener if everyone plants a tree.|will be|is|be
GD If you ___ off the lights, you will save energy.|turn|will turn|turns
GD If it ___ tomorrow, we won't go to the park.|rains|will rain|rain
GD We ___ have clean water if we don't protect rivers.|won't|don't|aren't
GD If people ___ plastic bags, there will be less rubbish.|don't use|won't use|not use
RT Our green school project
R This year, our school started a project called "Go Green". The aim is simple: if every student does a little, our school will become a cleaner and greener place.
R First, we put recycling bins in every classroom: blue bins for paper and yellow bins for plastic and cans. Every Friday, the "green team" collects the recycling and takes it to a recycling centre. Last month, we collected 300 kilograms of paper!
R Second, students now bring their own water bottles to school instead of buying plastic ones. The canteen also stopped using plastic straws. Finally, we had a book and clothes swap. Students brought things they didn't need and took home something new. The money from the swap went to a local charity.
R Our teacher says that if we continue like this, we will win the "Green School" prize next year.
RG project=dự án; aim=mục tiêu; collects=thu gom; centre=trung tâm; kilograms=ki-lô-gam; instead of=thay vì; canteen=căng tin; straws=ống hút; local=địa phương; continue=tiếp tục; prize=giải thưởng
RQ What are the yellow bins for?|Plastic and cans|Paper|Food
RQ How much paper did they collect last month?|300 kilograms|30 kilograms|3,000 kilograms
RQ What did the canteen stop using?|Plastic straws|Paper cups|Glass bottles
RQ Where did the money from the swap go?|To a local charity|To the canteen|To the green team
LT At the supermarket
L Mum: Did you bring the shopping bags, Minh?
L Minh: Oh no, I forgot them. Let's buy some plastic bags.
L Mum: If we buy plastic bags every time, we'll make more rubbish.
L Minh: You're right. Can we carry things in our hands?
L Mum: There aren't many things. Let's try. And let's buy the big bottle of water, not six small ones.
L Minh: Why?
L Mum: Because if we buy one big bottle, we'll use less plastic.
L Minh: Good idea! Next time, I'll put the bags in the car.
LQ What did Minh forget?|The shopping bags|The money|The water
LQ Why doesn't Mum want plastic bags?|They make more rubbish|They are expensive|They are too small
LQ What will Minh do next time?|Put the bags in the car|Buy more plastic bags|Stay at home
WT Viết đoạn văn 50–70 từ nêu những việc bạn và gia đình có thể làm để bảo vệ môi trường.
WP Bạn đã làm gì: We recycle … We reuse …
WP Dùng câu điều kiện loại 1: If we …, we will …
WP Câu kết: lời kêu gọi mọi người
C Có ít nhất 2 câu điều kiện loại 1 (If … will)~\bif\b[^.!?]*\b(will|won't|'ll)\b~2
C Dùng ít nhất 2 từ của bài~\b(reduce|reuse|recycle|rubbish|plastic|pollution|energy|charity|swap|bin|protect|green)\w*~2
C Có câu kể việc gia đình đang làm (We / My family …)~\b(we|my family|my mother|my father)\b
WM 50
WX My family does many things to protect the environment. We recycle paper and plastic, and we reuse glass jars. My mother always takes her own bag to the market. If we use fewer plastic bags, there will be less rubbish in the sea. We also turn off the lights when we leave a room. If everyone does this, we will save a lot of energy.
S If we recycle paper, we will save trees.
S Bring your own bag instead of a plastic bag.
S We must protect the environment.
S If everyone plants a tree, the world will be greener.
S Turn off the lights to save energy.

# Robots
W humanoid|robot hình người|🦾|A humanoid robot looks like a person.
W lift|nâng, nhấc|🏋️|Robots can lift heavy things.
W guard|canh gác|💂|A robot can guard the house at night.
W recognise|nhận ra|👁️|The robot can recognise my face.
W understand|hiểu|💡|Some robots can understand what we say.
W feeling|cảm xúc|❤️|Robots can't feel sad or happy.
W home robot|robot gia đình|🏠|A home robot can water the plants.
W teaching robot|robot dạy học|👩‍🏫|A teaching robot helps students learn English.
W doctor robot|robot bác sĩ|🩺|Doctor robots can help sick people.
W space robot|robot không gian|🚀|Space robots build space stations.
W skill|kỹ năng|🛠️|Robots will have many new skills.
W dangerous|nguy hiểm|⚠️|Robots can do dangerous jobs.
G Can / could & will be able to (khả năng)
GB can + động từ — làm được ở hiện tại
GL Robots *can* lift heavy boxes. · They *can't* feel sad.
GB could + động từ — làm được trong quá khứ
GL Old robots *could* only move slowly. · Twenty years ago, robots *couldn't* talk.
GB will be able to + động từ — sẽ làm được trong tương lai
GL In the future, robots *will be able to* think like humans.
GE My robot can play chess, but it can't cook.
GE When I was five, I could swim.
GE Robots will be able to do the housework.
GE Can robots understand our feelings?
GD Modern robots ___ talk with people.|can|could to|cans
GD Fifty years ago, robots ___ talk.|couldn't|can't|won't be able
GD In 2050, robots ___ think like humans.|will be able to|can to|could
GD ___ your robot recognise your face?|Can|Is|Does can
GD When I was six, I ___ ride a bike.|could|can|will be able to
GD Robots ___ feel happy or sad.|can't|couldn't to|aren't
GD My grandfather ___ swim very fast when he was young.|could|can|will
GD Will robots ___ to teach in schools?|be able|can|able
RT Robots in our lives
R Thirty years ago, most robots worked in factories. They could only do simple jobs, like putting cars together. Today, robots can do much more.
R In some hospitals, doctor robots can help surgeons with difficult operations. In Japan, there are robots that can look after old people. They remind them to take medicine and can even talk with them. At home, robot vacuum cleaners clean the floor while people are at work.
R But robots also have limits. They can't feel emotions, and they can't make decisions as well as humans in new situations. Scientists believe that in the future, robots will be able to do more jobs, but humans will still be important. After all, who will build and repair the robots?
RG factories=nhà máy; simple=đơn giản; hospitals=bệnh viện; surgeons=bác sĩ phẫu thuật; operations=ca phẫu thuật; look after=chăm sóc; remind=nhắc nhở; medicine=thuốc; vacuum cleaners=máy hút bụi; limits=giới hạn; emotions=cảm xúc; decisions=quyết định; situations=tình huống; repair=sửa chữa
RQ Where did most robots work thirty years ago?|In factories|In hospitals|In homes
RQ What can robots in Japan do for old people?|Remind them to take medicine|Cook for them|Drive them to hospital
RQ What can't robots do?|Feel emotions|Clean floors|Help doctors
RQ What do scientists believe?|Humans will still be important|Robots will do all jobs|Robots will disappear
LT At the robot show
L Guide: Welcome to the robot show! This is Robo, our newest home robot.
L Lily: Hello, Robo! What can you do?
L Robo: Hello! I can clean the house, water the plants and make coffee.
L Lily: Can you cook dinner?
L Robo: Not yet. But next year, I will be able to cook simple meals.
L Lily: Can you play football with me?
L Robo: Sorry, I can't run fast. But I can play chess very well!
L Guide: Robo can also recognise the faces of all your family members.
LQ What can Robo do now?|Clean the house and water the plants|Cook dinner|Play football
LQ When will Robo be able to cook?|Next year|Today|In ten years
LQ What game can Robo play well?|Chess|Football|Badminton
WT Viết đoạn văn 50–70 từ tả robot mà bạn muốn có: nó làm được gì bây giờ, không làm được gì, và sau này sẽ làm được gì.
WP Robot tên gì, trông như thế nào
WP Nó làm được gì: It can …
WP Nó chưa làm được gì: It can't …
WP Tương lai: It will be able to …
C Có câu với can~\bcan\b(?!'t)
C Có câu với can't / cannot~\b(can'?t|cannot)\b
C Có câu với will be able to~\bwill be able to\b
WM 50
WX I would like a home robot called Max. Max is small and white, with two big blue eyes. It can clean my room, wash the dishes and help me with my English homework. It can also recognise my voice. However, it can't cook and it can't play sports. In the future, I hope it will be able to cook delicious meals for my family.
S Robots can lift heavy things.
S They can't feel sad or happy.
S Robots will be able to think like humans.
S When I was five, I could swim.
S Can your robot recognise your face?
`));
