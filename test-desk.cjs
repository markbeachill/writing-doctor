// Follow the upstream DOM harness, with the fallback editor and no provider.
const {JSDOM}=require('jsdom'), fs=require('node:fs'), assert=require('node:assert/strict')
const base='dist/draft-desk/'
const dom=new JSDOM(fs.readFileSync(base+'app.html','utf8'),{url:'https://draft.test/draft-desk/app.html#start',runScripts:'outside-only',pretendToBeVisual:true})
const w=dom.window
Object.assign(w,{ReadableStream,WritableStream,TransformStream,CompressionStream,Response,TextDecoder,TextEncoder,DecompressionStream,Blob})
w.HTMLElement.prototype.scrollIntoView=()=>{}
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event("close"))}
const errors=[]
w.addEventListener('error',e=>errors.push(e.error))
w.sessionStorage.setItem('draftDesk.handoff',JSON.stringify({text:'Our proposal needs a clear introduction.',tool:'WT6',focus:'Check tone',audience:'Directors',time:Date.now()}))
for(const tag of w.document.scripts){
  const path=tag.getAttribute('src')
  if(!path)continue
  let script=fs.readFileSync(base+path,'utf8')
  if(path==='js/app.js')script=script.replace('else start();','else window.ready=start(); window.api={piece,buildPrompt};')
  w.eval(script)
  if(path==='js/editor.js')w.DraftDeskEditor.createEditor=w.DraftDeskEditor.textareaEditor
}
;(async()=>{
 await w.ready
 await new Promise(resolve=>setTimeout(resolve,100))
 if(errors.length)throw errors[0]
 assert.equal(w.api.piece().text,'Our proposal needs a clear introduction.')
 assert.equal(w.document.querySelectorAll('input[name=dd-tool]').length,9)
 assert.ok(w.document.querySelector('#dd-tool-WT6').checked)
 for(const delivery of ['chat','direct']){
  const job=w.api.buildPrompt(delivery)
  assert.match(job.prompt,/Check tone/)
  assert.match(job.prompt,/Directors/)
  assert.match(job.prompt,/Our proposal needs a clear introduction/)
  assert.match(job.prompt,/Never rewrite/)
 }
 assert.equal(w.sessionStorage.getItem('draftDesk.handoff'),null)
 console.log('Writing Doctor to Draft Desk handoff and both prompt modes passed')
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>w.close())
