/* Unit 5 uses the existing vocabulary, navigation and attempt engines. */
(function () {
  'use strict';

  const {sessions, rules, dialogues} = comparisonContent;
  const unitIndex = units.length;
  const A = WynnlingAttempts;
  const e = escapeHtml;
  const l = (en, vi) => language === 'vi' ? vi : en;
  const local = ([en, vi]) => l(en, vi);
  const storageKey = 'wynnling-comparisons-progress';
  const labels = {
    grammar: ['Grammar drill', 'Luyện ngữ pháp'],
    translation: ['Translation', 'Dịch câu'],
    listening: ['Listening · Shopping prices', 'Luyện nghe · Giá mua sắm'],
    mixed: ['Unit 5 assessment', 'Kiểm tra Bài 5'],
    formula: ['Comparison & preference formulas', 'Công thức so sánh và diễn đạt sở thích']
  };
  const ruleGroups = [
    ['comp', 'short', 'e', 'double', 'y', 'long', 'irregular'],
    ['super', 'group', 'short', 'e', 'double', 'y', 'long', 'irregular'],
    ['prefer', 'one', 'price', 'comp', 'super', 'group']
  ];
  const ruleNames = {
    short: 'Tính từ ngắn · -er / -est', e: 'Tận cùng bằng -e · -r / -st',
    double: 'Nguyên âm ngắn + phụ âm cuối', y: 'Phụ âm + y · -ier / -iest',
    long: 'Tính từ dài · more / most', one: 'one (số ít) · ones (số nhiều)'
  };
  let attempt;

  const comparisonUnit = {
    id: 'comparisons', name: 'Comparatives & Superlatives',
    sub: 'Compare items, talk about preferences, and listen for prices.',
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
    const best = bestScore('mixed', 'mixed');
    shell(`<section class="v23-directory">
      <button class="btn outline v23-back" onclick="v23AllUnits()">${l('Back to Units', 'Về các bài học')}</button>
      <div class="eyebrow">${l('UNIT 05', 'BÀI 05')} · A1–A2</div>
      <h1>${e(comparisonUnit.name)}</h1><p class="v23-intro">${e(comparisonUnit.sub)}</p>
      <div class="v23-unit-grid">${comparisonUnit.sessions.map((lesson, index) =>
        `<button class="v23-unit-card" onclick="goSession(${unitIndex},${index})">
          <h2>${e(lesson.name)}</h2><p>${e(local(sessions[index].focus))}</p>
        </button>`).join('')}</div>
      <div class="actions"><button class="btn" onclick="WynnlingComparisons.start('mixed',0)">${local(labels.mixed)}</button>
      ${best === null ? '' : `<span>${l('Best score', 'Điểm cao nhất')} · ${best}%</span>`}</div>
    </section>`);
  }

  function lessonHub() {
    const lesson = comparisonUnit.sessions[session];
    const index = session;
    const best = index === 2 ? bestScore(index, 'listening') : null;
    shell(`<section class="v23-directory">
      <button class="btn outline v23-back" onclick="v23OpenUnit(${unitIndex})">${l('Back to Unit 5', 'Về Bài 5')}</button>
      <h1>${e(lesson.name)}</h1><p>${e(local(sessions[index].focus))}</p>
      <div class="v23-instructions"><h2>${l('Rules and examples', 'Quy tắc và ví dụ')}</h2>${ruleCards(ruleGroups[index])}</div>
      <div class="card"><h2>${l('Practice', 'Luyện tập')}</h2><div class="actions">
        <button class="btn outline" onclick="navigate('vocab')">${l('Vocabulary bank', 'Từ vựng')}</button>
        <button class="btn outline" onclick="startMatch(${unitIndex},${index})">${l('Matching', 'Nối từ')}</button>
        <button class="btn outline" onclick="startVocabQuiz(${unitIndex},${index})">${l('Vocabulary check', 'Kiểm tra từ vựng')}</button>
        <button class="btn" onclick="WynnlingComparisons.start('grammar',${index})">${local(labels.grammar)}</button>
        <button class="btn" onclick="start(${unitIndex},${index})">${local(labels.translation)}</button>
        ${index === 2 ? `<button class="btn" onclick="WynnlingComparisons.start('listening',${index})">${local(labels.listening)}</button>` : ''}
      </div>${best === null ? '' : `<p>${l('Best listening score', 'Điểm nghe cao nhất')} · ${best}%</p>`}</div>
    </section>`);
  }

  function formulaReference() {
    shell(`<section class="v23-directory">
      <button class="btn outline v23-back" onclick="navigate('grammarTopics')">${l('Back to Grammar Formulas', 'Về công thức ngữ pháp')}</button>
      <h1>${local(labels.formula)}</h1>
      ${ruleGroups.map((keys, index) => `<section class="v23-instructions"><h2>${e(comparisonUnit.sessions[index].name)}</h2>
        ${ruleCards(keys)}<div class="actions"><button class="btn" onclick="WynnlingComparisons.start('grammar',${index},true)">${local(labels.grammar)}</button></div></section>`).join('')}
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
    if (kind === 'translation') return lesson.translations.map(([vi, en, hints, alternatives = []], i) => ({
      prompt: i < 5 ? vi : en, model: i < 5 ? en : vi, dir: i < 5 ? 'vi' : 'en',
      hints: hints.map(word => lesson.words.find(([entry]) => entry === word)), alternatives, kind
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
    const normalize = answer => WynnlingV21.basic(answer).replace(/\bgrey\b/g, 'gray');
    return [item.model, ...(item.alternatives || [])].some(model => normalize(model) === normalize(response));
  }

  function bestScore(key, kind) {
    const score = WynnlingStorage.object(storageKey)[key]?.[kind];
    return Number.isFinite(score) && score >= 0 && score <= 1 ? Math.round(score * 100) : null;
  }

  function saveAttempt(state) {
    const correct = [...state.records.values()].filter(row => row.correct).length;
    const progress = WynnlingStorage.object(storageKey);
    const key = attempt.kind === 'mixed' ? 'mixed' : String(attempt.session);
    const record = progress[key] || {};
    const previous = record[attempt.kind];
    record[attempt.kind] = Math.max(previous >= 0 && previous <= 1 ? previous : 0, correct / state.records.size);
    progress[key] = record;
    WynnlingStorage.setItem(storageKey, JSON.stringify(progress));
  }

  function listeningAudio({dialogue}) {
    const {lines} = dialogues[dialogue];
    return `<div class="actions">
      <button type="button" class="btn outline" onclick="WynnlingComparisons.play(1)">${l('Play dialogue', 'Phát đoạn hội thoại')}</button>
      <button type="button" class="btn outline" onclick="WynnlingComparisons.play(0.85)">${l('Play more slowly', 'Phát chậm hơn')}</button>
    </div>
    <audio id="comparisonAudio" controls preload="none" style="width:100%;max-width:28rem"
      aria-label="${l('Shopping dialogue', 'Đoạn hội thoại mua sắm')}"
      src="audio/unit5/shopping-${dialogue + 1}.mp3" onerror="WynnlingComparisons.audioError()"></audio>
    <p id="comparisonAudioStatus" role="status"></p>
    <details><summary>${l('Read transcript', 'Đọc lời thoại')}</summary>${lines.map(([speaker, line]) => `<p><b>${e(speaker)}</b> · ${e(line)}</p>`).join('')}</details>`;
  }

  function showQuestion() {
    view = 'comparisonPractice';
    const item = attempt.deck[attempt.index];
    const checked = attempt.checked;
    const directions = {
      grammar: l('Fill in the blank. Include the when the sentence needs it.', 'Điền vào chỗ trống. Thêm the khi câu cần mạo từ này.'),
      translation: item.dir === 'vi' ? l('Translate into English.', 'Dịch sang tiếng Anh.') : l('Translate into Vietnamese.', 'Dịch sang tiếng Việt.'),
      listening: item.cents === undefined ? l('Listen and choose the answer.', 'Nghe và chọn đáp án.') : l('Listen and type the price in dollars and cents, e.g. $12.34.', 'Nghe và nhập giá bằng đô la và xu, ví dụ $12.34.')
    };
    const inputId = 'comparisonAnswer';
    const controls = item.options?.length ?
      `<div class="vocab-check-choices">${item.options.map((option, i) =>
        `<button type="button" class="btn ${attempt.answer === option ? '' : 'outline'}" aria-pressed="${attempt.answer === option}" ${checked ? 'disabled' : ''} onclick="WynnlingComparisons.pick(${i})">${e(option)}</button>`).join('')}</div>` :
      `<label for="${inputId}">${l('Your answer', 'Câu trả lời của bạn')}</label>
      ${item.kind === 'translation' ?
        `<textarea id="${inputId}" class="answer" ${checked ? 'disabled' : ''} oninput="WynnlingComparisons.input(this.value)">${e(attempt.answer)}</textarea>` :
        `<input id="${inputId}" type="text" ${item.cents === undefined ? '' : 'inputmode="decimal"'} class="answer" ${checked ? 'disabled' : ''} value="${e(attempt.answer)}" oninput="WynnlingComparisons.input(this.value)">`}`;
    const hint = item.hints?.length ?
      `<details><summary>${l('Vocabulary hints', 'Gợi ý từ vựng')}</summary><ul>${item.hints.map(([en, vi]) => `<li>${e(vi)} · ${e(en)}</li>`).join('')}</ul></details>` : '';
    shell(`<div class="practice">
      <h1>${local(labels[attempt.kind])}</h1><p>${attempt.index + 1}/${attempt.deck.length}${item.lines ? ` · ${l('Dialogue', 'Đoạn hội thoại')} ${item.dialogue + 1}/${dialogues.length}` : ''}</p>
      <div class="card"><p>${directions[item.kind]}</p><h2>${e(item.prompt)}</h2>${item.lines ? listeningAudio(item) : ''}${hint}
      <form onsubmit="event.preventDefault();WynnlingComparisons.check()">
        ${controls}
        <div class="actions"><button class="btn" type="submit" ${checked ? 'disabled' : ''}>${l('Check answer', 'Kiểm tra')}</button></div>
      </form>
      ${checked ? `<div class="feedback ${attempt.correct ? '' : 'review'}" role="status">
        <strong>${attempt.correct ? l('Correct!', 'Chính xác!') : l('Compare your answer with the model.', 'Hãy đối chiếu với đáp án mẫu.')}</strong>
        <p>${e(item.model)}</p>${item.rule ? `<p>${e(rules[item.rule][l(1, 2)])}</p>` : ''}
      </div><button class="btn" id="comparisonNext" onclick="WynnlingComparisons.next()">${attempt.index + 1 === attempt.deck.length ? l('Finish', 'Hoàn thành') : l('Next question', 'Câu tiếp theo')}</button>` : ''}
      <button class="btn outline" onclick="v23OpenUnit(${unitIndex})">${l('Back to Unit 5', 'Về Bài 5')}</button>
      </div></div>`);
  }

  function startPractice(kind, index, reference = false) {
    if (!Object.hasOwn(labels, kind) || kind === 'formula' || !sessions[index]) return WynnlingData.unavailable();
    unit = unitIndex;
    session = index;
    let deck = itemsFor(kind, index);
    if (reference) deck = shuffle(deck).slice(0, 5);
    else if (kind !== 'listening') deck = shuffle(deck);
    attempt = {deck, kind, session: index, index: 0, answer: '', checked: false, correct: false};
    A.begin({
      restart: () => startPractice(kind, index, reference),
      onComplete: reference ? undefined : saveAttempt,
      reviewMedia: kind === 'listening' ? listeningAudio : undefined
    });
    showQuestion();
    window.scrollTo(0, 0);
  }

  window.WynnlingComparisons = {
    formula() { view = 'comparisonFormula'; formulaReference(); window.scrollTo(0, 0); },
    start: startPractice,
    input(value) { if (!attempt.checked) attempt.answer = value; },
    pick(index) {
      const choice = attempt.deck[attempt.index].options?.[index];
      if (attempt.checked || !choice) return;
      attempt.answer = choice;
      document.querySelectorAll('.practice .vocab-check-choices button').forEach((button, i) => {
        button.classList.toggle('outline', i !== index);
        button.setAttribute('aria-pressed', String(i === index));
      });
    },
    audioError() {
      const status = document.getElementById('comparisonAudioStatus');
      if (status) status.textContent = l('Audio is unavailable. You can read the transcript.', 'Không phát được âm thanh. Bạn có thể đọc lời thoại.');
    },
    play(rate) {
      const player = document.getElementById('comparisonAudio');
      if (!player) return;
      document.getElementById('comparisonAudioStatus').textContent = '';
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
