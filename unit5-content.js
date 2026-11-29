/* Unit 5 teaching material. Vocabulary rows follow [English, Vietnamese, part of speech]. */
const comparisonContent = (() => {
  const adjectives = [
    ['cheap', 'rẻ', 'adj'], ['expensive', 'đắt', 'adj'], ['big', 'lớn', 'adj'],
    ['small', 'nhỏ', 'adj'], ['fast', 'nhanh', 'adj'], ['slow', 'chậm', 'adj'],
    ['easy', 'dễ', 'adj'], ['difficult', 'khó', 'adj'], ['nice', 'đẹp, dễ chịu', 'adj'],
    ['pretty', 'xinh', 'adj'], ['beautiful', 'đẹp', 'adj'], ['comfortable', 'thoải mái', 'adj'],
    ['stylish', 'sành điệu', 'adj'], ['good', 'tốt', 'adj'], ['bad', 'tệ', 'adj'],
    ['far', 'xa', 'adj'], ['heavy', 'nặng', 'adj']
  ];
  const shopping = [
    ['shirt', 'áo sơ mi', 'n'], ['jacket', 'áo khoác', 'n'], ['shoes', 'giày', 'n'],
    ['bag', 'túi', 'n'], ['store', 'cửa hàng', 'n'], ['price', 'giá', 'n'],
    ['dollar', 'đô la', 'n'], ['cent', 'xu', 'n'], ['cost', 'có giá', 'v'],
    ['prefer', 'thích hơn', 'v'], ['buy', 'mua', 'v'], ['blue', 'màu xanh dương', 'adj'],
    ['white', 'màu trắng', 'adj'], ['black', 'màu đen', 'adj'], ['gray', 'màu xám', 'adj'],
    ['red', 'màu đỏ', 'adj'], ['one', 'cái / chiếc (thay danh từ số ít)', 'pron'],
    ['ones', 'những cái / đôi (thay danh từ số nhiều)', 'pron']
  ];
  const extra = [
    ['bike', 'xe đạp', 'n'], ['test', 'bài kiểm tra', 'n'], ['room', 'phòng', 'n'],
    ['question', 'câu hỏi', 'n'], ['class', 'lớp', 'n']
  ];

  // Translation rows hold Vietnamese, English, lesson-bank hint keys, a formula key, and accepted alternatives.
  // The bundled audio clips follow the translation row order within each session.
  const sessions = [
    {
      name: 'Comparatives',
      focus: ['Compare two things with -er or more and than.', 'So sánh hai đối tượng với -er hoặc more và than.'],
      words: [...adjectives, ...shopping.filter(([w]) => ['shirt', 'jacket', 'shoes', 'store', 'bag', 'blue', 'white', 'black'].includes(w)), ...extra],
      grammar: [
        ['This bag is ___ (cheap) than that bag.', 'cheaper', 'short'],
        ['That store is ___ (nice) than this one.', 'nicer', 'e'],
        ['This room is ___ (big) than that room.', 'bigger', 'double'],
        ['This test is ___ (easy) than that test.', 'easier', 'y'],
        ['These shoes are ___ (comfortable) than those shoes.', 'more comfortable', 'long'],
        ['My bike is ___ (good) than your bike.', 'better', 'irregular'],
        ['This jacket is ___ (expensive) than that one.', 'more expensive', 'long'],
        ['This test is ___ (bad) than the last test.', 'worse', 'irregular'],
        ['This bike is faster ___ that bike.', 'than', 'comp'],
        ['That store is ___ (far) from here than this one.', 'farther', 'irregular', ['further']],
        ['This bag is ___ (heavy) than that bag.', 'heavier', 'y'],
        ['This shirt is ___ (small) than that shirt.', 'smaller', 'short']
      ],
      translations: [
        ['Cái túi này rẻ hơn cái túi kia.', 'This bag is cheaper than that bag.', ['bag', 'cheap'], 'compShort', ['This bag is cheaper than that one.']],
        ['Chiếc áo khoác này đắt hơn chiếc áo khoác kia.', 'This jacket is more expensive than that jacket.', ['jacket', 'expensive'], 'compLong', ['This jacket is more expensive than that one.']],
        ['Đôi giày đen thoải mái hơn đôi giày trắng.', 'The black shoes are more comfortable than the white shoes.', ['black', 'comfortable', 'white'], 'compLong', ['The black shoes are more comfortable than the white ones.']],
        ['Phòng của tôi nhỏ hơn phòng của bạn.', 'My room is smaller than your room.', ['room', 'small'], 'compShort', ['My room is smaller than yours.']],
        ['Bài kiểm tra này dễ hơn bài kiểm tra kia.', 'This test is easier than that test.', ['test', 'easy'], 'compShort', ['This test is easier than that one.']],
        ['Xe đạp của bạn nhanh hơn xe đạp của tôi.', 'Your bike is faster than my bike.', ['bike', 'fast'], 'compShort', ['Xe đạp của bạn nhanh hơn xe của tôi.']],
        ['Cửa hàng này lớn hơn cửa hàng kia.', 'This store is bigger than that one.', ['store', 'big'], 'compShort', ['Cửa hàng này to hơn cửa hàng kia.', 'Cửa hàng này lớn hơn cửa hàng đó.']],
        ['Cái túi màu xanh dương nặng hơn cái túi màu đen.', 'The blue bag is heavier than the black bag.', ['blue', 'heavy', 'black'], 'compShort', ['Túi màu xanh dương nặng hơn túi màu đen.']],
        ['Bài kiểm tra này khó hơn bài kiểm tra kia.', 'This test is more difficult than that one.', ['test', 'difficult'], 'compLong', ['Bài kiểm tra này khó hơn bài kia.']],
        ['Chiếc áo sơ mi này đẹp hơn chiếc kia.', 'This shirt is more beautiful than that one.', ['shirt', 'beautiful'], 'compLong', ['Áo sơ mi này đẹp hơn áo kia.']]
      ]
    },
    {
      name: 'Superlatives',
      focus: ['Identify one item within a group with the -est or the most.', 'Chọn một đối tượng trong nhóm với the + -est hoặc the most.'],
      words: [...adjectives, ...shopping.filter(([w]) => ['shirt', 'jacket', 'shoes', 'store', 'bag', 'blue', 'black', 'red'].includes(w)), ...extra],
      grammar: [
        ['Of the three shirts, this is ___ (cheap) one.', 'the cheapest', 'short'],
        ['This is ___ (nice) room in the store.', 'the nicest', 'e'],
        ['That is ___ (big) bag in the store.', 'the biggest', 'double'],
        ['This is ___ (easy) question on the test.', 'the easiest', 'y'],
        ['These are ___ (comfortable) shoes in the store.', 'the most comfortable', 'long'],
        ['This is ___ (good) bike in the store.', 'the best', 'irregular'],
        ['That is ___ (bad) room in the store.', 'the worst', 'irregular'],
        ['Which jacket is ___ (expensive) of the three?', 'the most expensive', 'group'],
        ['Of the three bags, this is ___ (heavy).', 'the heaviest', 'y'],
        ['Of the three stores, this is ___ (far) from here.', 'the farthest', 'irregular', ['the furthest']],
        ['This is ___ (small) room in the store.', 'the smallest', 'short'],
        ['Which shirt is ___ (beautiful) in the store?', 'the most beautiful', 'long']
      ],
      translations: [
        ['Đây là cái túi rẻ nhất trong cửa hàng.', 'This is the cheapest bag in the store.', ['cheap', 'bag', 'store'], 'superShort', ['This is the cheapest bag in the shop.']],
        ['Đó là chiếc áo khoác đắt nhất trong ba chiếc.', 'That is the most expensive jacket of the three.', ['expensive', 'jacket'], 'superLong', ['That is the most expensive of the three jackets.']],
        ['Đây là đôi giày thoải mái nhất trong cửa hàng.', 'These are the most comfortable shoes in the store.', ['comfortable', 'shoes', 'store'], 'superLong', ['These are the most comfortable shoes in the shop.']],
        ['Đây là câu hỏi dễ nhất trong bài kiểm tra.', 'This is the easiest question on the test.', ['easy', 'question', 'test'], 'superShort', ['This is the easiest question in the test.']],
        ['Chiếc xe đạp màu đỏ là chiếc tốt nhất trong cửa hàng.', 'The red bike is the best bike in the store.', ['red', 'good', 'bike'], 'superBest', ['The red bike is the best bike in the shop.', 'The red bike is the best in the store.']],
        ['Đây là phòng nhỏ nhất trong cửa hàng.', 'This is the smallest room in the store.', ['small', 'room', 'store'], 'superShort', ['Đây là căn phòng nhỏ nhất trong cửa hàng.']],
        ['Cái túi màu đen là cái nặng nhất trong ba cái.', 'The black bag is the heaviest of the three.', ['black', 'bag', 'heavy'], 'superShort', ['Túi màu đen nặng nhất trong ba cái.', 'Cái túi đen là cái nặng nhất trong ba cái.']],
        ['Đây là câu hỏi khó nhất trong bài kiểm tra.', 'This is the most difficult question on the test.', ['difficult', 'question', 'test'], 'superLong', ['Đây là câu khó nhất trong bài kiểm tra.']],
        ['Đôi giày màu xanh dương là đôi đẹp nhất trong cửa hàng.', 'The blue shoes are the most beautiful in the store.', ['blue', 'beautiful', 'store'], 'superLong', ['Đôi giày xanh dương đẹp nhất trong cửa hàng.']],
        ['Đây là chiếc áo khoác sành điệu nhất trong cửa hàng.', 'This is the most stylish jacket in the store.', ['stylish', 'jacket', 'store'], 'superLong', ['Đây là áo khoác sành điệu nhất cửa hàng.']]
      ]
    },
    {
      name: 'Shopping & Preferences',
      focus: ['Compare prices, use one and ones, and say what you prefer.', 'So sánh giá, dùng one và ones, và nói mình thích món nào hơn.'],
      words: [...shopping, ...adjectives.filter(([w]) => ['cheap', 'expensive', 'nice', 'pretty', 'comfortable', 'stylish', 'good', 'bad'].includes(w))],
      grammar: [
        ['Which jacket ___ you prefer?', 'do', 'prefer'],
        ['Which jacket do you prefer? I prefer the blue ___ (one / ones).', 'one', 'one'],
        ['Which shoes do you prefer? I prefer the black ___ (one / ones).', 'ones', 'one'],
        ['The white shirt is ___ (cheap) than the blue one.', 'cheaper', 'comp'],
        ['How much ___ these shoes?', 'are', 'price'],
        ['How much ___ this jacket?', 'is', 'price'],
        ['Of the three jackets, I like the blue one ___. (best / better)', 'best', 'prefer'],
        ['I like this bag ___ (best / better) than that one.', 'better', 'prefer'],
        ['The black shoes are ___ (expensive) than the white ones.', 'more expensive', 'long'],
        ['These are ___ (comfortable) shoes in the store.', 'the most comfortable', 'super'],
        ['I prefer the red jacket ___ (to / than) the black one.', 'to', 'prefer'],
        ['The gray jacket is ___ (cheap) of the three.', 'the cheapest', 'group']
      ],
      translations: [
        ['Bạn thích chiếc áo khoác nào hơn?', 'Which jacket do you prefer?', ['jacket', 'prefer'], 'choose', ['Which jacket do you like better?']],
        ['Tôi thích đôi màu đen hơn.', 'I prefer the black ones.', ['black', 'prefer'], 'prefer', ['I like the black ones better.']],
        ['Đôi giày này giá bao nhiêu?', 'How much are these shoes?', ['shoes', 'price'], 'priceAsk', ['How much do these shoes cost?']],
        ['Chiếc áo sơ mi màu trắng rẻ hơn chiếc màu xanh dương.', 'The white shirt is cheaper than the blue one.', ['white', 'cheap', 'blue'], 'compShort', ['The white shirt is cheaper than the blue shirt.']],
        ['Tôi thích chiếc màu đỏ nhất.', 'I like the red one best.', ['red', 'one'], 'likeBest', ['I like the red one the most.']],
        ['Tôi thích chiếc áo khoác màu xám hơn.', 'I prefer the gray jacket.', ['gray', 'jacket', 'prefer'], 'prefer', ['Tôi thích áo khoác màu xám hơn.', 'Tôi thích chiếc áo khoác xám hơn.']],
        ['Chiếc áo sơ mi này có giá 25 đô la 99 xu.', 'This shirt costs twenty-five dollars and ninety-nine cents.', ['shirt', 'cost', 'cent'], 'cost', ['Áo sơ mi này giá 25 đô la 99 xu.', 'Chiếc áo sơ mi này có giá 25,99 đô la.', 'Chiếc áo sơ mi này giá 25 đô 99 xu.']],
        ['Những đôi màu trắng rẻ hơn những đôi màu đen.', 'The white ones are cheaper than the black ones.', ['white', 'cheap', 'black'], 'compShort', ['Các đôi màu trắng rẻ hơn các đôi màu đen.', 'Mấy đôi màu trắng rẻ hơn mấy đôi màu đen.']],
        ['Chiếc áo khoác màu xám là chiếc rẻ nhất trong ba chiếc.', 'The gray jacket is the cheapest of the three.', ['gray', 'jacket', 'cheap'], 'superShort', ['Áo khoác màu xám rẻ nhất trong ba chiếc.', 'Chiếc áo khoác xám rẻ nhất trong ba chiếc.']],
        ['Chiếc áo khoác màu đỏ giá bao nhiêu?', 'How much is the red jacket?', ['red', 'jacket', 'price'], 'priceAsk', ['Áo khoác màu đỏ giá bao nhiêu?', 'Chiếc áo khoác đỏ có giá bao nhiêu?']]
      ]
    }
  ];
  const rules = {
    comp: ['A + be + comparative + than + B', 'Use than when you name the second item. “This bag is cheaper than that one.”', 'Dùng than khi nêu đối tượng thứ hai. “This bag is cheaper than that one.”'],
    super: ['A + be + the + superlative (+ noun) + group', 'Use the before a superlative adjective in these patterns. “This is the cheapest bag in the store.”', 'Dùng the trước tính từ so sánh nhất trong các mẫu này. “This is the cheapest bag in the store.”'],
    short: ['Short adjectives · -er / -est', 'Most one-syllable adjectives take -er and -est. cheap → cheaper → cheapest.', 'Hầu hết tính từ một âm tiết thêm -er và -est. cheap → cheaper → cheapest.'],
    e: ['Final -e · -r / -st', 'If the adjective ends in e, add r or st. nice → nicer → nicest.', 'Nếu tính từ tận cùng bằng e, thêm r hoặc st. nice → nicer → nicest.'],
    double: ['Short vowel + final consonant', 'In words like big, double the final consonant. big → bigger → biggest.', 'Với từ như big, gấp đôi phụ âm cuối. big → bigger → biggest.'],
    y: ['Consonant + y · -ier / -iest', 'Change y to i before adding -er or -est. easy → easier → easiest.', 'Đổi y thành i trước khi thêm -er hoặc -est. easy → easier → easiest.'],
    long: ['Longer adjectives · more / most', 'Use more and the most with most adjectives of two or more syllables, including expensive and comfortable. Avoid forms like “more cheaper” and “the most cheapest”.', 'Dùng more và the most với hầu hết tính từ có từ hai âm tiết trở lên, như expensive và comfortable. Tránh “more cheaper” và “the most cheapest”.'],
    irregular: ['good → better → best · bad → worse → worst', 'For distance, both farther/further and farthest/furthest are possible.', 'Khi nói về khoảng cách, có thể dùng farther/further và farthest/furthest.'],
    group: ['in the store · of the three', 'Use in with a place or group, and of with a set of items. “the cheapest in the store” / “the cheapest of the three”.', 'Dùng in với nơi chốn hoặc nhóm, và of với một tập hợp món đồ. “the cheapest in the store” / “the cheapest of the three”.'],
    one: ['one (singular) · ones (plural)', 'Use one instead of jacket and ones instead of shoes when the noun is already clear.', 'Dùng one thay cho jacket và ones thay cho shoes khi danh từ đã rõ.'],
    prefer: ['Which … do you prefer? · I prefer X to Y.', 'Say “I like this one better than that one” or “I like this one best” when choosing within a group.', 'Dùng “I like this one better than that one” hoặc “I like this one best” khi chọn món thích nhất trong nhóm.'],
    price: ['How much is this jacket? · How much are these shoes?', 'Read $25.99 as “twenty-five dollars and ninety-nine cents” and $38.20 as “thirty-eight dollars and twenty cents”.', 'Đọc $25.99 là “twenty-five dollars and ninety-nine cents” và $38.20 là “thirty-eight dollars and twenty cents”.']
  };
  const dialogues = [
    {
      lines: [
        ['Anna', 'I like these two shirts. The blue one is pretty. How much is it?'],
        ['Ben', 'The blue one is thirty-eight dollars and twenty cents. The white one is twenty-five dollars and ninety-nine cents.'],
        ['Anna', 'The white one is cheaper, but I prefer the blue one.']
      ],
      questions: [
        ['How much is the white shirt?', 2599], ['How much is the blue shirt?', 3820],
        ['Which shirt is cheaper?', 'The white shirt', ['The blue shirt', 'They cost the same']],
        ['Which shirt does Anna prefer?', 'The blue shirt', ['The white shirt', 'She likes both equally']]
      ]
    },
    {
      lines: [
        ['Ben', 'There are three jackets. The gray one costs forty-two dollars and sixty-five cents. The black one costs fifty-six dollars and fifty cents.'],
        ['Anna', 'The red one costs sixty-one dollars and eight cents. I like it best.'],
        ['Ben', 'The gray one is the cheapest, but the red one is more stylish.']
      ],
      questions: [
        ['How much is the gray jacket?', 4265], ['How much is the red jacket?', 6108],
        ['Which jacket is the cheapest?', 'The gray jacket', ['The black jacket', 'The red jacket']],
        ['Which jacket does Anna like best?', 'The red jacket', ['The black jacket', 'The gray jacket']]
      ]
    },
    {
      lines: [
        ['Anna', 'The white shoes are thirty-five dollars and sixty cents. The black ones are forty-eight dollars and seventy-five cents.'],
        ['Ben', 'The black ones are more expensive, but they are more comfortable. I think I will buy the black ones.']
      ],
      questions: [
        ['How much are the white shoes?', 3560], ['How much are the black shoes?', 4875],
        ['Which shoes are more comfortable?', 'The black shoes', ['The white shoes', 'They are equally comfortable']],
        ['Which shoes does Ben plan to buy?', 'The black shoes', ['The white shoes', 'Both pairs']]
      ]
    }
  ];
  const translationFormulas = {
    compShort: 'Subject + be + adjective-er + than + noun / pronoun',
    compLong: 'Subject + be + more + adjective + than + noun / pronoun',
    superShort: 'Subject + be + the + adjective-est (+ noun) + in / of + group',
    superLong: 'Subject + be + the most + adjective (+ noun) + in / of + group',
    superBest: 'Subject + be + the best (+ noun) + in / of + group',
    choose: 'Which + noun + do + subject + prefer?',
    prefer: 'Subject + prefer(s) + noun / the + adjective + one(s)',
    priceAsk: 'How much + is / are + subject?',
    likeBest: 'Subject + like(s) + noun / the + adjective + one(s) + best',
    cost: 'Subject + cost(s) + number + dollars + and + number + cents'
  };
  return {sessions, rules, dialogues, translationFormulas};
})();
