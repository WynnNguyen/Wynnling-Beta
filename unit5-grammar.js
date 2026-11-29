/* Focused grammar references for the Grammar directory. Each example has an English and Vietnamese version. */
const unit5Grammar = {
  comparatives: {
    title: ['Comparatives', 'So sánh hơn'],
    description: ['Compare two things using -er or more and than.', 'So sánh hai đối tượng với -er hoặc more và than.'],
    session: 0, drills: [0, 2, 3, 4, 5], rules: ['short', 'e', 'double', 'y', 'long', 'irregular'],
    forms: [
      ['Short adjectives', 'Tính từ ngắn', 'A + be + adjective-er + than + B', 'This bag is cheaper than that one.', 'Cái túi này rẻ hơn cái túi kia.'],
      ['Long adjectives', 'Tính từ dài', 'A + be + more + adjective + than + B', 'These shoes are more comfortable than those shoes.', 'Đôi giày này thoải mái hơn đôi giày kia.'],
      ['Irregular forms', 'Dạng bất quy tắc', 'good → better · bad → worse · far → farther / further', 'This store is better than that one.', 'Cửa hàng này tốt hơn cửa hàng kia.']
    ],
    note: ['Use than when you name the second thing. Use cheaper or more expensive. “More cheaper” combines two comparative forms.', 'Dùng than khi nêu đối tượng thứ hai. Dùng cheaper hoặc more expensive. “More cheaper” dùng thừa một dấu hiệu so sánh hơn.']
  },
  superlatives: {
    title: ['Superlatives', 'So sánh nhất'],
    description: ['Identify the highest or lowest degree within a group.', 'Chỉ đối tượng có mức độ cao nhất hoặc thấp nhất trong một nhóm.'],
    session: 1, drills: [0, 2, 3, 4, 5], rules: ['short', 'e', 'double', 'y', 'long', 'group', 'irregular'],
    forms: [
      ['Short adjectives', 'Tính từ ngắn', 'S + be + the + adjective-est (+ noun) + in / of + group', 'This is the cheapest bag in the store.', 'Đây là chiếc túi rẻ nhất trong cửa hàng.'],
      ['Long adjectives', 'Tính từ dài', 'S + be + the most + adjective (+ noun) + in / of + group', 'This jacket is the most expensive of the three.', 'Chiếc áo khoác này đắt nhất trong ba chiếc.'],
      ['Irregular forms', 'Dạng bất quy tắc', 'good → the best · bad → the worst · far → the farthest / furthest', 'This is the best store in town.', 'Đây là cửa hàng tốt nhất trong thị trấn.']
    ],
    note: ['Use in for a place or group such as in the store or in the class, and of for a set such as of the three. “The most cheapest” combines two superlative forms.', 'Dùng in với nơi chốn hoặc nhóm, như in the store hoặc in the class. Dùng of với một tập hợp, như of the three. “The most cheapest” dùng thừa một dấu hiệu so sánh nhất.']
  },
  haveTo: {
    title: ['Have to', 'Have to'],
    description: ['Use have to for an obligation, often because of a rule or situation.', 'Dùng have to để nói về việc bắt buộc, thường do quy định hoặc hoàn cảnh.'],
    session: 3, drills: [0, 1, 2, 3, 16],
    forms: [
      ['Affirmative', 'Khẳng định', 'S + have / has to + V₀', 'The cashier has to wear a uniform.', 'Nhân viên thu ngân phải mặc đồng phục.'],
      ['Negative', 'Phủ định', 'S + don’t / doesn’t have to + V₀', 'You don’t have to pay now.', 'Bạn không phải trả tiền ngay bây giờ.'],
      ['Question', 'Câu hỏi', 'Do / Does + S + have to + V₀?', 'Does the cashier have to wear a uniform?', 'Nhân viên thu ngân có phải mặc đồng phục không?']
    ],
    note: ['Use has to with he, she, or it in a statement. After does or doesn’t, use have to. Don’t have to means an action is optional. Mustn’t means it is forbidden.', 'Dùng has to với he, she hoặc it trong câu khẳng định. Sau does hoặc doesn’t, dùng have to. Don’t have to nghĩa là không bắt buộc. Mustn’t nghĩa là không được phép.']
  },
  needTo: {
    title: ['Need to', 'Need to'],
    description: ['Use need to when an action is necessary, often to achieve a goal.', 'Dùng need to khi một việc là cần thiết, thường để đạt một mục đích.'],
    session: 3, drills: [4, 5, 6, 7, 17],
    forms: [
      ['Affirmative', 'Khẳng định', 'S + need(s) to + V₀', 'He needs to call the receptionist today.', 'Hôm nay anh ấy cần gọi cho nhân viên lễ tân.'],
      ['Negative', 'Phủ định', 'S + don’t / doesn’t need to + V₀', 'We don’t need to buy clothes today.', 'Hôm nay chúng ta không cần mua quần áo.'],
      ['Question', 'Câu hỏi', 'Do / Does + S + need to + V₀?', 'Do you need to buy gloves?', 'Bạn có cần mua găng tay không?']
    ],
    note: ['Use needs to with he, she, or it in a statement. After does or doesn’t, use need to. Don’t need to means the action is unnecessary.', 'Dùng needs to với he, she hoặc it trong câu khẳng định. Sau does hoặc doesn’t, dùng need to. Don’t need to nghĩa là không cần làm việc đó.']
  },
  wantTo: {
    title: ['Want to', 'Want to'],
    description: ['Use want to to say what someone wants to do.', 'Dùng want to để nói ai đó muốn làm gì.'],
    session: 3, drills: [8, 9, 10, 11, 18],
    forms: [
      ['Affirmative', 'Khẳng định', 'S + want(s) to + V₀', 'I want to work at a department store.', 'Tôi muốn làm việc ở một cửa hàng bách hóa.'],
      ['Negative', 'Phủ định', 'S + don’t / doesn’t want to + V₀', 'She doesn’t want to work in a restaurant.', 'Cô ấy không muốn làm việc ở nhà hàng.'],
      ['Question', 'Câu hỏi', 'Do / Does + S + want to + V₀?', 'Does she want to try on this scarf?', 'Cô ấy có muốn thử chiếc khăn quàng này không?']
    ],
    note: ['Use wants to with he, she, or it in a statement. After does or doesn’t, use want to. In a polite request at a store, “I’d like to…” sounds softer.', 'Dùng wants to với he, she hoặc it trong câu khẳng định. Sau does hoặc doesn’t, dùng want to. Khi nhờ nhân viên cửa hàng, “I’d like to…” nghe lịch sự hơn.']
  },
  wouldLikeTo: {
    title: ['Would like to', 'Would like to'],
    description: ['Express a wish politely or offer someone a choice.', 'Diễn đạt mong muốn lịch sự hoặc đưa ra lời mời.'],
    session: 3, drills: [12, 13, 14, 15, 19],
    forms: [
      ['Affirmative', 'Khẳng định', 'S + would like to + V₀', 'I’d like to try on this scarf, please.', 'Tôi muốn thử chiếc khăn quàng này, làm ơn.'],
      ['Negative', 'Phủ định', 'S + would not / wouldn’t like to + V₀', 'I wouldn’t like to work at night.', 'Tôi không muốn làm việc vào ban đêm.'],
      ['Question', 'Câu hỏi', 'Would + S + like to + V₀?', 'Would you like to try on these gloves?', 'Bạn có muốn thử đôi găng tay này không?']
    ],
    note: ['Would stays the same for every subject. “I’d like to” means “I would like to.” Start a question with Would and put not after would in a negative.', 'Would giữ nguyên với mọi chủ ngữ. “I’d like to” là dạng rút gọn của “I would like to.” Đặt Would đầu câu hỏi và đặt not sau would trong câu phủ định.']
  }
};

const unit5GrammarGroups = {
  comparisons: {
    title: ['Comparatives & Superlatives', 'So sánh hơn và so sánh nhất'],
    description: ['Compare two things or show which one stands out in a group.', 'So sánh hai đối tượng hoặc chỉ ra đối tượng nổi bật nhất trong một nhóm.'],
    topics: ['comparatives', 'superlatives']
  },
  toInfinitives: {
    title: ['Have to, Need to, Want to & Would like to', 'Have to, Need to, Want to và Would like to'],
    description: ['Talk about obligations, needs, wants, and polite wishes. After to, use the base verb (V₀), as in to work, to buy, or to wear.', 'Nói về nghĩa vụ, nhu cầu, mong muốn và cách nói lịch sự. Sau to, dùng động từ nguyên mẫu (V₀), như to work, to buy hoặc to wear.'],
    topics: ['haveTo', 'needTo', 'wantTo', 'wouldLikeTo']
  }
};
