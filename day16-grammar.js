// Rules link to examples by translation row. Drill rows start with the rule number
// and task (choice, fill, fix, negative, question, affirmative, order or classify).
// Context items use three vocabulary indices, with the correct entry first.
const day16Grammar = [
`Was & were|Động từ be ở thì quá khứ (was, were)|Describe where people were and how they felt.|Dùng was và were để kể lại lúc đó bạn ở đâu và cảm thấy thế nào.
S + was / were + …|Use was with I, he, she, it and singular nouns. Use were with you, we, they and plural nouns.|Dùng was với I, he, she, it và danh từ số ít. Dùng were với you, we, they và danh từ số nhiều.|0
S + was / were + not + …|Add not after be. Wasn't and weren't are the short forms.|Thêm not sau was hoặc were. Có thể viết tắt thành wasn't hoặc weren't.|3
(Wh-) + was / were + S + …?|Move be before the subject. Do not add did.|Đưa was hoặc were lên trước chủ ngữ. Không thêm did.|4
0c I ___ sick yesterday.|was|were|am
0f The shops ___ busy last night. (be)|were
0c You ___ early for class yesterday.|were|was|are
1f We ___ at work last Friday. (not be)|weren't
2c ___ your sister at home last night?|Was|Did|Were
0x The library were quiet yesterday.|The library was quiet yesterday.
1n He was late for class.|He wasn't late for class.
2q They were at the café.|Were they at the café?|Were they at the cafe?
0a My friends weren't tired.|My friends were tired.
2o were / yesterday / where / you / ?|Where were you yesterday?
@3A7 I borrowed three books from the university ___.|Nơi có sách để mượn.
@625 Our class started at eight. I arrived at nine, so I was ___.|So sánh giờ đến với giờ vào học.`,

`Regular verbs|Động từ có quy tắc|Talk about completed activities and past routines.|Thêm đuôi -ed để kể về những việc đã làm hoặc từng làm thường xuyên.
S + V-ed + …|Add -ed, or -d after e. Study → studied, stop → stopped. Use yesterday, last month or two days ago without a preposition.|Thêm -ed hoặc -d sau e. Study → studied, stop → stopped. Không thêm giới từ trước yesterday, last month hay two days ago.|0
S + did not + V₀|Didn't marks past time, so the next verb stays in its base form.|Didn’t đã chỉ quá khứ nên động từ sau đó giữ nguyên mẫu.|3
Did + S + V₀ + …?|Use did before the subject and the base verb after it.|Đặt did trước chủ ngữ và dùng động từ nguyên mẫu sau chủ ngữ.|4
0c Mai ___ her room last Sunday.|cleaned|cleans|clean
0f We ___ English last night. (study)|studied
0f The bus ___ here yesterday. (stop)|stopped
0c I visited my aunt three days ___.|ago|last|yesterday
1f Dad didn't ___ TV last night. (watch)|watch
2x Did Minh walked to school?|Did Minh walk to school?
1n Lan finished her homework.|Lan didn't finish her homework.
0a We didn't visit our teacher.|We visited our teacher.
2q He helped his parents.|Did he help his parents?
0o last month / we / every day / walked to school|We walked to school every day last month.|Last month we walked to school every day.|Every day last month we walked to school.
@19F My mother's parents are my ___.|Nghĩ xem bố mẹ của mẹ là ai đối với bạn.
@F37 I waited at the stop and got on the ___.|Chọn phương tiện công cộng.`,

`Irregular verbs|Động từ bất quy tắc|Describe a morning out, a trip or a meal.|Dùng các dạng quá khứ như went, bought và ate để kể về một chuyến đi hoặc một bữa ăn.
S + V₂ + …|Learn these pairs together. Go → went, buy → bought, take → took, eat → ate, get → got, meet → met, see → saw, have → had, come → came, leave → left.|Học theo cặp. Go → went, buy → bought, take → took, eat → ate, get → got, meet → met, see → saw, have → had, come → came, leave → left.|1
S + didn't + V₀|After didn't, even an irregular verb goes back to its base form.|Sau didn't, cả động từ bất quy tắc cũng phải trở về nguyên mẫu.|3
Did + S + V₀ + …?|Did carries the past tense. Ask Did she go? and answer Yes, she did.|Did đã chỉ quá khứ. Hỏi Did she go? và trả lời Yes, she did.|4
0c I ___ up at six yesterday.|got|get|getted
0f She ___ two train tickets last night. (buy)|bought
0c They ___ breakfast at a café yesterday.|had|haved|have
0f We ___ the last train home. (take)|took
0f Tom ___ a friend at the market yesterday. (meet)|met
1x She didn't ate breakfast.|She didn't eat breakfast.
2q They saw a movie.|Did they see a movie?
1n My brother came home early.|My brother didn't come home early.
0a I didn't leave at noon.|I left at noon.
2o to the market / go / did / you / ?|Did you go to the market?
@D31 At the station I got on the ___ to London.|Chọn phương tiện chạy trên đường ray.
@B6H I used chopsticks to eat my ___.|Món thường ăn bằng đũa.`,

`Questions & past routines|Câu hỏi và thói quen trong quá khứ|Ask about a trip and describe what happened regularly.|Đặt câu hỏi về một chuyến đi và kể những việc bạn thường làm trong kỳ nghỉ.
Wh- + did + S + V₀ …?|Ask where for a place, when for a time, why for a reason, how long for duration and how much for a price.|Where hỏi nơi chốn, when hỏi thời gian, why hỏi lý do, how long hỏi khoảng thời gian, how much hỏi giá.|2
Who + V₂ / V-ed + …?|When who is the subject, use the past verb directly.|Khi who là chủ ngữ, dùng ngay động từ ở quá khứ, không thêm did.|5
S + V₂ / V-ed + … + past time|For a finished period use the simple past, even for repeated actions. Swim → swam, spend → spent.|Dùng quá khứ đơn cho cả việc lặp lại trong một khoảng thời gian đã kết thúc. Swim → swam, spend → spent.|6
Wh- + was / were + S …?|Use was or were for a state or location. Use did with an action verb.|Hỏi trạng thái hoặc vị trí với was hoặc were. Dùng did khi hỏi về hành động với động từ thường.|7
0c ___ did you stay? At a small hotel.|Where|Why|When
0c ___ did you miss the flight? Because I was late.|Why|Where|How long
0f How long ___ they stay in Hue last month?|did
1f Who ___ you last night? (call)|called
3c How ___ your holiday last year?|was|did|were
2f Last summer we ___ every morning. (swim)|swam
0x When did she bought the tickets?|When did she buy the tickets?
2a We didn't spend ten dollars.|We spent ten dollars.
3q The tickets were expensive.|Were the tickets expensive?
0o did / the flight / how much / cost / ?|How much did the flight cost?
@586 We booked a room at a ___ near the airport.|Nơi khách có thể thuê phòng qua đêm.
@8AE Show your ___ before you get on the plane.|Giấy tờ để lên máy bay trong ba lựa chọn.`,

`Days & schedules|Các thứ trong tuần và lịch sinh hoạt|Use on, at and in to share a weekly schedule.|Dùng on, at và in để nói về lịch học, giờ làm và các hoạt động trong tuần.
on + day (+ part of day)|Use on for a named day or a specific morning. A plural day indicates a routine.|Dùng on trước tên thứ hoặc buổi có kèm thứ. Tên thứ ở số nhiều chỉ hoạt động lặp lại.|2
at + clock time / noon / midnight|Use at for a precise time. Use the present simple for a regular timetable.|Dùng at với giờ cụ thể. Dùng hiện tại đơn khi nói về thời khóa biểu cố định.|4
in + the morning / afternoon / evening|Use in for a general part of the day. The exception is at night.|Dùng in với buổi trong ngày khi không nêu rõ thứ. Riêng ban đêm dùng at night.|8
0c Our club meets ___ Mondays.|on|in|at
1f The lesson begins ___ seven fifteen. (in / on / at)|at
2c We study ___ the afternoon.|in|on|at
0f I play chess ___ Friday evenings. (in / on / at)|on
1c The library closes ___ noon.|at|on|in
0x We have math in Tuesday mornings.|We have math on Tuesday mornings.|We have maths on Tuesday mornings.
1q The bus leaves at six.|Does the bus leave at six?
0n We work on Sundays.|We don't work on Sundays.
2a I don't study in the evening.|I study in the evening.
0o on Thursday / starts / at nine / class|Class starts at nine on Thursday.|Class starts on Thursday at nine.|On Thursday class starts at nine.|At nine on Thursday class starts.|On Thursday at nine class starts.|At nine class starts on Thursday.
@213 The day after Tuesday is ___.|Đếm tiến một ngày.
@645 The last day of a Monday-to-Sunday week is ___.|Tìm ngày ngay sau thứ Bảy.`,

`Months, birthdays & dates|Ngày tháng và sinh nhật|Say when birthdays and holidays fall. Review number forms in Unit 4.|Dùng số thứ tự để đọc ngày sinh nhật và ngày lễ. Ôn lại cách đọc số ở Bài 4.
in + month / year|Use in when you give only a month or a year. Capitalize names of months.|Dùng in khi chỉ nêu tháng hoặc năm. Viết hoa chữ đầu của tên tháng.|0
on + month + ordinal / on the … of …|Read 1st, 2nd, 3rd as first, second, third. Learn fifth, ninth, twelfth, twentieth and twenty-first. Use -th for 11th, 12th and 13th.|Đọc ngày bằng số thứ tự. Chú ý first, second, third, fifth, ninth, twelfth, twentieth và twenty-first. Các số 11, 12, 13 đều dùng đuôi -th.|1
0c My holiday starts ___ August.|in|at|on
1c Her birthday is ___ March 15.|on|at|in
1f April 2 → April ___ (2nd, words)|second
1f May 5 → May ___ (5th, words)|fifth
1f June 9 → June ___ (9th, words)|ninth
1c The 12th of July → the ___ of July.|twelfth|twelveth|twelve
1f September 20 → September ___ (20th, words)|twentieth
1f October 21 → October ___ (21st, words)|twenty-first
1x The party is in December 3rd.|The party is on December 3rd.|The party is on the third of December.|The party is on December third.
0q His birthday is in January.|Is his birthday in January?
@102 The shortest month of the year is ___.|Tháng có 28 hoặc 29 ngày.
@B9A New Year's Eve is on ___ 31.|Đêm cuối cùng trong năm.`,

`Seasons & weather|Bốn mùa và thời tiết|Describe typical weather and compare it with a past day.|Mô tả thời tiết đặc trưng của từng mùa và kể lại thời tiết hôm qua.
It + is + adjective • in + season|Use be with weather adjectives. Say in summer or in the summer. Autumn and fall mean the same season.|Dùng be với tính từ thời tiết. Có thể nói in summer hoặc in the summer. Autumn và fall đều là mùa thu.|1
It + was + adjective / Was it …?|Use was for past weather. Put it after was in questions.|Dùng was để tả thời tiết đã qua. Khi hỏi, đưa was lên trước it.|2
It rains / It rained • Does it rain …?|Rain can be a verb. Use rains for a habit and rained for a past event. After does use rain.|Rain có thể là động từ. Dùng rains cho việc thường xảy ra và rained cho việc đã qua. Sau does dùng rain.|3
What + is / was + the weather + like …?|Ask for a description using what … like. You can also ask How is the weather?|Dùng what … like để hỏi đặc điểm thời tiết. Cũng có thể hỏi How is the weather?|4
0c It is usually cold ___ winter here.|in|on|at
0c Look at the sky. It is ___. (cloud)|cloudy|cloud|clouds
1f It ___ windy yesterday. (be)|was
2f It often ___ here in spring. (rain)|rains
2c It ___ all day last Sunday. (rain)|rained|rains|rain
1q It was hot last July.|Was it hot last July?
2x Does it rains in summer?|Does it rain in summer?
1n It was sunny yesterday.|It wasn't sunny yesterday.
3o the weather / like / what / was / yesterday / ?|What was the weather like yesterday?
0a It isn't cold in autumn.|It is cold in autumn.|It's cold in fall.
@102 The season between spring and autumn is ___.|Nghĩ đến kỳ nghỉ dài giữa năm của học sinh Việt Nam.
@C9G Snow is falling. It's a ___ day.|Tìm tính từ tả thời tiết có tuyết.`,

`Appointments & trips|Lịch hẹn và chuyến đi|Combine days, times and past or future plans.|Nêu rõ ngày và giờ khi kể về một chuyến đi hoặc lên lịch hẹn.
at + time • on + day • in + month|Use at for a time, on for a day or date, and in for a month, year or season.|Dùng at với giờ, on với thứ hoặc ngày cụ thể, in với tháng, năm hoặc mùa.|5
last / next / this + time • tomorrow|Skip the time preposition before last, next, this, yesterday or tomorrow.|Không thêm in, on hay at ngay trước last, next, this, yesterday hoặc tomorrow.|2
When / What time + did + S + V₀ …?|Ask about a past event with did. For a future event use will instead.|Dùng did khi hỏi thời điểm sự việc đã xảy ra. Dùng will nếu hỏi về tương lai.|4
0c The film ended ___ midnight.|at|on|in
0f The museum opened ___ 2019. (at / in / on)|in
1c They flew home ___ Friday. (the previous Friday)|last|on last|in last
0f We met ___ the morning of May 6. (in / at / on)|on
1x I'll see you on next Tuesday.|I'll see you next Tuesday.
2c What time ___ the bus arrive yesterday?|did|does|will
2o will / the concert / when / start / ?|When will the concert start?
1n We visited the museum last year.|We didn't visit the museum last year.
0q The shop closes at five on Friday.|Does the shop close at five on Friday?
2x When did the train arrived yesterday?|When did the train arrive yesterday?
@1C5 My tooth hurts. I need to see a ___.|Chọn người khám răng.
@BA0 Twelve o'clock at night is ___.|Phân biệt 12 giờ đêm và 12 giờ trưa.`,

`Actions in progress|Hành động đang diễn ra trong quá khứ|Describe an action already in progress at a past time.|Dùng was hoặc were với động từ đuôi -ing để nói lúc đó bạn đang làm gì.
I / he / she / it + was + V-ing|Use was with I or a singular subject other than you. Focus on what was in progress.|Dùng was với I và chủ ngữ số ít trừ you. Nhấn mạnh việc đang diễn ra vào lúc đó.|0
You / we / they + were + V-ing|Use were with you and plural subjects. Keep the -ing ending.|Dùng were với you và chủ ngữ số nhiều. Động từ chính vẫn có đuôi -ing.|2
V + ing • write → writing • run → running|Drop the final silent e in write. Double the final consonant in short verbs such as run or sit.|Bỏ e câm cuối từ như write. Gấp đôi phụ âm cuối ở những từ ngắn như run hoặc sit.|8
0c At nine last night I ___ reading.|was|were|am
1c At noon yesterday the boys ___ playing chess.|were|was|are
0f At that moment Lan ___ dinner. (cook, past continuous)|was cooking
1f We ___ for the bus at that time. (wait, past continuous)|were waiting
2f He was ___ an email at ten. (write)|writing
2f They were ___ in the park at six. (run)|running
1x You was working at noon yesterday.|You were working at noon yesterday.
2x I was sit by the window at noon. (sit)|I was sitting by the window at noon.
0a Dad wasn't driving at seven.|Dad was driving at seven.
1o studying / they / were / at eight / English|They were studying English at eight.|At eight they were studying English.
@715 I borrowed a book from the ___.|Chọn nơi có thể mượn sách.
@JDH Each player starts with sixteen pieces in ___.|Tìm trò chơi có vua và hậu.`,

`Negatives & questions|Câu phủ định và câu hỏi|Check what someone was doing and ask for details.|Hỏi xem lúc đó một người đang làm gì và luyện cách trả lời phủ định.
S + was / were + not + V-ing|Put not after was or were. Keep the main verb in the -ing form.|Thêm not sau was hoặc were. Giữ đuôi -ing của động từ chính.|0
Was / Were + S + V-ing …?|Move was or were before the subject. Do not use did here.|Đưa was hoặc were lên trước chủ ngữ. Không dùng did trong cấu trúc này.|3
Wh- + was / were + S + V-ing …?|Put the question word first. Leave a final preposition in Who was she talking to?|Đặt từ để hỏi ở đầu. Giữ giới từ cuối câu khi hỏi như Who was she talking to?|4
0c We ___ working at that time. (negative)|weren't|didn't|wasn't
1c ___ your friends watching TV then?|Were|Was|Did
0f I ___ at home at six. (not work, past continuous)|wasn't working
1q The baby was crying.|Was the baby crying?
0n They were washing the dishes.|They weren't washing the dishes.
2c ___ were you laughing? Because the story was funny.|Why|Where|Who
1x Was you sleeping at midnight?|Were you sleeping at midnight?
2o talking to / who / he / was / ?|Who was he talking to?
2f What ___ Lan doing when you called?|was
1q You were wearing a jacket.|Were you wearing a jacket?
@B9F It was cold, so I put on a ___.|Chọn đồ mặc khi trời lạnh.
@F3H I washed the plates and bowls. Then I dried the ___.|Tìm từ gọi chung cho bát và đĩa.`,

`When & interruptions|When và hành động xen vào|Give the background and say what happened in the middle.|Phân biệt việc đang diễn ra với sự việc bất ngờ xảy ra giữa chừng.
S + was / were + V-ing + when + S + V₂|Use the continuous for the background and simple past for the shorter event. Ring → rang, fall → fell.|Việc đang diễn ra dùng quá khứ tiếp diễn. Việc xen vào dùng quá khứ đơn. Ring → rang, fall → fell.|0
When + S + V₂, S + was / were + V-ing|When can introduce the event first. Use a comma after an opening when clause.|Có thể đặt mệnh đề when chỉ sự việc xen vào ở đầu câu. Viết dấu phẩy sau mệnh đề này.|2
S + V₂ + while + S + was / were + V-ing|While can introduce the longer action in progress. V₂ here includes regular past forms.|While có thể mở đầu phần chỉ việc đang diễn ra. V₂ ở đây gồm cả dạng quá khứ có đuôi -ed.|4
0c I was sleeping when the alarm ___. (ring)|rang|ring|rings
0f We were walking home when it ___ to rain. (start)|started
1f When I arrived, Mai ___ lunch. (eat, in progress)|was eating
2c He fell while he ___ his bike. (in progress)|was riding|rides|is riding
0x She was read when the phone rang.|She was reading when the phone rang.
1q They were studying when you arrived.|Were they studying when you arrived?
2f The lights ___ out while we were eating. (go)|went
0n I was driving when you called.|I wasn't driving when you called.
1o when I arrived / was / he / waiting / outside|When I arrived he was waiting outside.|He was waiting outside when I arrived.
0f I was walking to the station when I ___ my teacher. (see)|saw
@CFH The bus picks people up at the ___.|Tìm nơi hành khách đứng chờ.
@FBC Someone is at the front door. I can hear the ___.|Tìm thứ phát ra tiếng khi có khách bấm nút.`,

`While & two actions|While và hai hành động đồng thời|Distinguish two actions happening together from events in sequence.|Phân biệt hai việc đang diễn ra cùng lúc với hai việc xảy ra lần lượt.
S + was / were + V-ing + while + S + was / were + V-ing|Use two continuous forms to show two activities in progress together. Choose was or were separately for each subject.|Dùng hai vế tiếp diễn khi cả hai việc đang diễn ra đồng thời. Chọn was hoặc were theo từng chủ ngữ.|0
S + V₂ + and (then) + (S) + V₂|Use the simple past twice for completed events in order. Set → set, go → went.|Dùng hai động từ quá khứ đơn cho hai việc đã kết thúc theo thứ tự. Set → set, go → went.|6
while + S + was / were + V-ing|Look at meaning. A short event may happen during a longer action, or two activities may overlap.|Xét nghĩa của câu. Một việc có thể xen vào việc đang diễn ra hoặc hai việc có thể cùng tiếp diễn.|8
0c I was cooking while they ___ washing vegetables.|were|was|did
0f We were studying while Dad ___ the floor. (sweep, in progress)|was sweeping
1c I finished dinner and then ___ to bed.|went|go|going
1f She bought a ticket and then ___ on the train. (get)|got
0x They were singing while we was dancing.|They were singing while we were dancing.
2c The train ___ while we were buying tickets. (leave)|left|leaves|leave
0n She was singing while I was playing. (negate the first action only)|She wasn't singing while I was playing.|While I was playing she wasn't singing.
1q They cleaned the kitchen and washed the dishes.|Did they clean the kitchen and wash the dishes?
0o Dad was cooking / I was reading / while|I was reading while Dad was cooking.|While Dad was cooking I was reading.|Dad was cooking while I was reading.|While I was reading Dad was cooking.
2f While we were waiting for the bus, we ___ our teacher. (see)|saw
@A5G He played a song on his ___.|Chọn nhạc cụ có dây.
@L7N We went to the ___ to catch our train.|Tìm nơi tàu đón khách.`,

`Countable & uncountable nouns|Danh từ đếm được và không đếm được|Count individual items or describe food as a substance.|Phân biệt thực phẩm có thể đếm trực tiếp với thực phẩm cần dùng đơn vị đo.
one apple / two apples • bread or rice + singular verb|Count whole items such as apples, eggs and potatoes. Treat rice, bread, milk, water, cheese and flour as uncountable in these food contexts. Count portions separately.|Đếm trực tiếp các vật riêng lẻ như táo, trứng, khoai tây. Rice, bread, milk, water, cheese và flour chỉ thực phẩm theo lượng trong các câu này. Muốn đếm thì thêm đơn vị.|6
a / an + singular noun • number + plural noun|Choose a or an by sound. Most plurals take -s. Box → boxes, tomato → tomatoes, child → children.|Chọn a trước âm phụ âm, an trước âm nguyên âm. Đa số danh từ thêm -s. Box → boxes, tomato → tomatoes, child → children.|5
There is + singular / uncountable • There are + plural|Match be to the noun. In questions, put is or are before there.|Chia be theo danh từ. Khi hỏi, đưa is hoặc are lên trước there.|1
0u apple → fruit in a lunch bag|C
0u rice → food in a bowl|U
0u milk → a drink in the fridge|U
0u egg → food in a carton|C
0u bread → food on the shelf|U
0u potato → a vegetable in a basket|C
1c I'd like ___ orange, please. (a / an)|an|a
1c He ate ___ banana. (a / an)|a|an
1f Two ___ are on the table. (box)|boxes
1f There are three ___ in the kitchen. (child)|children
1x I bought six tomato.|I bought six tomatoes.
2c There ___ some milk in this glass.|is|are|have
2f There ___ four eggs left. (be)|are
2q There is a potato in the bag.|Is there a potato in the bag?
2n There are some apples on the shelf.|There aren't any apples on the shelf.|There are no apples on the shelf.
@8GA Keep the milk cold in the ___.|Tìm nơi bảo quản đồ ăn ở nhiệt độ thấp.
@F0B We mix water and ___ to make bread dough.|Tìm nguyên liệu dạng bột để làm bánh.`,

`Some, any & polite offers|Some và any trong câu hỏi, lời mời và lời đề nghị|Say what you have, check what is missing and offer food.|Nói xem còn gì, thiếu gì và luyện cách mời hoặc xin thêm đồ ăn, thức uống.
some + plural / uncountable • not … any • any …?|Use some for a positive quantity, any in most negatives and neutral questions. Use no with a positive verb to mean not any.|Dùng some trong câu khẳng định, any trong câu phủ định và câu hỏi trung lập. No đi với động từ khẳng định mang nghĩa không có.|2
Would you like (some) …? • Can / Could I have (some) …?|Use some to offer something or ask for a portion. Use a or an for one countable item.|Dùng some để mời hoặc xin một ít. Dùng a hoặc an nếu chỉ một món đếm được.|3
0c I bought ___ carrots for the soup. (some / any)|some|any
0f There isn't ___ juice left. (some / any)|any
0c We need ___ butter for this cake. (some / any)|some|any
0n They have some cookies.|They don't have any cookies.|They have no cookies.
0q There are some carrots in the bag. (neutral)|Are there any carrots in the bag?
1c Would you like ___ tea? (offer a portion)|some|a few|many
1c Could I have ___ more soup, please? (a small portion)|some|a few|many
1f Would you like ___ sandwich? (a / an)|a
1o some / like / would / you / coffee / ?|Would you like some coffee?
1o please / have / some water / could / I / ?|Could I have some water please?|Could I please have some water?|Please could I have some water?
@568 This tea is bitter. Add a little ___ to make it sweet.|Nghĩ đến gia vị tạo vị ngọt.
@A94 The orange vegetable in this soup is a ___.|Tìm loại củ màu cam.`,

`Much, many & enough|Much, many và enough|Choose by noun type, then decide whether the quantity is small, large, excessive or sufficient.|Chọn từ chỉ lượng phù hợp để diễn tả ít, nhiều, quá nhiều hoặc vừa đủ.
many + plural • much + uncountable • a lot of / lots of + either|Much and many are common in questions and negatives. A lot of and lots of work with either type and sound natural in positive sentences.|Much và many thường gặp trong câu hỏi và phủ định. A lot of và lots of dùng được với cả hai loại danh từ và tự nhiên trong câu khẳng định.|0
a few + plural • a little + uncountable|Both mean a small amount is available. Check whether you can count the items directly.|Cả hai đều cho biết có một lượng nhỏ. Xem danh từ có đếm riêng từng cái được không.|3
so much / so many • too much / too many|So emphasizes a large quantity. Too means more than needed or wanted. Use many with plurals and much with uncountable nouns.|So nhấn mạnh lượng lớn. Too chỉ lượng vượt nhu cầu hoặc mức cho phép. Dùng many với danh từ số nhiều và much với danh từ không đếm được.|4
enough + noun • adjective + enough|Enough means as much as needed. Put it before a noun but after an adjective.|Enough nghĩa là đủ so với nhu cầu. Đặt trước danh từ nhưng sau tính từ.|5
0c There isn't ___ milk left. (much / many)|much|many
0c Do we need ___ plates? (much / many)|many|much
0f We didn't buy ___ oil. (much / many)|much
0x There aren't much eggs left. (much / many)|There aren't many eggs left.
0c We have ___ rice for lunch.|a lot of|a lot|lots
1c I brought ___ snacks. (a little / a few)|a few|a little
1f There is ___ oil in the pan. (a few / a little)|a little
1c We have ___ onions for the salad. (a little / a few)|a few|a little
1f Please add ___ milk to my tea. (a few / a little)|a little
1x I need a few salt. (a few / a little)|I need a little salt.
2c The soup is too salty to eat. I put in ___ salt. (more than needed · quá mức)|too much|too many|so much|so many
2c What a lovely surprise! You brought ___ flowers! (emphasis only · chỉ nhấn mạnh)|so many|too many|so much|too much
2c We have ten seats and fifteen guests. There are ___ guests for this room. (more than needed · quá mức)|too many|so many|so much|too much
2c Wow! You made ___ food for us! (emphasis only · chỉ nhấn mạnh)|so much|too much|so many|too many
2f This drink is too sweet. It has ___ sugar. (too much / too many)|too much
2f Wow! There are ___ apples in one basket! (so much / so many)|so many
3c We need six cups and we have six. We have ___ cups.|enough|too many|too much
3o enough / do / have / we / rice / ?|Do we have enough rice?
3x The bag is enough big.|The bag is big enough.
0c She drinks ___ water every day. (lots)|lots of|lots|a lots of
@C56 Put the cake on a ___.|Tìm một vật dụng phẳng để đựng món ăn.
@B7D Each ___ needs a chair at the party.|Tìm từ chỉ người được mời.`,

`Portions, quantities & prices|Đơn vị tính, số lượng và giá cả|Order food, count packages and ask about quantities or prices.|Gọi món, đếm số chai, hộp hoặc phần ăn và hỏi giá khi mua hàng.
How many + plural noun + do / does / did + S + V₀ …?|Count the containers, even when the food itself is uncountable. With there are, ask How many … are there?|Đếm số đơn vị đựng ngay cả khi thực phẩm không đếm được. Với there are, hỏi How many … are there?|0
How much + uncountable noun + do / does + S + V₀ …?|Ask about an amount without a counted unit. Use is with a singular mass noun.|Hỏi lượng khi không đếm theo đơn vị. Dùng is với danh từ không đếm được.|1
a / two + unit(s) + of + food|A bottle of water, a glass of juice, a cup of tea, a bowl of soup, a slice of cake, a bar of chocolate, a carton of milk, a kilo of rice. One loaf, two loaves of bread.|Đổi đơn vị sang số nhiều khi cần. Bottle là chai, glass là ly, cup là tách, bowl là bát, slice là lát, bar là thanh, carton là hộp giấy, kilo là ký. Một ổ bánh mì là one loaf of bread, hai ổ là two loaves of bread.|3
How much + is / are + item? • How much + do / does + item + cost?|How much also asks the price of one or more items. Match the verb to the item.|How much cũng dùng để hỏi giá một hoặc nhiều món. Chia động từ theo món được hỏi.|4
2c A whole ___ of bread, please.|loaf|bar|carton
2c She cut a thin ___ of cake.|slice|bottle|bowl
2c He unwrapped a ___ of chocolate.|bar|loaf|glass
2c I opened a paper ___ of milk.|carton|slice|bar
2c I'll weigh a ___ of rice.|kilo|loaf|bottle
2c I need a ___ of water with a screw cap.|bottle|slice|glass
2c She ate a ___ of soup with a spoon.|bowl|bar|slice
2f We bought two ___ of bread. (loaf)|loaves
2c He poured juice into a tall drinking ___.|glass|loaf|slice
2c She put her ___ of tea on a saucer.|cup|kilo|loaf
0f ___ cartons of milk did she buy? (quantity)|How many
1f ___ milk is in this bottle? (quantity)|How much
0o bottles / how many / there / are / ?|How many bottles are there?
1o need / you / how much / do / rice / ?|How much rice do you need?
0x How much eggs did you buy?|How many eggs did you buy?
1x How many water do we need?|How much water do we need?
3f How much ___ these two loaves? (be)|are
3q A bottle of juice costs two dollars.|Does a bottle of juice cost two dollars?
3o this bar of chocolate / cost / how much / does / ?|How much does this bar of chocolate cost?
0o how many / she / cups of tea / drink / does / a day / ?|How many cups of tea does she drink a day?
@6AC I broke a ___ of chocolate into small squares.|Nghĩ đến hình dạng của sô cô la trước khi bẻ.
@3G4 I ate my soup from a ___.|Chọn đồ dùng sâu lòng để ăn súp.`
];
