"""Assemble the site and desktop from the same upstream sources. No upstream writes."""
from pathlib import Path
import hashlib,json,re,shutil,subprocess,sys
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
# The writer reads these phrases, so they name this app. Instructions to the AI and the
# === markers === keep Draft Desk: the editor looks for the markers.
names=[(old,old.replace('Draft Desk','Writing Doctor')) for old in (
 'copy this feedback into Draft Desk','copy this into Draft Desk','copy the summary into Draft Desk',
 'help me take this back to Draft Desk','Help you take this back to Draft Desk','choose another tool in Draft Desk',
 "in Draft Desk's reply box",'press "Ask for a summary" in Draft Desk')]
renamed=set()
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
        for old,new in names:
            if old in body:
                renamed.add(old)
                body=body.replace(old,new)
        body=policy+'\n\n'+body
        audit[code][mode]=dict(source=str(src),upstream=digest(original),assembled=digest(body))
        info.update(sha256=digest(body),characters=len(body))
        if mode=='chat':t.update(template=body,**info)
        else:t['templates'][mode]=body
    bundle['tools'].append(t)
if len(renamed)!=len(names):raise ValueError(f'Review app names: {[o for o,_ in names if o not in renamed]}')
bundle['tool_count']=len(bundle['tools'])
dest=dist/'prompt-libraries/app'
dest.mkdir(parents=True,exist_ok=True)
(dest/'app_prompts.js').write_text('window.DRAFT_DESK_PROMPTS = '+json.dumps(bundle,ensure_ascii=False)+';\n')
(here/'sources.json').write_text(json.dumps(dict(commit=product['commit'],version=bundle['release_version'],tools=audit,exceptions=edits,app_name=dict(names)),indent=2)+'\n')
print('Verified 20 source assemblies and built',bundle['title'])
# Turn Draft Desk into Writing Doctor with TutorPrompts' own builder (settings: product-app.mjs).
sys.path.insert(0,str(here/'scripts'))
from check_labels import apps
from product_labels import emit
web=apps['writing-doctor-web']
if {t['code'] for t in web['tools'].values()}!={t['code'] for t in bundle['tools']}:
    raise ValueError('Review tool mapping')
builder=root/'tools/product-app'
if not (builder/'node_modules/acorn').is_dir():raise SystemExit(f'First run: npm ci --prefix {builder}')
stage=here/'.build/app'
stage.parent.mkdir(exist_ok=True)
emit(here/'src/product.labels.json',here/'.build/catalogue.js')
print(run('node',str(builder/'build.mjs'),str(here/'product-app.mjs'),cwd=here))
desktop=stage/'desktop'
print(run('node','scripts/copy-web.mjs',cwd=desktop))
print(run('node','scripts/check-web.mjs',cwd=desktop))
for file in (desktop/'web').rglob('*'):
    if file.is_file() and file.read_bytes()!=(dist/file.relative_to(desktop/'web')).read_bytes():
        raise ValueError(f'Desktop diverged: {file}')

def patch(file,old,new):
    source=file.read_text()
    if source.count(old)!=1:raise ValueError(f'Review {file}: {old}')
    file.write_text(source.replace(old,new))
tests=stage/'src/draft-desk'
tests.mkdir(exist_ok=True,parents=True)
for file in ('test-libraries.cjs','test-archive.cjs'):
    shutil.copyfile(root/'src/draft-desk'/file,tests/file)
    if file=='test-libraries.cjs':
        # Exercise the profile selection in the simulated Electron host.
        patch(tests/file,'app:{getPath:()=>home,',
              'app:{setPath:(key,val)=>{assert.equal(key,"userData");assert.equal(val,path.join(home,"Writing Doctor"))},getPath:()=>home,')
    print(run('node','src/draft-desk/'+file,cwd=stage))
