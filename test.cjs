const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const nodes={}
const el=k=>nodes[k]??={value:'',classList:{toggle(){}},focus(){},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}}
const ctx=vm.createContext({DraftDeskCore:require("./dist/draft-desk/js/core.js"),DraftDeskSentences:require("./dist/draft-desk/js/sentences.js"),DraftDeskHandoff:require("./dist/draft-desk/js/handoff.js"),window:{ProductLabels:require('./dist/draft-desk/js/product-labels.js')},document:{querySelector:el,querySelectorAll:()=>[]},localStorage:{},assert})
vm.runInContext(fs.readFileSync("dist/draft-desk/js/catalogue.js","utf8")+fs.readFileSync("dist/prompt-libraries/app/app_prompts.js","utf8")+fs.readFileSync('dist/app.js','utf8')+`
assert.equal($('#grid').innerHTML.split('<article>').length,12)
search.value='wordiness';render();assert.equal($('#grid').innerHTML.split('<article>').length,2)
search.value=''
$('#grid').onclick({target:{closest:()=>({dataset:{save:'1'}})}})
$('#saved').onclick();assert.match($('#grid').innerHTML,/Check sentence flow/)
assert.equal(saved.length,1)
for(let i=0;i<checks.length;i++){const value=prepare(i,"my draft","email");assert.ok(value.includes("my draft")&&value.includes(code(checks[i][0]))&&!value.includes("[[STUDENT_TEXT]]")&&!value.includes("rewrite the whole piece unless asked"))}
for(const [,ids] of paths){
path=ids
for(let s=0;s<ids.length;s++){
openStep(s)
$("#draft").value="my draft";$("#draft").oninput()
$('#next').onclick()
assert.equal(draft,"my draft")
}
assert.equal(box.open,false)
}
`,ctx)
console.log('Checks, search, bookmark, pathway and draft tests passed')
const record=require('./sources.json')
const crypto=require('crypto')
const bundle=ctx.window.DRAFT_DESK_PROMPTS
assert.equal(bundle.tool_count,10)
for(const t of bundle.tools){
 for(const [mode,body] of Object.entries({chat:t.template,direct:t.templates.direct})){
  const sha=crypto.createHash('sha256').update(body).digest('hex')
  assert.equal(record.tools[t.code][mode].assembled,sha)
  assert.equal(t.deliveries[mode].sha256,sha)
  assert.ok(body.startsWith(fs.readFileSync('authorship.txt','utf8').trim()))
  assert.ok(!body.includes('rewrite the whole piece unless asked'))
  assert.ok(!body.includes('unless the student has already attempted a rewrite'))
  assert.deepEqual(ctx.DraftDeskCore.checkTemplate(body,bundle.fill_ins),[])
 }
 if(t.picker!=='hidden'){
  const h=ctx.DraftDeskHandoff.make('A sample.',t.code)
  const result=ctx.DraftDeskHandoff.read({...h,choiceId:'tone',audience:'Colleagues'})
  assert.equal(result.tool,t.code)
  assert.equal(result.audience,'Colleagues')
  assert.equal(result.choiceId,'tone')
 }
}
assert.ok(vm.runInContext("prepare(0,'A draft. Next part.','')",ctx).includes('[S1] A draft. [S2] Next part.'))
console.log('Chat, direct, policy, numbering and handoff tests passed')
