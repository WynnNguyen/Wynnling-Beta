// Each block starts with a session bank. The next ten rows are English, Vietnamese,
// bank references (0–9, A–Z), formula number, then accepted target-language variants.
// First five prompts are in Vietnamese. The remaining five are in English.
const day16Language = [
`yesterday:hôm qua:adv|at home:ở nhà:phr|tired:mệt:adj|library:thư viện:n|last night:tối qua:phr|busy:bận:adj|late:muộn:adj|class:lớp học:n|sick:bị ốm:adj|at work:ở chỗ làm:phr|last week:tuần trước:phr|quiet:yên tĩnh:adj
I was at home yesterday.|Hôm qua tôi ở nhà.|01|0|Yesterday I was at home.
She was tired last night.|Tối qua cô ấy mệt.|24|0|Last night she was tired.
We were at the library yesterday.|Hôm qua chúng tôi ở thư viện.|30|0|Yesterday we were at the library.|We were in the library yesterday.
They weren't busy last week.|Tuần trước họ không bận.|5A|1|Last week they weren't busy.
Were you at work yesterday?|Hôm qua bạn có ở chỗ làm không?|90|2|Were you at your workplace yesterday?
He was late for class yesterday.|Hôm qua anh ấy đi học muộn.|670|0|Anh ấy đi học trễ hôm qua.|Hôm qua anh ấy đến lớp muộn.
Was the library quiet last night?|Tối qua thư viện có yên tĩnh không?|3B4|2|Thư viện có yên tĩnh không vào tối qua?
My friends were sick last week.|Tuần trước các bạn tôi bị ốm.|8A|0|Tuần trước bạn bè tôi bị bệnh.|Các bạn của tôi bị ốm tuần trước.
We weren't at home last night.|Tối qua chúng tôi không ở nhà.|14|1|Chúng tôi không ở nhà tối qua.
Why were you tired yesterday?|Sao hôm qua bạn mệt vậy?|20|2|Tại sao hôm qua bạn mệt?|Vì sao bạn mệt hôm qua?`,

`visit:đến thăm:v|grandparents:ông bà:n|clean:dọn dẹp:v|room:phòng:n|walk:đi bộ:v|school:trường học:n|watch:xem:v|movie:phim:n|finish:hoàn thành:v|homework:bài tập về nhà:n|last month:tháng trước:phr|two days ago:hai ngày trước:phr|help:giúp:v|cook:nấu ăn:v|wait:chờ:v|bus:xe buýt:n|study:học:v|stop:dừng lại:v
I visited my grandparents last month.|Tháng trước tôi đến thăm ông bà.|01A|0|Last month I visited my grandparents.|I went to see my grandparents last month.
Lan cleaned her room yesterday.|Hôm qua Lan dọn phòng của mình.|23|0|Yesterday Lan cleaned her room.
We walked to school two days ago.|Hai ngày trước chúng tôi đi bộ đến trường.|45B|0|Two days ago we walked to school.
He didn't watch a movie last night.|Tối qua anh ấy không xem phim.|67|1|Last night he didn't watch a movie.|He didn't watch any movies last night.|He didn't watch a film last night.
Did you finish your homework?|Bạn đã làm xong bài tập về nhà chưa?|89|2|Did you do all your homework?
I helped my dad cook dinner.|Tôi giúp bố nấu bữa tối.|CD|0|Tôi đã giúp ba nấu bữa tối.|Tôi giúp bố tôi nấu cơm tối.
They waited for the bus for ten minutes.|Họ chờ xe buýt mười phút.|EF|0|Họ đã đợi xe buýt mười phút.|Họ chờ xe buýt 10 phút.
Did Mai walk to school yesterday?|Hôm qua Mai có đi bộ đến trường không?|45|2|Mai có đi bộ đi học hôm qua không?
We didn't visit our grandparents last month.|Tháng trước chúng tôi không đến thăm ông bà.|01A|1|Chúng tôi không về thăm ông bà tháng trước.
I studied in my room last night.|Tối qua tôi học trong phòng mình.|G3|0|Tôi học trong phòng của tôi tối qua.|Tối qua tôi học trong phòng.`,

`go:đi:v|market:chợ:n|buy:mua:v|fruit:trái cây:n|take a bus:đi xe buýt:phr|meet:gặp:v|friend:bạn:n|have breakfast:ăn sáng:phr|early:sớm:adv|come home:về nhà:phr|eat:ăn:v|noodles:mì:n|see:nhìn thấy:v|train:tàu hỏa:n|leave:rời đi:v|get up:thức dậy:phr|yesterday morning:sáng hôm qua:phr|school:trường học:n
I went to the market yesterday morning.|Sáng hôm qua tôi đi chợ.|01G|0|Yesterday morning I went to the market.
She bought some fruit at the market.|Cô ấy đã mua một ít trái cây ở chợ.|231|0|She bought some fruit from the market.|She bought a little fruit at the market.
They took a bus to school.|Họ đã đi xe buýt đến trường.|4H|0|They took the bus to school.|They went to school by bus.
I didn't have breakfast yesterday morning.|Sáng hôm qua tôi không ăn sáng.|7G|1|Yesterday morning I didn't have breakfast.|I didn't eat breakfast yesterday morning.
Did he come home early?|Anh ấy có về nhà sớm không?|98|2|Did he get home early?
We met our friends at the market.|Chúng tôi đã gặp bạn bè ở chợ.|561|0|Chúng tôi gặp các bạn ở chợ.|Chúng tôi gặp bạn ở chợ.
I ate noodles for breakfast.|Tôi ăn mì vào bữa sáng.|AB|0|Tôi đã ăn mì cho bữa sáng.|Tôi ăn sáng bằng mì.|Tôi ăn mì buổi sáng.
Did you see the train?|Bạn có thấy tàu không?|CD|2|Bạn có nhìn thấy tàu hỏa không?
She didn't buy any fruit.|Cô ấy không mua trái cây.|23|1|Cô ấy không mua trái cây nào.|Cô ấy đã không mua hoa quả.
I got up early yesterday morning.|Sáng hôm qua tôi dậy sớm.|F8G|0|Hôm qua tôi thức dậy sớm.|Sáng qua tôi dậy sớm.`,

`where:ở đâu:adv|when:khi nào:adv|why:tại sao:adv|how long:bao lâu:phr|stay:ở lại:v|hotel:khách sạn:n|trip:chuyến đi:n|cost:có giá:v|ticket:vé:n|miss:lỡ:v|flight:chuyến bay:n|call:gọi điện:v|last weekend:cuối tuần trước:phr|spend:chi tiêu:v|holiday:kỳ nghỉ:n|each morning:mỗi sáng:phr|swim:bơi:v|who:ai:pron|how:thế nào:adv
Where did you stay last weekend?|Cuối tuần trước bạn ở đâu?|04C|0|Where were you last weekend?|Last weekend where did you stay?
When did they call you?|Họ đã gọi cho bạn khi nào?|1B|0|When did they phone you?
Why did she miss her flight?|Tại sao cô ấy lỡ chuyến bay?|29A|0|Why did she miss the flight?
How much did the ticket cost?|Lúc đó vé giá bao nhiêu?|78|0|How much was the ticket?|How much did the ticket cost then?|How much did you pay for the ticket?
How long did you stay at the hotel?|Bạn đã ở khách sạn bao lâu?|345|0|How long did you stay in the hotel?|How long were you at the hotel?
Who called you last weekend?|Ai đã gọi cho bạn cuối tuần trước?|HBC|1|Cuối tuần trước ai gọi điện cho bạn?
We swam each morning on holiday.|Trong kỳ nghỉ, sáng nào chúng tôi cũng đi bơi.|GFE|2|Chúng tôi bơi mỗi sáng trong kỳ nghỉ.|Chúng tôi đi bơi mỗi sáng trong kỳ nghỉ.
How was your trip?|Chuyến đi của bạn thế nào?|6I|3|Chuyến đi của bạn như thế nào?|Chuyến đi thế nào?
I spent thirty dollars on tickets.|Tôi đã chi ba mươi đô la mua vé.|D8|2|Tôi đã tốn 30 đô la tiền vé.|Tôi chi 30 đô la để mua vé.
When was your last flight?|Chuyến bay gần nhất của bạn là khi nào?|1A|3|Lần cuối bạn đi máy bay là khi nào?|Chuyến bay cuối cùng của bạn là khi nào?`,

`Monday:thứ Hai:n|Tuesday:thứ Ba:n|Wednesday:thứ Tư:n|Thursday:thứ Năm:n|Friday:thứ Sáu:n|Saturday:thứ Bảy:n|Sunday:Chủ nhật:n|class:buổi học:n|start:bắt đầu:v|finish:kết thúc:v|morning:buổi sáng:n|afternoon:buổi chiều:n|evening:buổi tối:n|at noon:lúc giữa trưa:phr|schedule:lịch trình:n|weekday:ngày trong tuần từ thứ Hai đến thứ Sáu:n|twice:hai lần:adv
I have English class on Monday.|Tôi có lớp tiếng Anh vào thứ Hai.|70|0|I have an English class on Monday.|On Monday I have English class.
The class starts at eight.|Buổi học bắt đầu lúc tám giờ.|78|1|Class starts at eight o'clock.|The class starts at eight o'clock.|Class starts at eight.
We work on Tuesday mornings.|Chúng tôi làm việc vào sáng thứ Ba hằng tuần.|1A|0|We work every Tuesday morning.|Every Tuesday morning we work.
Do you have class on Wednesday?|Thứ Tư bạn có lớp không?|72|0|Do you have a class on Wednesday?|Do you have classes on Wednesday?
My class finishes at noon on Friday.|Lớp của tôi kết thúc vào trưa thứ Sáu.|79D4|1|My class ends at noon on Friday.|On Friday my class ends at noon.
We play tennis on Thursday afternoons.|Chúng tôi chơi quần vợt vào các chiều thứ Năm.|3B|0|Chúng tôi chơi tennis mỗi chiều thứ Năm.|Chiều thứ Năm nào chúng tôi cũng chơi tennis.
Our class starts at nine on Saturday.|Lớp của chúng tôi bắt đầu lúc chín giờ thứ Bảy.|785|1|Thứ Bảy lớp chúng tôi bắt đầu lúc 9 giờ.
I don't have class on Sundays.|Tôi không có lớp vào Chủ nhật.|76|0|Tôi không đi học vào các ngày Chủ nhật.|Chủ nhật tôi không có lớp.
Does the class start in the evening?|Lớp học có bắt đầu vào buổi tối không?|78C|2|Buổi học bắt đầu vào buổi tối phải không?
They changed the schedule on Monday.|Họ đã thay đổi lịch trình vào thứ Hai.|E0|0|Họ đổi lịch hôm thứ Hai.|Thứ Hai họ đã đổi lịch trình.`,

`January:tháng Một:n|February:tháng Hai:n|March:tháng Ba:n|April:tháng Tư:n|May:tháng Năm:n|June:tháng Sáu:n|July:tháng Bảy:n|August:tháng Tám:n|September:tháng Chín:n|October:tháng Mười:n|November:tháng Mười Một:n|December:tháng Mười Hai:n|birthday:sinh nhật:n|party:bữa tiệc:n|first:thứ nhất (1st):adj|second:thứ hai (2nd):adj|third:thứ ba (3rd):adj|twelfth:thứ mười hai:adj|twenty-first:thứ hai mươi mốt:adj|holiday:ngày lễ:n|date:ngày tháng:n
My birthday is in March.|Sinh nhật tôi vào tháng Ba.|C2|0
His birthday is on June third.|Sinh nhật anh ấy vào ngày 3 tháng 6.|C5G|1|His birthday is on the third of June.|His birthday is on June 3rd.
The party is on July twelfth.|Bữa tiệc diễn ra vào ngày 12 tháng 7.|D6H|1|The party is on the twelfth of July.|The party is on July 12.|The party takes place on July twelfth.
Is your birthday in October?|Sinh nhật bạn vào tháng Mười phải không?|C9|0
We met on April first.|Chúng tôi gặp nhau vào ngày 1 tháng 4.|3E|1|We met on the first of April.|We met on April 1st.
Their party was on August second.|Bữa tiệc của họ diễn ra vào ngày 2 tháng 8.|D7F|1|Tiệc của họ vào ngày 2 tháng 8.|Bữa tiệc của họ vào ngày 2 tháng 8.
New Year's Day is on January first.|Tết Dương lịch là ngày 1 tháng 1.|0E|1|Ngày đầu năm mới là ngày 1 tháng 1.|Tết Tây vào ngày 1 tháng 1.
Her birthday is on September twenty-first.|Sinh nhật cô ấy vào ngày 21 tháng 9.|C8I|1|Sinh nhật của cô ấy là ngày 21 tháng 9.
Is the holiday in November or December?|Ngày lễ đó vào tháng Mười Một hay tháng Mười Hai?|JAB|0|Ngày lễ này vào tháng 11 hay tháng 12?|Ngày lễ đó là vào tháng 11 hay tháng 12?
We had a birthday party in February.|Chúng tôi đã tổ chức tiệc sinh nhật vào tháng Hai.|CD1|0|Chúng tôi có một bữa tiệc sinh nhật vào tháng 2.`,

`spring:mùa xuân:n|summer:mùa hè:n|autumn:mùa thu:n|winter:mùa đông:n|warm:ấm áp:adj|hot:nóng:adj|cool:mát mẻ:adj|cold:lạnh:adj|rainy:có mưa:adj|sunny:có nắng:adj|windy:có gió:adj|cloudy:nhiều mây:adj|snowy:có tuyết:adj|weather:thời tiết:n|season:mùa:n|rain:mưa:v|foggy:có sương mù:adj|often:thường:adv
It's warm here in spring.|Ở đây trời ấm vào mùa xuân.|40|0|It is warm in spring here.|In spring it is warm here.
It's often hot in summer.|Mùa hè trời thường nóng.|H51|0|It is usually hot in summer.|In summer it's often hot.|Summer is often hot.
It was cold and windy yesterday.|Hôm qua trời lạnh và có gió.|7A|1|Yesterday it was cold and windy.
Does it often rain in autumn?|Mùa thu trời có hay mưa không?|HF2|2|Does it rain often in the fall?|Does it often rain in fall?
What's the weather like in winter?|Thời tiết mùa đông thế nào?|D3|3|How is the weather in winter?|What is the weather like in the winter?
It was sunny but cool this morning.|Sáng nay trời có nắng nhưng mát.|96|1|Sáng nay trời nắng nhưng mát mẻ.
Spring is my favourite season.|Mùa xuân là mùa tôi thích nhất.|0E|0|Tôi thích mùa xuân nhất.|Mùa yêu thích của tôi là mùa xuân.
Was it snowy last winter?|Mùa đông năm ngoái có tuyết không?|C3|1|Mùa đông vừa rồi có tuyết rơi không?
It's cloudy and windy today.|Hôm nay trời nhiều mây và có gió.|BA|0|Hôm nay trời có nhiều mây và gió.
It rained a lot last summer.|Mùa hè năm ngoái trời mưa rất nhiều.|F1|2|Hè năm ngoái mưa nhiều.|Mùa hè vừa rồi trời mưa nhiều.`,

`appointment:cuộc hẹn:n|dentist:nha sĩ:n|train:tàu hỏa:n|leave:khởi hành:v|arrive:đến nơi:v|station:nhà ga:n|holiday:kỳ nghỉ:n|last year:năm ngoái:phr|next week:tuần tới:phr|meet:gặp nhau:v|concert:buổi hòa nhạc:n|midnight:nửa đêm:n|museum:bảo tàng:n|open:mở cửa:v|close:đóng cửa:v|last Friday:thứ Sáu tuần trước:phr|tomorrow:ngày mai:adv|trip:chuyến đi:n|start:bắt đầu:v
I have a dentist appointment at ten.|Tôi có hẹn với nha sĩ lúc mười giờ.|01|0|I have an appointment with the dentist at ten.|I have a dental appointment at ten.|I have a dentist's appointment at ten.
The train leaves at seven thirty.|Tàu khởi hành lúc bảy giờ rưỡi.|23|0|The train leaves at half past seven.|The train departs at seven thirty.
We arrived at the station last Friday.|Chúng tôi đến nhà ga vào thứ Sáu tuần trước.|45F|1|Last Friday we arrived at the station.|We got to the station last Friday.
Will you visit the museum tomorrow?|Ngày mai bạn sẽ đi thăm bảo tàng chứ?|CG|1|Will you go to the museum tomorrow?|Tomorrow will you visit the museum?
When did the concert start?|Buổi hòa nhạc đã bắt đầu khi nào?|AI|2|What time did the concert start?|When did the concert begin?
The museum closes at five on Fridays.|Bảo tàng đóng cửa lúc năm giờ vào các ngày thứ Sáu.|CE|0|Thứ Sáu hằng tuần bảo tàng đóng cửa lúc 5 giờ.
We went on holiday in May last year.|Chúng tôi đi nghỉ vào tháng Năm năm ngoái.|67|1|Năm ngoái chúng tôi đi nghỉ vào tháng 5.
Let's meet at the station next week.|Tuần tới mình gặp nhau ở nhà ga nhé.|958|1|Chúng ta gặp nhau ở ga vào tuần sau nhé.
Did the train arrive at midnight?|Tàu có đến lúc nửa đêm không?|24B|0|Tàu đến lúc nửa đêm phải không?
Our trip started on a rainy Monday.|Chuyến đi của chúng tôi bắt đầu vào một ngày thứ Hai có mưa.|HI|0|Chuyến đi của chúng tôi bắt đầu vào một thứ Hai trời mưa.`,

`read:đọc:v|book:sách:n|cook:nấu:v|dinner:bữa tối:n|wait for:chờ:phr|bus:xe buýt:n|study:học:v|library:thư viện:n|sleep:ngủ:v|at that time:lúc đó:phr|drive:lái xe:v|work:làm việc:v|listen to:nghe:phr|music:âm nhạc:n|run:chạy:v|park:công viên:n|write:viết:v|email:thư điện tử:n|play:chơi:v|chess:cờ vua:n
I was reading a book at eight.|Lúc tám giờ tôi đang đọc sách.|01|0|At eight I was reading a book.|I was reading a book at eight o'clock.
She was cooking dinner at six.|Lúc sáu giờ cô ấy đang nấu bữa tối.|23|0|At six she was cooking dinner.|She was making dinner at six.
We were waiting for the bus at that time.|Chúng tôi đang chờ xe buýt lúc đó.|459|1|We were waiting for a bus at that time.|At that time we were waiting for the bus.
They were studying in the library at that time.|Lúc đó họ đang học trong thư viện.|679|1|They were studying at the library at that time.|At that time they were studying at the library.|At that time they were studying in the library.
The baby was sleeping at that time.|Lúc đó em bé đang ngủ.|89|0|At that time the baby was sleeping.|The baby was asleep then.
Dad was driving to work at seven.|Lúc bảy giờ bố đang lái xe đi làm.|AB|0|Ba đang lái xe đi làm lúc 7 giờ.
I was listening to music at noon.|Lúc trưa tôi đang nghe nhạc.|CD|0|Tôi đang nghe nhạc vào buổi trưa.|Trưa hôm đó tôi đang nghe nhạc.
My friends were running in the park.|Các bạn tôi đang chạy trong công viên.|EF|2|Bạn bè tôi đang chạy bộ trong công viên.
He was writing an email at that time.|Lúc đó anh ấy đang viết email.|GH9|2|Khi đó anh ấy đang viết một email.
We were playing chess at nine last night.|Lúc chín giờ tối qua chúng tôi đang chơi cờ vua.|IJ|1|Tối qua lúc 9 giờ chúng tôi đang đánh cờ vua.`,

`watch:xem:v|TV:ti vi:n|study:học:v|English:tiếng Anh:n|rain:mưa:v|outside:bên ngoài:adv|do homework:làm bài tập về nhà:phr|then:khi đó:adv|talk to:nói chuyện với:phr|phone:điện thoại:n|wear:mặc:v|jacket:áo khoác:n|work:làm việc:v|at home:ở nhà:phr|wash:rửa:v|dishes:bát đĩa:n|laugh:cười:v|baby:em bé:n|cry:khóc:v|at noon:lúc giữa trưa:phr
I wasn't watching TV at that time.|Lúc đó tôi không xem ti vi.|017|0|I wasn't watching television then.|At that time I wasn't watching TV.|I wasn't watching TV then.
They weren't studying English at noon.|Lúc giữa trưa họ không học tiếng Anh.|23J|0|At noon they weren't studying English.
Was it raining outside at that time?|Lúc đó ngoài trời có đang mưa không?|45|1|Was it raining outside then?|Was it raining outside?
Were you doing your homework then?|Khi đó bạn có đang làm bài tập về nhà không?|67|1|Were you doing homework then?|Were you doing your homework at that time?
Who was she talking to on the phone?|Lúc đó cô ấy đang nói chuyện điện thoại với ai?|89|2|Who was she speaking to on the phone?|Who was she talking to on the phone then?
Was he wearing a jacket?|Lúc đó anh ấy có mặc áo khoác không?|AB|1|Anh ấy có đang mặc áo khoác không?
Where were you working then?|Khi đó bạn đang làm việc ở đâu?|C7|2|Lúc đó bạn làm việc ở đâu?
We weren't washing the dishes.|Lúc đó chúng tôi không rửa bát.|EF|0|Chúng tôi không rửa chén.|Chúng tôi không rửa bát lúc đó.
Why were they laughing then?|Sao lúc đó họ lại cười?|G7|2|Tại sao lúc đó họ đang cười?|Lúc đó tại sao họ cười?
Was the baby crying outside?|Lúc ấy em bé có đang khóc ở ngoài không?|HI5|1|Em bé có khóc ở bên ngoài không?`,

`when:khi:conj|ring:reo:v|phone:điện thoại:n|sleep:ngủ:v|walk:đi bộ:v|home:nhà:n|start:bắt đầu:v|rain:mưa:v|arrive:đến:v|have lunch:ăn trưa:phr|see:nhìn thấy:v|wait:chờ:v|bus stop:trạm xe buýt:n|fall:ngã:v|ride a bike:đi xe đạp:phr|doorbell:chuông cửa:n|take a shower:tắm vòi sen:phr|lights:đèn:n|go out:tắt:phr|study:học:v|call:gọi điện:v|cook:nấu ăn:v
I was sleeping when the phone rang.|Tôi đang ngủ thì điện thoại reo.|321|0|When the phone rang I was sleeping.
We were walking home when it started to rain.|Chúng tôi đang đi bộ về nhà thì trời bắt đầu mưa.|4567|0|We were walking home when it started raining.|When it started to rain we were walking home.
When I arrived, they were having lunch.|Khi tôi đến, họ đang ăn trưa.|89|1|They were having lunch when I arrived.|When I got there they were eating lunch.
She was waiting at the bus stop when I saw her.|Khi tôi nhìn thấy cô ấy, cô ấy đang chờ ở trạm xe buýt.|BCA|1|When I saw her she was waiting at the bus stop.
He fell while he was riding his bike.|Anh ấy bị ngã khi đang đi xe đạp.|DE|2|He fell when he was riding his bike.|He was riding his bike when he fell.|While he was riding his bike he fell.
I was taking a shower when the doorbell rang.|Tôi đang tắm thì chuông cửa reo.|GF1|0|Khi chuông cửa reo tôi đang tắm.
The lights went out while we were studying.|Đèn tắt khi chúng tôi đang học.|HIJ|2|Chúng tôi đang học thì đèn tắt.|Khi chúng tôi đang học thì đèn tắt.
Were you cooking when I called?|Khi tôi gọi, bạn có đang nấu ăn không?|LK|1|Bạn có đang nấu ăn khi tôi gọi không?
What were you doing when it started to rain?|Bạn đang làm gì khi trời bắt đầu mưa?|067|1|Khi trời bắt đầu mưa bạn đang làm gì?
They weren't sleeping when we arrived.|Khi chúng tôi đến, họ không ngủ.|38|1|Họ không ngủ khi chúng tôi đến.|Lúc chúng tôi đến họ không ngủ.`,

`while:trong khi:conj|cook:nấu ăn:v|wash:rửa:v|vegetables:rau củ:n|sweep:quét:v|floor:sàn nhà:n|clean:lau dọn:v|kitchen:nhà bếp:n|study:học:v|play:chơi:v|guitar:đàn ghi-ta:n|finish:hoàn thành:v|go to bed:đi ngủ:phr|wait for:chờ:phr|train:tàu hỏa:n|read:đọc:v|newspaper:báo:n|set the table:dọn bàn ăn:phr|sing:hát:v|dance:nhảy múa:v|leave:rời đi:v|station:nhà ga:n|buy:mua:v|ticket:vé:n|have dinner:ăn tối:phr
I was cooking while he was washing the vegetables.|Tôi đang nấu ăn trong khi anh ấy đang rửa rau.|0123|0|While he was washing the vegetables I was cooking.|I was cooking while he was washing vegetables.
She was sweeping the floor while I was cleaning the kitchen.|Cô ấy đang quét nhà trong khi tôi đang lau dọn bếp.|4567|0|While I was cleaning the kitchen she was sweeping the floor.
I was studying while my sister was playing the guitar.|Tôi đang học trong khi em gái tôi đang chơi đàn ghi-ta.|89A|0|While my sister was playing the guitar I was studying.|I was studying while my younger sister was playing guitar.
I finished my homework and went to bed.|Tôi làm xong bài tập về nhà rồi đi ngủ.|BC|1|I finished my homework and then went to bed.|I finished my homework then I went to bed.
What were you doing while you were waiting for the train?|Bạn đã làm gì trong lúc chờ tàu?|0DE|2|What did you do while you were waiting for the train?|What did you do while waiting for the train?|What were you doing while waiting for the train?
Dad was reading a newspaper while I was cooking.|Bố đang đọc báo trong khi tôi đang nấu ăn.|FG1|0|Trong lúc tôi nấu ăn ba đang đọc báo.
I set the table and then we had dinner.|Tôi dọn bàn ăn rồi chúng tôi ăn tối.|HO|1|Tôi bày bàn ăn rồi cả nhà ăn tối.
Some students were singing while others were dancing.|Một số sinh viên đang hát trong khi những người khác đang nhảy.|I0J|0|Một số bạn đang hát còn những bạn khác đang nhảy.
The train left while we were buying tickets.|Chúng tôi đang mua vé thì tàu chạy mất.|EKMN|2|Tàu rời ga khi chúng tôi đang mua vé.
Were you waiting at the station when I called?|Khi tôi gọi, bạn có đang đợi ở nhà ga không?|DL|2|Bạn có đang chờ ở ga khi tôi gọi không?`,

`apple:táo:n|orange:cam:n|egg:trứng:n|banana:chuối:n|rice:gạo:n|milk:sữa:n|water:nước:n|bread:bánh mì:n|fridge:tủ lạnh:n|basket:giỏ:n|table:bàn:n|bag:túi:n|potato:khoai tây:n|tomato:cà chua:n|cheese:phô mai:n|flour:bột mì:n|shelf:kệ:n|kitchen:bếp:n|child:trẻ em:n|box:hộp:n
There is an apple on the table.|Có một quả táo trên bàn.|0A|2|There's one apple on the table.
There are three eggs in the fridge.|Có ba quả trứng trong tủ lạnh.|28|2|There are three eggs in the refrigerator.|There are 3 eggs in the fridge.
There is some rice in the bag.|Trong túi có một ít gạo.|4B|2|There is a little rice in the bag.|There's some rice in the bag.
Is there any milk in the fridge?|Trong tủ lạnh còn sữa không?|58|2|Is there milk in the fridge?|Is there any milk left in the fridge?
Are there any oranges in the basket?|Trong giỏ có quả cam nào không?|19|2|Are there oranges in the basket?
I have a banana and an orange.|Tôi có một quả chuối và một quả cam.|31|1|Tôi có một trái chuối và một trái cam.
The bread is on the table.|Bánh mì ở trên bàn.|7A|0|Bánh mì nằm trên bàn.|Bánh mì trên bàn.
There are two boxes of tomatoes.|Có hai hộp cà chua.|JD|1|Có 2 thùng cà chua.
There isn't any cheese in the fridge.|Trong tủ lạnh không có phô mai.|E8|2|Không có phô mai trong tủ lạnh.|Tủ lạnh hết phô mai rồi.
The potatoes are in the basket.|Khoai tây ở trong giỏ.|C9|1|Khoai tây nằm trong giỏ.`,

`some:một ít hoặc một vài:det|any:chút nào hoặc cái nào:det|juice:nước ép:n|tea:trà:n|coffee:cà phê:n|sugar:đường:n|salt:muối:n|soup:súp:n|sandwich:bánh mì kẹp:n|butter:bơ sữa:n|carrot:cà rốt:n|cookie:bánh quy:n|fish:cá:n|chicken:thịt gà:n|would like:muốn (lịch sự):phr|buy:mua:v|need:cần:v|bread:bánh mì:n|water:nước:n|offer:lời mời:n
I need some sugar.|Tôi cần một ít đường.|G5|0|I need a little sugar.
We don't have any butter.|Chúng tôi không còn chút bơ nào.|19|0|We don't have any butter left.|We have no butter.|We have no butter left.|We're out of butter.
Do you have any carrots?|Bạn có củ cà rốt nào không?|1A|0|Have you got any carrots?
Would you like some tea?|Bạn có muốn uống chút trà không?|E3|1|Would you like to have some tea?|Would you like some tea to drink?|Would you like to drink some tea?|Would you like a little tea?
Can I have some water, please?|Cho tôi xin một ít nước được không?|0I|1|Could I have some water please?|May I have some water please?|Can I get some water please?
She bought some fish for dinner.|Cô ấy mua một ít cá cho bữa tối.|FC|0|Cô ấy đã mua ít cá để nấu bữa tối.
There isn't any salt in the soup.|Trong súp không có chút muối nào.|67|0|Món súp không có muối.|Không có muối trong súp.
Would you like a sandwich?|Bạn có muốn ăn một chiếc bánh mì kẹp không?|E8|1|Bạn muốn ăn bánh mì kẹp không?
Did you buy any coffee?|Bạn có mua cà phê không?|F4|0|Bạn đã mua cà phê chưa?
Could I have some more juice, please?|Cho tôi xin thêm một ít nước ép được không?|02|1|Tôi có thể xin thêm nước ép không?|Cho mình xin thêm chút nước ép nhé.`,

`many:nhiều (đếm được):det|much:nhiều (không đếm được):det|a few:một vài:det|a little:một ít:det|enough:đủ:det|oil:dầu ăn:n|onion:hành tây:n|sugar:đường:n|salt:muối:n|soup:súp:n|snack:đồ ăn nhẹ:n|guest:khách:n|plate:đĩa:n|rice:cơm:n|water:nước:n|egg:trứng:n|milk:sữa:n|a lot of:nhiều (cả hai loại danh từ):phr|bring:mang theo:v|cup:cốc:n|left:còn lại:adj|tea:trà:n|food:thức ăn:n
We don't have much oil left.|Chúng tôi không còn nhiều dầu ăn.|15K|0|We haven't got much oil left.|We don't have a lot of oil left.|We don't have much oil.
There aren't many onions left.|Không còn nhiều hành tây.|06K|0|There are not many onions left.|We don't have many onions left.
I need a few eggs.|Tôi cần một vài quả trứng.|2F|1|I need some eggs.
Please add a little salt to the soup.|Hãy cho một ít muối vào súp.|389|1|Add a little salt to the soup please.|Please put a little salt in the soup.|Add a little salt to the soup.
There is too much sugar in my tea.|Trà của tôi có quá nhiều đường.|7L|2|My tea has too much sugar.
We have enough plates for all the guests.|Chúng tôi có đủ đĩa cho tất cả khách.|4CB|3|Chúng tôi có đủ đĩa cho mọi người khách.
There are so many snacks on the table!|Trên bàn có nhiều đồ ăn nhẹ quá!|0A|2|Có rất nhiều đồ ăn nhẹ trên bàn.|Trên bàn có rất nhiều đồ ăn vặt.
You brought so much food!|Bạn mang theo nhiều thức ăn quá!|IM|2|Bạn mang nhiều đồ ăn quá!|Bạn đã mang rất nhiều thức ăn!
There are too many cups on this tray.|Trên khay này có quá nhiều cốc.|0J|2|Có quá nhiều ly trên khay này.
They drink lots of water in summer.|Mùa hè họ uống nhiều nước.|HE|0|Họ uống rất nhiều nước vào mùa hè.`,

`bottle:chai:n|glass:ly:n|cup:tách:n|bowl:bát:n|loaf:ổ bánh mì:n|slice:lát:n|bar:thanh:n|carton:hộp giấy:n|kilo:ki-lô-gam:n|water:nước:n|milk:sữa:n|rice:gạo:n|bread:bánh mì:n|chocolate:sô cô la:n|soup:súp:n|tea:trà:n|cake:bánh ngọt:n|how much:bao nhiêu (giá hoặc lượng):phr|how many:bao nhiêu (số lượng):phr|coffee:cà phê:n|juice:nước ép:n|cost:có giá:v|need:cần:v
How many bottles of water do we need?|Chúng ta cần bao nhiêu chai nước?|09M|0|How many bottles of water do we need to get?
How much milk do you drink every day?|Mỗi ngày bạn uống bao nhiêu sữa?|HA|1|How much milk do you drink a day?|How much milk do you drink each day?
I'd like a cup of tea, please.|Cho tôi một tách trà nhé.|2F|2|Can I have a cup of tea please?|A cup of tea please.|I would like a cup of tea.
She bought two loaves of bread.|Cô ấy đã mua hai ổ bánh mì.|4C|2
How much is a kilo of rice?|Một ký gạo giá bao nhiêu?|8B|3|How much does a kilo of rice cost?|How much is one kilogram of rice?
Can I have a glass of juice?|Cho tôi một ly nước ép được không?|1K|2|Tôi có thể xin một cốc nước ép không?
He had a bowl of soup for lunch.|Anh ấy ăn một bát súp vào bữa trưa.|3E|2|Bữa trưa anh ấy ăn một tô súp.
We shared a slice of cake.|Chúng tôi ăn chung một lát bánh ngọt.|5G|2|Chúng tôi chia nhau một miếng bánh.
How many bars of chocolate did you buy?|Bạn đã mua bao nhiêu thanh sô cô la?|6D|0|Bạn mua mấy thanh sô-cô-la?
How much does a carton of milk cost?|Một hộp sữa giá bao nhiêu?|7AL|3|Một hộp sữa bao nhiêu tiền?|Một hộp sữa có giá bao nhiêu?`
].map(block => {
  const [bank, ...rows] = block.split('\n');
  const words = bank.split('|').map(entry => entry.split(':'));
  const translations = rows.map(row => {
    const [en, vi, keys, formula, ...alternatives] = row.split('|');
    return {en, vi, hints: Array.from(keys, key => words[parseInt(key, 36)]), formula: Number(formula), alternatives};
  });
  return {words, translations};
});
