/* Unit 5 uses the existing vocabulary, navigation and attempt engines. */
(function () {
  'use strict';

  const {sessions, rules, dialogues, translationFormulas} = comparisonContent;
  const unitIndex = units.length;
  const A = WynnlingAttempts;
  const e = escapeHtml;
  const l = (en, vi) => language === 'vi' ? vi : en;
  const local = ([en, vi]) => l(en, vi);
  const storageKey = 'wynnling-comparisons-progress';
  const assessmentKey = `mixed-${sessions.length}`;
  const labels = {
    grammar: ['Grammar drill', 'Luyện ngữ pháp'],
    translation: ['Translation', 'Dịch câu'],
    listening: ['Listening · Shopping prices', 'Luyện nghe · Giá mua sắm'],
    mixed: ['Unit 5 assessment', 'Kiểm tra Bài 5']
  };
  const ruleGroups = [
    ['comp', 'short', 'e', 'double', 'y', 'long', 'irregular'],
    ['super', 'group', 'short', 'e', 'double', 'y', 'long', 'irregular'],
    ['prefer', 'one', 'price', 'comp', 'super', 'group'],
    ['toVerb', 'haveTo', 'needTo', 'wantTo', 'wouldLikeTo', 'doSupport', 'wouldQuestion', 'noObligation']
  ];
  const ruleNames = {
    short: 'Tính từ ngắn · -er / -est', e: 'Tận cùng bằng -e · -r / -st',
    double: 'Nguyên âm ngắn + phụ âm cuối', y: 'Phụ âm + y · -ier / -iest',
    long: 'Tính từ dài · more / most', one: 'one (số ít) · ones (số nhiều)'
  };
  let attempt, referenceGroup;

  const comparisonUnit = {
    id: 'comparisons', name: 'Comparatives & Superlatives',
    sub: 'Compare items, listen for prices, and talk about obligations, needs, and wishes.',
    emoji: '🛍️', level: 'A1–A2',
    sessions: sessions.map(lesson => ({
      name: lesson.name, focus: lesson.focus[0], words: lesson.words,
      v3vn: lesson.translations.slice(0, 5).map(([vi, en]) => [vi, en]),
      v3en: lesson.translations.slice(5).map(([vi, en]) => [en, vi])
    }))
  };
  units.push(comparisonUnit);
  WynnlingStickers.register(/comparative|superlative|so sánh/i, '🛍️');

  function ruleCards(keys) {
    return `<div class="v23-rule-list">${keys.map(key => {
      const [pattern, en, vi] = rules[key];
      return `<div class="v23-rule"><div><strong>${e(l(pattern, ruleNames[key] || pattern))}</strong><br>${e(l(en, vi))}</div></div>`;
    }).join('')}</div>`;
  }

  function lessonDirectory() {
    const best = bestScore(assessmentKey, 'mixed');
    shell(`<div class="eyebrow">${l('Unit 05', 'Bài 05')} · A1–A2</div>
      <h1>${e(comparisonUnit.name)}</h1><p>${e(comparisonUnit.sub)}</p>
      <div class="guided-note">${l('Guided course: Vocabulary → Matching → Vocabulary quiz → Grammar → Translation.', 'Lộ trình học: Từ vựng → Nối từ → Kiểm tra từ → Ngữ pháp → Luyện dịch.')}</div>
      <div class="card lesson-list">${comparisonUnit.sessions.map((lesson, index) => {
        const {done, ready} = sessionMastery(unitIndex, index);
        const status = ready ? l('Mastered', 'Đã đạt') : done ? l('Review needed', 'Cần ôn') : l('Not finished', 'Chưa hoàn tất');
        return `<div class="session-lesson">
          <div class="num">${index + 1}</div>
          <div><b>${e(lesson.name)}</b><p>${e(local(sessions[index].focus))}</p>
            <span class="mini-rule">${e(rules[ruleGroups[index][0]][0])}</span></div>
          <div class="actions"><span class="mastery-pill ${ready ? 'passed' : done ? 'reviewing' : ''}">${status}</span>
            <button class="btn small" aria-label="${e(l('Open session', 'Mở buổi học') + ' · ' + lesson.name)}" onclick="goSession(${unitIndex},${index})">${l('Open session', 'Mở buổi học')} →</button></div>
        </div>`;
      }).join('')}
      <div class="session-lesson">
        <div class="num" aria-hidden="true">★</div>
        <div><b>${local(labels.mixed)}</b><p>${sessions.length * 4} ${l('questions across all sessions.', 'câu tổng hợp từ tất cả các buổi.')}</p></div>
        <div class="actions">${best === null ? '' : `<span class="mastery-pill">${l('Best score', 'Điểm cao nhất')} · ${best}%</span>`}
          <button class="btn small" onclick="start(${unitIndex},0,'test')">${l('Start assessment', 'Bắt đầu kiểm tra')} →</button></div>
      </div></div>`);
  }

  function lessonHub() {
    const index = session;
    const lesson = comparisonUnit.sessions[index];
    const data = sessions[index];
    const {quiz, words, total, ready} = sessionMastery(unitIndex, index);
    const best = index === 2 ? bestScore(index, 'listening') : null;
    const keys = ruleGroups[index];
    const grammarBest = bestScore(index, 'grammar');
    const translationBest = bestScore(index, 'translation');
    const steps = [
      [l('Vocabulary bank', 'Từ vựng'), l('Study meanings, word classes and pronunciation.', 'Học nghĩa, từ loại và cách phát âm.'), "navigate('vocab')"],
      [l('Matching', 'Nối từ'), l('Match English words with their Vietnamese meanings.', 'Nối từ tiếng Anh với nghĩa tiếng Việt.'), `startMatch(${unitIndex},${index})`],
      [l('Vocabulary check', 'Kiểm tra từ vựng'), l('10 questions · recognition and recall.', '10 câu · nhận diện và nhớ lại từ.'), `startVocabQuiz(${unitIndex},${index})`],
      [local(labels.grammar), data.grammar.length + l(' questions · practise the forms from this lesson.', ' câu · luyện các mẫu câu của buổi học.'), `WynnlingComparisons.start('grammar',${index})`],
      [local(labels.translation), l('5 Vietnamese → English and 5 English → Vietnamese.', '5 câu Việt → Anh và 5 câu Anh → Việt.'), `start(${unitIndex},${index})`]
    ];
    if (index === 2) steps.push([local(labels.listening), l('12 questions · listen for prices and preferences.', '12 câu · nghe giá tiền và lựa chọn khi mua sắm.'), `WynnlingComparisons.start('listening',${index})`]);
    shell(`<div class="route-back"><button class="btn outline small" onclick="v23OpenUnit(${unitIndex})">← ${l('Back to Unit 5', 'Về Bài 5')}</button></div>
      <div class="eyebrow">${e(comparisonUnit.name)} · ${l('Session', 'Buổi')} ${index + 1} / ${sessions.length}</div>
      <h1>${e(lesson.name)}</h1><p>${e(local(data.focus))}</p>
      <div class="session-focus">
        <div class="card"><h3>${l('Session vocabulary', 'Từ vựng của buổi')}</h3>
          <div class="topic-chips">${lesson.words.slice(0, 8).map(([en, vi]) => `<span>${e(en)} · ${e(vi)}</span>`).join('')}</div>
          <p class="note">${total} ${l('words and phrases · grouped by word class', 'từ và cụm từ · chia theo từ loại')}</p>
        </div>
        <div class="card"><h3>${l('Session grammar', 'Công thức của buổi')}</h3>
          <div class="mini-rule">${e(rules[keys[0]][0])}</div>
          <p class="note grammar-short">${e(rules[keys[0]][l(1, 2)])}</p>
          <details class="comparison-disclosure"><summary>${l('Rules and examples', 'Quy tắc và ví dụ')}</summary>${ruleCards(keys.slice(1))}</details>
        </div>
      </div>
      <div class="mastery-strip">
        <strong>${l('Learning targets', 'Mốc hoàn thành')}</strong>
        <span>${l('Vocabulary quiz', 'Kiểm tra từ vựng')} · ${quiz}/10 (≥8)</span>
        <span>${l('Grammar', 'Ngữ pháp')} · ${grammarBest === null ? '—' : grammarBest + '%'} (≥80%)</span>
        <span>${l('Translation', 'Luyện dịch')} · ${translationBest === null ? '—' : translationBest + '%'} (≥80%)</span>
        <span class="tag ${ready ? 'green' : ''}">${ready ? l('Mastered', 'Đạt yêu cầu') : l('In progress', 'Đang luyện')}</span>
      </div>
      <h2 class="section-heading">${l('Your practice path', 'Lộ trình luyện tập')}</h2>
      <div class="learning-path five-stages ${index === 2 ? 'comparison-shopping-path' : ''}">
      ${steps.map(([name, description, action], step) => `<div class="path-step">
        <span class="step-index">${String(step + 1).padStart(2, '0')}</span>
        <b>${name}</b><p>${description}</p>
        ${step === 1 ? `<div class="tracked-count">${l('Matched', 'Đã nối')} · ${words}/${total}</div>` : ''}
        ${step === 5 && best !== null ? `<div class="tracked-count">${l('Best listening score', 'Điểm nghe cao nhất')} · ${best}%</div>` : ''}
        <button class="btn secondary small" aria-label="${e(l('Open', 'Mở') + ' · ' + name)}" onclick="${action}">${l('Open', 'Bắt đầu')} →</button>
      </div>`).join('')}</div>`);
  }

  function grammarCards() {
    return Object.entries(unit5GrammarGroups).map(([id, group]) => `<article class="tense-topic v24-tense">
      <span class="tag">A1–A2</span><h3>${e(local(group.title))}</h3>
      <p>${group.topics.length} ${l('grammar topics · five practice questions each', 'chủ điểm · 5 câu luyện tập mỗi chủ điểm')}</p>
      <button class="btn" aria-label="${e(l('Review', 'Ôn') + ' · ' + local(group.title))}" onclick="WynnlingComparisons.formula('${id}')">${l('Review formulas & practise', 'Xem công thức & luyện tập')} →</button>
    </article>`).join('');
  }

  function formulaReference() {
    const group = unit5GrammarGroups[referenceGroup];
    shell(`<div class="route-back"><button class="btn outline small" onclick="navigate('grammarTopics')">← ${l('Back to Grammar Formulas', 'Về công thức ngữ pháp')}</button></div>
      <div class="eyebrow">${l('Grammar reference · A1–A2', 'Thư viện ngữ pháp · A1–A2')}</div>
      <h1>${e(local(group.title))}</h1>
      <section class="overview-section"><h2>${l('When to use these structures', 'Khi nào dùng các cấu trúc này')}</h2>
        <div class="card"><p>${e(local(group.description))}</p></div>
      </section>
      <section class="overview-section"><h2>${l('Structures and formulas', 'Cấu trúc và công thức')}</h2>
        <div class="formula-grid">${group.topics.map(id => {
          const topic = unit5Grammar[id];
          return `<section class="formula-card">
            <h3>${e(local(topic.title))}</h3><p>${e(local(topic.description))}</p>
            ${topic.forms.map(([en, vi, pattern, example, meaning]) => `<div>
              <b>${e(l(en, vi))}</b><code>${e(pattern)}</code>
              <p class="example"><b>${e(example)}</b><br>${e(meaning)}</p>
            </div>`).join('')}
            <div class="concept-note">${e(local(topic.note))}</div>
            ${topic.rules ? `<details class="comparison-disclosure"><summary>${l('Spelling and usage rules', 'Quy tắc chính tả và cách dùng')}</summary>${ruleCards(topic.rules)}</details>` : ''}
            <div class="formula-actions">
              <button class="btn small" aria-label="${e(l('Practise 5 questions', 'Luyện 5 câu') + ' · ' + local(topic.title))}" onclick="WynnlingComparisons.start('grammar',${topic.session},'${id}')">${l('Practise 5 questions', 'Luyện 5 câu')} →</button>
            </div>
          </section>`;
        }).join('')}</div>
      </section>`);
  }

  function formatPrice(cents) {
    return '$' + (cents / 100).toFixed(2);
  }

  function priceMatches(cents, response) {
    const match = response.trim().match(/^\$?\s*(\d+)[.,](\d{2})(?:\s*USD)?$/i);
    return !!match && Number(match[1]) * 100 + Number(match[2]) === cents;
  }

  function itemsFor(kind, index) {
    const lesson = sessions[index];
    if (kind === 'grammar') return lesson.grammar.map(([prompt, model, rule, alternatives = []]) => ({
      prompt, model, rule, alternatives, kind
    }));
    if (kind === 'translation') return lesson.translations.map(([vi, en, hints, formula, alternatives], i) => ({
      prompt: i < 5 ? vi : en, model: i < 5 ? en : vi, dir: i < 5 ? 'vi' : 'en',
      hints: hints.map(word => lesson.words.find(([entry]) => entry === word)),
      formula: translationFormulas[formula], clip: `${index + 1}-${String(i + 1).padStart(2, '0')}`, alternatives, kind
    }));
    if (kind === 'mixed') return sessions.flatMap((_, lessonIndex) => {
      const translations = itemsFor('translation', lessonIndex);
      return [
        ...shuffle(itemsFor('grammar', lessonIndex)).slice(0, 2),
        shuffle(translations.slice(0, 5))[0], shuffle(translations.slice(5))[0]
      ];
    });
    return dialogues.flatMap(({lines, questions}, dialogue) => questions.map(([prompt, answer, distractors]) => ({
      prompt, model: distractors ? answer : formatPrice(answer), cents: distractors ? undefined : answer,
      options: distractors ? shuffle([answer, ...distractors]) : [], lines, dialogue, kind
    })));
  }

  function validate(item, response) {
    if (item.cents !== undefined) return priceMatches(item.cents, response);
    const normalize = answer => WynnlingV21.basic(answer).replace(/\bgrey\b/g, 'gray')
      .replace(/\b(i|you|he|she|it|we|they)'d like\b/g, '$1 would like')
      .replace(/\bwouldn't\b/g, 'would not');
    return [item.model, ...(item.alternatives || [])].some(model => normalize(model) === normalize(response));
  }

  function bestScore(key, kind) {
    const score = WynnlingStorage.object(storageKey)[key]?.[kind];
    return Number.isFinite(score) && score >= 0 && score <= 1 ? Math.round(score * 100) : null;
  }

  function saveAttempt(state) {
    const correct = [...state.records.values()].filter(row => row.correct).length;
    const progress = WynnlingStorage.object(storageKey);
    const key = attempt.kind === 'mixed' ? assessmentKey : String(attempt.session);
    const record = progress[key] || {};
    const previous = record[attempt.kind];
    record[attempt.kind] = Math.max(previous >= 0 && previous <= 1 ? previous : 0, correct / state.records.size);
    progress[key] = record;
    WynnlingStorage.setItem(storageKey, JSON.stringify(progress));
  }

  function listeningAudio({dialogue}) {
    const {lines} = dialogues[dialogue];
    return `<div class="v22-audio comparison-audio">
      <div class="actions">
        <button type="button" class="btn secondary small" onclick="WynnlingComparisons.play(1)">▷ ${l('Play dialogue', 'Phát đoạn hội thoại')}</button>
        <button type="button" class="btn outline small" onclick="WynnlingComparisons.play(0.85)">▷ ${l('Play more slowly', 'Phát chậm hơn')}</button>
      </div>
      <audio id="comparisonAudio" controls preload="none"
        aria-label="${l('Shopping dialogue', 'Đoạn hội thoại mua sắm')}"
        src="audio/unit5/shopping-${dialogue + 1}.mp3" onerror="WynnlingComparisons.audioError()"></audio>
      <p id="comparisonAudioStatus" role="status"></p>
      <details class="comparison-disclosure"><summary>${l('Read transcript', 'Đọc lời thoại')}</summary>${lines.map(([speaker, line]) => `<p><b>${e(speaker)}</b> · ${e(line)}</p>`).join('')}</details>
    </div>`;
  }

  function translationHints(item) {
    const open = attempt.hints;
    const tools = [
      ['formula', '▤', 'formula', 'hideFormula'],
      ['words', '💡', 'wordHint', 'hideHints'],
      ['audio', '♫', 'listen', 'hideListen']
    ];
    return `<div class="tools">${tools.map(([key, icon, show, hide]) =>
      `<button type="button" class="btn outline small" aria-expanded="${Boolean(open[key])}" onclick="WynnlingComparisons.toggleHint('${key}')"><span aria-hidden="true">${icon}</span> ${t(open[key] ? hide : show)}</button>`).join('')}</div>
      ${open.formula ? `<div class="hint" data-translation-hint="formula"><b>${t('grammar')}</b><p>${e(item.formula)}</p></div>` : ''}
      ${open.words ? `<div class="hint" data-translation-hint="words"><b>${t('hintTitle')}</b><div class="words">
        ${item.hints.map(([en, vi, pos]) => `<span class="word">${e(item.dir === 'vi' ? vi : en)} → <b>${e(item.dir === 'vi' ? en : vi)}</b> (${e(pos)})</span>`).join('')}
      </div></div>` : ''}
      ${open.audio ? `<div class="hint" data-translation-hint="audio"><b>${t('listen')}</b>
        <p>${l('Listen to the English sentence.', 'Nghe câu tiếng Anh.')}</p>
        <div class="actions">
          <button type="button" class="btn secondary small" onclick="WynnlingComparisons.play(1)">▶ ${t('normal')}</button>
          <button type="button" class="btn secondary small" onclick="WynnlingComparisons.play(0.75)">▶ ${t('slow')}</button>
        </div><p id="comparisonAudioStatus" role="status"></p>
      </div>` : ''}
      ${(open.audio || attempt.checked) ? `<audio id="comparisonAudio" preload="none" src="audio/unit5/translation/${item.clip}.mp3" onerror="WynnlingComparisons.audioError()"></audio>` : ''}`;
  }

  function returnFromPractice() {
    if (attempt.reference) {
      const group = Object.keys(unit5GrammarGroups).find(id => unit5GrammarGroups[id].topics.includes(attempt.reference));
      return WynnlingComparisons.formula(group);
    }
    if (attempt.kind === 'mixed') return v23OpenUnit(unitIndex);
    return goSession(unitIndex, attempt.session);
  }

  function showQuestion() {
    view = 'comparisonPractice';
    const {kind, index, deck, checked, answer, correct, reference} = attempt;
    const item = deck[index];
    const total = deck.length;
    const completed = index + Number(checked);
    const percentage = Math.round(100 * completed / total);
    const translation = item.kind === 'translation';
    const directions = {
      grammar: l('Fill in the blank. Use the cue if one is provided.', 'Điền vào chỗ trống. Dùng gợi ý trong ngoặc nếu có.'),
      translation: item.dir === 'vi' ? l('Translate into English.', 'Dịch sang tiếng Anh.') : l('Translate into Vietnamese.', 'Dịch sang tiếng Việt.'),
      listening: item.cents === undefined ? l('Listen and choose the answer.', 'Nghe và chọn đáp án.') : l('Listen and enter a price, e.g. $12.34.', 'Nghe và nhập giá, ví dụ $12.34.')
    };
    const inputId = 'comparisonAnswer';
    const answerClass = checked ? correct ? 'is-correct' : 'is-wrong' : '';
    const inputAttrs = `id="${inputId}" ${checked ? 'disabled' : ''} oninput="WynnlingComparisons.input(this.value)"`;
    const placeholder = translation ? t('placeholder') : l('Type your answer', 'Nhập câu trả lời');
    const controls = item.options?.length ?
      `<div class="quiz-choice-grid">${item.options.map((option, i) => {
        const selected = answer === option;
        return `<button type="button" class="quiz-choice ${selected ? 'selected' : ''} ${selected ? answerClass : ''}" aria-pressed="${selected}" ${checked ? 'disabled' : ''} onclick="WynnlingComparisons.pick(${i})">${e(option)}</button>`;
      }).join('')}</div>` :
      `<label for="${inputId}"><b>${translation ? t('yourAnswer') : l('Your answer', 'Câu trả lời của bạn')}</b></label>
      ${translation ?
        `<textarea ${inputAttrs} class="answer ${answerClass}" placeholder="${placeholder}">${e(answer)}</textarea>` :
        `<input ${inputAttrs} type="text" ${item.cents === undefined ? '' : 'inputmode="decimal"'} class="short-answer ${answerClass}" autocomplete="off" placeholder="${placeholder}" value="${e(answer)}">`}`;
    const backLabel = reference ? l('Back to formulas', 'Về công thức') : kind === 'mixed' ? l('Back to Unit 5', 'Về Bài 5') : l('Back to session', 'Về buổi học');
    const eyebrow = reference ? local(unit5Grammar[reference].title) : kind === 'mixed' ? comparisonUnit.name : `${comparisonUnit.name} · ${comparisonUnit.sessions[session].name}`;
    shell(`<div class="practice comparison-practice">
      <div class="eyebrow">${e(eyebrow)}</div><h1>${local(labels[kind])}</h1>
      <div class="row muted"><span>${l('Question', 'Câu')} ${index + 1} / ${total}${item.lines ? ` · ${l('Dialogue', 'Đoạn hội thoại')} ${item.dialogue + 1} / ${dialogues.length}` : ''}</span><span>${percentage}%</span></div>
      <div class="progress meter" role="progressbar" aria-label="${l('Exercise progress', 'Tiến độ bài tập')}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${completed}"><div style="width:${percentage}%"></div></div>
      <div class="card">
        <div class="prompt"><div class="eyebrow">${directions[item.kind]}</div><h2>${e(item.prompt)}</h2></div>
        ${item.lines ? listeningAudio(item) : ''}
        ${translation ? translationHints(item) : ''}
        <form onsubmit="event.preventDefault();WynnlingComparisons.check()">
          ${controls}
          <div class="check-next-row">
            <button class="btn" id="comparisonCheck" type="submit" ${checked || !answer.trim() ? 'disabled' : ''}>${l('Check answer', 'Kiểm tra')}</button>
            ${checked ? `<button class="btn next-action" type="button" id="comparisonNext" onclick="WynnlingComparisons.next()">${index + 1 === total ? l('Finish', 'Hoàn thành') : l('Next question', 'Câu tiếp theo')} →</button>` : ''}
          </div>
        </form>
        ${checked ? `<div class="feedback ${correct ? '' : 'review'}" role="status">
          <strong>${correct ? l('Correct!', 'Chính xác!') : l('Compare your answer with the model.', 'Hãy đối chiếu với đáp án mẫu.')}</strong>
          <p><b>${l('Model answer', 'Đáp án mẫu')}:</b> ${e(item.model)}</p>
          ${item.rule ? `<div class="explain">${e(rules[item.rule][l(1, 2)])}</div>` : ''}
          ${translation ? `<div class="explain"><b>${t('grammar')}</b><div>${e(item.formula)}</div></div>
            <div class="actions"><button type="button" class="btn secondary small" onclick="WynnlingComparisons.play(1)">▶ ${l('Hear the English sentence', 'Nghe câu tiếng Anh')}</button></div>
            ${attempt.hints.audio ? '' : '<p id="comparisonAudioStatus" role="status"></p>'}` : ''}
        </div>` : ''}
        <div class="footer-actions"><button class="btn outline small" onclick="WynnlingComparisons.back()">← ${backLabel}</button></div>
      </div></div>`);
  }

  function startPractice(kind, index, reference) {
    const topic = Object.hasOwn(unit5Grammar, reference) ? unit5Grammar[reference] : null;
    if (!Object.hasOwn(labels, kind) || !sessions[index] || (reference && (kind !== 'grammar' || topic?.session !== index))) return WynnlingData.unavailable();
    unit = unitIndex;
    session = index;
    let deck = itemsFor(kind, index);
    if (topic) deck = topic.drills.map(question => deck[question]);
    else if (kind !== 'listening') deck = shuffle(deck);
    attempt = {deck, kind, session: index, reference, index: 0, answer: '', checked: false, correct: false, hints: {}};
    A.begin({
      restart: () => startPractice(kind, index, reference),
      onComplete: reference ? undefined : saveAttempt,
      onReturn: returnFromPractice,
      reviewMedia: kind === 'listening' ? listeningAudio : undefined
    });
    showQuestion();
    window.scrollTo(0, 0);
  }

  window.WynnlingComparisons = {
    grammarCards,
    inGrammarPractice() { return view === 'comparisonPractice' && Boolean(attempt?.reference); },
    formula(id) {
      if (!Object.hasOwn(unit5GrammarGroups, id)) return WynnlingData.unavailable();
      referenceGroup = id;
      view = 'comparisonFormula';
      formulaReference();
      window.scrollTo(0, 0);
    },
    start: startPractice,
    back() { A.leave(returnFromPractice); },
    toggleHint(key) {
      if (attempt.deck[attempt.index].kind !== 'translation' || !['formula', 'words', 'audio'].includes(key)) return;
      attempt.hints[key] = !attempt.hints[key];
      showQuestion();
      document.querySelector(`[onclick="WynnlingComparisons.toggleHint('${key}')"]`)?.focus();
    },
    input(value) {
      if (attempt.checked) return;
      attempt.answer = value;
      const check = document.getElementById('comparisonCheck');
      if (check) check.disabled = !value.trim();
    },
    pick(index) {
      const choice = attempt.deck[attempt.index].options?.[index];
      if (attempt.checked || !choice) return;
      WynnlingComparisons.input(choice);
      document.querySelectorAll('.comparison-practice .quiz-choice').forEach((button, i) => {
        button.classList.toggle('selected', i === index);
        button.setAttribute('aria-pressed', String(i === index));
      });
    },
    audioError() {
      const status = document.getElementById('comparisonAudioStatus');
      if (!status) return;
      status.textContent = status.closest('.comparison-audio')
        ? l('Audio is unavailable. You can read the transcript.', 'Không phát được âm thanh. Bạn có thể đọc lời thoại.')
        : l('The English audio could not play. Try again.', 'Không phát được câu tiếng Anh. Hãy thử lại.');
    },
    play(rate) {
      const player = document.getElementById('comparisonAudio');
      if (!player) return;
      const status = document.getElementById('comparisonAudioStatus');
      if (status) status.textContent = '';
      player.playbackRate = rate;
      player.currentTime = 0;
      player.play().catch(error => {
        if (error.name !== 'AbortError' && player.isConnected) WynnlingComparisons.audioError();
      });
    },
    check() {
      if (attempt.checked || !attempt.answer.trim()) return;
      const item = attempt.deck[attempt.index];
      const validator = value => validate(item, value);
      attempt.correct = validator(attempt.answer);
      attempt.checked = true;
      A.record(attempt.index, item, attempt.answer, attempt.correct, validator, item.options);
      showQuestion();
      document.getElementById('comparisonNext')?.focus();
    },
    next() {
      if (!attempt.checked) return;
      attempt.index++;
      attempt.answer = '';
      attempt.checked = false;
      attempt.hints = {};
      if (attempt.index === attempt.deck.length) return A.finish();
      showQuestion();
    }
  };

  const previousShell = shell;
  shell = function (html) {
    document.getElementById('comparisonAudio')?.pause();
    return previousShell(html);
  };
  const previousRender = render;
  render = function () {
    if (view === 'comparisonHub') return lessonHub();
    if (view === 'comparisonPractice') return showQuestion();
    if (view === 'comparisonFormula') return formulaReference();
    return previousRender();
  };
  const previousCurriculum = curriculum;
  curriculum = function () {
    if (view === 'unitDetail' && unit === unitIndex) return lessonDirectory();
    return previousCurriculum();
  };
  const previousGo = goSession;
  goSession = function (ui, si) {
    if (ui !== unitIndex) return previousGo(ui, si);
    if (!WynnlingData.validSession(ui, si)) return WynnlingData.unavailable();
    unit = ui;
    session = si;
    view = 'comparisonHub';
    render();
    window.scrollTo(0, 0);
  };
  const previousStart = start;
  start = function (ui, si, mode) {
    if (ui !== unitIndex) return previousStart(ui, si, mode);
    return startPractice(mode === 'test' ? 'mixed' : 'translation', si);
  };

  const previousMastery = sessionMastery;
  sessionMastery = function (ui, si) {
    if (ui !== unitIndex) return previousMastery(ui, si);
    const record = WynnlingStorage.object(storageKey)[si] || {};
    const vocab = vocabProgress[`${ui}-${si}`] || {};
    const quiz = vocab.quizBest || 0;
    const done = bestScore(si, 'translation') !== null;
    const grammarPass = record.grammar >= 0.8;
    return {
      done, quiz, scores: [], grammarPass,
      ready: done && record.translation >= 0.8 && quiz >= 8 && grammarPass,
      words: vocab.seen?.length || 0, total: sessions[si].words.length
    };
  };
})();
