const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createRuntime} = require('./runtime.cjs');
const clean = x=>x.toLowerCase().replace(/[.,!?]/g,'').trim();

for (const language of ['en','vi']) {
  const prior = {'wynnling-comparisons-progress':'{"1":{"translation":1,"grammar":0.9}}','wynnling-vocab-progress-v1':'{"4-1":{"quizBest":9,"seen":[1]}}'};
  const r = createRuntime({storage:prior});
  const {ctx,run,app}=r, C=ctx.WynnlingComparisons, A=ctx.WynnlingAttempts;
  ctx.toggleLanguage(language);
  const {courses,topics,groups} = run('day16');
  const seen = new Set(run('units.slice(0,5)').flatMap(u=>u.sessions.flatMap(s=>[...s.v3vn,...s.v3en].flat())).map(clean));
  const unique = str=>{assert.ok(str && !seen.has(clean(str)),str);seen.add(clean(str))};
  function finish(n,kind) {
    const state=A.state(), prompts=new Set();
    for(let i=0;i<n;i++){
      const html=app.innerHTML;
      assert.doesNotMatch(html,/undefined|NaN/);
      assert.ok(html.includes('aria-valuenow="'+i+'"'));
      C.check();
      assert.equal(state.records.size,i);
      const translation=html.includes("toggleHint('formula')");
      if(translation){
        C.input('test draft');
        for(const k of ['formula','words','audio']){
          C.toggleHint(k);
          assert.ok(app.innerHTML.includes('data-translation-hint="'+k+'"'));
          assert.ok(app.innerHTML.includes('test draft'));
        }
      } else assert.ok(html.includes('practice-cue'));
      C.input('intentionally wrong'); C.check(); C.check();
      const rec=state.records.get(i), q=rec.item;
      assert.ok(!rec.correct);
      assert.ok(!prompts.has(q.prompt),q.prompt);
      prompts.add(q.prompt);
      assert.ok(rec.validate(q.model),q.prompt);
      if(q.options?.length) {
        assert.equal(new Set(q.options).size,q.options.length);
        assert.equal(q.options.filter(x=>rec.validate(x)).length,1);
      } else {
        assert.ok(rec.validate('  '+q.model.toUpperCase().replaceAll(' ','   ').replaceAll("'",'’')+'!  '),q.model);
        for(const alt of q.alternatives||[])assert.ok(rec.validate(alt),alt);
      }
      if(q.kind==='translation'||q.kind==='listening'){
        const file=app.innerHTML.match(/src="(audio[^"]+mp3)"/)[1];
        assert.ok(fs.statSync(path.join(__dirname,'..',file)).size>3000);
      }
      if(q.kind==='listening')assert.ok(q.lines.some(x=>x[1]===q.evidence));
      assert.match(app.innerHTML,/class="feedback review"/);
      C.next();
    }
    assert.ok(state.complete);
    assert.equal(state.records.size,n);
    // A second run with fresh shuffling verifies scoring, including MCQ selection.
    if(kind!=='mixed'){
      state.restart();
      for(let i=0;i<n;i++){
        const text=app.innerHTML.match(/<h2>([^<]+)<\/h2>/)[1].replaceAll('&#39;',"'").replaceAll('&amp;','&');
        const previous=[...state.records.values()].find(r=>r.item.prompt===text);
        const options=[...app.innerHTML.matchAll(/class="quiz-choice [^>]*>([^<]+)<\/button>/g)].map(x=>x[1].replaceAll('&#39;',"'"));
        const lesson=courses[run('unit')-5]?.sessions[run('session')];
        const word=lesson?.words.find(([a,b])=>a===text||b===text);
        const model=previous?.item.model ?? word?.find(w=>w!==text);
        assert.ok(model,text);
        if(options.length){
          assert.ok(options.includes(model),text);
          C.pick(0);C.pick(options.indexOf(model));ctx.render();
          assert.equal((app.innerHTML.match(/aria-pressed="true"/g)||[]).length,1);
        } else C.input(model);
        C.check(); C.check();
        assert.equal(A.state().records.get(i).correct,true,text);
        C.next();
      }
      assert.ok(app.innerHTML.includes(n+'/'+n));
    }
    A.lessons();
  }
  for (const [i,u] of courses.entries()) {
    const ui=i+5;
    ctx.v23OpenUnit(ui);
    assert.equal((app.innerHTML.match(/class="session-lesson"/g)||[]).length,5);
    assert.ok(u.sessions.reduce((n,s)=>n+s.grammar.length,0)>=40);
    for(const [si,s] of u.sessions.entries()){
      ctx.goSession(ui,si);
      assert.equal((app.innerHTML.match(/class="path-step"/g)||[]).length,6);
      for(const col of [0,1])assert.equal(new Set(s.words.map(w=>w[col])).size,s.words.length);
      for(const x of [...s.grammar,...s.context,...s.story.questions])unique(x.prompt);
      for(const x of s.translations){
        unique(x.en);unique(x.vi);
        assert.ok(x.hints.length>=2 && x.hints.every(w=>s.words.includes(w)),x.en);
        assert.ok(s.rules[x.formula]?.[0],x.en);
      }
      assert.equal(s.translations.length,10);
      ctx.startVocabQuiz(ui,si);finish(10,'vocabulary');
      C.start('grammar',si);finish(s.grammar.length,'grammar');
      ctx.start(ui,si);finish(10,'translation');
      C.start('listening',si);finish(4,'listening');
      assert.equal(run('view'),'comparisonHub');
      assert.ok(run('sessionMastery('+ui+','+si+').ready'));
    }
    ctx.start(ui,0,'test');finish(16,'mixed');
    assert.equal(run('view'),'unitDetail');
  }
  for (const [key,group] of Object.entries(groups)){
    C.formula(key);
    for (const id of group.topics) {
      const t=topics[id];
      for (const j of [undefined,...(t.sets||[]).keys()]){
        C.start('grammar',t.session,id,j);finish(5,'reference');
        assert.equal(run('view'),'comparisonFormula');
      }
    }
  }
  const saved=createRuntime({storage:Object.fromEntries(r.storage)});
  assert.equal(saved.run('courseProgress().mastered'),17);
  assert.equal(saved.run('courseProgress().finished'),17);
  assert.equal(saved.storage.get('wynnling-comparisons-progress'),prior['wynnling-comparisons-progress']);
  assert.equal(saved.run("history['5-0'].attempts"),20);
  assert.equal(saved.run("history['5-0'].assisted"),10);
}
console.log('Day 16 passed in both languages: 16 sessions, all practice types, grouped drills, hints, unique prompts, submission locks, scores and saved progress.');

// Alternative wording must not erase the contrast the student is practising.
{
  const {run,ctx}=createRuntime();
  const C=ctx.WynnlingComparisons;
  function verify(ui,si,model,accept,reject){
    run('start('+ui+','+si+')');
    for(let i=0;i<10;i++){
      C.input(accept);C.check();
      const r=ctx.WynnlingAttempts.state().records.get(i);
      if(r.item.model===model){
        assert.equal(r.correct,true,accept);
        assert.equal(r.validate(reject),false,reject);
        ctx.WynnlingAttempts.cancel();
        return;
      }
      C.next();
    }
    assert.fail(model);
  }
  verify(5,1,"He didn't watch a movie last night.","HE DID NOT watch a film last night!","He didn't watched a movie last night.");
  verify(6,1,"His birthday is on June third.","His birthday is on June 3.","His birthday is on June 30.");
  verify(7,2,"I was sleeping when the phone rang.","When the phone rang, I was sleeping.","I slept when the phone rang.");
  verify(8,2,"There is too much sugar in my tea.","There's too much sugar in my tea.","There's so much sugar in my tea.");
  verify(8,3,"I'd like a cup of tea, please.","I would like a cup of tea please","I would like a cup of coffee please");
  verify(8,3,"Một hộp sữa giá bao nhiêu?","Một hộp sữa bao nhiêu tiền?","Hai hộp sữa giá bao nhiêu?");
}

// The title and the learning objective are separate fields. Verify what students
// actually see on a saved-language load and after switching languages in place.
{
  const r=createRuntime({storage:{'wynnling-ui-language':'vi'}});
  const {run,ctx,app}=r;
  const escaped=run('escapeHtml');
  const headings=()=>Array.from(app.innerHTML.matchAll(/<h1[^>]*>(.*?)<\/h1>/g),m=>m[1]);
  const calendar=['Các thứ trong tuần và lịch sinh hoạt','Ngày tháng và sinh nhật','Bốn mùa và thời tiết','Lịch hẹn và chuyến đi'];
  for(const lang of ['vi','en','vi']){
    if(run('language')!==lang)ctx.toggleLanguage(lang);
    const units=run('units');
    if(lang==='vi')assert.deepEqual(Array.from(units[6].sessions,s=>s.name),calendar);
    run("navigate('curriculum')");
    const directory=app.innerHTML;
    run("navigate('vocabTopics')");
    const vocab=app.innerHTML;
    for(const [ui,u] of units.entries()){
      assert.ok(directory.includes('<h2>'+escaped(u.name)+'</h2>'),u.name);
      ctx.v23OpenUnit(ui);
      assert.ok(headings().some(h=>h.includes(escaped(u.name))||h.includes(u.name)),u.name);
      const detail=app.innerHTML;
      for(const [si,s] of u.sessions.entries()){
        const title=escaped(s.name);
        assert.notEqual(s.name,s.focus);
        assert.ok(detail.includes('>'+title+'<'),title);
        assert.ok(vocab.includes('>'+title+'<'),title);
        ctx.goSession(ui,si);
        assert.ok(headings().some(h=>h.startsWith(title)),title);
        if(ui>=5){
          const key=u.id+si, topic=run('day16.topics["'+key+'"]');
          assert.equal(s.name,topic.title[lang==='vi'?1:0]);
          assert.ok(app.innerHTML.includes('<p>'+escaped(s.focus)+'</p>'));
          ctx.WynnlingComparisons.formula(u.id);
          assert.ok(app.innerHTML.includes('<h3>'+title+'</h3>'),title);
        }
      }
    }
  }
}
console.log('All 9 unit and 41 session titles passed in both languages, including the separate Vietnamese descriptions.');
