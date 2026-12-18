/* Truyện tranh cho 6 Unit mới (3.4) của L1–L3. Viết tay, thêm vào BIGBOOK sau khi stories.js nạp xong.
   Hình của từng trang được app tự ghép từ các từ trong câu chữ (xem scene()). */
const S2 = (level, unit, title, pages, questions) => BIGBOOK.push({ level, unit, title, pages: pages.map(([pic, text]) => ({ pic, text })), questions });

S2('L1', 9, "Teddy's Home", [
  ['Teddy mở cửa vào nhà', 'Teddy opens the door.'],
  ['Teddy nhìn ra cửa sổ', 'Teddy looks at the window.'],
  ['Teddy ngồi trên ghế', 'Teddy sits on the chair.'],
  ['Teddy bật đèn', 'Teddy turns on the lamp.'],
  ['Đồng hồ chỉ giờ ngủ', 'Look! The clock says bedtime.'],
  ['Teddy nằm trên giường', 'Teddy is in bed. Goodnight!']
], ['Is Teddy in bed?', 'What can you see?']);

S2('L1', 10, 'Teddy and the Rain', [
  ['Mặt trời lên, Teddy vui', 'The sun is up. Teddy is happy.'],
  ['Mây đen kéo đến, mưa rơi', 'A cloud comes. Rain, rain, rain!'],
  ['Teddy chạy tới gốc cây', 'Teddy runs to the tree.'],
  ['Mưa tạnh, cầu vồng hiện ra', 'The rain stops. Look! A rainbow!'],
  ['Bông hoa dưới cầu vồng', 'A flower is under the rainbow.'],
  ['Trăng lên, Teddy đi ngủ', 'The moon is up. Goodnight, Teddy!']
], ['Is it sunny?', 'What do you see in the sky?']);

S2('L2', 9, "Where's Mummy?", [
  ['Bin đi tìm mẹ', "Bin looks for Mummy. \"Mummy, where are you?\""],
  ['Bin nhìn vào phòng ngủ', "Bin looks in the bedroom. \"Is Mummy here?\" No, she isn't."],
  ['Bin nhìn vào nhà bếp', "Bin looks in the kitchen. \"Is Mummy here?\" No, she isn't."],
  ['Bin nhìn vào phòng tắm', "Bin looks in the bathroom. \"Is Mummy here?\" No, she isn't."],
  ['Mẹ đang tưới hoa ngoài vườn', '\"Is she in the garden?\" Yes! Mummy is in the garden.'],
  ['Mẹ ôm Bin', "\"Mummy, I love you!\" \"I love you too, Bin.\""]
], ['Where is Mummy?', 'Is Mummy in the kitchen?']);

S2('L2', 10, 'Mai in the Garden', [
  ['Mai bước vào vườn nắng', 'Mai goes into the garden. It is sunny.'],
  ['Con ong bay quanh', 'She sees a bee. "Buzz, buzz!"'],
  ['Bươm bướm đậu trên hoa', 'A butterfly sits on a flower.'],
  ['Con kiến bò trên lá', 'Look! An ant is on a leaf.'],
  ['Con nhện trên cây, Mai sợ', 'A spider is on the tree. "Oh no!" Mai is scared.'],
  ['Bọ rùa đậu trên tay Mai', 'A ladybird sits on her hand. "Hello, ladybird!"']
], ['Is Mai scared?', 'What is on the leaf?']);

S2('L3', 9, "Teddy's Busy Day", [
  ['Mẹ gọi Teddy dậy', '"Wake up, Teddy!" says Mum.'],
  ['Teddy mặc đồ và ăn sáng', 'Teddy gets dressed. He eats breakfast with Mum.'],
  ['Teddy và Bin đi học', 'He goes to school with Bin.'],
  ['Hai bạn chơi ở công viên', 'After school, they play in the park.'],
  ['Teddy làm bài tập ở bàn', 'At home, Teddy does his homework. His book is on the desk.'],
  ['Teddy ăn tối, tắm rồi đi ngủ', 'Teddy has dinner, takes a bath and goes to bed. Goodnight, moon!']
], ['What does Teddy do after school?', 'When does Teddy go to bed?']);

S2('L3', 10, 'The Magic Words', [
  ['Teddy đòi kẹo', 'Teddy wants a sweet. "Give me a sweet!"'],
  ['Mai lắc đầu', 'Mai says, "Say the magic word, Teddy."'],
  ['Teddy xin kẹo lịch sự', '"Please!" says Teddy. Mai gives him a sweet.'],
  ['Teddy cảm ơn', '"Thank you, Mai!" "You\'re welcome!"'],
  ['Teddy va vào Bin và xin lỗi', 'Oh no! Teddy bumps into Bin. "Sorry, Bin!" "That\'s OK."'],
  ['Teddy xếp hàng chờ, cô khen', 'Now Teddy waits in line. He is kind. "Good job, Teddy!"']
], ['What are the magic words?', 'Is Teddy kind?']);
