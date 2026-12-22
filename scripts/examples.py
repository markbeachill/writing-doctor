"""Build the website's example pages from the saved chats in testing/records.

    python scripts/examples.py [--check]

The chats are never edited. The words around them are in testing/examples.json.
"""
import html
import json
import re
import sys
from datetime import date
from pathlib import Path

from chat_page import markdown

ROOT = Path(__file__).resolve().parents[1]
RECORDS = ROOT / 'testing/records'
OUT = ROOT / 'dist/examples'
TURN = re.compile(r'^### Turn \d+ — (Writer|Coach)\n````\n(.*?)\n````$', re.S | re.M)


def field(text, name):
    match = re.search(rf'^\| {re.escape(name)} \| (.+) \|$', text, re.M)
    if not match:
        raise SystemExit(f'A record has no "{name}" row')
    return match[1]


def page(title, body):
    return f'''<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title} — Writing Doctor</title><link rel="icon" href="../draft-desk/css/doctor.svg"><link rel="stylesheet" href="../style.css"><link rel="stylesheet" href="examples.css">
<header><div class="wrap bar"><a href="../" class="brand"><img src="../draft-desk/css/doctor.svg" width="36" height="36" alt=""><span>Writing Doctor</span></a><nav><a href="../">Writing checks</a><a href="./">Examples</a><a href="../draft-desk/app.html">Editor</a></nav></div></header>
<main class="wrap examples">
{body}
</main>
<footer class="wrap"><a href="../">Writing Doctor</a> &nbsp; · &nbsp; <a href="https://github.com/markbeachill/writing-doctor/tree/main/testing/records">The saved chats</a> &nbsp; · &nbsp; <a href="https://markbeachill.github.io/tutorprompts/family/">Tools in the family</a></footer></html>
'''


def bubbles(turns, context):
    out = []
    for n, (role, text) in enumerate(turns):
        kind, name = ('writer', 'Writer') if role == 'Writer' else ('coach', 'Writing coach (AI)')
        note = f'<p class="context">Pasted into the check. Document and audience: {html.escape(context)}.</p>' if n == 0 else ''
        out.append(f'<section class="turn {kind}"><h2>{name}</h2>{note}<div class="bubble">\n{markdown(text)}\n</div></section>')
    return '\n'.join(out)


def build():
    words = json.loads((ROOT / 'testing/examples.json').read_text(encoding='utf-8'))
    labels = (ROOT / 'src/product.labels.json').read_text(encoding='utf-8')
    titles = dict(re.findall(r'"tool\.(\w+)\.title": "([^"]+)"', labels))
    if set(words) != set(titles) or set(words) != {p.stem for p in RECORDS.glob('*.md')}:
        raise SystemExit('Every check needs one record and one entry in testing/examples.json')
    pages, cards = {}, []
    for check, info in words.items():
        record = (RECORDS / f'{check}.md').read_text(encoding='utf-8')
        turns = TURN.findall(record)
        if len(turns) < 4 or turns[0][0] != 'Writer' or turns[-1][0] != 'Coach':
            raise SystemExit(f'{check}.md is not a complete chat')
        day = date.fromisoformat(field(record, 'Date'))
        model = field(record, 'AI tool/model').split(' (')[0]
        version = field(record, 'Prompt').split(' (')[0].split('from ')[1]
        title = html.escape(titles[check])
        pages[f'{check}.html'] = page(f'{title}: example', f'''<p class="back"><a href="./">All examples</a></p>
<h1>{title}</h1>
<p class="lead">{info['lead']}</p>
<p>This is a real chat with {model} on {day.day} {day:%B %Y}, using the prompt from {version}. The replies are exactly as the AI wrote them. The writer was played by a second AI and the text is made up. Another AI tool, or the same one on another day, will answer differently.</p>
<div class="chat">
{bubbles(turns, field(record, 'Document and audience'))}
</div>
<h2>What our check found</h2>
<p>{info['found']}</p>
<p><a class="action primary" href="../">Try a check on your own writing</a></p>''')
        cards.append(f'<li><a href="{check}.html">{title}</a><span>{info["lead"]}</span></li>')
    pages['index.html'] = page('Examples', '''<h1>Examples</h1>
<p class="lead">One real chat for every writing check, each about a made-up work email or report. The coach explains and asks. The writer makes every change.</p>
<p>A second AI played the writer, and nothing in the coach’s replies has been corrected. A third AI then compared each chat with our test cards, and every page says what it found, faults included. The coach never rewrote anyone’s text, though once it came close. Its commonest faults were long first replies and small gaps in meaning that it missed when praising a revision.</p>
<ul class="list">
''' + '\n'.join(cards) + '\n</ul>')
    return pages


if __name__ == '__main__':
    pages = build()
    stale = [n for n, text in pages.items() if not (OUT / n).exists() or (OUT / n).read_text(encoding='utf-8') != text]
    extra = [p.name for p in OUT.glob('*.html') if p.name not in pages]
    if '--check' in sys.argv:
        if stale or extra:
            raise SystemExit(f'Run python scripts/examples.py. Out of date: {stale + extra}')
        print(len(pages), 'example pages are up to date')
    else:
        OUT.mkdir(exist_ok=True)
        for name in extra:
            (OUT / name).unlink()
        for name, text in pages.items():
            (OUT / name).write_bytes(text.encode())
        print('Built', len(pages), 'example pages')
