// Units share the lesson, attempt, audio, vocabulary and reference views with Unit 5.
const day16 = (() => {
  const descriptions = [
    ['past', 'Past Simple', 'Thì quá khứ đơn', 'Talk about completed actions, past states and routines.', 'Kể lại những việc đã làm, cảm xúc và thói quen trước đây.', '📖'],
    ['calendar', 'Days, Dates & Seasons', 'Các thứ trong tuần, ngày tháng và các mùa', 'Plan a week, share important dates and describe the weather.', 'Lên lịch cho cả tuần, nói về những ngày quan trọng và mô tả thời tiết.', '📅'],
    ['pastContinuous', 'Past Continuous', 'Thì quá khứ tiếp diễn', 'Describe what was happening and what happened next.', 'Kể lại những việc đang diễn ra cùng lúc hoặc khi có một việc khác xen vào.', '🕰️'],
    ['quantities', 'Countable & Uncountable Nouns and Quantifiers', 'Danh từ đếm được, danh từ không đếm được và từ chỉ lượng', 'Shop for groceries, talk about portions and ask about prices.', 'Hỏi giá và nói rõ số lượng khi mua thực phẩm hoặc gọi món.', '🛒']
  ];
  const cues = [
    'Xác định chủ ngữ số ít hay số nhiều. Chú ý trường hợp you.',
    'Tìm dấu hiệu quá khứ và xem câu đã có trợ động từ chưa.',
    'Động từ có dạng quá khứ riêng. Kiểm tra xem đã có did chưa.',
    'Cần hỏi người, nơi chốn, thời điểm hay lý do? Ai là người thực hiện hành động?',
    'Phân biệt một giờ cụ thể, một thứ trong tuần và một buổi trong ngày.',
    'Có ngày cụ thể hay chỉ có tên tháng? Khi đọc ngày, chú ý đuôi số thứ tự.',
    'Xác định thời điểm và phân biệt tính từ với động từ chỉ thời tiết.',
    'Tìm mốc thời gian. Chú ý các từ last, next và tomorrow.',
    'Ai đang thực hiện hành động lúc đó? Kiểm tra cả trợ động từ và đuôi của động từ chính.',
    'Xác định chủ ngữ và vị trí của từ phủ định hoặc từ để hỏi.',
    'Việc nào đang diễn ra trước? Sự việc nào xảy ra giữa chừng?',
    'Hai việc diễn ra cùng lúc, có việc xen vào hay diễn ra lần lượt?',
    'Trong tình huống này, bạn có thể đặt số đếm ngay trước danh từ không?',
    'Đây là lời mời, lời xin, câu hỏi trung lập, câu khẳng định hay phủ định?',
    'Xem loại danh từ và ý người nói. Có vượt quá nhu cầu hay chỉ nhấn mạnh số lượng?',
    'Xác định thứ đang đếm. Đó là thực phẩm, đơn vị đựng hay số tiền?'
  ];
  const prompts = {
    c:['Choose the correct answer.', 'Chọn đáp án đúng.'],
    f:['Fill in the blank.', 'Điền vào chỗ trống.'],
    x:['Correct the error. Write the whole sentence.', 'Sửa lỗi và viết lại cả câu.'],
    n:['Make the sentence negative.', 'Đổi sang câu phủ định.'],
    a:['Make the sentence affirmative.', 'Đổi sang câu khẳng định.'],
    q:['Make a yes/no question. Keep the subject.', 'Đổi sang câu hỏi có/không. Giữ nguyên chủ ngữ.'],
    o:['Put the words in order.', 'Sắp xếp các từ thành câu.'],
    u:['Classify the noun in this context.', 'Xác định loại danh từ trong ngữ cảnh này.'],
    context:['Choose the word that fits.', 'Chọn từ phù hợp với ngữ cảnh.'],
    en:['Choose the Vietnamese meaning.', 'Chọn nghĩa tiếng Việt.'],
    vi:['Choose the English expression.', 'Chọn từ hoặc cụm từ tiếng Anh.']
  };
  const nounTypes = { C:'Countable · Đếm được', U:'Uncountable · Không đếm được' };
  function drill(line, rules, cue) {
    const [token, ...fields] = line.split('|');
    const task = token[1], prompt = token.slice(3);
    const model = fields.shift();
    const rule = rules[Number(token[0])];
    const item = {kind:'grammar', task, prompt, model, hint:cue, explanation:rule.slice(1,3)};
    if (task === 'u') {
      item.model = nounTypes[model];
      item.choices = Object.values(nounTypes);
    } else if (task === 'c') item.choices = [model, ...fields];
    else item.alternatives = fields;
    return item;
  }

  // A session rule may cover several sentence types. Narrow the hint for that row.
  const specificForms = {
    3: {8:'S + spent + amount + on + noun'},
    6: {6:'S + is + possessive + favourite + noun'},
    8: {7:'Plural subject + were + V-ing',8:'He + was + V-ing'},
    10: {4:'S + V₂ + while + S + was/were + V-ing',7:'Was/Were + S + V-ing + when + S + V₂?',8:'Wh- + was/were + S + V-ing + when + S + V₂?',9:'S + was/were + not + V-ing + when + S + V₂'},
    11: {4:'Wh- + was/were + S + V-ing + while + S + was/were + V-ing?',9:'Was/Were + S + V-ing + when + S + V₂?'},
    12: {3:'Is there + any + uncountable noun …?',4:'Are there + any + plural noun …?',6:'The + uncountable noun + is + place',7:'There are + number + units + of + plural noun',8:'There is not + any + uncountable noun …',9:'The + plural noun + are + place'},
    13: {7:'Would you like + a/an + singular noun?',8:'Did + S + V₀ + any + noun?'},
    15: {2:'S + would like + a + unit + of + drink',5:'Can I have + a + unit + of + drink?',8:'How many + units + of + food + did + S + V₀?'}
  };
  const topics = {}, groups = {};
  const courses = descriptions.map(([id, name, vi, intro, introVi, emoji], u) => {
    const group = groups[id] = {title:[name,vi], description:[intro,introVi], topics:[]};
    const sessions = day16Grammar.slice(u*4,u*4+4).map((block,s) => {
      const i = u*4+s;
      const {words, translations} = day16Language[i];
      const [header, ...rows] = block.split('\n');
      const [title, titleVi, focusEn, focusVi] = header.split('|');
      const rules = rows.filter(x=>!/^[@0-9]/.test(x)).map(x=>x.split('|'));
      translations.forEach((row,j)=>{
        row.pattern = specificForms[i]?.[j] || rules[row.formula][0];
      });
      const grammar = rows.filter(x=>/^\d/.test(x)).map(row=>drill(row,rules,cues[i]));
      const context = rows.filter(x=>x.startsWith('@')).map(row=>{
        const [prompt,hint] = row.slice(5).split('|');
        const indices = Array.from(row.slice(1,4), x=>parseInt(x,36));
        const choices = indices.map(j=>words[j][0]);
        return {kind:'vocabulary',task:'context',prompt,hint,wordIndex:indices[0],model:choices[0],choices};
      });
      const forms = rules.map(([pattern, en, vi, example]) => {
        const pair = translations[Number(example)];
        return [en, vi, pattern, pair.en, pair.vi];
      });
      const key = id+s;
      const focus = [focusEn,focusVi];
      const drills = [
        [0,3,5,7,9],[1,2,5,7,9],[0,1,5,6,9],[0,3,4,6,9],
        [0,1,2,5,9],[0,1,5,7,8],[0,2,4,6,8],[1,3,4,6,9],
        [0,1,4,6,9],[0,1,3,5,7],[0,2,3,6,9],[0,2,4,5,9],
        [0,1,6,10,13],[0,1,4,5,9],[0,5,10,13,16],[0,7,10,13,18]
      ][i];
      group.topics.push(key);
      topics[key] = {unit:u+5, session:s, title:[title,titleVi], description:focus, forms, drills};
      return {name:title,vi:titleVi,focus,words,rules,grammar,context,translations,story:day16Listening[i]};
    });
    return {id, name, vi, intro, introVi, emoji, sessions};
  });

  // Short targeted sets reuse lesson questions and do not change a full-session score.
  const sets = [
    [['Countability','Phân loại danh từ'],['Plurals & there is / are','Số nhiều và there is / are']],
    [['Some or any?','Some hay any?'],['Offers & requests','Mời và yêu cầu']],
    [['Much or many?','Much hay many?'],['A few or a little?','A few hay a little?'],['So or too?','So hay too?']],
    [['Units of quantity','Đơn vị tính'],['How much or how many?','How much hay how many?']]
  ];
  const starts = [[0,10],[0,5],[0,5,10],[0,10]];
  sets.forEach((list,s)=>{
    const topic = topics['quantities'+s];
    topic.sets = list.map((title,j)=>({title, drills:Array.from({length:5},(_,k)=>starts[s][j]+k)}));
  });

  groups.reviewBasics = {
    title:['Modals, demonstratives & preferences','Động từ khuyết thiếu, từ chỉ định và sở thích'],
    description:['Ask for help, point to things and say which you prefer.', 'Nhờ giúp đỡ, chỉ đồ vật và nói mình thích món nào hơn.'],
    topics:['modals','pointing','preferences']
  };
  function reviewTopic(key, title, description, forms, hint, questions) {
    topics[key] = {title, description, forms, session:2, unit:4, drills:[0,1,2,3,4],
      questions:questions.split('\n').map(line=>drill(line,forms.map(([en,vi,form])=>[form,en,vi]),hint))};
  }
  reviewTopic('modals',['Modal verbs','Động từ khuyết thiếu'],
    ['Use can for ability or permission, should for advice and must for a rule.', 'Can chỉ khả năng hoặc sự cho phép, should dùng để khuyên và must chỉ điều bắt buộc.'],[
      ['Keep the base verb after a modal.','Sau động từ khuyết thiếu dùng nguyên mẫu không to.','S + can / should / must + V₀','She can swim.','Cô ấy biết bơi.'],
      ['Mustn’t means forbidden.','Mustn’t chỉ điều bị cấm.','S + modal + not + V₀','You mustn’t park here.','Bạn không được đỗ xe ở đây.'],
      ['Put the modal before the subject.','Đưa động từ khuyết thiếu lên trước chủ ngữ.','Can / Could + S + V₀ …?','Could you help me?','Bạn giúp tôi được không?']
    ],'Xét ý nghĩa của câu rồi kiểm tra dạng động từ chính.',
    `0c She can ___ a bike.|ride|rides|to ride
0c My advice is simple. You ___ rest more. (advice)|should|mustn't|can't
1c Parking is forbidden. You ___ park here.|mustn't|don't have to|can
2q He can cook.|Can he cook?
0x He must wears a uniform.|He must wear a uniform.`);
  reviewTopic('pointing',['This, that, these & those','This, that, these và those'],
    ['Check distance and number.', 'Xem vật ở gần hay xa, số ít hay số nhiều.'],[
      ['Use this nearby and that farther away.','Dùng this cho một vật ở gần, that cho một vật ở xa.','This / That + singular noun + is …','This shirt is cheap.','Chiếc áo này rẻ.'],
      ['Use these nearby and those farther away.','Dùng these cho nhiều vật ở gần, those cho nhiều vật ở xa.','These / Those + plural noun + are …','Those bags are heavy.','Những chiếc túi kia nặng.']
    ],'Xác định khoảng cách từ người nói và đếm số đồ vật.',
    `0c ___ pen here in my hand is new.|This|Those|These
1c ___ shoes over there are blue.|Those|These|That
0c Look across the street. ___ shop over there is open.|That|This|Those
1c ___ keys here in my hand are yours.|These|Those|This
1x These shirts is expensive.|These shirts are expensive.`);
  reviewTopic('preferences',['Prefer & like more','Prefer và like more'],
    ['Say which of two things you like more.', 'Nói mình thích món nào hơn trong hai món.'],[
      ['Link two choices with to after prefer.','Sau prefer, nối hai lựa chọn bằng to.','S + prefer(s) + A + to + B','I prefer tea to coffee.','Tôi thích trà hơn cà phê.'],
      ['Use more or better before than.','Dùng more hoặc better trước than.','S + like(s) + A + more / better + than + B','I like this one more than that one.','Tôi thích cái này hơn cái kia.']
    ],'Xem động từ đứng trước hai lựa chọn.',
    `0c I prefer apples ___ oranges.|to|than|more
1c I like tea more ___ juice.|than|to|of
0f She ___ the smaller bag. (prefer, present simple)|prefers
1o more / which / do / like / you / ?|Which do you like more?
0x We prefer rice than noodles.|We prefer rice to noodles.`);

  function vocabulary({words, context}, ui, si) {
    const available=words.map((_,j)=>j).filter(j=>!context.some(x=>x.wordIndex===j));
    const due = j=>wordReviews[wordReviewId(ui,si,j)]?.due<=Date.now();
    const selected=shuffle(available).sort((a,b)=>Number(due(b))-Number(due(a))).slice(0,8);
    return selected.map((j,k)=>{
      const from = k%2, to=1-from, word=words[j];
      const pool=shuffle(words.filter((w,i)=>i!==j &&
        !([word[0],w[0]].includes('a lot of') && [word[0],w[0]].some(x=>x==='much'||x==='many'))));
      pool.sort((a,b)=>Number(b[2]===word[2])-Number(a[2]===word[2]));
      const choices=[word[to], ...pool.slice(0,3).map(w=>w[to])];
      const hint=word[2]+' · '+word[to].split(' ').map(x=>'•'.repeat(x.length)).join(' ');
      return {kind:'vocabulary', task:from?'vi':'en', wordIndex:j, prompt:word[from], model:word[to], choices, hint};
    }).concat(context);
  }
  // Normalize spelling and common short equivalents without dropping tense,
  // negation, question order or quantities. Only apply these to translation.
  const numbers = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const vnNumbers = ['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười','mười một','mười hai'];
  function translationKey(text, dir) {
    if (dir==='vi') {
      return text.replace(/\b(june|april|july) (1st|2nd|3rd|12th)\b/g,(_,m,d)=>m+' '+parseInt(d,10))
        .replace(/\b(june|april|july) (first|third|twelfth)\b/g,(_,m,d)=>m+' '+({first:1,third:3,twelfth:12})[d])
        .replace(/\bthe (first|third|twelfth) of (june|april|july)\b/g,(_,d,m)=>m+' '+({first:1,third:3,twelfth:12})[d])
        .replace(/\b7 30\b/g,'seven thirty').replace(/\bo['’]?clock\b/g,'').trim()
        .replace(/\b([0-9]+)\b/g,x=>numbers[Number(x)]||x)
        .replace(/\bat that time\b/g,'then').replace(/\btelevision\b/g,'tv')
        .replace(/\bthe refrigerator\b/g,'the fridge').replace(/\bkilogram\b/g,'kilo')
        .replace(/\bin the (spring|summer|winter|autumn|fall)\b/g,'in $1')
        .replace(/\bin fall\b/g,'in autumn')
        .replace(/\bwhat's\b/g,'what is').replace(/\bthere's\b/g,'there is')
        .replace(/\bcan not\b/g,'cannot').replace(/\s+/g,' ').trim();
    }
    return (' '+text+' ').replace(/ (mình|tớ) /gu,' tôi ').replace(/ chúng mình /gu,' chúng tôi ')
      .replace(/ đã /gu,' ').replace(/ (ba|bố) (tôi |đang |nấu |lái )/gu,' bố $2')
      .replace(/ (khi đó|lúc ấy|khi ấy) /gu,' lúc đó ')
      .replace(/ (ti vi|tivi) /gu,' tv ').replace(/ (trễ|muộn) /gu,' muộn ')
      .replace(/ (chờ|đợi) /gu,' đợi ')
      .replace(/ (ly|cốc) /gu,' cốc ').replace(/ (bát|chén) /gu,' bát ')
      .replace(/ (trái cây|hoa quả) /gu,' trái cây ').replace(/ (tại sao|vì sao) /gu,' tại sao ')
      .replace(/ (tháng|lúc|ngày) (1[012]|[1-9])(?= )/gu,(_,label,n)=>' '+label+' '+vnNumbers[Number(n)])
      .replace(/ (1[012]|[1-9]) (giờ|phút|hộp|quả|thanh|lát|ổ|chiếc|trái|ly|cốc|bát) /gu,(_,n,noun)=>' '+vnNumbers[Number(n)]+' '+noun+' ')
      .replace(/ (trái|quả) (chuối|cam|táo) /gu,' quả $2 ').replace(/\s+/g,' ').trim();
  }
  return {courses,topics,groups,prompts,vocabulary,translationKey};
})();
