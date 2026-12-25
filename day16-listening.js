// Each block contains one short recording. Each question links to the line that explains it.
const day16Listening = [
`Mai|I was at the library yesterday morning. I got there at eight fifteen.
Mai|My study group was in room thirteen, on the second floor.
Mai|There were six of us. We were there until eleven.
Where was Mai yesterday morning?|At the library|At home|At a café|1|Nghe tên địa điểm trước giờ đến.
When did she arrive?|8:15|8:50|8:05|1|Phân biệt đuôi -teen và -ty.
Which room was the group in?|13|30|3|2|Phân biệt số phòng và số tầng.
How many people were in the group?|6|11|2|3|Nghe số chỉ cả nhóm, kể cả Mai.`,

`Ben|Did you work last Saturday?
Linh|Yes, I helped my aunt at her café. I started at nine thirty.
Ben|Was it busy?
Linh|Very! I served twenty sandwiches before lunch. I finished at two fifteen.
Ben|Did you walk home?
Linh|No, I waited for the bus. It was raining.
Who owned the café?|Linh's aunt|Ben|Linh's sister|2|Nghe từ chỉ người thân sau my.
What time did Linh start work?|9:30|9:13|9:15|2|Chú ý động từ started.
How many sandwiches did she serve before lunch?|20|12|22|4|Nghe số ngay trước sandwiches.
How did she get home?|By bus|On foot|By bike|6|Nghe lời đính chính sau No.`,

`Alex|Last month I went to the beach with my brother. We took the train.
Alex|We left at six forty in the morning. Each ticket cost fifteen dollars and fifty cents.
Alex|We swam for an hour and then we had lunch. I ate fish and rice.
When did Alex go to the beach?|Last month|Last week|Yesterday|1|Nghe cụm thời gian mở đầu.
How did the brothers travel?|By train|By car|By plane|1|Chú ý phương tiện sau took.
What did one ticket cost?|$15.50|$50.15|$15.15|2|Ghi riêng số đô la và số xu.
What did Alex do before lunch?|He went swimming.|He went shopping.|He took a nap.|3|Nghe hành động trước and then.`,

`Nina|Where did you go after class yesterday?
Tom|I went to the market. I needed a bag for my laptop.
Nina|Did you buy the black one we saw last week?
Tom|No, that one was forty dollars. I found a blue one for twenty eight dollars and ninety cents.
Nina|Did you get back in time for dinner?
Tom|Yes, I got home at six ten.
Why did Tom go to the market?|To buy a laptop bag|To buy a laptop|To get dinner|2|Phân biệt đồ cần mua và đồ bỏ vào túi.
What colour was the bag he chose?|Blue|Black|Brown|4|Chú ý chiếc túi sau I found.
How much was the bag Tom chose?|$28.90|$40.00|$28.19|4|Bỏ qua giá của chiếc túi đầu tiên.
When did Tom get home?|6:10|6:20|6:50|6|Nghe giờ về nhà trong câu cuối.`,

`Lan|Our new English class meets twice a week, on Tuesdays and Thursdays.
Lan|On Tuesdays we start at seven fifteen in the evening. On Thursdays we start at seven fifty.
Lan|Both classes are in room fourteen. Please bring a notebook.
How often does the class meet?|Twice a week|Every day|Once a week|1|Nghe tần suất trước khi nghe tên các thứ.
Which days are the classes on?|Tuesday and Thursday|Monday and Tuesday|Thursday and Friday|1|Hai thứ đều bắt đầu bằng âm gần giống nhau.
When does the Thursday class start?|7:50 p.m.|7:15 p.m.|7:05 p.m.|2|Chú ý giờ học thứ hai được nhắc đến.
Which room should students go to?|14|40|4|3|Nghe số sau room.`,

`Leo|Is your birthday on June thirteenth, Kim?
Kim|No, it's on June thirtieth. But my party is on July second.
Leo|What time should I come?
Kim|Around five forty five. Dinner is at six thirty. Can you bring some ice?
Leo|Sure. See you then!
When is Kim's birthday?|June 30|June 13|July 2|2|Nghe ngày Kim nói sau khi sửa lời Leo.
When is the party?|July 2|June 30|July 12|2|Phân biệt sinh nhật với ngày tổ chức tiệc.
When should Leo arrive?|5:45|6:30|5:15|4|Nghe thời điểm sau Around.
What should Leo bring?|Ice|A cake|Juice|4|Chú ý lời nhờ sau giờ ăn.`,

`Sam|I visited my cousins in Canada last winter. I arrived on January twenty first.
Sam|It was snowy and very cold. We stayed inside in the morning.
Sam|At two thirty we went outside and made a snowman. We took twelve photos.
Which season was it in Canada?|Winter|Autumn|Spring|1|Nghe từ chỉ mùa sau last.
When did Sam arrive?|January 21|January 12|January 31|1|Nghe cả hai phần của số thứ tự.
What was the weather like?|Cold and snowy|Warm and sunny|Cool and rainy|2|Tìm hai từ miêu tả thời tiết.
How many photos did they take?|12|20|2|3|Chú ý danh từ sau con số cuối.`,

`Zoe|Are we still going to the lake on Sunday?
Max|Yes, but the weather report says rain in the afternoon. Let's leave at eight instead of ten.
Zoe|Good idea. How much is the bus ticket?
Max|Three dollars and twenty five cents each. The last bus home leaves at four fifteen.
Which day are they going to the lake?|Sunday|Saturday|Monday|1|Nghe tên thứ trong câu hỏi đầu.
When might it rain?|In the afternoon|In the evening|In the morning|2|Nghe buổi trong ngày sau rain.
What is the new departure time?|8:00|10:00|4:15|2|Giờ mới đứng trước instead of.
How much is one bus ticket?|$3.25|$3.50|$2.35|4|Nghe giá cho mỗi người, trước each.`,

`Anna|At six yesterday evening, I was still at work. I was helping a customer.
Anna|My brother was waiting outside the shop. He was reading a book.
Anna|We left at six thirty five and had noodles across the street.
Where was Anna at six?|At work|On a bus|At home|1|Chú ý nơi Anna vẫn còn ở lúc sáu giờ.
Who was Anna helping?|A customer|Her brother|A friend|1|Nghe danh từ sau helping.
What was her brother doing outside?|Reading|Eating|Cooking|2|Nghe hành động đi kèm việc chờ đợi.
When did they leave?|6:35|6:25|6:05|3|Chú ý thời điểm sau left.`,

`Mike|I called twice last night. Were you sleeping?
Hoa|No, I was in the kitchen. I was making soup at seven.
Mike|And at eight fifteen?
Hoa|I was washing the dishes. My phone was in my bag, so I didn't hear it.
How many times did Mike call?|Two|Three|One|1|Nghe từ chỉ số lần sau called.
What was Hoa making at seven?|Soup|Tea|A cake|2|Chú ý món ăn Hoa nhắc đến.
When was Hoa washing the dishes?|8:15|8:50|7:00|3|Nghe mốc giờ trong câu hỏi thứ hai của Mike.
Where was Hoa's phone?|In her bag|On her desk|On her bed|4|Chú ý nguyên nhân Hoa không nghe điện thoại.`,

`David|On Friday I was cycling to school when it started to rain.
David|I stopped at a little shop at seven twenty. I bought a raincoat for eight dollars and sixty cents.
David|The rain stopped ten minutes later. I got to class at seven fifty.
How was David travelling when it started to rain?|By bike|By bus|On foot|1|Nghe động từ đuôi -ing trước when.
When did he stop at the shop?|7:20|7:50|7:12|2|Phân biệt giờ dừng lại và giờ đến lớp.
How much did his raincoat cost?|$8.60|$8.16|$6.80|2|Chú ý âm cuối của số xu.
How long after he stopped did the rain stop?|10 minutes|20 minutes|30 minutes|3|Nghe khoảng thời gian trước later.`,

`Eva|What was everyone doing at four on Saturday?
Dan|We were getting ready for the school fair. I was putting up posters while May was selling tickets.
Eva|How much were the tickets?
Dan|Two dollars each. She sold thirty tickets while I was outside.
Eva|And when did the fair start?
Dan|At half past four.
What was Dan putting up?|Posters|Lights|Photos|2|Nghe việc Dan làm trước while.
Who was selling tickets?|May|Dan|Eva|2|Nghe tên người đứng sau while.
How many tickets did she sell?|30|13|2|4|Phân biệt số vé và giá mỗi vé.
When did the fair begin?|4:30|4:00|5:30|6|Đổi half past sang giờ và phút.`,

`Luke|I'm at the supermarket. Do we need any fruit?
Ann|Yes, get six apples and a kilo of oranges, please.
Luke|How about bread?
Ann|There's a loaf at home. But we don't have any milk. Can you get two cartons?
How many apples does Ann want?|6|2|4|2|Nghe số đứng trước apples.
Which fruit does Ann order by weight?|One kilo of oranges|Two kilos of apples|Six kilos of oranges|2|Chú ý loại trái cây được cân.
What do they already have at home?|Bread|Milk|Oranges|4|Nghe loại thực phẩm đi với loaf.
How many cartons of milk do they need?|2|6|1|4|Nghe lời nhờ ở cuối đoạn.`,

`Amy|For our picnic on Saturday, I'm making sandwiches for five people.
Amy|I have some cheese and ten slices of bread. I don't have any tomatoes.
Amy|I'll buy four tomatoes and a bottle of juice before the shop closes at nine.
How many people are coming to the picnic?|5|10|4|1|Nghe số trước people.
How much bread does Amy have?|10 slices|5 loaves|4 slices|2|Nghe cả số lượng và đơn vị của bánh mì.
What is missing from the sandwich ingredients?|Tomatoes|Cheese|Bread|2|Chú ý câu phủ định với any.
When does the shop close?|9:00|5:00|10:00|3|Nghe giờ sau closes at.`,

`Paul|Do we have enough rice for dinner?
Vy|Yes, but we only have a little oil and a few eggs.
Paul|How many eggs are there?
Vy|Three. We need six for dinner. Can you buy three more?
Paul|Sure. Should I get any salt?
Vy|No, we have too much salt already.
What do they have enough of for dinner?|Rice|Eggs|Oil|2|Nghe câu hỏi đầu và lời xác nhận.
How many eggs do they have now?|3|6|9|4|Nghe số đầu tiên trong câu trả lời của Vy.
How many eggs does dinner require in total?|6|3|12|4|Chú ý số lượng sau need.
What do they have too much of?|Salt|Oil|Rice|6|Nghe danh từ sau too much.`,

`Mia|At the bakery this morning I bought two loaves of bread for three dollars each.
Mia|I also got a slice of chocolate cake for two dollars and seventy five cents.
Mia|The total was eight dollars and seventy five cents. I paid with a ten dollar bill.
What did Mia buy two of?|Loaves of bread|Slices of cake|Bars of chocolate|1|Nghe đơn vị ngay sau two.
How much did each loaf cost?|$3.00|$6.00|$2.75|1|Tìm giá đi với each.
How much was the slice of cake?|$2.75|$8.75|$2.57|2|Nghe giá thứ hai trước khi cộng tiền.
How much did Mia spend in all?|$8.75|$10.00|$7.85|3|Phân biệt tổng tiền với mệnh giá tờ tiền.`
].map(block => {
  const rows = block.split('\n').map(row => row.split('|'));
  const lines = rows.filter(row => row.length === 2);
  const questions = rows.filter(row => row.length > 2).map(([prompt, model, a, b, line, hint]) =>
    ({prompt, model, distractors: [a, b], evidence: lines[line-1][1], hint}));
  return {lines, questions};
});
