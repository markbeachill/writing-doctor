const $=s=>document.querySelector(s), box=$('dialog'), search=$('input')
const checks=[
[4,'Proofreading','Find mistakes','Spot spelling, grammar and punctuation issues, sentence by sentence.','Which mistakes need attention, and why?','M3 14 8 3l5 11M5 10h6M10 18l4 4 8-10'],
[9,'Flow','Test flow','See where readers might lose the thread between sentences.','Where does a change of subject make the connection hard to follow?','M2 7Q6 2 12 7T22 7M2 12Q6 7 12 12T22 12M2 17Q6 12 12 17T22 17'],
[2,'Clarity','Clarify a sentence','Explore what makes a sentence difficult to understand, step by step.','Which part could a reader interpret in more than one way?','M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6M7 10h6M10 7v6'],
[6,'Style','Cut wordiness','Find places to save words while protecting essential detail.','Where could I cut words? Give me ideas only. Leave the shortening to me.','M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 9l13 11M8 15 21 4'],
[3,'Flow','Test a paragraph','Check whether one paragraph gets its main idea across.','What main point comes through, and where does the paragraph wander?','M20 4H9a5 5 0 0 0 0 10h3M12 4v17M17 4v17'],
[6,'Style','Check tone','Consider how your words might sound to a colleague or client.','Where might my tone come across differently from what I intend?','M4 4h16v13H9l-5 4Z M8 9h8M8 12h5'],
[5,'Proofreading','Practise a mistake','Use a finding from Find mistakes to practise a recurring problem.','Can we work through this one mistake interactively?','M4 12a8 8 0 1 1 2 6M4 6v6h6'],
['st1','Structure','Review paragraphs','Spot paragraphs that split an idea or try to do too much.','How does each paragraph contribute to the document?','M3 4h18M3 8h14M3 15h18M3 19h12'],
['st2','Structure','Check the structure','Examine the order and balance of sections across a whole report.','Where might the order of sections confuse my reader?','M3 3h18v5H3zM3 12h8v9H3zM15 12h6v9h-6z'],
['st4','Structure','Map the draft','Build a reverse outline to see what each part actually does.','What job does each section do in the draft as written?','M3 5h17M7 10h12M7 15h10M3 20h17'],
[10,'Flow','Identify sentence subjects','Practise finding the subject of each sentence in your own writing.','Help me identify the subjects before I test the flow.','M3 6h18M3 12h12M3 18h18M3 8h6M3 14h5']]
function code(id){return ({4:'WT4-S',5:'WT5-E'})[id]|| (typeof id==='string'?id.toUpperCase():'WT'+id)}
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
if(mode==='saved'&&!saved.includes(i)||filter!=='All checks'&&cat!==filter||![name,desc,q,cat,'WT'+id,code(id)].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return ''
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
$('#help').onclick=()=>show(`<h2 id="title">How it works</h2><h3>Choose one question</h3><p>Open a writing check or follow a pathway. Each check uses one original TutorPrompts tool. You may see student terminology in the file.</p><h3>Use your preferred AI service</h3><p>Open the linked tool and save the Markdown file. Attach it to a fresh chat or copy its contents there. Add the separate context note and a short, anonymised extract. Only share material you have permission to use.</p><h3>Make your own revision</h3><p>For example, if a reader loses the thread between two sentences, decide which idea connects them. Revise in your own words and try the same check again. If the AI supplies a rewrite, set it aside and return to the question.</p><p>This site never sends your draft to an AI. Notes and text disappear on reload. Bookmarks persist. Draft Desk also saves drafts locally when you choose to use it.</p>`)
function copy(id,content){$(id).onclick=async e=>{let button=e.currentTarget;try{await navigator.clipboard.writeText(content());button.textContent='Copied'}catch{if(id==='#copy'){$('#view').open=true;$('#original').select()}else{$('#draft').select()}button.textContent='Select the text and copy manually'}}}
const packs=window.DRAFT_DESK_PROMPTS
function prepare(i,text,audience){
const [id,,,desc,q]=checks[i]
const tool=packs.tools.find(t=>t.code===code(id))
if(tool.sentence_numbers)text=DraftDeskSentences.numberSentences(text,DraftDeskSentences.splitDraftSentences(text))
const values=DraftDeskCore.buildFillValues({text,scope:typeof id==='string'?'whole':'selection',settings:{subject:'Professional writing',level:'work',taskType:audience||'Workplace document',focus:q}})
return DraftDeskCore.fillTemplate(tool.template,values,packs.fill_ins)
}
let context='',finding=''
function openStep(s){
step=s
const i=path[s],[id,cat,name,desc,q]=checks[i],lesson=id===5
show(`<small>${path.length>1?'Step '+(s+1)+' of '+path.length+' · ':''}TutorPrompts ${code(id)}</small><h2 id="title">${name}</h2><p>${desc}</p>
<label>Document and audience (optional)<textarea id="context" rows="1" placeholder="A briefing for department heads"></textarea></label>
<label>${lesson?'Paste one WT4-S finding, including the sentence, mistake, correction and explanation':typeof id==='string'?'Your full draft':'Your writing'}<textarea id="draft" rows="5" placeholder="Paste or type here"></textarea></label>
<small id="count"></small><p>Copy this check into a fresh AI chat. It includes the text above. Remove sensitive details first.</p>
<div class="actions"><button id="copy" class="action primary">Copy check for AI</button><button id="take" class="action">Copy text only</button></div>
${lesson?'':'<button id="transfer" class="action">Continue in Draft Desk</button><small id="transferNote" role="status">Creates a locally saved draft with this check selected. Copy any separate notes before leaving.</small>'}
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
$('#copy').textContent='Copy check for AI';$('#take').textContent='Copy text only'
}
$('#draft').oninput=$('#context').oninput=update
$('#notes').oninput=e=>notes[i]=e.target.value
update()
if(!lesson)$('#transfer').onclick=()=>{
try{
const h=DraftDeskHandoff.make(draft,code(id))
if(h.error){$('#transferNote').textContent=h.error;return}
sessionStorage.setItem(DraftDeskHandoff.KEY,JSON.stringify({...h,focus:q,audience:context}))
location.assign('draft-desk/app.html#start')
}catch{$('#transferNote').textContent='Storage is unavailable. Copy your text and open Draft Desk separately.'}
}
copy('#copy',()=>$('#original').value);copy('#take',()=>$('#draft').value)
if(s)$('#prev').onclick=()=>openStep(s-1)
$('#next').onclick=()=>s+1<path.length?openStep(s+1):box.close()
}
render()
