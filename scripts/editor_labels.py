"""Apply the product presentation to the pinned web editor during sync."""
import json, re, shutil
from check_labels import apps, root
from product_labels import emit

web = apps['writing-doctor-web']
desktop_name = apps['writing-doctor-desktop']['labels']['app-name']

def install(desk, patch, bundle):
    js = desk/'js'
    if {t['code'] for t in web['tools'].values()} != {t['code'] for t in bundle['tools']}:
        raise ValueError("Review tool mapping")
    emit(root/'src/product.labels.json', js/'catalogue.js')
    shutil.copyfile(root/'src/product-labels.js', js/'product-labels.js')
    shutil.copyfile(root/'src/guide-labels.js', js/'guide-labels.js')
    page = desk/'app.html'
    patch(page,'<script src="js/app.js">','''<script src="js/product-labels.js"></script>
<script src="js/catalogue.js"></script>
<script src="js/app.js">''')
    patch(page,'class="dd-home-name"', 'data-label="app-name" class="dd-home-name"')
    for element, key in [('dd-tab-ask','review'),('dd-about-heading','about-app'),('dd-about-open','about-app'),('dd-copy','copy')]:
        patch(page, 'id="'+element+'"','data-label="'+key+'" id="'+element+'"')
    html=page.read_text().replace('Writing Doctor | Draft Desk','Writing Doctor')
    html=re.sub('Made-up writing with the kinds.*?</p>', 'Try a fictional workplace document before sharing any of your own writing.</p>',html)
    for old,new in [('Ask the tutor about this','Check this'),('Ask the tutor','Writing checks'),
                    ('Which kind of help do you want?',web['labels']['choose']),
                    ('What should the tutor look at?',web['labels']['select-text']),
                    ('Check the options for this draft',web['labels']['options']),
                    ('For the tutor',web['labels']['context']),('Assignment brief','Document brief'),
                    ('course, module or assignment','project or client'),('nursing or history','a client briefing'),
                    ('tutorprompts/draft-desk/','writing-doctor/'),('AI Personal Tutor Toolkit','TutorPrompts'),
                    ('Send to the tutor','Send to AI'),('Tutor tool','Writing check'),('a tutor tool','a writing check'),
                    ('Choose a tool, then send your writing','Choose one check. You make every revision.'),
                    ('aria-label="Tutor"','aria-label="Writing coach"'),
                    ('come from the <strong>TutorPrompts','come from <strong>TutorPrompts'),
                    ('<div class="dd-about-changes" data-dd-changes></div>','<p>Each writing check now keeps its name from selection through feedback.</p>'),
                    ('Ask GitHub, where Writing Doctor is published, for the newest version','View update information'),
                    ('Check for new versions','Update information'),('student','writer'),('Ask tutor','Writing checks'),('Tutor ','Coach '),(' tutor',' coach'),
                    ('Draft Desk',web['labels']['app-name'])]:
        html=html.replace(old,new)
    html=html.replace("Follow your course rules on AI use. Do not include names or private information in what you send.",web['labels']['privacy'])
    html=html.replace("a parent or teacher","you").replace("your teacher","a colleague").replace("a teacher","a colleague")
    page.write_text(html)
    app=js/'app.js'
    patch(app,'const tools = allTools.filter((t) => t.picker !== "hidden");','''const ui = ProductLabels.select(window.PRODUCT_CATALOGUE,
    IS_DESKTOP ? "writing-doctor-desktop" : "writing-doctor-web");
  ui.bind(document);
  document.title = ui.label("app-name");
  const choices = ui.choices(allTools);
  // A choice identifies the writer's purpose. The original code identifies the template.
  const tools = choices.filter(t => t.picker !== "hidden").map(t => ({
    ...t, pickerId: t.choiceId === "tone" ? "WT6-TONE" : t.code, family_label: t.category
  }));''')
    for old,new in [
        ('tools.find((t) => t.code === code)','tools.find((t) => t.pickerId === code)'),
        ('return allTools.find((t) => t.code === code);','return choices.find((t) => t.code === code);'),
        ('"dd-tool-" + t.code','"dd-tool-" + t.pickerId'),
        ('value="${C.escapeHtml(t.code)}"','value="${C.escapeHtml(t.pickerId)}"'),
        ('input.checked = t.code','input.checked = t.pickerId'),
        ('() => chooseTool(t.code)','() => chooseTool(t.pickerId)'),
        ('s.type === "sent" && s.toolCode === code);','s.type === "sent" && s.toolCode === code &&\n      (s.choiceId ? s.choiceId === currentTool().choiceId : code !== "WT6"));'),
        ('focus: o.focus,','focus: [currentTool()?.focus, o.focus].filter(Boolean).join(" "),'),
        ('p.options.focus = h.focus || "";','p.options.focus = "";'),
        ('openAskWith(h.tool);','''const selected = tools.find(t => t.choiceId === h.choiceId && t.code === h.tool);
    const legacyTone = !h.choiceId && h.tool === "WT6" && /tone/i.test(h.focus);
    openAskWith(selected?.pickerId || (legacyTone ? "WT6-TONE" : h.tool));'''),
        ('"dd-btn dd-btn-small dd-mi-explain", "Explain this mistake more"','"dd-btn dd-btn-small dd-mi-explain", explainTool.title'),
        ('document.title="Draft Desk - "+library.name','document.title=ui.label("app-name")+" - "+library.name'),
        ('"Copy prompt instead" : "Copy prompt"','"Copy prompt and text instead" : ui.label("copy")'),
        ('"Send it to the tutor"','"Send to AI"'),
        ('"About Draft Desk");','ui.label("about-app"));'),
        ('Writing Doctor uses Draft Desk 0.24.2. Updates are distributed separately.','Writing Doctor updates are distributed separately.')]:
        patch(app,old,new)
    patch(app,'`Released ${top.date}: ${top.headline}.`','ui.label("library-name")+" · "+tools.length+" checks and one follow-up"')
    patch(app,'$("dd-about-version").textContent = top.version;', '$("dd-about-version").textContent = "· editor v"+top.version;')
    source=app.read_text().replace('toolCode: t.code,','toolCode: t.code, choiceId: t.choiceId,')
    # Only UI wording. Keep upstream protocol markers, parsers and filenames.
    source=source.replace('Ask tutor','Writing checks').replace('Tutor prompts v','Writing checks v')
    source=source.replace('"Tutor"', 'ui.label("ai-role")').replace('the tutor','the coach').replace('The tutor','The coach')
    source=re.sub(r'(?<!sent by )Draft Desk',web['labels']['app-name'],source)
    source=source.replace("What a good tutor should notice","What to look for").replace("a different tutor tool","a different writing check")
    source=source.replace("AI tutor feedback","Writing feedback").replace("school or work computer","shared or work computer")
    source=source.replace("the AI tutor's feedback",'${ui.label("history-feedback")}')
    source=source.replace('C.viaLine(s.via).replace', '(s.via?.provider ? C.viaLine(s.via).replace(/^sent by Draft Desk to /, "sent by "+ui.label("app-name")+" to ") : ui.label("history-copy")).replace')
    version=json.loads((root/'product.json').read_text())['version']
    source=source.replace('"· editor v"+top.version',json.dumps('v'+version))
    app.write_text(source)
    patch(js/'handoff.js','focus: String(h.focus || "")','choiceId: String(h.choiceId || ""), focus: String(h.focus || "")')
    practice=js/'practice.js'
    examples=[dict(id="project",title="Practice: Project update",level="work",subject="Operations",
        taskType="Email",brief="Update a client on a delivery.",kind=web["tools"]["mistakes"]["title"],
        about="A short email with agreement and punctuation problems.",tools=["WT4-S","WT9"],
        lookFor=["The subject and verb in the opening sentence.","The apostrophe in Fridays."],
        text="The revised dates is now in the calendar. We will confirm the delivery after Fridays meeting. Please tell us if the new time works for you.")]
    s=practice.read_text()
    practice.write_text(s[s.index('(function (root'):s.index('  const DRAFTS')]+'  const DRAFTS = '+json.dumps(examples,indent=2)+s[s.index('  ];')+3:])
    for filename in ('features.js','connect.js','handoff.js'):
        file=js/filename
        lines=file.read_text().splitlines(True)
        file.write_text(''.join(line if 'connection test from' in line else
            line.replace('Draft Desk',web['labels']['app-name']).replace('Ask tutor',web['labels']['review'])
            for line in lines))
    handoff=js/'handoff.js'
    s=handoff.read_text()
    options=[dict(tool=t['code'],label=t['title'],choiceId=k) for k,t in web['tools'].items() if not t.get('requires')]
    handoff.write_text(s[:s.index('  const CHOICES =')]+'  const CHOICES = '+json.dumps(options,indent=2)+';\n'+s[s.index('  const TOOLS ='):])
    patch(app,'d.tools.map(esc)','d.tools.map(code => esc(toolByCode(code)?.title || code))')
