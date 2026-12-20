"""Assemble the site and desktop from the same upstream sources. No upstream writes."""
from pathlib import Path
import re,hashlib,json,subprocess,sys,shutil
sys.dont_write_bytecode=True
here=Path(__file__).resolve().parent
product=json.loads((here/'product.json').read_text())
root=Path(sys.argv[1]).resolve()
dist=here/'dist'
def run(*args,cwd=root):
    return subprocess.check_output(args,cwd=cwd,text=True).strip()
if run('git','rev-parse','HEAD')!=product['commit'] or run('git','status','--porcelain'):
    raise SystemExit('Expected clean pinned TutorPrompts checkout')
# Update all visible versions and asset URLs together when a new version is built.
home=here/'dist/index.html'
html=home.read_text()
old=re.search(r'Writing Doctor Desktop (\d+\.\d+\.\d+)', html)[1]
new=product['version']
if old != new:
    for prefix in ('Writing Doctor Desktop ', 'Writing Doctor ', ' · ', 'desktop-v', 'Writing-Doctor-Desktop-'):
        html=html.replace(prefix+old,prefix+new)
    home.write_text(html)
# Independent checksums from the two reviewed platform releases.
pins=json.loads((here/'platforms.lock.json').read_text())
def verify_platform(base,name):
    for rel,expected in pins[name]['files'].items():
        path=base/rel
        if hashlib.sha256(path.read_bytes().replace(b'\r\n',b'\n')).hexdigest()!=expected:
            raise ValueError(f'{name} platform mismatch in {path}')
    print(name, pins[name]['version'], 'verified in', base)
for name in pins:
    verify_platform(root,name)
sys.path.insert(0,str(root/'scripts'))
import build_prompt_libraries as generator
generator.APP_PACK_DIR=here
outputs=generator.build_app_outputs(generator.load_tool_metadata())
js,=[text for path,text in outputs if path.name=='app_prompts.js']
bundle=json.loads(js.split('window.DRAFT_DESK_PROMPTS = ',1)[1].strip()[:-1])
if bundle['app_id']!=product['slug']:raise ValueError('Wrong product')
policy=(here/'authorship.txt').read_text().strip()
edits={
 'WT6':('Do not rewrite the whole piece unless asked.','Do not rewrite the whole piece, even if asked.'),
 'WT2':("Do not use the student's own sentence as the “After” version unless the student has already attempted a rewrite or explicitly asks for a model.",'Do not use the student’s own sentence as the “After” version. Use an invented example.')}
def digest(text):return hashlib.sha256(text.encode()).hexdigest()
registry={t['code']:t for t in bundle['tools']}
bundle['tools']=[]
audit={}
for code,title in product['tools'].items():
    t=registry[code]
    t['title']=title
    audit[code]={}
    for mode,info in t['deliveries'].items():
        original=t['template'] if mode=='chat' else t['templates'][mode]
        src=Path('docs/prompt-libraries/app')/info['file']
        if original!=(root/src).read_text():raise ValueError(f'Stitching mismatch {src}')
        body=original
        if code in edits:
            old,new=edits[code]
            if body.count(old)!=1:raise ValueError(f'Review adaptation {src}')
            body=body.replace(old,new)
        body=policy+'\n\n'+body
        audit[code][mode]=dict(source=str(src),upstream=digest(original),assembled=digest(body))
        info.update(sha256=digest(body),characters=len(body))
        if mode=='chat':t.update(template=body,**info)
        else:t['templates'][mode]=body
    bundle['tools'].append(t)
bundle['tool_count']=len(bundle['tools'])
dest=dist/'prompt-libraries/app'
dest.mkdir(parents=True,exist_ok=True)
(dest/'app_prompts.js').write_text('window.DRAFT_DESK_PROMPTS = '+json.dumps(bundle,ensure_ascii=False)+';\n')
(here/'sources.json').write_text(json.dumps(dict(commit=product['commit'],version=bundle['release_version'],tools=audit,exceptions=edits),indent=2)+'\n')
print('Verified 20 source assemblies and built',bundle['title'])
# Use Draft Desk's own web application, preserving its file layout and backing store.
desk=dist/'draft-desk'
desk.mkdir(exist_ok=True)
for folder in ('js','vendor','css','fonts'):
    shutil.copytree(root/'docs/draft-desk'/folder,desk/folder,dirs_exist_ok=True)
shutil.copyfile(root/'docs/draft-desk/app.html',desk/'app.html')
def patch(file,old,new):
    source=file.read_text()
    if source.count(old)!=1:raise ValueError(f'Review {file}: {old}')
    file.write_text(source.replace(old,new))
patch(desk/'app.html','Draft Desk (pilot) | AI Personal Tutor Toolkit','Writing Doctor | Draft Desk')
patch(desk/'app.html','class="dd-home-name">Draft Desk','class="dd-home-name">Writing Doctor')
patch(desk/'js/app.js','    openAskWith(h.tool);','''    p.options.focus = h.focus || "";
    p.options.subject = h.audience || "Professional writing";
    writeOptionsToForm();
    saveSoon();
    openAskWith(h.tool);''')
patch(desk/'js/handoff.js','const TOOLS = new Set(CHOICES.map((c) => c.tool));','const TOOLS = new Set('+json.dumps([t['code'] for t in bundle['tools'] if t.get('picker')!='hidden'])+');')
patch(desk/'js/handoff.js','return ok.error ? null : ok;', '''return ok.error ? null : {...ok, focus: String(h.focus || ""), audience: String(h.audience || "")};''')
# Do not offer the unrelated upstream desktop installer as a product update.
patch(desk/'js/app.js','  async function checkNewVersion() {','''  async function checkNewVersion() {
    $("dd-check-line").hidden=false;
    $("dd-check-link").hidden=true;
    $("dd-check-text").textContent="Writing Doctor uses Draft Desk 0.24.2. Updates are distributed separately.";
  }
  async function upstreamVersionCheck() {''')
patch(desk/'js/core.js','const DEFAULT_LEVEL = "university";','const DEFAULT_LEVEL = "work";')
patch(desk/'app.html','<option>Essay</option>','<option>Email</option><option>Briefing</option><option>Letter</option><option>Essay</option>')
js=desk/'js/app.js'
text=js.read_text()
js.write_text(text[:text.index('  async function upstreamVersionCheck()')] + text[text.index('  // ---------------------------------------------------------------- automatic backup'):])
sys.path.insert(0,str(here/'scripts'))
from editor_labels import install, desktop_name
install(desk,patch,bundle)
# Keep the web editor and packaged desktop on the same product theme.
patch(desk/'app.html','</head>', '<link rel="icon" href="css/doctor.svg"/>\n<link rel="stylesheet" href="css/doctor.css"/>\n</head>')
patch(desk/'app.html','<header class="dd-bar">','<header class="dd-bar">\n  <img class="doctor-mark" src="css/doctor.svg" width="28" height="28" alt=""/>')
# Desktop is a generated build directory. The original packaging script reads ../docs.
stage=here/'.build'
desktop=stage/'desktop'
for path in (desktop,stage/'docs'):
    if path.exists():shutil.rmtree(path)
shutil.copytree(root/'desktop',desktop,ignore=shutil.ignore_patterns('node_modules','web','dist'))
for folder in ('draft-desk','prompt-libraries'):
    shutil.copytree(dist/folder,stage/'docs'/folder)
shutil.copyfile(here/'branding/icon.png',desktop/'build/icon.png')
pkg=json.loads((desktop/'package.json').read_text())
pkg.update(version=product['version'],name=product['slug'],productName=desktop_name,desktopName='writing-doctor.desktop',description='Writing checks for professional writers')
pkg['build'].update(appId='io.github.markbeachill.writingdoctor',productName=desktop_name,artifactName='Writing-Doctor-${version}-${os}-${arch}.${ext}')
pkg['build']['nsis']['shortcutName']=desktop_name
pkg['build']['files'].append('desktop-platform.json')
pkg['build']['win']['artifactName']='Writing-Doctor-Desktop-${version}-win-x64.${ext}'
pkg['build']['linux']['artifactName']='Writing-Doctor-Desktop-${version}-linux-x86_64.${ext}'
pkg['build']['linux']['category']='Office'
pkg['homepage']='https://markbeachill.github.io/writing-doctor/'
pkg['repository']['url']='https://github.com/markbeachill/writing-doctor.git'
(desktop/'package.json').write_text(json.dumps(pkg,indent=2))
native=desktop/'main.js'
patch(native,'const SMOKE =', '''// Keep the pre-upgrade Windows profile.
if (process.env.DRAFT_DESK_SMOKE !== "1") {
  const profile = path.join(app.getPath("appData"),"Writing Doctor");
  fs.mkdirSync(profile,{recursive:true});
  app.setPath("userData",profile);
}
const SMOKE =''')
patch(native,'github.io/tutorprompts/','github.io/writing-doctor/')
patch(native,'SITE + "draft-desk/"','SITE')
native.write_text(''.join(line.replace('Draft Desk',desktop_name) for line in native.read_text().splitlines(True)
                          if 'AI Personal Tutor Toolkit website' not in line))
print(run('node','scripts/copy-web.mjs',cwd=desktop))
print(run('node','scripts/check-web.mjs',cwd=desktop))
for file in (desktop/'web').rglob('*'):
    if file.is_file() and file.read_bytes()!=(dist/file.relative_to(desktop/'web')).read_bytes():
        raise ValueError(f'Desktop diverged: {file}')

tests=stage/'src/draft-desk'
tests.mkdir(exist_ok=True,parents=True)
for file in ('test-libraries.cjs','test-archive.cjs'):
    shutil.copyfile(root/'src/draft-desk'/file,tests/file)
    if file=='test-libraries.cjs':
        # Exercise the profile selection in the simulated Electron host.
        patch(tests/file,'app:{getPath:()=>home,',
              'app:{setPath:(key,val)=>{assert.equal(key,"userData");assert.equal(val,path.join(home,"Writing Doctor"))},getPath:()=>home,')
    print(run('node','src/draft-desk/'+file,cwd=stage))

verify_platform(stage,'desktop')
