# WEB APP "ENGLISH KIDS" — HƯỚNG DẪN

Web app cho bé tự học và ôn ở nhà. Nội dung bám đúng 8 Level của chương trình. App chạy **offline**: không cần internet, không cần cài đặt, không gửi dữ liệu đi đâu. Riêng tính năng **🎤 Luyện phát âm** (tắt sẵn, phụ huynh tự bật) có thể cần internet, xem mục bên dưới.

## Mở app
1. Mở thư mục `06_WEB_APP`, nhấp đúp file **`index.html`** (nên dùng **Chrome** hoặc **Edge**).
2. Lần đầu dùng: nhập tên bé, chọn con vật đại diện và Level phù hợp.
3. Dùng được trên máy tính, máy tính bảng hoặc điện thoại. Muốn mở trên máy tính bảng thì chép cả thư mục `06_WEB_APP` sang máy đó.

### Dùng trên điện thoại và máy tính bảng (Android, iPad, iPhone)
Điện thoại và máy tính bảng **chỉ cho dùng micro khi app được mở qua địa chỉ web `https://`**. Nếu chỉ mở file `index.html` trực tiếp thì không dùng được 🎤 Luyện phát âm. Vì vậy cần đưa app lên mạng **một lần**; sau đó mọi máy chỉ việc mở địa chỉ đó.

App là ứng dụng web cài được (PWA). Sau khi mở qua https, bạn cài được app lên màn hình chính, có biểu tượng riêng. App chạy được cả khi mất mạng, trừ phần chấm phát âm trực tuyến.

#### Bước 1 — Đưa app lên mạng (làm 1 lần trên máy tính)
**GitHub Pages (miễn phí):**
1. Tạo tài khoản tại **github.com**.
2. Bấm **New repository**, đặt tên ví dụ `englishkids`, chọn **Public** → **Create repository**.
3. Bấm **uploading an existing file**, kéo thả **toàn bộ nội dung bên trong** thư mục `06_WEB_APP` (`index.html`, `manifest.webmanifest`, `sw.js` và các thư mục `css`, `js`, `icons`) → **Commit changes**.
4. Vào **Settings → Pages**, mục *Branch* chọn `main` → **Save**.
5. Đợi 1–2 phút, bạn sẽ có địa chỉ dạng `https://<tên-tài-khoản>.github.io/englishkids/`.

**Cách khác: Netlify** (app.netlify.com/drop): đăng ký tài khoản, kéo thả thư mục `06_WEB_APP` vào trang là có địa chỉ https.

Thư mục `06_WEB_APP` không chứa dữ liệu cá nhân. Kết quả học của bé chỉ lưu trên từng máy.

Mỗi lần sửa nội dung app trên máy tính, hãy tải lại các file đã sửa lên GitHub/Netlify. Điện thoại và iPad sẽ tự nhận bản mới khi mở app lúc có mạng.

#### Bước 2a — Android (điện thoại, máy tính bảng)
1. Mở địa chỉ ở Bước 1 bằng **Chrome** → bấm menu **⋮** → **Cài đặt ứng dụng** hoặc **Thêm vào Màn hình chính**.
2. Mở app từ biểu tượng **English Kids**, tạo hồ sơ cho bé.
3. Vào **⚙️ Góc phụ huynh** → mục 🎤 Luyện phát âm:
   - chọn chế độ **Bật**;
   - bấm **🎤 Thử micro** → chọn **Cho phép** dùng micro;
   - chọn **Giọng phản hồi** → bấm **🔊 Nghe thử phản hồi**.

**Cài thêm (nên làm):**
- **Giọng đọc tiếng Anh và tiếng Việt:** Cài đặt → Hệ thống → Ngôn ngữ (và nhập liệu) → Chuyển văn bản thành giọng nói → Công cụ của Google → tải **English (United Kingdom/United States)** và **Tiếng Việt**. Có giọng tiếng Việt thì app khen/nhắc bé bằng tiếng Việt.
- **Nhận dạng giọng nói ngoại tuyến (tùy chọn):** trong ứng dụng Google → Cài đặt → Giọng nói → Nhận dạng giọng nói ngoại tuyến → tải **English**. Tên mục có thể khác nhau tùy dòng máy. Nếu không có mục này thì phần chấm phát âm cần internet.

**Nếu 🎤 báo lỗi micro:** bấm 🔒 cạnh địa chỉ trang → Quyền → Micrô → Cho phép. Hoặc vào Cài đặt điện thoại → Ứng dụng → Chrome → Quyền → Micrô → Cho phép.

#### Bước 2b — iPad và iPhone
1. Mở địa chỉ ở Bước 1 bằng **Safari**. Trên iPad nên dùng Safari, không dùng Chrome.
2. **Bật Đọc chính tả**, vì Safari dùng tính năng này để nhận dạng giọng nói: **Cài đặt → Cài đặt chung → Bàn phím → bật “Đọc chính tả”**.
3. Bấm nút **Chia sẻ** (ô vuông có mũi tên lên) → **Thêm vào Màn hình chính** → **Thêm**.
4. Mở app từ biểu tượng **English Kids**, tạo hồ sơ cho bé.
5. Vào **⚙️ Góc phụ huynh**, bật Luyện phát âm và bấm **🎤 Thử micro** như ở Android. Khi máy hỏi quyền micro, chọn **Cho phép**.
6. **Cài giọng đọc:** Cài đặt → Trợ năng → **Nội dung được đọc** → **Giọng nói** → tải một giọng **Tiếng Anh** và một giọng **Tiếng Việt** (ví dụ Linh). Sau đó tắt hẳn app rồi mở lại.

**Lưu ý trên iPad/iPhone:**
- Nhận dạng giọng nói đi qua máy chủ của Apple nên **cần internet**.
- Nếu mở app từ biểu tượng trên Màn hình chính mà 🎤 không hoạt động, hãy mở app ngay trong **Safari**. Trên một số phiên bản iOS, nhận dạng giọng nói chỉ chạy trong Safari. Phần này chưa được thử trên iPad thật.
- Nếu đã cho phép micro mà vẫn lỗi: Cài đặt → Safari → **Micrô** → chọn **Hỏi** hoặc **Cho phép**. Kiểm tra cả **Cài đặt → Thời gian sử dụng → Giới hạn nội dung & quyền riêng tư**: micro không được bị chặn.
- **Không nghe thấy tiếng đọc / lời khen** (bé nói được nhưng máy không nói lại):
  1. Gạt tắt **chế độ im lặng** (công tắc bên hông, hoặc nút Tác vụ trên iPhone 15 Pro trở lên) và tăng âm lượng bằng nút bên hông trong lúc app đang đọc.
  2. **Chạm vào màn hình một lần** trước khi bé học: iPhone chỉ cho trang web phát tiếng sau khi đã có cú chạm. Từ bản 1.6, app tự "mở khóa" âm thanh ở mỗi lần chạm.
  3. Nếu tiếng **rất nhỏ** sau khi dùng 🎤: iPhone đang cho tiếng ra loa nghe gọi (loa trên đầu máy). Bản 1.6 đã tự chuyển tiếng về loa ngoài sau khi micro tắt; nếu vẫn nhỏ, khóa màn hình rồi mở lại hoặc tải lại trang.
  4. Cài giọng đọc tiếng Anh và tiếng Việt (bước 6 ở trên), rồi tắt hẳn Safari và mở lại.
  5. Dùng **Safari** và cập nhật iOS mới nhất. Chrome trên iPhone cũng dùng bộ máy của Safari nhưng hay gặp lỗi âm thanh hơn.
  6. Vào ⚙️ Góc phụ huynh → bấm **🔊 Nghe thử**: nghe được tiếng “ting” và câu “Hello…” là loa đã hoạt động.

#### Lưu ý chung khi bé dùng trên điện thoại/máy tính bảng
- Đợi chữ chuyển sang **xanh “👂 Con nói đi!”** rồi mới nói. Nói to, rõ, gần máy, ở chỗ yên tĩnh.
- Khi đọc cả đoạn, đọc xong thì bấm **⏹**.
- Mỗi máy lưu kết quả riêng. Dùng cả điện thoại lẫn iPad thì phải tạo hồ sơ bé trên từng máy.
- Nếu bé nói đúng mà máy hay chấm sai, chọn **Mức chấm: Dễ** trong ⚙️.

**Cách khác khi không muốn đưa app lên mạng:** chạy máy chủ nhỏ trên máy tính rồi mở bằng điện thoại, máy tính bảng cùng mạng Wi-Fi. Cách này **không dùng được micro** (vì không phải https); các phần còn lại vẫn dùng được.

**Giọng đọc** dùng giọng tiếng Anh có sẵn của máy. Nếu bấm 🔊 mà không nghe thấy gì, vào **⚙️ Góc phụ huynh**: app sẽ báo nếu máy chưa có giọng tiếng Anh và hướng dẫn cách cài. Ở đó bạn cũng chọn được giọng và tốc độ đọc.

## Nội dung theo Level
| Level | Hoạt động trong app |
|---|---|
| **L1–L3** (3–5 tuổi) | Mỗi Unit có: 📖 Học từ (tranh + giọng đọc) · 👂 Nghe và chọn hình · 🃏 Lật hình · 🎵 Chant (nghe cả bài hoặc nói theo từng câu) · 📚 Truyện big book của Unit |
| **L3** thêm | 🔤 Thẻ âm 26 chữ cái kèm chant · Trò nghe – chọn âm |
| **L4–L5** (6–7 tuổi) | Thẻ âm Phonics · Bộ từ theo từng tuần, mỗi bộ 3 trò: chạm âm – đọc từ / nghe – chọn từ / xếp từ · 100 từ thường gặp (10 nhóm) · 12 truyện tập đọc (chạm vào từ để nghe) |
| **L6–L8** (8–10 tuổi) | Mỗi Unit có: 📖 Học từ kèm nghĩa tiếng Việt · ❓ Đố nghĩa (Anh → Việt và Việt → Anh) · ✍️ Chính tả · 📰 Bài đọc có câu hỏi và đáp án (ở các Unit có bài đọc) |
| **L7–L8** Unit 8 | **Movers Mission / Flyers Mission**: 12 từ hay viết sai chính tả trong bài thi, dùng để ôn trước thi thử |
| **Mọi Level** (khi bật 🎤) | 🎤 Luyện phát âm trong mỗi Unit · nút 🎤 trong thẻ Học từ · 🎤 Nói, máy chấm trong Chant · 🎤 Con đọc – máy nghe ở bộ từ Phonics, từ thường gặp, truyện tập đọc và bài đọc L6–L8 · ô **Từ con cần luyện lại** |

**Phần thưởng:** mỗi hoạt động được 1–3 ⭐ (giữ lại kết quả cao nhất). Cứ 5 ⭐ bé được một sticker mới trong **Sổ sticker** (bấm ô ⭐ trên thanh trên cùng).

## Góc phụ huynh (⚙️)
Phải giải một phép nhân nhỏ mới vào được, để bé không tự bấm vào. Trong đó có:
- Kết quả học của từng bé: số hoạt động đã chơi, số sao theo từng Level, lần học gần nhất.
- Đổi Level, xóa điểm hoặc xóa hồ sơ của bé.
- Chọn giọng đọc, tốc độ đọc, bật/tắt tiếng “ting” khi trả lời đúng/sai.
- Chọn **lời khen/nhắc**: tiếng Việt, tiếng Anh, tự động hoặc tắt; bấm **🔊 Nghe thử lời khen/nhắc** để nghe trước. Cài đặt này áp dụng cho cả trò chơi lẫn luyện phát âm.
- Bật/tắt **🎤 Luyện phát âm**, chọn giọng chấm (Anh–Mỹ / Anh–Anh), mức chấm, thử micro, tải gói nhận dạng về máy (nếu trình duyệt hỗ trợ), xem danh sách từ mỗi bé hay đọc chưa đúng.

Kết quả được lưu trong trình duyệt của máy đang dùng. Đổi máy hoặc xóa dữ liệu trình duyệt thì kết quả sẽ mất.

## 🎁 Sao, xu và đổi quà
Bấm nút **⭐ · 🪙** trên thanh trên cùng (hoặc thẻ **Nhiệm vụ hôm nay** ở trang chính) để vào **Quà của con**.

- **⭐ Sao** là tiến độ học: mỗi hoạt động giữ số sao cao nhất (1–3). Sao **không bao giờ bị trừ**. Mỗi 5 ⭐ con được tặng 1 sticker.
- **🪙 Xu** con kiếm mỗi lần học xong một bài, dùng để đổi quà:

| Cách kiếm xu | Số xu |
|---|---|
| Học xong một bài | bằng số ⭐ của lần đó (1–3). Chơi lại cùng bài quá 3 lần trong ngày thì được ít hơn, quá 5 lần thì không được thêm |
| Bài làm lần đầu | +2 |
| Xong **Nhiệm vụ hôm nay** (học 3 bài bất kỳ) | +5 |
| Huy hiệu mới | +5 (chuỗi 3/7/14/30 ngày: +10/20/30/50) |

Mỗi ngày con kiếm tối đa 60 xu. Hồ sơ cũ được tặng sẵn số xu bằng số sao đã có.

**Con dùng xu để:**
- **🎁 Mở hộp quà** (10 🪙): chọn album, mở hộp, nhận một sticker bất ngờ. Có 7 album, mỗi album 12 sticker (Động vật, Biển xanh, Khu vườn, Đồ ăn ngon, Vũ trụ, Vui chơi, Thần tiên). Đủ một album thì được 🏆.
- **🏪 Đổi quà thật** do bố mẹ đặt. Con bấm đổi thì xu bị trừ và quà chuyển sang *Chờ bố mẹ trao*.

**🔥 Chuỗi ngày học:** đếm số ngày con học liên tiếp. Con được nghỉ 1 ngày mà không mất chuỗi; nghỉ 2 ngày liền thì chuỗi bắt đầu lại.

**🏅 Huy hiệu:** bài học đầu tiên, 50/100/300 sao, chuỗi 3/7/14/30 ngày, 10 lần xong nhiệm vụ, sưu tầm 20/50 sticker, đủ từng album.

**Bố mẹ quản lý trong ⚙️ Góc phụ huynh → 🎁 Quà thật:**
- Thêm quà (biểu tượng, tên, giá xu) hoặc bấm một gợi ý có sẵn. Con chăm học mỗi ngày kiếm khoảng 10–20 🪙, nên quà 15–30 🪙 đổi được sau 1–2 ngày, quà lớn 60–100 🪙 sau vài tuần.
- Khi con đổi quà: trao quà rồi bấm **✔ Đã trao**, hoặc **Hoàn xu** nếu hủy.
- **＋10 🪙 thưởng thêm** khi con có cố gắng đặc biệt.
- *Xóa điểm* sẽ xóa cả sao, xu, sticker và huy hiệu của con.

**Lời khuyên:** nên chọn quà là trải nghiệm cùng con (đọc truyện, đi công viên) hơn đồ ăn hay đồ chơi; luôn khen cụ thể sự cố gắng của con khi trao quà; khi con đã có thói quen học thì giãn dần quà thật, để sticker và lời khen giữ hứng thú.

## 🗣️ Lời khen/nhắc khi con chơi
Trong các trò chơi, máy nói lời khen khi con làm đúng và nhắc nhẹ khi con làm sai:

| Trò chơi | Làm đúng | Làm sai |
|---|---|---|
| **Nghe và chọn**, Nghe – chọn từ, Chọn âm | “Đúng rồi! Con giỏi quá!”, “Chính xác!”, “Tuyệt vời!”… rồi sang câu sau | “Sai rồi, con nghe lại và chọn lại nhé.” + đọc lại từ. Ô đã chọn sai bị mờ đi để con không chọn lại |
| **Lật hình** | Đọc từ trên thẻ + “Giống nhau rồi! Giỏi quá!”; tìm hết cặp: “Xong rồi! Con làm tốt lắm!” | Đọc từ trên thẻ + “Không giống rồi, lật lại nào!” |
| **Xếp từ**, **Chính tả** | Đọc cả từ + lời khen | “Chưa đúng, con thử chữ khác nhé.” (không nhắc dồn khi con bấm sai liên tiếp) |
| Màn **Hoàn thành** | “Giỏi lắm!”, “Con giỏi quá!”, “Xuất sắc!” theo số sao | |

Máy chưa có giọng tiếng Việt thì lời khen/nhắc bằng tiếng Anh (“Great job!”, “Oops! Try again.”). Muốn yên lặng thì chọn **Tắt** trong ⚙️: máy chỉ còn tiếng “ting” và vẫn đọc từ tiếng Anh.

## 🎤 Luyện phát âm (máy nghe bé nói)

Bé bấm 🎤 và nói một từ, một câu chant hoặc đọc to một trang truyện. App so điều trình duyệt nghe được với từ/câu mẫu và báo:

| Kết quả | Nghĩa là |
|---|---|
| 🎉 **Đúng rồi** | Máy nghe ra đúng từ mẫu |
| 👍 **Gần đúng** | Máy nghe ra một từ rất giống (ví dụ *ca* thay cho *cat*). Có gợi ý sửa |
| 💪 **Chưa đúng** | Máy nghe ra từ khác hẳn, hoặc không nghe rõ |

Khi đọc cả câu hay cả đoạn, từ đọc đúng được tô **xanh**, từ máy không nghe ra được tô **đỏ** (chạm vào để nghe lại). Gợi ý sửa dựa trên các lỗi hay gặp của trẻ Việt: nuốt âm cuối, bỏ đuôi -s, chèn "ờ" vào giữa hai phụ âm, *th*, *sh*, *z*, nguyên âm ngắn – dài (*ship / sheep*).

**Cách bật:** ⚙️ Góc phụ huynh → mục *Luyện phát âm* → chọn chế độ → bấm **🎤 Thử micro**. Lần đầu trình duyệt sẽ hỏi quyền dùng micro: bấm **Cho phép**.

| Chế độ | Ý nghĩa |
|---|---|
| **Tắt** (mặc định) | Không dùng micro. Các ô 🎤 vẫn hiện, khi bấm sẽ nhắc bố mẹ bật (riêng nút 🎤 trong thẻ Học từ thì ẩn) |
| **Bật – chấm trên máy nếu được** | Nếu trình duyệt có gói nhận dạng tiếng Anh trên máy thì chấm ngay trên máy (không cần internet). Nếu không có, trình duyệt gửi âm thanh tới dịch vụ nhận dạng của hãng trình duyệt (Google với Chrome, Microsoft với Edge, Apple với Safari) và **cần internet** |
| **Bật – chỉ chấm trên máy** | Không bao giờ gửi giọng nói ra ngoài. Chỉ dùng được khi trình duyệt có gói nhận dạng trên máy; nếu có nút **⬇️ Tải gói nhận dạng về máy** thì bấm để tải một lần |

**Quyền riêng tư:** app không ghi âm và không lưu giọng nói. App chỉ lưu (trong trình duyệt của máy này) danh sách từ bé hay đọc chưa đúng, để hiện ô *Từ con cần luyện lại* và báo cho bố mẹ.

**Trình duyệt:** Chrome hoặc Edge trên máy tính, **Chrome trên Android** (mở qua https), Safari trên iPad/iPhone (bật Đọc chính tả). Xem mục *Dùng trên điện thoại và máy tính bảng*. Firefox chưa hỗ trợ (nút 🎤 sẽ không hiện). Trên máy tính, mở app bằng cách nhấp đúp `index.html` cũng dùng được, nhưng trình duyệt có thể hỏi quyền micro mỗi lần mở lại.

**Máy nói lại kết quả:** sau khi chấm, app khen hoặc nhắc bằng giọng nói rồi đọc lại mẫu khi chưa đúng:

| Kết quả | Tiếng Việt (khi máy có giọng Việt) | Tiếng Anh |
|---|---|---|
| Đúng | “Chính xác! Giỏi lắm!”, “Đúng rồi! Tuyệt vời!” | “Excellent!”, “Great job!” |
| Gần đúng (L1–L3 tính là đạt) | “Gần đúng rồi! Giỏi lắm!” | “Almost! Good job!” |
| Gần đúng | “Gần đúng rồi! Con nghe lại và thử thêm lần nữa nhé.” + đọc mẫu | “Almost! Listen and try again.” + đọc mẫu |
| Chưa đúng | “Chưa đúng rồi. Con nghe lại nhé.” + đọc mẫu | “Not quite. Listen again.” + đọc mẫu |
| Đọc cả đoạn | “Con đọc đúng 14 trên 16 từ. Con luyện thêm các từ này nhé: …” | “You read 14 out of 16 words…” |
| Không nghe thấy | “Máy chưa nghe rõ. Con nói to hơn một chút nhé.” | “I can't hear you…” |

Chọn tiếng Việt, tiếng Anh hoặc tắt ở ⚙️ → *Lời khen/nhắc khi con chơi và khi con nói*; bấm **🔊 Nghe thử lời khen/nhắc** để nghe trước.

**Trên điện thoại Android, app đã xử lý riêng mấy điểm:**
- Micro bật chậm và có tiếng bíp: màn hình hiện **⏳ Chờ micro một chút…**, rồi mới đổi sang **👂 Con nói đi!** khi micro thật sự đang thu. Dặn bé đợi chữ xanh mới nói.
- Android tự ngắt nghe khi bé ngừng một chút: lúc đọc cả đoạn, app tự nghe tiếp nhiều lượt rồi ghép lại. Bé đọc xong thì bấm **⏹**.
- Trong lúc bé nói, app hiện ngay chữ máy đang nghe được; khi đọc cả đoạn, từ đọc đúng được tô xanh dần.
- Nút 🎤 to hơn trên màn hình nhỏ.

**Nên biết trước khi dùng:**
- Đây là kiểu chấm **"máy có nghe ra đúng từ không"**, chưa phải chấm từng âm như giáo viên. Bé có thể nói hơi lệch mà máy vẫn đoán ra từ đúng, hoặc nói đúng mà máy nghe nhầm.
- Máy nhận dạng giọng **trẻ nhỏ** kém hơn giọng người lớn, nhất là bé 3–5 tuổi. Vì vậy L1–L3 dùng mức chấm **Dễ** (gần đúng cũng được khen).
- Từ rất ngắn đứng một mình (*a, the, I*) và tên riêng (*Bin, Mai*) hay bị nghe nhầm. Kết quả các từ này chỉ để tham khảo.
- Ngồi chỗ yên tĩnh, nói gần micro, nói rõ và không quá nhanh.
- Hãy coi đây là trò chơi luyện nói. Không dùng kết quả để chấm điểm hay so sánh các bé.

## Gợi ý sử dụng
- Mỗi ngày chỉ nên học 10–15 phút (3–5 tuổi) hoặc 15–20 phút (6–10 tuổi). Bé dưới 6 tuổi nên có người lớn ngồi cùng.
- Học trên lớp trước, rồi về nhà ôn đúng Unit đang học trên lớp.
- Với L4–L5: để bé **tự đọc trước**, chỉ bấm 🔊 khi bé bí. Máy đọc cả từ chứ không phát âm từng âm riêng lẻ, nên người lớn hoặc cô giáo cần làm mẫu âm (xem file Trình tự Phonics).

## Sửa hoặc thêm nội dung
- **Từ vựng, chant, âm, từ thường gặp:** sửa file `js/data.js` (mẫu ghi ở đầu mỗi phần).
- **Truyện và bài đọc:** sửa trong `05_HOC_LIEU`, sau đó chạy lệnh bên dưới để cập nhật `js/stories.js`:
  ```
  python tools/build_stories.py
  ```
- Hình minh họa dùng emoji của hệ điều hành, nên mỗi máy có thể hiện hơi khác nhau.

## Giới hạn hiện tại
- Luyện phát âm chỉ chấm theo từ (máy có nghe ra đúng từ không), chưa chấm được từng âm, trọng âm hay ngữ điệu. Cần Chrome/Edge/Safari; chế độ trực tuyến cần internet. Trên Android và iPad/iPhone phải mở qua https.
- Phần xử lý riêng cho Android mới được thử bằng bộ nhận dạng giả lập, chưa thử trên điện thoại thật. Phần dùng trên iPad/iPhone chưa được thử trên máy thật.
- L4–L5 chưa có trò cho từ vựng chủ đề (chỉ có Phonics).
- Unit 8 của L7/L8 mới có bộ từ ôn thi, chưa có bài đọc. Đề kiểm tra in trên giấy nằm trong `04_GIAI_DOAN_3_8-10_TUOI` (file 07–09).
- Chưa đồng bộ kết quả giữa các máy.
