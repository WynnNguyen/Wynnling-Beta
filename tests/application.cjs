// Run every shipped script, in HTML order, to exercise all lesson engines without a browser.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const storage=new Map(),app={innerHTML:''};const doc={documentElement:{lang:'en'},querySelector:s=>s==='#app'?app:null,querySelectorAll:()=>[],getElementById:()=>null,addEventListener(){},head:{append(){}},body:{append(){}},createElement:()=>({textContent:'',classList:{add(){},toggle(){}},setAttribute(){},appendChild(){},append(){}})};
const ctx={document:doc,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},console:{info(){},warn(){},log(){}},setTimeout:()=>0,clearTimeout(){},alert(){},Date,Math};ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};vm.createContext(ctx);
const scripts=[...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);for(const file of scripts)vm.runInContext(read(file),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx);assert.equal(run('units.length'),5);assert.equal(run('units.reduce((n,u)=>n+u.sessions.length,0)'),25);
const lessons=run('units.map(u=>({id:u.id,sessions:u.sessions.map(s=>({name:s.name,words:s.words,vn:s.v3vn,en:s.v3en}))}))');
let models=0;for(const u of lessons)for(const s of u.sessions)for(const [dir,pairs]of [['vi',s.vn],['en',s.en]])for(const [prompt,model]of pairs){assert.equal(ctx.WynnlingV21.grade({dir,prompt,model},model).status,'correct',prompt);models++}
// Present Simple, grammar/translation: finish wrong attempts, review, and restart through public entrypoints.
for(const [start,input,check,next,count]of [['psGrammarStart','psGrammarInput','psGrammarCheck','psGrammarNext',15],['psTranslateStart','psTranslationInput','psTranslationCheck','psTranslationNext',15]]){
 ctx[start](0);for(let i=0;i<count;i++){ctx[input]('wrong');ctx[check]();ctx[check]();ctx[next]()}assert.equal(ctx.WynnlingAttempts.state().records.size,count);assert.equal(ctx.WynnlingAttempts.state().complete,true);assert.match(app.innerHTML,new RegExp('0/'+count));
 ctx.WynnlingAttempts.review();assert.match(app.innerHTML,/Previous answer/);ctx.WynnlingAttempts.results();
}
// Legacy grammar: five results and no duplicate submissions.
run("startDrill('future','negative')");for(let i=0;i<5;i++){run("answer=\"won't\";checkDrill();checkDrill();advanceDrill()")}assert.equal(ctx.WynnlingAttempts.state().records.size,5);assert.match(app.innerHTML,/5\/5/);
// Cumulative tests must use their own unit, with stable mixed order.
run("start(2,0,'test')");assert.equal(run('questionList().length'),20);assert.ok(run("questionList().every(x=>units[2].sessions.some(s=>s.words===x.source.words))"));const order=run('questionList().map(x=>x.prompt).join("|")');run('practice()');assert.equal(run('questionList().map(x=>x.prompt).join("|")'),order);
// All future building token sets contain will; affirmative, negative, question models preserved.
for(let i=0;i<5;i++){ctx.WynnlingBuild.start(2,i);assert.match(app.innerHTML,/will/);}
// Numerical complete attempt has exactly ten score entries; duplicate checks do nothing.
ctx.v22Open(0);ctx.v22Begin('assessment');for(let i=0;i<10;i++){ctx.v22Input('wrong');ctx.v22Check();ctx.v22Check();ctx.v22Next()}assert.equal(ctx.WynnlingAttempts.state().records.size,10);assert.match(app.innerHTML,/0\/10/);
// Existing numerical matching must generate real pairs rather than access undefined banks.
ctx.v22Open(0);ctx.v22MatchStart();assert.match(app.innerHTML,/match-choice/);assert.doesNotMatch(app.innerHTML,/undefined/);
// Every Present Simple hub must expose matching, and matching must keep the selected bank.
const {createRuntime}=require('./runtime.cjs');
for(const language of ['en','vi'])for(let si=0;si<6;si++){
 const r=createRuntime();r.run(`language='${language}';goSession(0,${si})`);
 const button=[...r.app.innerHTML.matchAll(/<button[^>]*onclick="([^"]+)"[^>]*>([^<]+)<\/button>/g)].find(m=>m[2].includes(language==='vi'?'Bắt đầu nối từ':'Start matching'));
 assert.ok(button,`Missing Present Simple matching entry: ${language}/${si}`);
 r.run(button[1]);assert.equal(r.run('view'),'match');assert.equal(r.run('session'),si);
 const total=r.run('current().words.length');
 for(let round=0;round<r.run('matchBatches.length');round++){
  const pairs=r.run('matchPairs');assert.ok(pairs.every(p=>p.word===r.run(`units[0].sessions[${si}].words[${p.id}]`)));
  for(const pair of pairs){r.run(`chooseMatch('left',${pair.id});chooseMatch('right',${pair.id})`)}
  if(round+1<r.run('matchBatches.length'))r.run('matchRound++;prepareMatch();matching()');
 }
 assert.equal(r.run('vocabRecord().seen.length'),total);
 const saved=createRuntime({storage:Object.fromEntries(r.storage)});assert.equal(saved.run(`vocabProgress['0-${si}'].seen.length`),total);
 assert.ok(r.app.innerHTML.includes(`startVocabQuiz(0,${si})`));
 r.run(`startVocabQuiz(0,${si})`);assert.equal(r.run('view'),'psVocabCheck','Matching continues into the existing Present Simple quiz');
 r.ctx.WynnlingAttempts.cancel();r.run(`goSession(0,${si})`);assert.equal(r.run('view'),'psHub');assert.ok(r.app.innerHTML.includes(`${total}/${total}`));
}
console.log('Present Simple UI passed: matching entry, all session banks, complete rounds, persisted progress, quiz and return navigation in both languages.');
console.log(`Application integration passed: ${scripts.length} shipped scripts, 25 sessions, ${models} translation models, 4 exercise engines, cumulative scope, matching, repeated submissions.`);
