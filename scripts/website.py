"""Make the website's copy of dist, ready for the gh-pages branch.

    python scripts/website.py OUTPUT [source commit]

The family's websites share one web address, so the website gives Writing Doctor its own
browser storage names. People's drafts are saved under these names: never change them.
The desktop app has its own storage and keeps Draft Desk's names.
"""
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# file: (text, replacement, how many times it must appear)
NAMES = {
    'app.js': [('dd-paste-choice', 'wd-paste-choice', 3), ('dd-local-diagnostics', 'wd-local-diagnostics', 1)],
    'archive.js': [('draft-desk-backup-staging', 'writing-doctor-backup-staging', 1)],
    'connect.js': [('"draftDesk.', '"writingDoctor.', 2)],
    'handoff.js': [('"draftDesk.', '"writingDoctor.', 1)],
    'store.js': [('"draftDesk.', '"writingDoctor.', 4), ('"draft-desk"', '"writing-doctor-desk"', 2)],
    'theme.js': [('"draftDesk.', '"writingDoctor.', 2)],
}


def build(dist, out, commit):
    if out.exists():
        raise SystemExit(f'{out} already exists')
    shutil.copytree(dist, out, ignore=shutil.ignore_patterns('plan.md'))
    for name, changes in NAMES.items():
        path = out / 'draft-desk/js' / name
        text = path.read_text(encoding='utf-8')
        for old, new, count in changes:
            if text.count(old) != count:
                raise SystemExit(f'Review {name}: expected {count} of {old}, found {text.count(old)}')
            text = text.replace(old, new)
        path.write_bytes(text.encode())
    left = [p.name for p in (out / 'draft-desk/js').glob('*.js') if '"draftDesk.' in p.read_text(encoding='utf-8')]
    if left:
        raise SystemExit(f'Storage names left in {left}')
    (out / '.nojekyll').write_bytes(b'')
    (out / 'writing-doctor-version.txt').write_text(commit + '\n')


if __name__ == '__main__':
    build(ROOT / 'dist', Path(sys.argv[1]).resolve(), sys.argv[2] if len(sys.argv) > 2 else 'preview')
