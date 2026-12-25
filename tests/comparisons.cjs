const assert = require('node:assert/strict');
const {createRuntime} = require('./runtime.cjs');

function exercise(runtime, kind, index, count, responses, reference = false) {
  const {app, ctx} = runtime;
  const C = ctx.WynnlingComparisons;
  C.start(kind, index, reference || undefined);
  const seen = new Set();
  assert.match(app.innerHTML, /role="progressbar"[^>]+aria-valuenow="0"/);
  for (let i = 0; i < count; i++) {
    const prompt = app.innerHTML.match(/<h2>([^<]+)<\/h2>/)[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'");
    assert.ok(!seen.has(prompt), prompt);
    seen.add(prompt);
    const answer = responses.get(prompt);
    assert.ok(answer, prompt);
    if (answer.hints) {
      for (const key of ['formula', 'words', 'audio']) {
        assert.ok(app.innerHTML.includes(`toggleHint('${key}')`), prompt);
        assert.ok(!app.innerHTML.includes(`data-translation-hint="${key}"`), prompt);
        C.toggleHint(key);
        assert.ok(app.innerHTML.includes(`data-translation-hint="${key}"`), prompt);
      }
      assert.ok(app.innerHTML.includes(answer.formula), prompt);
      assert.ok(app.innerHTML.includes(`src="audio/unit5/translation/${answer.clip}.mp3"`), prompt);
      assert.ok(require('node:fs').statSync(require('node:path').join(__dirname, '..', 'audio', 'unit5', 'translation', answer.clip + '.mp3')).size > 1000);
      assert.match(app.innerHTML, /play\(1\).*play\(0\.75\)/s);
      for (const word of answer.hints) assert.ok(app.innerHTML.includes(word), prompt);
      C.toggleHint('formula');
      assert.doesNotMatch(app.innerHTML, /data-translation-hint="formula"/);
    } else {
      assert.doesNotMatch(app.innerHTML, /toggleHint\(/);
    }
    if (kind === 'listening') {
      const clip = app.innerHTML.match(/src="(audio\/unit5\/shopping-[1-3]\.mp3)"/);
      assert.ok(clip, prompt);
      assert.ok(require('node:fs').statSync(require('node:path').join(__dirname, '..', clip[1])).size > 10000);
    }
    C.input(answer.response);
    C.check();
    C.check();
    assert.match(app.innerHTML, new RegExp('aria-valuenow="' + (i + 1) + '"'));
    const record = ctx.WynnlingAttempts.state().records.get(i);
    assert.equal(record.correct, answer.correct ?? true, prompt);
    if (answer.reject) assert.equal(record.validate(answer.reject), false, prompt);
    if (answer.accept) assert.equal(record.validate(answer.accept), true, prompt);
    C.next();
  }
  assert.equal(ctx.WynnlingAttempts.state().records.size, count);
  assert.ok(ctx.WynnlingAttempts.state().complete);
}

for (const language of ['en', 'vi']) {
  const runtime = createRuntime();
  const {app, ctx, run, storage} = runtime;
  const {sessions, dialogues, rules, translationFormulas} = run('comparisonContent');
  run(`toggleLanguage('${language}');navigate('curriculum')`);
  assert.match(app.innerHTML, /v23OpenUnit\(4\)/);
  ctx.v23OpenUnit(4);
  assert.match(app.innerHTML, language === 'vi' ? /So sánh hơn và so sánh nhất/ : /Comparatives &amp; Superlatives/);
  assert.match(app.innerHTML, /goSession\(4,3\)/);
  assert.match(app.innerHTML, /16 (?:questions|câu)/);
  assert.equal((app.innerHTML.match(/class="session-lesson"/g) || []).length, 5);
  const mixed = new Map();

  for (const [index, data] of sessions.entries()) {
    ctx.goSession(4, index);
    assert.match(app.innerHTML, /navigate\('vocab'\)/);
    assert.equal((app.innerHTML.match(/class="path-step"/g) || []).length, index === 2 ? 6 : 5);
    run("navigate('vocab')");
    assert.match(app.innerHTML, index === 3 ? /would like to/ : /comfortable/);
    if (index === 3) {
      for (const word of ['department store', 'cashier', 'salesperson', 'scarf', 'gloves']) assert.ok(app.innerHTML.includes(word), word);
    }
    if (index === 2) assert.match(app.innerHTML, language === 'vi' ? /Đại từ/ : /Pronouns/);
    ctx.startMatch(4, index);
    assert.match(app.innerHTML, /match-choice/);
    ctx.startVocabQuiz(4, index);
    assert.match(app.innerHTML, /quiz-choice/);
    ctx.WynnlingAttempts.cancel();

    const grammar = new Map(data.grammar.map(([prompt, model, rule, alternatives]) => {
      assert.ok(rules[rule], prompt);
      const reject = rule === 'noObligation' ? 'mustn’t' : model.startsWith('the ') ? model.slice(4) : `more ${model}`;
      return [prompt, {response: model, reject, accept: alternatives?.[0]}];
    }));
    const translation = new Map(data.translations.map(([vi, en, hints, formula, alternatives], i) => {
      assert.ok(hints.length >= 2);
      for (const hint of hints) assert.ok(data.words.some(([word]) => word === hint), hint);
      assert.ok(translationFormulas[formula], en);
      const clip = `${index + 1}-${String(i + 1).padStart(2, '0')}`;
      const response = formula === 'politeWish' ? en.replace('I would', 'I’d') : alternatives[0];
      return [i < 5 ? vi : en, {response, hints, formula: translationFormulas[formula], clip}];
    }));
    exercise(runtime, 'grammar', index, data.grammar.length, grammar);
    exercise(runtime, 'translation', index, 10, translation);
    for (const [prompt, answer] of [...grammar, ...translation]) mixed.set(prompt, answer);
  }

  // A duplicated prompt can hide for many runs if the assessment only samples one copy.
  const bankSize = sessions.reduce((n,s) => n+s.grammar.length+s.translations.length, 0);
  assert.equal(mixed.size, bankSize, 'Every Unit 5 assessment prompt must be unique across sessions');
  exercise(runtime, 'mixed', 0, 16, mixed);
  assert.equal([...ctx.WynnlingAttempts.state().records.values()].filter(record => record.item.clip?.startsWith('4-')).length, 2);
  ctx.WynnlingAttempts.lessons();
  assert.equal(run('view'), 'unitDetail');
  assert.match(app.innerHTML, /100%/);
  run("navigate('grammarTopics')");
  const grammarTopics = run('unit5Grammar');
  const grammarGroups = run('unit5GrammarGroups');
  assert.equal((app.innerHTML.match(/class="tense-topic-grid"/g) || []).length, 1);
  assert.equal((app.innerHTML.match(/class="tense-topic v24-tense"/g) || []).length, 10);
  assert.doesNotMatch(app.innerHTML, /WynnlingComparisons\.start\(/);
  for (const [groupId, group] of Object.entries(grammarGroups)) {
    run("navigate('grammarTopics')");
    assert.ok(app.innerHTML.includes(`WynnlingComparisons.formula('${groupId}')`), groupId);
    ctx.WynnlingComparisons.formula(groupId);
    const title = group.title[language === 'vi' ? 1 : 0].replace('&', '&amp;');
    assert.ok(app.innerHTML.includes(`<h1>${title}</h1>`));
    assert.equal((app.innerHTML.match(/class="formula-card"/g) || []).length, group.topics.length);
    for (const id of group.topics) {
      const topic = grammarTopics[id];
      for (const [, , pattern, example, meaning] of topic.forms) {
        for (const value of [pattern, example, meaning]) assert.ok(app.innerHTML.includes(value), value);
      }
      assert.ok(app.innerHTML.includes(`start('grammar',${topic.session},'${id}')`));
      const prompts = topic.drills.map(i => sessions[topic.session].grammar[i][0]);
      exercise(runtime, 'grammar', topic.session, 5, new Map(prompts.map(prompt => [prompt, mixed.get(prompt)])), id);
      assert.deepEqual([...ctx.WynnlingAttempts.state().records.values()].map(record => record.item.prompt), Array.from(prompts));
      ctx.WynnlingAttempts.lessons();
      assert.equal(run('view'), 'comparisonFormula');
      assert.ok(app.innerHTML.includes(`<h1>${title}</h1>`));
    }
  }

  const listening = new Map(dialogues.flatMap(({questions}) => questions.map(([prompt, model, options]) => {
    if (options) return [prompt, {response: model, reject: options[0]}];
    const correct = model !== 3820;
    return [prompt, {
      response: correct ? (model / 100).toFixed(2).replace('.', ',') : '38.02',
      correct, accept: '$' + (model / 100).toFixed(2), reject: String(model)
    }];
  })));
  exercise(runtime, 'listening', 2, 12, listening);
  assert.match(app.innerHTML, /11\/12/);
  ctx.WynnlingAttempts.review();
  assert.match(app.innerHTML, /shopping-1\.mp3/);
  ctx.WynnlingAttempts.input('$38.20');
  ctx.WynnlingAttempts.check();
  ctx.WynnlingAttempts.next();
  assert.match(app.innerHTML, /1\/1/);
  ctx.WynnlingAttempts.results();
  assert.match(app.innerHTML, /11\/12/);
  ctx.WynnlingAttempts.lessons();
  assert.equal(run('view'), 'comparisonHub');
  assert.match(app.innerHTML, /92%/);

  const restored = createRuntime({storage: Object.fromEntries(storage)});
  restored.ctx.goSession(4, 2);
  assert.match(restored.app.innerHTML, /92%/);
  assert.equal(restored.run('courseProgress().finished'), 4);
}
console.log('Unit 5 passed: both languages, all lesson routes, 56 grammar and 40 translation items, curated hints, assessment, listening prices, mistake review and persisted progress.');
