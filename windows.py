"""Package the tested desktop tree with the pinned official Windows x64 runtime."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import sys,hashlib
runtime=Path(sys.argv[1])
if hashlib.sha256(runtime.read_bytes()).hexdigest()!='4478410a35a8399b7745085096695a37877f176755182a71e27eddc245cd98d5':
    raise ValueError('Expected official Electron v39.8.10 Windows x64 archive')
base=Path('.build/desktop')
output=Path(sys.argv[2])
with ZipFile(runtime) as src,ZipFile(output,'w',compression=ZIP_DEFLATED,compresslevel=3) as dest:
    for name in src.namelist():
        if name=='resources/default_app.asar':continue
        new='Writing Doctor Desktop.exe' if name=='electron.exe' else name
        dest.writestr(new,src.read(name))
    for path in [base/'package.json',base/'desktop-platform.json',*base.glob('*.js'),*(base/'web').rglob('*')]:
        if path.is_file():dest.write(path,'resources/app/'+path.relative_to(base).as_posix())
    dest.writestr('Read me.txt','Writing Doctor for Windows x64\r\nExtract the whole folder before opening Writing Doctor Desktop.exe. This is an unsigned development build.\r\nUse Writing checks to choose a single writing check. Copy prompts to your chosen chat, or configure an optional provider in Settings. Only share material you have permission to send.\r\nDrafts are stored locally in your Windows profile. Make a backup before changing computers.\r\nShared platforms 1.0.0. Built with TutorPrompts 4.5.0, Draft Desk 0.24.2 and Electron 39.8.10.\r\n')
with ZipFile(output) as archive:
    assert archive.testzip() is None
    assert archive.read('Writing Doctor Desktop.exe')[:2]==b'MZ'
    for name in ('main.js','preload.js','web/draft-desk/app.html','web/prompt-libraries/app/app_prompts.js'):
        assert archive.read('resources/app/'+name)==(base/name).read_bytes()
print(output,output.stat().st_size)
