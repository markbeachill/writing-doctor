const $=s=>document.querySelector(s), box=$('dialog'), search=$('input')
const ui=window.ProductLabels.select(window.PRODUCT_CATALOGUE,'writing-doctor-web')
ui.bind(document)
const checks=Object.entries(ui.tools).map(([id,t])=>[id,t.category,t.title,t.description,t.focus,t.icon])
function code(id){return ui.tools[id].code}
const paths=[['An important email',[5,3,0]],['A professional report',[8,7,4,1,2,0]],['A recurring mistake',[0,6]]]
const svg=(d,size=27,fill='none')=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`
const mark=on=>svg('M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16 5 21Z',20,on?'currentColor':'none')
let saved=[],mode='all',filter='All checks',draft='',notes={},path=[],step=0
try{saved=JSON.parse(localStorage.wdSaved||'[]')}catch{}
function render(){
$('#saved').innerHTML=mark(saved.length)+'Saved'+(saved.length?' ('+saved.length+')':'')
for(let id of ['all','saved','routes'])$('#'+id).classList.toggle('active',id===mode)
const routes=mode==='routes'
$('#search').hidden=$('#filters').hidden=routes
$('#heading').textContent=routes?'Review pathways':mode==='all'?'Writing checks':'Saved checks'
$('#filters').innerHTML=['All checks',...new Set(checks.map(c=>c[1]))].map(x=>`<button aria-pressed="${filter===x}" class="${filter===x?'on':''}">${x}</button>`).join('')
$('#grid').innerHTML=routes?paths.map(([name,ids],i)=>`<article><button class="check" data-path="${i}"><small>${ids.length} separate checks</small><strong>${name}</strong><span>${ids.map(j=>checks[j][2]).join(' · ')}</span></button></article>`).join(''):checks.map(([id,cat,name,desc,q,d],i)=>{
if(mode==='saved'&&!saved.includes(i)||filter!=='All checks'&&cat!==filter||![name,desc,q,cat,id,code(id)].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return ''
return `<article><button class="check" data-check="${i}"><i class="icon">${svg(d)}</i><strong>${name}</strong><span>${desc}</span></button><button class="save" data-save="${i}" aria-pressed="${saved.includes(i)}" aria-label="Save ${name}">${mark(saved.includes(i))}</button></article>`}).join('')||'<p>'+(mode==='saved'&&!saved.length?'Use the bookmark on a writing check to save it here.':'No matches. Try a different term or category.')+'</p>'
}
for(let id of ['all','routes','saved'])$('#'+id).onclick=()=>{mode=id;search.value='';filter='All checks';render();$('#library').scrollIntoView()}
search.oninput=render
$('#filters').onclick=e=>{if(e.target.tagName==='BUTTON'){filter=e.target.textContent;render();$('.on').focus()}}
$('#grid').onclick=e=>{
let b=e.target.closest('button');if(!b)return
let {save,check,path:p}=b.dataset
if(save!=null){let i=+save;saved=saved.includes(i)?saved.filter(j=>j!==i):saved.concat(i);try{localStorage.wdSaved=JSON.stringify(saved)}catch{}render();$('[data-save="'+i+'"]')?.focus();return}
path=p!=null?paths[p][1]:[+check];openStep(0)
}
function show(html){$('#inside').innerHTML=html;if(!box.open)box.showModal();box.scrollTop=0;$('#close').focus()}
$('#close').onclick=()=>box.close()
$('#help').onclick=()=>show(`<h2 id="title">How it works</h2><p>Choose one check and add an anonymised passage. Preview the prompt and copy it into a fresh AI chat, or continue in the editor to keep a local draft and feedback.</p><p>Copying leaves you in control of what you paste. Sending through a connected provider shares the prompt and selected writing with that service. Only share material you have permission to use. <a href="draft-desk/how-to-use-ai.html">Which AI should I use?</a></p><p>Make your own revisions. This page forgets your text and notes on reload. Bookmarks and drafts saved in the editor stay on this device.</p>`)
function copy(id,content){$(id).onclick=async e=>{let button=e.currentTarget;try{await navigator.clipboard.writeText(content());button.textContent='Copied'}catch{if(id==='#copy'){$('#view').open=true;$('#original').select()}else{$('#draft').select()}button.textContent='Select the text and copy manually'}}}
const packs=window.DRAFT_DESK_PROMPTS
function prepare(i,text,audience){
const [id,,,desc,q]=checks[i]
const tool=packs.tools.find(t=>t.code===code(id))
if(tool.sentence_numbers)text=DraftDeskSentences.numberSentences(text,DraftDeskSentences.splitDraftSentences(text))
const values=DraftDeskCore.buildFillValues({text,scope:code(id).startsWith('ST')?'whole':'selection',settings:{subject:'Professional writing',level:'work',taskType:audience||'Workplace document',focus:q}})
return DraftDeskCore.fillTemplate(tool.template,values,packs.fill_ins)
}
let context='',finding=''
function openStep(s){
step=s
const i=path[s],[id,cat,name,desc,q]=checks[i],lesson=id==='practice'
show(`<small>${path.length>1?'Step '+(s+1)+' of '+path.length+' · ':''}TutorPrompts ${code(id)}</small><h2 id="title">${name}</h2><p>${desc}</p>
<label>Document and audience (optional)<textarea id="context" rows="1" placeholder="A briefing for department heads"></textarea></label>
<label>${lesson?'Paste one finding from '+ui.tools.mistakes.title+' (WT4-S), including the sentence, mistake, correction and explanation':code(id).startsWith('ST')?'Your full draft':'Your writing'}<textarea id="draft" rows="5" placeholder="Paste or type here"></textarea></label>
<small id="count"></small><p>Copy this check into a fresh AI chat. It includes the text above. Remove sensitive details first.</p>
<div class="actions"><button id="copy" class="action primary">${ui.label('copy')}</button><button id="take" class="action">Copy text only</button></div>
${lesson?'':'<button id="transfer" class="action">'+ui.label("continue-app")+'</button><small id="transferNote" role="status">Creates a locally saved draft with this check selected. Copy any separate notes before leaving.</small>'}
<details id="view"><summary>Review the prompt · v${packs.release_version}</summary><textarea rows="10" readonly id="original" aria-label="Prompt preview"></textarea></details>
<details><summary>Feedback and revision notes</summary><p>Paste feedback here and make your own revisions above. Text stays in this tab until you reload or leave.</p><textarea aria-label="Feedback" id="notes" rows="5"></textarea></details>
<div class="actions">${s?'<button class="action" id="prev">Previous check</button>':''}<button class="action primary" id="next">${path[s+1]!=null?'Next check · '+checks[path[s+1]][2]:'Done'}</button></div>`)
$('#context').value=context;$('#draft').value=lesson?finding:draft;$('#notes').value=notes[i]||''
function update(){
let t=$('#draft').value
if(lesson)finding=t;else draft=t
context=$('#context').value
$('#count').textContent=DraftDeskCore.countWords(t)+' words · Held in this tab until reload or exit'
$('#original').value=t.trim()?prepare(i,t,context):'Add your text to preview the prompt.'
if(!lesson)$('#transfer').disabled=!t.trim();$('#copy').disabled=$('#take').disabled=!t.trim()
$('#copy').textContent=ui.label('copy');$('#take').textContent='Copy text only'
}
$('#draft').oninput=$('#context').oninput=update
$('#notes').oninput=e=>notes[i]=e.target.value
update()
if(!lesson)$('#transfer').onclick=()=>{
try{
const h=DraftDeskHandoff.make(draft,code(id))
if(h.error){$('#transferNote').textContent=h.error;return}
sessionStorage.setItem(DraftDeskHandoff.KEY,JSON.stringify({...h,choiceId:id,audience:context}))
location.assign('draft-desk/app.html#start')
}catch{$('#transferNote').textContent='Storage is unavailable. Copy your text and open the editor separately.'}
}
copy('#copy',()=>$('#original').value);copy('#take',()=>$('#draft').value)
if(s)$('#prev').onclick=()=>openStep(s-1)
$('#next').onclick=()=>s+1<path.length?openStep(s+1):box.close()
}
render()
