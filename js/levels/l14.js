/* L14 Upper 2 — lớp 11 (B1+/B2-). Nội dung tự viết theo chủ đề lớp 11. */
TEEN.L14 = teenUnits(String.raw`
# A Long and Healthy Life
W life expectancy|tuổi thọ trung bình|📈|Life expectancy in Viet Nam is about 74 years.
W longevity|sự trường thọ|👵|Diet and exercise are keys to longevity.
W balanced diet|chế độ ăn cân bằng|🥗|A balanced diet includes fruit, vegetables and protein.
W nutrient|chất dinh dưỡng|🥦|Vegetables are full of nutrients.
W immune system|hệ miễn dịch|🛡️|Sleep strengthens your immune system.
W chronic disease|bệnh mãn tính|🩺|Diabetes is a chronic disease.
W sedentary|ít vận động|🛋️|A sedentary lifestyle is bad for your heart.
W work out|tập luyện|🏋️|I work out three times a week.
W check-up|khám sức khỏe|🏥|Have a medical check-up every year.
W centenarian|người sống trăm tuổi|💯|Okinawa has many centenarians.
W processed food|thực phẩm chế biến sẵn|🌭|Eat less processed food.
W boost|tăng cường|⚡|Exercise boosts your mood.
G Quá khứ đơn & hiện tại hoàn thành (phân biệt)
GB Quá khứ đơn — thời điểm đã kết thúc (yesterday, in 2010, when I was a child, ago)
GL My grandfather *started* jogging *in 1990*.
GB Hiện tại hoàn thành — liên quan đến hiện tại; khoảng thời gian chưa kết thúc (today, this year, so far, recently)
GL He *has jogged* every morning *since then*. · Life expectancy *has risen* a lot *in recent decades*.
GB Câu hỏi How long … ? vs When … ?
GL *How long have* you *done* yoga? — For two years. · *When did* you *start*? — Two years ago.
GE I have eaten three portions of vegetables today.
GE She gave up sugar last year, and she has lost five kilos since then.
GE Scientists have discovered many benefits of walking.
GE When did you last have a check-up?
GD Life expectancy ___ significantly over the past fifty years.|has increased|increased|increases
GD My grandmother ___ smoking in 1995.|gave up|has given up|gives up
GD I ___ to the gym three times this week.|have been|went|go
GD When ___ you start doing yoga?|did|have|do
GD How long ___ you been a vegetarian?|have|did|are
GD She ___ ill since Monday.|has been|was|is
GD Doctors ___ the link between sugar and heart disease many years ago.|discovered|have discovered|discover
GD I ___ any junk food so far this month.|haven't eaten|didn't eat|don't eat
RT The secrets of the world's longest-living people
R Around the world, there are a few special regions where people regularly live past ninety and even reach one hundred. Researchers have called these places "Blue Zones". They include Okinawa in Japan, Sardinia in Italy and Nicoya in Costa Rica.
R Scientists have studied these communities for more than two decades, and they have noticed several common habits. First, people in Blue Zones eat mainly plant-based food: beans, vegetables, whole grains and nuts. They eat very little meat and almost no processed food. In Okinawa, older people traditionally stop eating when they feel 80% full.
R Second, they are naturally active. Rather than working out in gyms, they walk, garden and do housework every day. A sedentary lifestyle is rare. Third, they have strong social connections. Families often live close together, and friends meet regularly. Many centenarians also say they have a clear sense of purpose, a reason to get up in the morning.
R Interestingly, genes seem to play a smaller role than people once believed. Studies of twins have shown that only about 20 to 25% of longevity is determined by genes; the rest depends on lifestyle and environment.
R Unfortunately, things have changed in some Blue Zones in recent years. Young people in Okinawa have started eating more fast food, and their health has suffered. This shows that the secret of a long life is not where you live, but how you live.
RG regions=vùng; regularly=thường xuyên; plant-based=chủ yếu từ thực vật; whole grains=ngũ cốc nguyên hạt; nuts=các loại hạt; naturally=một cách tự nhiên; social connections=mối quan hệ xã hội; sense of purpose=mục đích sống; genes=gen; twins=cặp song sinh; determined=được quyết định; suffered=bị ảnh hưởng xấu
RQ What do people in Okinawa traditionally do?|Stop eating when they are 80% full|Eat a lot of meat|Work out in gyms
RQ How do people in Blue Zones stay active?|By walking, gardening and doing housework|By running marathons|By going to the gym daily
RQ How much of longevity is determined by genes?|About 20 to 25%|About 80%|About half
RQ What has happened in Okinawa recently?|Young people eat more fast food and their health has suffered|More people have become centenarians|People have stopped eating fish
LT Interview with a centenarian
L Reporter: Mrs Tam, you turned one hundred last month. Congratulations!
L Mrs Tam: Thank you. I never expected to live this long.
L Reporter: What's your secret?
L Mrs Tam: I've always eaten simple food: rice, vegetables, fish and a little meat. And I've never smoked.
L Reporter: Do you still exercise?
L Mrs Tam: Every morning. I started tai chi when I retired at sixty, and I've done it every day since then.
L Reporter: Anything else?
L Mrs Tam: Laugh a lot and don't worry about small things. Worry has never helped anyone.
LQ When did Mrs Tam turn one hundred?|Last month|Last year|Yesterday
LQ When did she start tai chi?|When she retired at sixty|When she was a child|Last year
LQ What is her advice?|Laugh a lot and don't worry|Eat a lot of meat|Sleep all day
WT Viết đoạn văn 140–170 từ về thói quen sống khỏe của bạn hoặc một người thân lớn tuổi.
WP Thói quen đó bắt đầu khi nào (quá khứ đơn)
WP Đã duy trì bao lâu, kết quả đến nay (hiện tại hoàn thành)
WP Bài học bạn rút ra
C Có câu quá khứ đơn với mốc thời gian~\b(in (19|20)\d\d|ago|last (year|month|week)|when (he|she|I|we) (was|were|retired))\b
C Có ít nhất 2 câu hiện tại hoàn thành~\b(has|have|'ve)\s+(never\s+|always\s+|also\s+)?(been|done|eaten|kept|lived|walked|stayed|lost|become|had|taught|helped|followed|gained|improved|changed)\b~2
C Dùng ít nhất 3 từ của bài~\b(life expectancy|longevity|balanced diet|nutrient|immune|chronic|sedentary|work out|check-up|centenarian|processed food|boost)\w*~3
WM 140
WX My grandfather is eighty-five years old, but he is healthier than many younger people. When he retired twenty-five years ago, his doctor told him that he had high blood pressure. He was worried, so he decided to change his lifestyle. He started walking for an hour every morning, and he has done it every day since then, even in winter. He also gave up processed food and began eating a balanced diet with lots of vegetables, tofu and fish. Since then, his health has improved dramatically, and he has never had a serious illness. He has a check-up every six months, and his doctor says his heart is very strong. My grandfather has also kept an active social life. He plays chess with his friends at the park and teaches me calligraphy. From him, I have learned that it is never too late to change. A sedentary lifestyle is dangerous, but small daily habits can boost our longevity.
S Life expectancy has risen a lot in recent decades.
S My grandfather started jogging in 1990.
S A sedentary lifestyle is bad for your heart.
S Sleep strengthens your immune system.
S Exercise boosts your mood.

# The Generation Gap
W generation gap|khoảng cách thế hệ|👨‍👦|There is a generation gap between me and my parents.
W conflict|mâu thuẫn|⚡|Conflicts often happen over screen time.
W conservative|bảo thủ|🧓|My grandparents are quite conservative.
W open-minded|cởi mở|🧠|My parents are open-minded about my career.
W curfew|giờ giới nghiêm (phải về nhà)|🌙|My curfew is ten o'clock.
W privacy|sự riêng tư|🔒|Teenagers need some privacy.
W mature|chín chắn|🧑|She is mature for her age.
W rebellious|nổi loạn|🤘|He was rebellious as a teenager.
W viewpoint|quan điểm|👀|We have different viewpoints.
W compromise|thỏa hiệp|🤝|We reached a compromise about my curfew.
W multigenerational|nhiều thế hệ|🏠|I live in a multigenerational family.
W screen time|thời gian dùng thiết bị|📱|We argue about screen time.
G Must / have to / should / mustn't / don't have to (mở rộng)
GB must — bắt buộc do người nói thấy cần · have to — bắt buộc do quy định bên ngoài
GL I *must* call Grandma tonight. · Students *have to* wear uniforms.
GB mustn't — cấm · don't have to — không cần
GL You *mustn't* lie to your parents. · You *don't have to* agree with them.
GB should / ought to — lời khuyên · had better — nên (kẻo có hậu quả)
GL You *ought to* listen to their advice. · You*'d better* be home by ten.
GN Quá khứ của must / have to: had to → I *had to* ask permission to go out.
GE My parents say I have to be home before ten on weekdays.
GE You mustn't share your passwords, even with friends.
GE Teenagers don't have to follow every family tradition.
GE You'd better apologise, or Mum will be angry.
GD In my family, we ___ eat dinner together. It's a rule.|have to|mustn't|don't have to
GD You ___ talk to your parents like that. It's rude.|mustn't|don't have to|have to
GD Tomorrow is Sunday, so I ___ get up early.|don't have to|mustn't|must
GD When my dad was young, he ___ ask permission to go out.|had to|must|has to
GD You ___ listen to your grandparents' advice.|ought to|ought|ought to be
GD It's late. You ___ go home now, or you'll miss the bus.|'d better|'d better to|better have
GD Parents ___ respect their children's privacy.|should|should to|shoulds
GD I ___ remember to call Grandma. It's her birthday.|must|mustn't|don't have to
RT Bridging the generation gap
R "When I was your age, I didn't have a phone. I had to walk five kilometres to school!" Many teenagers have heard sentences like this from their parents or grandparents. The generation gap, the difference in values and attitudes between young and old people, has always existed. However, rapid technological and social change has made it wider than ever.
R In many Vietnamese families, three generations live under one roof. Grandparents often hold conservative views about clothes, hairstyles, careers and relationships. Parents usually worry about their children's grades and safety. Teenagers, meanwhile, want more freedom and privacy. Common conflicts include screen time, curfews, choice of friends and future careers.
R Psychologists say these disagreements are a normal part of growing up. Teenagers need to develop their own identity, and some rebellious behaviour is natural. The problem is when communication breaks down completely.
R So what can families do? Experts suggest regular family meals without phones, where everyone has to put their devices away and listen. Teenagers ought to explain their viewpoints calmly instead of shouting, and parents should try to be open-minded and remember their own teenage years. Both sides must be willing to compromise. For example, parents might allow a later curfew if their child keeps their phone switched on.
R Multigenerational families also have great advantages. Grandparents can share wisdom and stories, while young people can teach them how to video-call relatives or shop online. When each generation respects what the other has to offer, the gap can become a bridge.
RG bridging=nối liền; values=giá trị; attitudes=thái độ; rapid=nhanh chóng; existed=tồn tại; hairstyles=kiểu tóc; relationships=các mối quan hệ; meanwhile=trong khi đó; psychologists=nhà tâm lý học; identity=bản sắc; behaviour=hành vi; breaks down=đổ vỡ; willing=sẵn lòng; wisdom=sự khôn ngoan
RQ Why is the generation gap wider than ever?|Rapid technological and social change|Families live apart|Schools are stricter
RQ What do psychologists say about disagreements?|They are a normal part of growing up|They should be avoided|They only happen in Viet Nam
RQ What do experts suggest?|Regular family meals without phones|Banning phones completely|Living separately
RQ What can young people teach grandparents?|How to video-call and shop online|How to cook|How to share wisdom
LT Arguing about a curfew
L Duc: Mum, can I go to Huy's birthday party on Saturday? It finishes at eleven.
L Mum: Eleven? You know you have to be home by ten.
L Duc: But everyone else is staying until the end. I'm sixteen now!
L Mum: I know, but the roads aren't safe late at night.
L Duc: Huy's dad will drive us home. You don't have to worry.
L Mum: Hmm. Then you must text me when you leave, and you mustn't turn off your phone.
L Duc: Deal! Thank you, Mum.
L Mum: And you'd better not be tired for your extra class on Sunday morning.
LQ What time is Duc's usual curfew?|Ten o'clock|Eleven o'clock|Nine o'clock
LQ Who will drive Duc home?|Huy's dad|Duc's mum|A taxi driver
LQ What must Duc do?|Text his mum when he leaves|Leave at ten|Stay at Huy's house
WT Viết đoạn văn 140–170 từ về khoảng cách thế hệ trong gia đình bạn và cách thu hẹp nó.
WP Mâu thuẫn thường gặp giữa bạn và bố mẹ / ông bà
WP Nguyên nhân
WP Giải pháp: dùng should, ought to, must, have to, don't have to
C Có ít nhất 3 động từ khuyết thiếu chỉ bắt buộc / lời khuyên~\b(must|mustn't|have to|has to|had to|don't have to|should|shouldn't|ought to|'d better|had better)\b~3
C Dùng ít nhất 3 từ của bài~\b(generation gap|conflict|conservative|open-minded|curfew|privacy|mature|rebellious|viewpoint|compromise|multigenerational|screen time)\w*~3
C Có từ nối ý trái ngược~\b(however|but|although|on the other hand|while)\b
WM 140
WX I live in a multigenerational family with my parents and grandparents, so the generation gap is easy to see. The most common conflict is about screen time. My grandmother thinks I spend too long on my phone, while I need it to study and talk to friends. Another conflict is my curfew. My parents say I have to be home by nine thirty, but most of my friends can stay out later. I understand that they worry about my safety, but I am mature enough to look after myself. I think both sides should try harder. Teenagers ought to explain their viewpoints calmly and respect their grandparents' experience. On the other hand, parents should be more open-minded and give their children some privacy. We don't have to agree on everything, but we must listen to each other. Last month, my family reached a compromise: I can come home at ten if I share my location. Small compromises like this can bring generations closer.
S There is a generation gap between me and my parents.
S You mustn't lie to your parents.
S You don't have to agree with them.
S We reached a compromise about my curfew.
S My parents are open-minded about my career.

# Cities of the Future
W smart city|thành phố thông minh|🏙️|Singapore is developing as a smart city.
W sensor|cảm biến|📡|Sensors control the traffic lights.
W green space|không gian xanh|🌳|The city needs more green spaces.
W high-rise|tòa nhà cao tầng|🏢|High-rise buildings save land.
W vertical farm|trang trại thẳng đứng|🥬|Vertical farms grow food inside buildings.
W pedestrian zone|phố đi bộ|🚶|The old quarter is a pedestrian zone.
W eco-friendly|thân thiện môi trường|🍃|We need eco-friendly buildings.
W overpopulation|sự quá tải dân số|👥|Overpopulation causes housing problems.
W liveability|mức độ đáng sống|🏡|The city has improved its liveability.
W inhabitant|cư dân|🧑‍🤝‍🧑|The city has ten million inhabitants.
W automated|tự động hóa|🤖|Automated buses will run without drivers.
W energy-efficient|tiết kiệm năng lượng|🔋|Energy-efficient homes use less electricity.
G Động từ trạng thái dùng ở thì tiếp diễn
GB Một số động từ đổi nghĩa khi dùng tiếp diễn
GL think: I *think* smart cities are great. (ý kiến) · I*'m thinking* about moving. (đang cân nhắc)
GL have: She *has* a flat. (sở hữu) · She*'s having* lunch. (đang ăn)
GL see: I *see* what you mean. (hiểu) · I*'m seeing* the architect tomorrow. (gặp)
GL taste / smell: The soup *tastes* good. · He*'s tasting* the soup. (đang nếm)
GB Động từ chỉ trạng thái luôn ở dạng đơn
GL know, believe, belong, own, prefer, mean, contain, seem
GE I think future cities will be greener.
GE The council is thinking of building a new metro line.
GE We're having a meeting about urban planning at three.
GE This building belongs to a tech company.
GD I ___ cities will have more vertical farms in the future.|think|am thinking|thinks
GD The government ___ about banning cars from the centre.|is thinking|thinks|think
GD Sorry, I can't talk now. I ___ dinner.|'m having|have|has
GD That high-rise ___ to a Korean company.|belongs|is belonging|belong
GD I ___ the city planner tomorrow to discuss the project.|'m seeing|see|sees
GD This vertical farm ___ more than ten thousand plants.|contains|is containing|contain
GD The chef ___ the soup to check if it needs salt.|is tasting|tastes|taste
GD I ___ what you mean. Cars are a big problem.|see|am seeing|sees
RT Living in tomorrow's cities
R By 2050, almost 70% of the world's population will live in cities. Urban planners are thinking hard about how to make these crowded places healthier, greener and more liveable. Many believe the answer lies in "smart cities".
R A smart city uses technology to manage its services more efficiently. In Barcelona, sensors in the ground tell drivers where they can find free parking spaces, which reduces traffic and pollution. In Singapore, sensors monitor everything from air quality to the water level in drains, helping the city respond quickly to floods. Some cities are testing automated buses and traffic lights that change according to the real-time flow of vehicles.
R Future cities will also need to produce more of their own food. Vertical farms, which grow vegetables in stacked layers inside buildings, use up to 95% less water than traditional farms and don't need pesticides. A vertical farm in the middle of a city can deliver fresh lettuce to supermarkets within hours.
R Green spaces are another priority. Architects are designing high-rise buildings covered in trees and plants, such as Milan's famous "Vertical Forest". These buildings absorb carbon dioxide, reduce noise and keep the air cooler.
R However, technology alone won't create a perfect city. Critics point out that smart systems collect huge amounts of personal data, raising privacy concerns. Others worry that expensive eco-friendly housing may push poorer inhabitants out. The real challenge, experts say, is to build cities that are smart for everyone, not just for the wealthy.
RG urban planners=nhà quy hoạch đô thị; efficiently=hiệu quả; parking spaces=chỗ đỗ xe; drains=cống thoát nước; respond=phản ứng; real-time=theo thời gian thực; flow=lưu lượng; vehicles=phương tiện; stacked layers=các tầng xếp chồng; pesticides=thuốc trừ sâu; lettuce=rau xà lách; priority=ưu tiên; absorb=hấp thụ; concerns=mối lo ngại; wealthy=người giàu
RQ What do sensors in Barcelona help drivers do?|Find free parking spaces|Drive faster|Pay for petrol
RQ What is an advantage of vertical farms?|They use much less water|They are cheaper to build|They need more pesticides
RQ What does Milan's "Vertical Forest" do?|Absorbs carbon dioxide and reduces noise|Grows rice|Produces electricity
RQ What is one concern about smart cities?|Privacy and personal data|They are too green|They have too many trees
LT Designing a city for a school competition
L Kim: What do you think our city should look like in 2050?
L Nam: I'm thinking of a city with no private cars in the centre, only automated buses.
L Kim: I like that. And lots of green spaces. Maybe every roof has a garden.
L Nam: Good idea. We could add a vertical farm near each school.
L Kim: How will people get around if there are no cars?
L Nam: Metro lines, bike lanes and pedestrian zones. It'll be quieter and safer.
L Kim: Great. I'm seeing Ms Lan tomorrow, so I'll show her our first sketch.
L Nam: Perfect. Let's draw it tonight.
LQ What does Nam want in the city centre?|No private cars, only automated buses|More parking|Taller buildings
LQ Where would they put vertical farms?|Near each school|On the beach|Outside the city
LQ What will Kim do tomorrow?|Show Ms Lan their sketch|Visit a vertical farm|Take the metro
WT Viết đoạn văn 140–170 từ mô tả thành phố mơ ước của bạn vào năm 2050.
WP Giao thông, nhà ở, không gian xanh
WP Công nghệ được dùng thế nào
WP Một vấn đề cần giải quyết
WP Dùng ít nhất 2 động từ trạng thái (think, believe, belong, prefer …)
C Có ít nhất 2 động từ trạng thái (think / believe / prefer / belong / know / mean / seem / contain)~\b(think|believe|prefer|belong|belongs|know|mean|seem|seems|contain|contains)\b~2
C Có câu dự đoán với will~\b(will|'ll)\b~3
C Dùng ít nhất 3 từ của bài~\b(smart city|sensor|green space|high-rise|vertical farm|pedestrian|eco-friendly|overpopulation|liveab|inhabitant|automated|energy-efficient)\w*~3
WM 140
WX I believe the city of my dreams in 2050 will be a smart city where technology and nature live together. First, there will be no private cars in the centre. Instead, automated electric buses and a fast metro will carry inhabitants everywhere, and the old streets will become pedestrian zones. Second, every high-rise building will be energy-efficient, with solar panels on the walls and gardens on the roofs. There will be vertical farms in every district, so people can buy fresh vegetables grown only a few hundred metres away. Sensors will control traffic lights, street lights and air quality, which will make the city cleaner and safer. I also think green spaces are essential, so there will be a park within ten minutes' walk of every home. However, one problem must be solved: housing prices. If eco-friendly homes are too expensive, poorer families will be pushed out. In my opinion, a truly liveable city belongs to everyone.
S Singapore is developing as a smart city.
S I think future cities will be greener.
S The council is thinking of building a new metro line.
S Vertical farms grow food inside buildings.
S Energy-efficient homes use less electricity.

# ASEAN and Viet Nam
W ASEAN|Hiệp hội các quốc gia Đông Nam Á|🌏|Viet Nam joined ASEAN in 1995.
W region|khu vực|🗺️|ASEAN promotes peace in the region.
W charter|hiến chương|📜|The ASEAN Charter was signed in 2007.
W solidarity|sự đoàn kết|✊|ASEAN countries show solidarity in difficult times.
W stability|sự ổn định|⚖️|Regional stability supports economic growth.
W motto|khẩu hiệu|🏷️|ASEAN's motto is "One Vision, One Identity, One Community".
W exchange programme|chương trình trao đổi|🔄|I joined a student exchange programme in Thailand.
W delegate|đại biểu|🧑‍💼|Delegates from ten countries attended the meeting.
W summit|hội nghị thượng đỉnh|⛰️|The ASEAN Summit was held in Ha Noi.
W promote|thúc đẩy|📣|The event promotes cultural understanding.
W mutual|lẫn nhau|🤝|The countries have mutual respect.
W bloc|khối (liên minh)|🧱|ASEAN is a powerful economic bloc.
G Danh động từ (V-ing)
GB V-ing làm chủ ngữ
GL *Joining* ASEAN helped Viet Nam's economy grow.
GB V-ing sau giới từ
GL ASEAN is committed *to promoting* peace. · I'm interested *in learning* Thai.
GL She succeeded *in winning* the scholarship. · Thank you *for inviting* me.
GB V-ing sau một số động từ & cụm từ
GL enjoy, avoid, consider, suggest, look forward to, be used to, it's worth, can't help
GN look forward to / be used to / be committed to + V-ing (to là giới từ)
GE Taking part in the ASEAN youth camp was an amazing experience.
GE I'm looking forward to meeting students from Laos and Myanmar.
GE The organisation focuses on reducing poverty in the region.
GE It's worth visiting Luang Prabang if you go to Laos.
GD ___ a foreign language opens many doors.|Learning|Learn|To learning
GD ASEAN is committed to ___ regional stability.|maintaining|maintain|maintained
GD I'm looking forward to ___ the ASEAN Summit.|attending|attend|attended
GD She is interested in ___ Indonesian culture.|studying|study|to study
GD The delegates discussed ___ trade between the countries.|increasing|to increase|increase
GD It's worth ___ the Angkor temples.|visiting|to visit|visit
GD He succeeded in ___ a place on the exchange programme.|getting|get|to get
GD Thank you for ___ me to the youth forum.|inviting|invite|to invite
RT A young ASEAN
R The Association of Southeast Asian Nations, or ASEAN, was founded in 1967 by five countries: Indonesia, Malaysia, the Philippines, Singapore and Thailand. Viet Nam joined in 1995, followed by Laos, Myanmar and Cambodia. Today, ASEAN has ten members and a total population of over 680 million people, making it one of the world's largest economic blocs.
R ASEAN's main goals include promoting peace, stability and economic growth in the region. Since the ASEAN Economic Community was established in 2015, trading goods and services between member states has become much easier. For Vietnamese businesses, belonging to ASEAN means having access to a huge market right on their doorstep.
R Viet Nam has played an active role in the organisation. It has chaired ASEAN three times, in 1998, 2010 and 2020, and has hosted many important summits. During the COVID-19 pandemic in 2020, Viet Nam led efforts in creating a regional fund for medical supplies, showing ASEAN's spirit of solidarity.
R For young people, ASEAN offers exciting opportunities. Student exchange programmes, scholarships and youth camps allow teenagers to study abroad and make friends across the region. Learning about neighbouring cultures, such as Thai festivals, Indonesian batik or Filipino music, helps young people feel part of a wider community.
R Of course, challenges remain. Member states differ greatly in wealth, political systems and languages, and disagreements over issues like the environment are common. Nevertheless, ASEAN's motto, "One Vision, One Identity, One Community", reflects the hope that working together is better than standing alone.
RG association=hiệp hội; founded=được thành lập; established=được thành lập; goods=hàng hóa; access=tiếp cận; doorstep=ngay trước cửa; chaired=làm chủ tịch luân phiên; hosted=đăng cai; pandemic=đại dịch; fund=quỹ; medical supplies=vật tư y tế; scholarships=học bổng; batik=vải batik; wealth=sự giàu có; political=chính trị; reflects=phản ánh
RQ When did Viet Nam join ASEAN?|1995|1967|2015
RQ What became easier after 2015?|Trading goods and services between members|Travelling to Europe|Learning English
RQ What did Viet Nam lead in 2020?|Creating a regional fund for medical supplies|Building new airports|A football tournament
RQ What is one challenge for ASEAN?|Members differ in wealth, politics and languages|It has too few members|It has no goals
LT An ASEAN youth camp
L Rina: Hi, I'm Rina from Indonesia. Is this your first time at the ASEAN Youth Camp?
L Quang: Yes! I'm Quang from Viet Nam. I'm really looking forward to meeting people from every member country.
L Rina: Me too. Have you tried the Malaysian breakfast? It's worth getting up early for!
L Quang: Not yet. What activities are you most excited about?
L Rina: The cultural night. Each team has to perform a traditional dance.
L Quang: Oh no, I'm terrible at dancing! I'll volunteer for singing instead.
L Rina: Don't worry. Practising together is the fun part.
LQ Where is Rina from?|Indonesia|Malaysia|Thailand
LQ What is Rina most excited about?|The cultural night|The breakfast|The football match
LQ What will Quang volunteer for?|Singing|Dancing|Cooking
WT Viết đoạn văn 140–170 từ nêu lợi ích của việc Việt Nam là thành viên ASEAN, đặc biệt với giới trẻ.
WP Lợi ích kinh tế, văn hóa, giáo dục
WP Một hoạt động ASEAN bạn muốn tham gia
WP Dùng ít nhất 3 danh động từ (V-ing làm chủ ngữ / sau giới từ)
C Có V-ing làm chủ ngữ đầu câu~(^|[.!?]\s+)(Being|Joining|Learning|Taking|Studying|Belonging|Making|Visiting|Working|Living|Travelling|Meeting|Having|Sharing|Becoming)\b
C Có ít nhất 2 V-ing sau giới từ~\b(in|of|for|to|about|at|on|by|from|without)\s+(being|joining|learning|taking|studying|meeting|visiting|making|working|promoting|reducing|improving|sharing|developing|becoming|travelling|understanding|building|creating|attending|living)\b~2
C Dùng ít nhất 3 từ của bài~\b(ASEAN|region|charter|solidarity|stability|motto|exchange|delegate|summit|promot|mutual|bloc)\w*~3
WM 140
WX Belonging to ASEAN has brought Viet Nam many benefits. Economically, joining the bloc has made trade with our neighbours much easier, which has created jobs and attracted investment. ASEAN is also committed to promoting peace and stability in the region, so countries can focus on developing their economies instead of fighting. For young people, the benefits are especially exciting. Taking part in exchange programmes allows students to study in Singapore, Thailand or Malaysia, and many scholarships are available. Learning about our neighbours' cultures helps us build mutual understanding and friendship. Personally, I am interested in joining the ASEAN Youth Camp next summer. I am looking forward to meeting students from all ten countries and sharing Vietnamese culture with them. I believe that working together is the key to solving regional problems like climate change. As ASEAN's motto says, we are one community, and young people can make that community stronger.
S Viet Nam joined ASEAN in 1995.
S Joining ASEAN helped Viet Nam's economy grow.
S I'm looking forward to meeting students from Laos.
S ASEAN promotes peace in the region.
S Regional stability supports economic growth.

# Global Warming
W greenhouse effect|hiệu ứng nhà kính|🏠|The greenhouse effect traps heat in the atmosphere.
W fossil fuels|nhiên liệu hóa thạch|⛽|Burning fossil fuels causes global warming.
W heatwave|đợt nắng nóng|🥵|The heatwave lasted two weeks.
W rising sea levels|mực nước biển dâng|🌊|Rising sea levels threaten the Mekong Delta.
W melting ice caps|băng ở hai cực tan|🧊|Melting ice caps affect polar bears.
W carbon emissions|lượng khí thải các-bon|🏭|We must cut carbon emissions.
W climate refugee|người tị nạn khí hậu|🧳|Floods have created many climate refugees.
W drought|hạn hán|🏜️|The drought destroyed the rice harvest.
W saltwater intrusion|xâm nhập mặn|🧂|Saltwater intrusion damages crops in the delta.
W mitigate|giảm nhẹ|📉|Planting trees helps mitigate climate change.
W adapt|thích ứng|🔄|Farmers must adapt to new weather patterns.
W irreversible|không thể đảo ngược|⛔|Some damage may be irreversible.
G Danh động từ hoàn thành & phân từ hoàn thành
GB Having + V3 làm phân từ — hành động xảy ra trước hành động chính (cùng chủ ngữ)
GL *Having studied* the data, scientists warned of a crisis. (= After they had studied …)
GB Danh động từ hoàn thành sau động từ / giới từ
GL He denied *having polluted* the river. · She was praised for *having saved* the forest.
GB Phủ định: Not having + V3
GL *Not having prepared* for the flood, the village suffered greatly.
GE Having lost their farms to saltwater, many families moved to the city.
GE The company admitted having released toxic waste.
GE Having read the report, I understood how serious the problem is.
GE They were criticised for not having acted sooner.
GD ___ the report, the minister announced new measures.|Having read|Have read|Had read
GD The factory denied ___ chemicals into the river.|having dumped|to have dumped|have dumped
GD ___ their homes in the flood, the families moved to a shelter.|Having lost|Having lose|Have lost
GD She was thanked for ___ thousands of trees.|having planted|have planted|planted
GD ___ prepared for the storm, the town suffered serious damage.|Not having|Having not been|Not have
GD He regrets ___ so much energy in the past.|having wasted|to have wasted|have wasted
GD ___ the documentary, I decided to become a vegetarian.|Having watched|Had watched|Have watched
GD The government was criticised for not ___ earlier.|having acted|have acted|acted having
RT Viet Nam on the front line
R Global warming is often described as a distant problem affecting polar bears and melting ice caps. For millions of people in Viet Nam, however, it is already a daily reality. According to many international studies, Viet Nam is one of the countries most vulnerable to climate change.
R The Mekong Delta, which produces about half of the country's rice, is especially at risk. Being only one or two metres above sea level, large parts of the delta could be flooded if sea levels rise by one metre. Even before that, saltwater intrusion is causing serious problems. During severe droughts, seawater flows far up the rivers, ruining rice crops and fruit trees. In 2020, saltwater intrusion damaged tens of thousands of hectares of crops.
R In the central region, storms and floods have become more intense. Having experienced several devastating storms in a single month in 2020, many communities are now building stronger houses and better early-warning systems. Meanwhile, northern cities such as Ha Noi are suffering from longer and hotter heatwaves.
R People are learning to adapt. Some farmers in the delta, having lost their rice harvests to salt, have switched to raising shrimp or growing salt-tolerant crops. Mangrove forests are being replanted along the coast because they protect against storms and absorb carbon.
R At the same time, Viet Nam has committed to reaching net-zero carbon emissions by 2050. Achieving this will require investing heavily in solar and wind power and reducing dependence on coal. Scientists warn that some changes may already be irreversible, but quick action can still mitigate the worst effects.
RG distant=xa xôi; reality=thực tế; vulnerable=dễ bị tổn thương; at risk=gặp nguy cơ; severe=nghiêm trọng; ruining=phá hủy; hectares=héc-ta; intense=dữ dội; devastating=tàn khốc; early-warning=cảnh báo sớm; switched=chuyển sang; salt-tolerant=chịu mặn; mangrove=rừng ngập mặn; net-zero=phát thải ròng bằng 0; dependence=sự phụ thuộc
RQ Why is the Mekong Delta especially at risk?|It is only one or two metres above sea level|It has too many factories|It is very dry
RQ What does saltwater intrusion do?|Ruins rice crops and fruit trees|Creates more fish|Cools the rivers
RQ How have some delta farmers adapted?|They switched to shrimp or salt-tolerant crops|They moved to Ha Noi|They stopped farming completely
RQ What has Viet Nam committed to?|Net-zero carbon emissions by 2050|Building more coal plants|Stopping all farming
LT A farmer's story
L Reporter: Mr Sau, how has climate change affected your farm in Ben Tre?
L Mr Sau: Badly. Having grown rice for thirty years, I lost my whole harvest to salt in 2020.
L Reporter: That must have been terrible. What did you do?
L Mr Sau: I switched to a rice and shrimp system. In the dry season, when the water is salty, I raise shrimp.
L Reporter: Has it worked?
L Mr Sau: Yes. My income is actually higher now. But I had to learn everything from the beginning.
L Reporter: What would you say to young people?
L Mr Sau: Study science and help farmers adapt. We can't fight nature, but we can be smarter.
LQ What happened to Mr Sau's harvest in 2020?|He lost it to salt|It was the best ever|A storm destroyed it
LQ What does he do in the dry season now?|Raises shrimp|Grows corn|Goes to the city
LQ How is his income now?|Higher than before|Much lower|The same
WT Viết đoạn văn 140–170 từ về ảnh hưởng của biến đổi khí hậu đến Việt Nam và giải pháp.
WP Tác động cụ thể (đồng bằng, miền Trung, thành phố)
WP Người dân đã thích ứng thế nào
WP Giải pháp cho cá nhân và chính phủ
WP Dùng ít nhất 2 cấu trúc Having + V3
C Có ít nhất 2 cấu trúc Having + V3~\bhaving\s+(not\s+)?(been|lost|seen|experienced|studied|read|learned|learnt|suffered|grown|realised|realized|watched|planted|destroyed|damaged|caused|released|failed|built|switched|heard|understood|made|acted|done)\b~2
C Dùng ít nhất 3 từ của bài~\b(greenhouse|fossil fuel|heatwave|sea level|ice cap|carbon|climate refugee|drought|saltwater|mitigate|adapt|irreversible)\w*~3
C Có lời đề xuất với should / must / need to~\b(should|must|need to|have to)\b~2
WM 140
WX Climate change is no longer a distant threat for Viet Nam. In the Mekong Delta, rising sea levels and saltwater intrusion are damaging rice fields and fruit farms. In the central region, storms and floods have become more frequent and more destructive, while northern cities suffer from longer heatwaves. However, people are learning to adapt. Having lost their rice harvests to salt, many farmers have switched to raising shrimp or growing salt-tolerant plants. Coastal communities, having experienced terrible storms, are replanting mangrove forests to protect their villages. These are positive steps, but more must be done to mitigate the problem. The government should invest more in solar and wind energy and gradually reduce our dependence on fossil fuels. Individuals also need to change their habits, for example by using public transport and saving electricity. If we act now, we can still prevent the worst effects before they become irreversible.
S Burning fossil fuels causes global warming.
S Having studied the data, scientists warned of a crisis.
S Rising sea levels threaten the Mekong Delta.
S Farmers must adapt to new weather patterns.
S Planting trees helps mitigate climate change.

# Preserving Our Heritage
W cultural heritage|di sản văn hóa|🏛️|Hoi An is part of our cultural heritage.
W tangible|hữu hình|🏯|Temples are tangible heritage.
W intangible|phi vật thể|🎶|Ca tru is intangible heritage.
W UNESCO|Tổ chức Giáo dục, Khoa học và Văn hóa Liên Hợp Quốc|🌐|UNESCO recognised Ha Long Bay in 1994.
W citadel|thành cổ|🏰|The Imperial Citadel of Thang Long is very old.
W relic|di tích|🗿|The museum displays ancient relics.
W restore|trùng tu, phục hồi|🔨|Workers are restoring the old temple.
W authentic|nguyên bản, đích thực|✔️|Tourists want an authentic experience.
W folk song|dân ca|🎤|Quan ho is a famous folk song style.
W artisan|nghệ nhân|🧑‍🎨|Old artisans are teaching young people.
W deteriorate|xuống cấp|🏚️|Many old houses are deteriorating.
W promote awareness|nâng cao nhận thức|📢|Schools can promote awareness of heritage.
G Mệnh đề to-V (to-infinitive clauses)
GB the first / the last / the only / so sánh nhất + to-V
GL Ha Long Bay was *the first* site in Viet Nam *to be recognised* by UNESCO for its natural value.
GB Danh từ / đại từ + to-V (diễn tả mục đích, việc cần làm)
GL There are many ways *to protect* our heritage. · We need someone *to restore* the paintings.
GB Tính từ + to-V
GL It's important *to keep* traditions alive. · The citadel is easy *to visit*.
GE Hue was the first city in Viet Nam to be named a World Heritage Site.
GE She was the youngest artisan to receive the award.
GE There is a lot of work to do before the festival.
GE It is essential to teach children about traditional crafts.
GD Hue was the first Vietnamese site ___ by UNESCO.|to be recognised|recognising|recognised being
GD He was the last person ___ the old temple before the storm.|to visit|visiting|visited
GD We need more volunteers ___ the museum.|to clean|cleaning|clean
GD It's important ___ intangible heritage.|to preserve|preserving|preserve
GD She is the only artisan in the village ___ this craft.|to know|knowing|knows
GD There are many old houses ___ in Hoi An.|to explore|exploring|explore
GD This folk song is difficult ___.|to learn|learning|learn
GD They were the first group ___ the citadel's ancient walls.|to restore|restoring|restored
RT Keeping traditions alive
R Viet Nam is home to many UNESCO World Heritage Sites, from the ancient town of Hoi An to the Imperial Citadel of Thang Long. These tangible treasures attract millions of tourists every year. However, a country's heritage includes more than buildings. It also includes intangible heritage: music, festivals, crafts and knowledge passed down through generations.
R Ca tru, a form of traditional chamber music, is a good example. In 2009, it was added to UNESCO's list of intangible heritage in need of urgent safeguarding. At that time, only a handful of elderly singers still knew the complex techniques, and very few young people were interested in learning them. "When I was young, there was nobody to teach me," says one master singer in her eighties. "Now I'm afraid I'll be the last person to sing some of these songs."
R Since then, efforts to revive ca tru have increased. Clubs have opened in Ha Noi and other provinces, and some master singers have started free classes for children. Recordings are being made so that the songs will not be lost forever.
R Tangible heritage faces its own threats. Many old buildings are deteriorating because of humidity, floods and lack of money for repairs. In some places, mass tourism and poorly planned restoration have damaged their authentic character. Experts say it is essential to restore buildings using traditional materials and methods.
R Young people have an important role to play. Visiting museums, learning a folk song or sharing information about local traditions on social media are all simple ways to promote awareness. As one historian put it, "Heritage is not only something to look at. It is something to live."
RG treasures=báu vật; chamber music=nhạc thính phòng; safeguarding=bảo vệ; handful=một số ít; complex=phức tạp; techniques=kỹ thuật; master=bậc thầy; revive=hồi sinh; recordings=bản ghi âm; humidity=độ ẩm; repairs=sửa chữa; poorly planned=quy hoạch kém; character=đặc trưng; materials=vật liệu; methods=phương pháp; historian=nhà sử học
RQ What happened to ca tru in 2009?|It was added to UNESCO's list in need of urgent safeguarding|It became very popular|It was banned
RQ What is the master singer afraid of?|Being the last person to sing some songs|Losing her voice|Tourists
RQ Why are many old buildings deteriorating?|Humidity, floods and lack of money|Too many visitors only|Earthquakes
RQ What does the historian say about heritage?|It is something to live|It is only for museums|It is too expensive
LT Visiting the Imperial Citadel
L Guide: Welcome to the Imperial Citadel of Thang Long. It was recognised by UNESCO in 2010.
L Student: Wow. How old is it?
L Guide: The first palace here was built in the eleventh century, about a thousand years ago.
L Student: Can we visit the archaeological site?
L Guide: Yes, it's just over there. Archaeologists found more than a million relics.
L Student: That's incredible. Why is it important to protect them?
L Guide: Because they show how our ancestors lived. Once they're gone, there's no way to bring them back.
L Student: I'll tell my friends to visit. It's easy to get here by bus.
LQ When was the citadel recognised by UNESCO?|2010|1010|1994
LQ How many relics did archaeologists find?|More than a million|About a thousand|One hundred
LQ Why is it important to protect relics?|They show how our ancestors lived|They are worth a lot of money|They are beautiful
WT Viết đoạn văn 140–170 từ đề xuất cách giới trẻ có thể góp phần bảo tồn di sản văn hóa.
WP Giới thiệu một di sản (vật thể hoặc phi vật thể)
WP Nó đang gặp nguy cơ gì
WP Ít nhất 3 cách giới trẻ có thể giúp
WP Dùng mệnh đề to-V: the first … to, It's important to, ways to …
C Có cấu trúc It is + tính từ + to-V~\bit('s| is| was)\s+(important|essential|necessary|vital|easy|difficult|hard|possible|crucial|our duty)\s+(for [a-z ]+ )?to\s+[a-z]+
C Có ít nhất 2 cụm danh từ / so sánh nhất + to-V~\b(ways?|way|first|last|only|someone|nobody|people|time|chance|opportunit(y|ies)|something|things|place)\s+to\s+(be\s+)?[a-z]+~2
C Dùng ít nhất 3 từ của bài~\b(heritage|tangible|intangible|UNESCO|citadel|relic|restor|authentic|folk song|artisan|deteriorat|awareness)\w*~3
WM 140
WX Quan ho folk singing from Bac Ninh is one of Viet Nam's most precious forms of intangible heritage. In 2009, UNESCO recognised it as part of the world's cultural heritage. However, like many traditions, it is in danger because many young people prefer pop music, and the number of skilled artisans is falling. I believe it is important for young people to take action, and there are several ways to help. First, students can join local clubs and learn a few quan ho songs. Being among the first in your class to perform a folk song at a school event can inspire others. Second, we can use social media to promote awareness by sharing short videos and stories about traditional music. Third, schools should invite master singers to give workshops, which gives students the chance to learn directly from them. Finally, it is essential to support authentic festivals instead of performances made only for tourists. If we act now, our heritage will remain alive for future generations.
S Hoi An is part of our cultural heritage.
S Hue was the first city in Viet Nam to be named a World Heritage Site.
S It's important to keep traditions alive.
S Workers are restoring the old temple.
S Old artisans are teaching young people.

# Education Options for School-leavers
W school-leaver|học sinh tốt nghiệp phổ thông|🎓|Many school-leavers choose university.
W higher education|giáo dục đại học|🏛️|Higher education is expensive in some countries.
W undergraduate|sinh viên đại học|🧑‍🎓|She is an undergraduate at a medical university.
W bachelor's degree|bằng cử nhân|📜|A bachelor's degree takes four years.
W vocational training|đào tạo nghề|🔧|Vocational training prepares students for jobs.
W gap year|năm nghỉ trước khi học tiếp|🌍|He took a gap year to travel.
W entrance exam|kỳ thi tuyển sinh|📝|The entrance exam is very competitive.
W tuition fee|học phí|💵|Tuition fees have increased.
W scholarship|học bổng|🏅|She won a full scholarship.
W apprenticeship|chương trình học việc|🧰|He started an apprenticeship as an electrician.
W academic|thuộc học thuật|📖|She has excellent academic results.
W enrol|ghi danh, nhập học|✍️|I enrolled in an online course.
G Hiện tại hoàn thành tiếp diễn
GB have / has been + V-ing — hành động bắt đầu trong quá khứ, kéo dài liên tục đến nay (nhấn mạnh quá trình)
GL I *have been preparing* for the entrance exam *for six months*.
GB Dùng để giải thích kết quả trước mắt
GL She looks tired because she*'s been studying* all night.
GB So sánh với hiện tại hoàn thành (nhấn mạnh kết quả, số lượng)
GL I*'ve been writing* my application all day. · I*'ve written* three applications.
GE How long have you been studying for the IELTS exam?
GE He has been working part-time since he left school.
GE My sister has been looking for scholarships for months.
GE I've applied to five universities.
GD I ___ English for ten years.|have been learning|am learning|learned
GD She's exhausted because she ___ all night.|has been studying|studies|has studied
GD How long ___ you been preparing for the exam?|have|did|are
GD He ___ three scholarship applications so far.|has sent|has been sending|sent
GD They ___ for a good vocational school since January.|have been looking|are looking|looked
GD My eyes hurt. I ___ at the screen for hours.|'ve been staring|stare|'m stared
GD Lan ___ part-time in a café since last summer.|has been working|works|worked
GD I ___ my university application yet.|haven't finished|haven't been finishing|didn't finish
RT After grade 12: what next?
R For many Vietnamese students, grade 12 feels like the most important year of their lives. After the national high school graduation exam, they must decide what to do next. While university is still the most popular choice, more and more school-leavers have been exploring other options.
R Higher education remains attractive for good reasons. A bachelor's degree is required for many professions, and graduates generally earn more over their lifetime. However, tuition fees have been rising, and competition for places at top universities is intense. Some students have been studying for entrance exams since grade 10, attending extra classes every evening.
R Vocational training is another path. Courses in fields such as cooking, electrical engineering, nursing and information technology usually take two to three years and focus on practical skills. Many include apprenticeships with real companies, so students earn while they learn. With a growing shortage of skilled workers, graduates of good vocational schools often find jobs quickly.
R A small but increasing number of young people choose to take a gap year before continuing their studies. They might volunteer, travel, work or learn a new language. Supporters say it helps students mature and discover what they really want to study. Critics worry that some never return to education.
R Finally, studying abroad has become more accessible thanks to scholarships and online application systems. Thousands of Vietnamese students enrol in universities in Australia, Japan, the USA and Europe every year.
R Career advisers stress that there is no single "right" choice. The best option depends on each student's interests, abilities and circumstances.
RG graduation=tốt nghiệp; exploring=tìm hiểu; required=bắt buộc; lifetime=cả đời; competition=sự cạnh tranh; intense=gay gắt; fields=lĩnh vực; electrical engineering=kỹ thuật điện; shortage=sự thiếu hụt; mature=trưởng thành; accessible=dễ tiếp cận; stress=nhấn mạnh; circumstances=hoàn cảnh
RQ What is happening to tuition fees?|They have been rising|They have been falling|They are free
RQ What is an advantage of vocational training?|Students earn while they learn through apprenticeships|It takes six years|It doesn't lead to jobs
RQ What do critics worry about gap years?|Some students never return to education|Students travel too much|They are too expensive
RQ What do career advisers stress?|There is no single right choice|University is always best|Studying abroad is necessary
LT Talking to a career adviser
L Adviser: So, Nhi, what have you been thinking about for next year?
L Nhi: I've been considering two options: studying IT at university or doing a vocational course in graphic design.
L Adviser: What are your strengths?
L Nhi: I'm good at drawing, and I've been designing posters for school clubs for two years.
L Adviser: That's great experience. Have you looked at the course costs?
L Nhi: Yes. University tuition fees are much higher, but I might get a scholarship.
L Adviser: Why not apply for both? Then you'll have a choice.
L Nhi: Good idea. I'll start my applications this weekend.
LQ What two options is Nhi considering?|IT at university or graphic design vocational course|Medicine or law|A gap year or a job
LQ What has Nhi been doing for two years?|Designing posters for school clubs|Working in a café|Studying IT
LQ What does the adviser suggest?|Apply for both|Choose university|Take a gap year
WT Viết đoạn văn 140–170 từ về kế hoạch sau khi tốt nghiệp lớp 12 của bạn.
WP Bạn định làm gì (đại học, học nghề, du học, gap year …)
WP Bạn đã chuẩn bị bao lâu (hiện tại hoàn thành tiếp diễn)
WP Lý do lựa chọn và những khó khăn
C Có ít nhất 2 câu hiện tại hoàn thành tiếp diễn (have / has been + V-ing)~\b(have|has|'ve|'s)\s+been\s+[a-z]+ing\b~2
C Có for / since chỉ khoảng thời gian~\b(for (two|three|four|five|six|several|many|a few|the past|the last) [a-z]+|since (grade|last|I|the|20\d\d|January|September))\b
C Dùng ít nhất 3 từ của bài~\b(school-leaver|higher education|undergraduate|bachelor|vocational|gap year|entrance exam|tuition|scholarship|apprenticeship|academic|enrol)\w*~3
WM 140
WX After I finish grade 12, I want to study environmental engineering at university. I have been interested in this field since grade 9, when I joined a science club that tested water quality in local rivers. Since then, I have been reading articles about pollution and renewable energy, and I have been taking part in competitions. To get into a good university, I have to pass a very competitive entrance exam. I have been preparing for it for two years, especially maths, chemistry and English. I am also applying for a scholarship, because tuition fees are expensive and I don't want to put too much pressure on my parents. Some of my friends are thinking about taking a gap year or doing vocational training, and I respect their choices. However, I believe a bachelor's degree will give me the academic knowledge I need. In the future, I hope to design systems that provide clean water for rural communities.
S Many school-leavers choose university.
S I have been preparing for the entrance exam for six months.
S He took a gap year to travel.
S She won a full scholarship.
S Vocational training prepares students for jobs.

# Becoming Independent
W independent|độc lập|🦅|I want to become more independent.
W self-reliant|tự lực|💪|Living alone made me self-reliant.
W decision-making|việc ra quyết định|🤔|Good decision-making takes practice.
W time-management|quản lý thời gian|⏰|Time-management skills are essential.
W budget|ngân sách; lập ngân sách|💰|I budget my pocket money carefully.
W household skills|kỹ năng làm việc nhà|🍳|Cooking is a basic household skill.
W confident|tự tin|😎|She became more confident after the trip.
W rely on|phụ thuộc vào|🫂|Don't rely on your parents for everything.
W responsible|có trách nhiệm|✅|Be responsible for your own actions.
W prioritise|ưu tiên|📋|Learn to prioritise your tasks.
W self-discipline|tính tự giác|🧘|Self-discipline helps you study alone.
W pocket money|tiền tiêu vặt|🪙|I get pocket money every week.
G Câu chẻ (cleft sentences)
GB It is / was + phần nhấn mạnh + that / who + phần còn lại
GL My mother taught me to cook. → *It was my mother who* taught me to cook.
GL *It was in grade 10 that* I started managing my own money.
GB Nhấn mạnh tân ngữ, trạng ngữ
GL *It is time-management that* most teenagers find difficult.
GB What-cleft: What + mệnh đề + is/was …
GL *What I need is* more self-discipline.
GE It was my grandfather who taught me how to save money.
GE It is self-discipline that helps students succeed.
GE It was during the summer camp that I learned to cook.
GE What surprised me most was how expensive groceries are.
GD It was my sister ___ showed me how to use a washing machine.|who|which|where
GD It is planning ___ makes a budget work.|that|who|what
GD It was in 2024 ___ I opened my first bank account.|that|when it|which
GD ___ I need is more confidence.|What|That|It
GD It ___ my father who taught me to drive.|was|were|has
GD It was at the camp ___ I learned to cook rice.|that|where it|which
GD ___ was the cost of rent that shocked me.|It|What|That
GD What she wants ___ more freedom.|is|are|it is
RT Learning to stand on your own feet
R Becoming independent is one of the biggest challenges of adolescence. While many teenagers dream of freedom, few realise how many skills independent living requires until they actually leave home.
R A survey of first-year university students in Ho Chi Minh City found some surprising results. It was not loneliness or difficult lectures that worried students most, but practical problems: cooking healthy meals, managing money and doing laundry. Nearly 40% admitted that they had run out of money before the end of their first month. "What shocked me most was how quickly small expenses add up," said one student. "Coffee, snacks and taxis cost far more than I expected."
R Experts say that independence should be developed gradually, starting long before university. Children as young as ten can do simple household tasks such as making their beds, washing dishes and preparing breakfast. Teenagers can learn to budget their pocket money, plan their own study schedules and take public transport alone.
R Decision-making is another key skill. It is through making small decisions, and sometimes making mistakes, that young people learn to take responsibility. Parents who solve every problem for their children may unintentionally prevent them from becoming self-reliant.
R Of course, independence doesn't mean doing everything alone. Knowing when to ask for help is a sign of maturity. As one psychologist explains, "What we want is not teenagers who never need their parents, but young adults who can stand on their own feet and still stay connected to their family."
RG adolescence=tuổi vị thành niên; realise=nhận ra; requires=đòi hỏi; survey=khảo sát; loneliness=sự cô đơn; admitted=thừa nhận; expenses=khoản chi tiêu; add up=cộng dồn lại; gradually=dần dần; schedules=lịch trình; unintentionally=vô tình; prevent=ngăn cản; maturity=sự trưởng thành; connected=gắn kết
RQ What worried first-year students most?|Practical problems like cooking and managing money|Loneliness|Difficult lectures
RQ What percentage ran out of money in the first month?|Nearly 40%|About 10%|More than 60%
RQ When should independence be developed?|Gradually, starting long before university|Only at university|After graduation
RQ What does the psychologist say?|Young adults should stand on their own feet and stay connected|Teenagers should never need parents|Parents should solve all problems
LT Moving into a dormitory
L Mai: How's dorm life, Jake? You moved in last week, didn't you?
L Jake: It's great, but harder than I thought. It's the cooking that I find most difficult.
L Mai: What have you been eating?
L Jake: Instant noodles, mostly. My mum would be horrified!
L Mai: Why don't you learn a few simple dishes? I can teach you how to make fried rice.
L Jake: That would be amazing. And can you help me make a budget? I've already spent half my monthly money.
L Mai: Sure. What you need is a spreadsheet. Let's do it this weekend.
LQ What does Jake find most difficult?|Cooking|Making friends|Studying
LQ What has Jake mostly been eating?|Instant noodles|Fried rice|Pizza
LQ What will Mai help Jake with?|Cooking fried rice and making a budget|Finding a new dorm|Doing his homework
WT Viết đoạn văn 140–170 từ về những kỹ năng sống tự lập bạn đã học hoặc cần học.
WP Kỹ năng bạn đã có, ai dạy bạn (câu chẻ It was … who …)
WP Kỹ năng bạn còn thiếu (What I need is …)
WP Kế hoạch rèn luyện
C Có ít nhất 2 câu chẻ It is / was … that / who~\bit (is|was)\s+[^.!?]{2,60}?\s+(that|who)\b~2
C Có câu chẻ What … is / was~(^|[.!?]\s+)what\s+[^.!?]+\s+(is|was)\b
C Dùng ít nhất 3 từ của bài~\b(independent|self-reliant|decision-making|time-management|budget|household skill|confident|rely on|responsible|prioritise|self-discipline|pocket money)\w*~3
WM 140
WX Becoming independent is an important goal for me, because I plan to study at a university far from home. I have already learned some useful skills. It was my grandmother who taught me how to cook simple Vietnamese dishes, such as fried fish and vegetable soup. It was also during a summer camp last year that I learned to wash my own clothes and keep my room tidy. However, there are still skills I need to improve. What I find most difficult is managing money. I often spend all my pocket money in the first week, so I sometimes have to rely on my parents. What I need is a clear budget. From next month, I will write down all my expenses and save at least twenty percent of my money. I also want to improve my time-management and self-discipline, so I will make a weekly study plan and prioritise important tasks. I believe these small steps will help me become more self-reliant and confident.
S I want to become more independent.
S It was my mother who taught me to cook.
S What I need is more self-discipline.
S Don't rely on your parents for everything.
S Learn to prioritise your tasks.

# Social Issues
W social issue|vấn đề xã hội|📰|Poverty is a serious social issue.
W peer pressure|áp lực đồng trang lứa|👥|Peer pressure can lead to bad decisions.
W bullying|nạn bắt nạt|🚫|Bullying must be reported.
W domestic violence|bạo lực gia đình|🏠|Domestic violence is a crime.
W substance abuse|lạm dụng chất kích thích|💊|Substance abuse damages health.
W unemployment|thất nghiệp|📉|Youth unemployment is rising.
W inequality|sự bất bình đẳng|⚖️|Income inequality is a global problem.
W homelessness|tình trạng vô gia cư|🏚️|Homelessness is increasing in big cities.
W vulnerable|dễ bị tổn thương|🥺|Children are the most vulnerable.
W counselling|tư vấn tâm lý|💬|The school offers free counselling.
W campaign|chiến dịch|📢|The campaign raised awareness about bullying.
W hotline|đường dây nóng|☎️|Call the hotline if you need help.
G Từ nối: chỉ sự tương phản, nguyên nhân, kết quả
GB Tương phản: although / though / even though + mệnh đề · despite / in spite of + danh từ / V-ing
GL *Although* he was bullied, he didn't tell anyone. · *Despite* being bullied, he didn't tell anyone.
GB Nguyên nhân: because / since / as + mệnh đề · because of / due to + danh từ
GL Many young people feel stressed *because of* exam pressure.
GB Kết quả & bổ sung: therefore / as a result / consequently · moreover / furthermore / in addition
GL Bullying harms mental health. *As a result*, many victims lose confidence.
GE Despite the campaign, cyberbullying is still common.
GE Although unemployment has fallen, many graduates cannot find suitable jobs.
GE Due to peer pressure, some teenagers start smoking.
GE The hotline is free. Moreover, all calls are confidential.
GD ___ the risks, some teenagers still try smoking.|Despite|Although|Because
GD ___ he was unhappy, he never asked for help.|Although|Despite|In spite of
GD Many students feel anxious ___ exam pressure.|because of|because|although
GD Bullying is common online. ___, schools must teach digital safety.|Therefore|Despite|Although
GD In spite of ___ poor, she finished university.|being|she was|be
GD The service is free. ___, it is open 24 hours a day.|Moreover|However|Despite
GD ___ the high cost of rent, many young people live with their parents.|Due to|Because|Although
GD She reported the problem ___ she was afraid.|even though|despite|because of
RT Speaking up against bullying
R Bullying is one of the most common social issues affecting teenagers. It can be physical, such as hitting or pushing; verbal, such as name-calling and threats; or social, such as spreading rumours and excluding someone from a group. In recent years, cyberbullying has become a growing problem because students spend so much time online.
R According to a survey by a Vietnamese education research group, around one in three secondary students said they had experienced some form of bullying. Despite this, fewer than half had told an adult. Many victims stay silent because they fear the bullying will get worse, or because they feel ashamed. Others believe nobody will help them.
R The effects can be serious and long-lasting. Victims may suffer from anxiety, depression and low self-esteem. Their academic performance often drops as a result of missing school or being unable to concentrate. In extreme cases, bullying can lead to self-harm.
R Schools are taking action. Many now have anti-bullying policies, counselling services and anonymous reporting boxes. Some run campaigns in which older students act as mentors and role models for younger ones. Moreover, the national child protection hotline, 111, offers free and confidential support 24 hours a day.
R However, experts say that bystanders play the most important role. When classmates stand up for a victim or report what they have seen, bullying usually stops quickly. Although it takes courage, speaking up can change someone's life. As one campaign slogan puts it: "Silence helps the bully. Your voice helps the victim."
RG physical=thể chất; verbal=bằng lời nói; threats=lời đe dọa; rumours=tin đồn; excluding=loại trừ; victims=nạn nhân; ashamed=xấu hổ; long-lasting=kéo dài; depression=trầm cảm; self-esteem=lòng tự trọng; self-harm=tự làm hại bản thân; policies=chính sách; anonymous=ẩn danh; mentors=người hướng dẫn; confidential=bảo mật; bystanders=người chứng kiến; courage=lòng dũng cảm
RQ How many secondary students had experienced bullying, according to the survey?|Around one in three|Around one in ten|More than half
RQ Why do many victims stay silent?|They fear it will get worse or feel ashamed|They enjoy it|Teachers don't allow them to speak
RQ What is 111?|A free child protection hotline|A school club|A social network
RQ Who plays the most important role, according to experts?|Bystanders|Parents|Police
LT Helping a friend
L Hoa: Minh, you've been really quiet lately. Is something wrong?
L Minh: Some guys in my class keep posting mean comments about me online.
L Hoa: That's cyberbullying! Have you told anyone?
L Minh: No. Although it's horrible, I'm afraid it'll get worse if I report it.
L Hoa: I understand, but staying silent won't help. Let's talk to Ms Thu, the school counsellor.
L Minh: What if they find out?
L Hoa: The counselling service is confidential. Moreover, I'll come with you.
L Minh: Thanks, Hoa. OK, let's go after class.
LQ What is happening to Minh?|People are posting mean comments about him online|He failed a test|He lost his phone
LQ Why hasn't Minh reported it?|He's afraid it will get worse|He thinks it's funny|He doesn't know who did it
LQ What will they do?|Talk to the school counsellor after class|Call the police|Delete his account
WT Viết bài luận ngắn 140–170 từ về một vấn đề xã hội ảnh hưởng đến thanh thiếu niên và giải pháp.
WP Nêu vấn đề và nguyên nhân (because of / due to)
WP Hậu quả (as a result / therefore)
WP Giải pháp (moreover / in addition)
WP Dùng ít nhất 1 cấu trúc tương phản (although / despite)
C Có từ nối tương phản (although / even though / despite / in spite of)~\b(although|even though|despite|in spite of)\b
C Có từ nối nguyên nhân hoặc kết quả (because of / due to / as a result / therefore / consequently)~\b(because of|due to|as a result|therefore|consequently)\b~2
C Dùng ít nhất 3 từ của bài~\b(social issue|peer pressure|bullying|domestic violence|substance abuse|unemployment|inequality|homelessness|vulnerable|counselling|campaign|hotline)\w*~3
WM 140
WX One of the most serious social issues affecting teenagers today is peer pressure. Due to the strong desire to fit in, many young people do things they would not normally do, such as skipping classes, smoking or spending money they do not have. Social media makes the problem worse because teenagers constantly compare themselves with others. As a result, many feel anxious and lose confidence. Although peer pressure is difficult to avoid completely, there are several solutions. First, schools should teach students how to say no and make independent decisions. Moreover, counselling services should be easy to access and completely confidential. In addition, parents should talk openly with their children instead of only criticising them. Teenagers themselves also have a role to play. Despite the fear of being left out, they should choose friends who respect their decisions. Therefore, I believe that with support from schools, families and friends, young people can resist negative pressure and grow into confident adults.
S Poverty is a serious social issue.
S Despite the campaign, cyberbullying is still common.
S Peer pressure can lead to bad decisions.
S Call the hotline if you need help.
S Children are the most vulnerable.

# Ecosystems
W ecosystem|hệ sinh thái|🌿|Wetlands are important ecosystems.
W food chain|chuỗi thức ăn|🐟|Plankton is at the bottom of the food chain.
W predator|động vật săn mồi|🦅|Eagles are predators.
W prey|con mồi|🐇|Rabbits are prey for foxes.
W habitat loss|mất môi trường sống|🏗️|Habitat loss threatens many species.
W wetland|vùng đất ngập nước|🦆|Tram Chim is a famous wetland.
W mangrove forest|rừng ngập mặn|🌳|Mangrove forests protect the coast.
W invasive species|loài xâm lấn|🐌|The golden apple snail is an invasive species.
W pollinator|loài thụ phấn|🐝|Bees are important pollinators.
W extinction|sự tuyệt chủng|💀|Many species face extinction.
W interdependent|phụ thuộc lẫn nhau|🔗|All living things are interdependent.
W keystone species|loài then chốt|🗝️|Elephants are a keystone species.
G Cấu trúc bị động tường thuật (It is said that / be thought to)
GB It + be + V3 (said / believed / thought / reported / estimated) + that + mệnh đề
GL *It is believed that* there are fewer than 100 saola left.
GB S + be + V3 + to-V (hiện tại) / to have + V3 (quá khứ)
GL The saola *is believed to be* one of the rarest animals.
GL The dodo *is thought to have become* extinct in the 1680s.
GN Dùng trong văn phong học thuật, báo chí khi không cần nêu ai nói
GE It is estimated that one million species are at risk of extinction.
GE Bees are known to pollinate about one third of our food crops.
GE The Javan rhino is reported to have disappeared from Viet Nam in 2010.
GE It is said that mangroves can store more carbon than rainforests.
GD It ___ that wetlands cover about 6% of the Earth.|is estimated|estimates|is estimating
GD The tiger is thought ___ in danger in many countries.|to be|being|be
GD The last Javan rhino in Viet Nam is believed ___ killed in 2010.|to have been|to be|being
GD It is reported ___ the river has been polluted.|that|what|to
GD Bees ___ to be vital for agriculture.|are known|know|are knowing
GD The species is said ___ extinct many years ago.|to have become|to become|becoming
GD ___ is believed that coral reefs could disappear by 2100.|It|There|This
GD Mangroves are thought ___ coastal villages from storms.|to protect|protecting|protect
RT Mangroves: the forests between land and sea
R Along the coasts of Viet Nam, from Quang Ninh in the north to Ca Mau in the south, grow some of the most remarkable ecosystems on Earth: mangrove forests. These trees can survive in salty water, and their tangled roots create a unique habitat where land and sea meet.
R Mangroves are thought to support an extraordinary variety of life. Their roots provide nurseries for young fish, crabs and shrimp, which grow up there before moving to the open sea. It is estimated that around three quarters of the fish caught in tropical regions depend on mangroves at some stage of their lives. Birds, monkeys and reptiles also live in these forests, forming complex food chains in which every species is interdependent.
R Mangroves also protect people. Their dense roots reduce the power of waves and storm surges, protecting coastal villages from flooding and erosion. Moreover, they are said to store up to four times more carbon than tropical rainforests, which makes them powerful allies against climate change.
R Sadly, these ecosystems have suffered greatly. During the second half of the twentieth century, Viet Nam is believed to have lost a large share of its mangrove forests because of war, shrimp farming and coastal development. Habitat loss has led to fewer fish, more erosion and greater damage from storms.
R In recent decades, replanting programmes have helped some areas recover. Can Gio, near Ho Chi Minh City, was almost completely destroyed during the war but has since been replanted and is now a UNESCO Biosphere Reserve. Its story shows that damaged ecosystems can recover when people work together.
RG remarkable=đáng chú ý; tangled=chằng chịt; extraordinary=phi thường; nurseries=nơi ươm, nơi sinh trưởng; crabs=cua; tropical=nhiệt đới; reptiles=bò sát; dense=dày đặc; surges=sóng dâng; erosion=sự xói mòn; allies=đồng minh; share=phần; development=sự phát triển; recover=phục hồi; Biosphere Reserve=Khu dự trữ sinh quyển
RQ Why are mangrove roots important for fish?|They provide nurseries for young fish|They provide food for birds|They clean the water
RQ How do mangroves protect people?|They reduce waves and storm surges|They produce electricity|They grow rice
RQ What happened to Can Gio during the war?|It was almost completely destroyed|It was untouched|It became a city
RQ What does Can Gio's story show?|Damaged ecosystems can recover|Mangroves cannot be replanted|Wars help nature
LT A field trip to Tram Chim
L Guide: Welcome to Tram Chim National Park. It's one of the most important wetlands in the Mekong Delta.
L Student: What's special about it?
L Guide: It's the home of the sarus crane, the tallest flying bird in the world. Sadly, it's believed that only a few visit each year now.
L Student: Why are there so few?
L Guide: Habitat loss, mostly. Farmland has replaced many wetlands. Invasive plants are also a problem.
L Student: Can anything be done?
L Guide: Yes. We're restoring natural water levels and removing invasive species. It's slow work, but the ecosystem is recovering.
LQ What is special about the sarus crane?|It is the tallest flying bird in the world|It is the smallest bird|It cannot fly
LQ What is the main reason there are so few cranes?|Habitat loss|Hunting|Cold weather
LQ What are they doing to help?|Restoring water levels and removing invasive species|Building new hotels|Feeding the cranes
WT Viết đoạn văn 140–170 từ giới thiệu một hệ sinh thái ở Việt Nam và tầm quan trọng của nó.
WP Hệ sinh thái nào, ở đâu, có loài gì
WP Vai trò với thiên nhiên và con người
WP Mối đe dọa và giải pháp
WP Dùng ít nhất 2 cấu trúc bị động tường thuật (It is believed that / is thought to …)
C Có ít nhất 2 cấu trúc bị động tường thuật~\b(it is (said|believed|thought|estimated|reported|known)\s+that|(is|are|was|were)\s+(said|believed|thought|estimated|reported|known)\s+to)\b~2
C Dùng ít nhất 3 từ của bài~\b(ecosystem|food chain|predator|prey|habitat|wetland|mangrove|invasive|pollinator|extinction|interdependent|keystone)\w*~3
C Có từ nối bổ sung hoặc kết quả~\b(moreover|furthermore|in addition|as a result|therefore)\b
WM 140
WX The Phong Nha-Ke Bang National Park in Quang Binh is one of the most important ecosystems in Viet Nam. It contains huge limestone caves and a large tropical forest, which are home to tigers, bears, langurs and hundreds of bird species. Many of these animals are interdependent, forming complex food chains in which predators and prey keep each other in balance. It is believed that some species living in the park have not yet been discovered. Moreover, the forest protects the local water supply and attracts many tourists, providing jobs for local people. However, the park faces several threats. Illegal hunting and logging continue in some areas, and the endangered red-shanked douc langur is thought to be losing parts of its habitat. Tourism, if poorly managed, could also damage the fragile caves. Therefore, the government should increase patrols and limit the number of visitors to sensitive areas. Protecting this ecosystem means protecting our own future.
S Wetlands are important ecosystems.
S It is believed that there are fewer than 100 saola left.
S Bees are known to pollinate many food crops.
S Mangrove forests protect the coast.
S All living things are interdependent.

# Careers in Science
W scientist|nhà khoa học|🧑‍🔬|She wants to become a scientist.
W laboratory|phòng thí nghiệm|🧪|He spends long hours in the laboratory.
W research|nghiên cứu|🔍|They are doing research on vaccines.
W hypothesis|giả thuyết|💭|The experiment tested his hypothesis.
W data|dữ liệu|📊|We collected data for six months.
W engineer|kỹ sư|👷|Software engineers are in high demand.
W biologist|nhà sinh vật học|🧬|The biologist studies insects.
W geneticist|nhà di truyền học|🧬|Geneticists study DNA.
W astronomer|nhà thiên văn học|🔭|The astronomer discovered a new comet.
W analytical|có tính phân tích|🧠|Scientists need analytical skills.
W curious|tò mò|🤔|A good scientist is always curious.
W groundbreaking|đột phá|🚀|Her research was groundbreaking.
G Động từ khuyết thiếu chỉ suy đoán
GB Hiện tại: must (chắc chắn là) · might / may / could (có thể là) · can't (chắc chắn không)
GL The lights are on. She *must be* in the lab. · He *can't be* a biologist. He hates insects.
GB Quá khứ: must / might / could / can't + have + V3
GL The results are wrong. Someone *must have made* a mistake.
GL She *can't have finished* the experiment already. It takes three days.
GE The sample must be contaminated. The results are strange.
GE He might be working late at the laboratory.
GE The dinosaurs may have died because of an asteroid.
GE She can't have seen the data yet. It was only sent an hour ago.
GD The experiment failed. Someone ___ a mistake.|must have made|must make|can't have made
GD He has studied stars for forty years. He ___ an expert.|must be|can't be|might have been
GD She ___ in the lab. I just saw her in the canteen.|can't be|must be|must have been
GD The data was only collected yesterday. They ___ it already.|can't have analysed|must have analysed|must analyse
GD I'm not sure where Tom is. He ___ at the library.|might be|must have|can't to be
GD The fossil ___ millions of years old.|must be|must have|can be being
GD The dinosaurs ___ because of a huge asteroid.|may have died|may die|must die
GD He ___ the email. He replied immediately.|must have read|can't have read|might read
RT Is a career in science right for you?
R When people imagine a scientist, they often picture someone in a white coat working alone in a laboratory. In reality, scientific careers are incredibly varied. Scientists work in hospitals, forests, oceans, factories, technology companies and even space.
R Consider Dr Hanh, a marine biologist who studies coral reefs in Nha Trang. She spends many days diving to collect data on how rising sea temperatures affect corals. "Some days, I come back and think: the reef must be suffering more than we expected," she says. "That's what motivates me to continue." Or take Kien, a young software engineer who develops apps that help farmers predict the weather. He never imagined that his love of coding could help agriculture.
R So what qualities do scientists need? Curiosity is probably the most important. Good scientists constantly ask "Why?" and "What if?" They also need analytical skills to interpret data, patience to repeat experiments and the ability to accept failure. Most experiments don't work the first time. When an experiment fails, scientists don't give up; they ask what might have gone wrong and try again.
R Science is also increasingly a team activity. Modern research often involves international teams of biologists, engineers, data scientists and doctors working together. Communication and teamwork skills are therefore essential.
R The demand for scientists is growing quickly, particularly in fields such as renewable energy, biotechnology, artificial intelligence and environmental science. In Viet Nam, the government is encouraging more students, especially girls, to study STEM subjects. If you are curious about the world and enjoy solving problems, a career in science might be the perfect choice for you.
RG picture=hình dung; varied=đa dạng; marine=thuộc biển; diving=lặn; motivates=thúc đẩy; predict=dự đoán; agriculture=nông nghiệp; qualities=phẩm chất; curiosity=sự tò mò; constantly=liên tục; interpret=diễn giải; failure=thất bại; increasingly=ngày càng; involves=bao gồm; biotechnology=công nghệ sinh học; STEM=khoa học, công nghệ, kỹ thuật, toán
RQ What does Dr Hanh study?|Coral reefs|Weather apps|Insects
RQ What does Kien develop?|Apps that help farmers predict the weather|Medicines|Robots for factories
RQ What do scientists do when an experiment fails?|Ask what went wrong and try again|Give up|Change careers
RQ Which fields have growing demand for scientists?|Renewable energy, biotechnology and AI|Only medicine|Only teaching
LT In the school laboratory
L Teacher: Why is your solution green, Lam? It should be blue.
L Lam: I don't know. I followed the instructions exactly.
L Teacher: Hmm. You must have added the wrong chemical. Check the bottle.
L Lam: Oh no, you're right. This is copper chloride, not copper sulphate.
L Teacher: These bottles look similar, so it's an easy mistake. Someone might have put them in the wrong place.
L Lam: Should I start again?
L Teacher: Yes, and this time, label your test tubes. A good scientist always records everything.
LQ What colour should the solution be?|Blue|Green|Red
LQ What did Lam do wrong?|He added the wrong chemical|He used too much water|He broke a test tube
LQ What does the teacher tell Lam to do this time?|Label his test tubes|Work faster|Ask a friend
WT Viết đoạn văn 140–170 từ về một nghề khoa học bạn quan tâm.
WP Nghề gì, công việc hằng ngày ra sao
WP Phẩm chất và kỹ năng cần có
WP Vì sao bạn phù hợp (hoặc chưa phù hợp)
WP Dùng ít nhất 2 động từ khuyết thiếu chỉ suy đoán (must / might / can't …)
C Có ít nhất 2 động từ khuyết thiếu chỉ suy đoán~\b(must|might|may|could|can't)\s+(not\s+)?(be|have)\b~2
C Dùng ít nhất 3 từ của bài~\b(scientist|laborator|research|hypothesis|data|engineer|biologist|geneticist|astronomer|analytical|curious|groundbreaking)\w*~3
C Có câu nêu ý định / mong muốn~\b(I want|I'd like|I would like|I hope|I plan|I dream)\b
WM 140
WX The scientific career I am most interested in is environmental engineering. Environmental engineers design systems to clean polluted water, reduce air pollution and manage waste. Their daily work might involve visiting factories, collecting data from rivers, analysing samples in a laboratory and writing reports for the government. I think this job must be very rewarding, because it directly improves people's health. However, it can't be easy, since engineers often work outdoors in difficult conditions and must solve complicated problems. To succeed, an environmental engineer needs strong analytical skills, a good knowledge of chemistry and biology, and the patience to repeat experiments many times. Teamwork is also essential, because projects usually involve many experts. I believe I may be suitable for this career. I am curious about how things work, and I enjoy science, especially chemistry. Last year, I did a small research project testing the water quality of the lake near my school. In the future, I hope to design low-cost water filters for rural communities.
S She wants to become a scientist.
S She must be in the lab.
S Someone must have made a mistake.
S A good scientist is always curious.
S Her research was groundbreaking.

# The World of Work
W workplace|nơi làm việc|🏢|The workplace is changing fast.
W remote work|làm việc từ xa|🏡|Remote work became common after 2020.
W freelancer|người làm tự do|💻|She works as a freelancer.
W employer|người sử dụng lao động|👔|Employers value good communication.
W employee|nhân viên|🧑‍💼|The company has five hundred employees.
W soft skills|kỹ năng mềm|🤝|Soft skills are as important as technical skills.
W job interview|phỏng vấn xin việc|🗣️|I have a job interview tomorrow.
W CV|sơ yếu lý lịch|📄|Send your CV to the company.
W internship|thực tập|🧑‍🎓|She did an internship at a bank.
W promotion|sự thăng chức|📈|He got a promotion last year.
W work-life balance|cân bằng công việc và cuộc sống|⚖️|A good work-life balance is important.
W automation|tự động hóa|🤖|Automation will replace some jobs.
G Động từ + V-ing / to-V khác nghĩa
GB remember / forget + V-ing (nhớ / quên việc đã làm) · + to-V (nhớ / quên việc phải làm)
GL I *remember sending* my CV. · *Remember to send* your CV.
GB stop + V-ing (thôi làm) · stop + to-V (dừng lại để làm việc khác)
GL He *stopped working* at six. · He *stopped to check* his email.
GB try + V-ing (thử làm xem sao) · try + to-V (cố gắng làm)
GL *Try updating* your CV. · I *tried to answer* every question.
GB regret + V-ing (hối tiếc đã làm) · regret + to-V (lấy làm tiếc phải thông báo)
GL I *regret not doing* an internship. · We *regret to inform* you that …
GE I'll never forget meeting my first boss.
GE Please remember to bring two copies of your CV.
GE She stopped to answer the phone during the meeting.
GE We regret to tell you that the position has been filled.
GD Please remember ___ the door when you leave the office.|to lock|locking|lock
GD I remember ___ the interviewer, but I can't recall her name.|meeting|to meet|meet
GD He stopped ___ when he got a better job offer.|freelancing|to freelance|freelance
GD On the way to work, she stopped ___ a coffee.|to buy|buying|buy
GD If your computer is slow, try ___ it.|restarting|to restart|restart
GD I tried ___ the report on time, but I couldn't.|to finish|finishing|finish
GD We regret ___ you that your application was unsuccessful.|to inform|informing|inform
GD I regret not ___ an internship when I was at university.|doing|to do|do
RT The changing world of work
R The world of work is changing faster than at any time in history. Many jobs that today's students will do in the future do not exist yet, while others are disappearing because of automation and artificial intelligence.
R One of the biggest changes in recent years has been the rise of remote work. Before 2020, working from home was rare in most companies. During the pandemic, millions of employees had to try working online, and many discovered they could be just as productive. Today, many companies offer hybrid arrangements, where staff spend part of the week in the office and part at home. Supporters say this improves work-life balance and saves commuting time. However, some workers feel lonely, and it can be harder to stop working when your office is your bedroom.
R The number of freelancers is also growing. Designers, writers, translators and programmers can now work for clients anywhere in the world through online platforms. Freelancing offers freedom and flexibility, but income can be unstable, and freelancers don't receive benefits such as paid holidays.
R What skills will employers look for in the future? Technical knowledge is still important, but many experts believe that soft skills will matter even more. Communication, teamwork, creativity, problem-solving and the ability to keep learning are difficult to automate. "I regret not learning to work in a team when I was a student," admits one manager. "Now it's the first thing I look for when I read a CV."
R For young people, the message is clear: remember to develop both technical and personal skills, and never stop learning.
RG automation=tự động hóa; pandemic=đại dịch; productive=năng suất; hybrid=kết hợp; arrangements=sự sắp xếp; commuting=đi lại (đến chỗ làm); clients=khách hàng; flexibility=sự linh hoạt; unstable=không ổn định; benefits=phúc lợi; creativity=sự sáng tạo; problem-solving=giải quyết vấn đề; automate=tự động hóa; admits=thừa nhận
RQ What did many employees discover during the pandemic?|They could be just as productive at home|They hated computers|They wanted to change jobs
RQ What is a disadvantage of freelancing?|Income can be unstable|There is no freedom|You can't work online
RQ What will matter even more in the future, according to experts?|Soft skills|Memorising facts|Working alone
RQ What does the manager regret?|Not learning to work in a team as a student|Reading CVs|Becoming a manager
LT A job interview
L Interviewer: Thank you for coming, Thao. Tell me about your experience.
L Thao: Last summer, I did an internship at a marketing company. I remember designing posters for a big campaign.
L Interviewer: What did you learn there?
L Thao: Mostly teamwork. I tried to share ideas in every meeting, even when I was nervous.
L Interviewer: Good. What would you say is your weakness?
L Thao: I sometimes forget to take breaks when I'm busy. I'm trying to improve my work-life balance.
L Interviewer: That's honest. We'll contact you by Friday. Please remember to send us your references.
LQ Where did Thao do her internship?|At a marketing company|At a bank|At a school
LQ What did Thao mostly learn?|Teamwork|Accounting|Programming
LQ What should Thao remember to send?|Her references|Her CV|Her photos
WT Viết đoạn văn 140–170 từ trả lời câu hỏi: Những kỹ năng nào quan trọng nhất cho thế giới việc làm tương lai?
WP Thế giới việc làm đang thay đổi thế nào
WP Hai hoặc ba kỹ năng quan trọng nhất, giải thích
WP Bạn đang chuẩn bị thế nào
WP Dùng ít nhất 2 cấu trúc remember / stop / try / regret / forget + V-ing / to-V
C Có ít nhất 2 cấu trúc remember / forget / stop / try / regret + V-ing hoặc to-V~\b(remember|remembers|remembered|forget|forgot|stop|stopped|try|tried|trying|regret|regretted)\s+(not\s+)?(to\s+[a-z]+|[a-z]+ing)\b~2
C Dùng ít nhất 3 từ của bài~\b(workplace|remote work|freelanc|employer|employee|soft skill|job interview|CV|internship|promotion|work-life balance|automation)\w*~3
C Có từ nối liệt kê (First / Second / Finally / In addition)~\b(first|firstly|second|secondly|finally|in addition|moreover)\b~2
WM 140
WX The world of work is changing rapidly because of automation and artificial intelligence. Many routine jobs are disappearing, while remote work and freelancing are becoming more common. In my opinion, three skills will be especially important for future employees. First, communication is essential. Whether you work in an office or online, you need to explain your ideas clearly and listen to others. Second, adaptability matters, because technology changes so quickly that workers will have to keep learning throughout their careers. People who stop learning will soon fall behind. Finally, creativity and problem-solving are difficult for machines to copy, so employers will value them highly. To prepare, I am trying to improve my soft skills by joining the debate club and leading group projects. I also remember to practise English every day, since it is the language of international business. Next summer, I plan to do an internship to gain real workplace experience. I don't want to regret wasting my teenage years.
S The workplace is changing fast.
S Please remember to bring two copies of your CV.
S She stopped to answer the phone.
S Soft skills are as important as technical skills.
S A good work-life balance is important.
`);
