#!/usr/bin/env python3
"""
CEFR books analysis (Jamshid, 2026-12-19) -> content/cefrBooks/<key>.js and content/cefrBooks/index.js

    python3 tools/cefr-books/build.py            # every book in tools/cefr-books/src/
    python3 tools/cefr-books/build.py sample     # one book

The readings of the CEFR (Multilevel) exam books, for Reading › CEFR books analysis: Part 4 and Part 5, or
all five parts of a book (Parts 1-3 since 2027-01-01).
Each passage is split into sentences, so a student can mark the sentence where they found each answer;
after checking, the site shows the right sentence (SPOT) and an explanation (WHY) for every answer.
Every word of a passage gets an Uzbek meaning for tap-to-translate, from the passage's GLOSS, then the
same dictionaries the other readings use (tools/reading/base_uz.txt and the site's vocabulary books).
Words still without a meaning are listed; the build stops until each has one.

Source format (tools/cefr-books/src/<key>.txt):

    BOOK: key | Title | Subtitle | test-only        ("test-only": only the test profile and admins see it)
    ## TEST 1 | PART 4 | Passage title | 21          (the last field: the book's number of the first question)
    (GLOSS lines before the first ## TEST hold for the whole book)
    Paragraphs, a blank line between them.           ("[Name] text": a paragraph with its own name, as in Part 2)
    Q:
    HEAD: English instruction | O‘zbekcha izoh      (starts a group of questions; optional)
    MC | Question | option | *right option | option | option
    SPOT: an exact quote from the passage (the sentence(s) holding the answer; more SPOT lines allowed)
    WHY: the explanation in Uzbek
    TFNG | Statement | T|F|NG                        (NG needs no SPOT; TFNI: the same, shown as TRUE / FALSE / NO INFORMATION)
    HEAD: instruction | izoh | summary               ("summary": the group's GAP lines are one paragraph with gaps in it)
    GAP | Sentence with ___ | answer[/other answer]
    LIST: A | statement or heading                  (the group's list, for MATCH; one line each, after HEAD)
    MATCH | What to match | LETTER                  (the letter of a LIST line)
    GLOSS:
    word, other form = o‘zbekcha ma’no
"""
import glob, importlib.util, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'tools', 'cefr-books', 'src')
OUT = os.path.join(ROOT, 'content', 'cefrBooks')

_spec = importlib.util.spec_from_file_location('reading_build', os.path.join(ROOT, 'tools', 'reading', 'build.py'))
rb = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(rb)

DEFAULT_HEAD = {
    'mc': ['Choose the correct answer, A, B, C or D.', 'To‘g‘ri javobni tanlang.'],
    'tfng': ['Do the following statements agree with the information in the text? Write TRUE, FALSE or NOT GIVEN.',
             'TRUE — matnda shunday deyilgan, FALSE — matnda aksi aytilgan, NOT GIVEN — matnda bu haqida ma’lumot yo‘q.'],
    'gap': ['Complete the summary. Write ONE WORD from the text for each gap.', 'Har bir bo‘sh joyga matndan bitta so‘z yozing.'],
}
ABBR = {'mr', 'mrs', 'ms', 'dr', 'st', 'prof', 'e.g', 'i.e', 'vs', 'no', 'jr', 'sr', 'approx'}
norm = lambda s: re.sub(r'\s+', ' ', s.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"')).strip().lower()


def sentences(par):
    """A paragraph as its sentences (a full stop after Mr, Dr, e.g. … does not end one)."""
    out, start = [], 0
    for m in re.finditer(r'[.!?]+["”’)\]]*\s+(?=["“‘(\[]?[A-Z0-9])', par):
        word = re.search(r'([A-Za-z.]+)[.!?]+["”’)\]]*\s+$', par[start:m.end()])
        if word and word.group(1).lower().rstrip('.') in ABBR:
            continue
        out.append(par[start:m.end()].strip()); start = m.end()
    if par[start:].strip():
        out.append(par[start:].strip())
    return out


def parse(path):
    book, cur, sect, q = None, None, None, None
    for raw in open(path, encoding='utf8'):
        line = raw.rstrip('\n')
        if line.startswith('#') and not line.startswith('## '):
            continue
        if line.startswith('BOOK:'):
            f = [x.strip() for x in line[5:].split('|')]
            book = {'key': f[0], 'title': f[1], 'sub': f[2] if len(f) > 2 else '', 'testOnly': 'test-only' in f[3:], 'items': [], 'gloss': {}}
            continue
        m = re.match(r'^## TEST (\d+) \| PART ([1-5]) \| ([^|]+?) \| (\d+)\s*$', line)
        if m:
            assert book, f'{path}: BOOK: line first'
            cur = {'test': int(m.group(1)), 'part': int(m.group(2)), 'title': m.group(3).strip(), 'from': int(m.group(4)),
                   'paras': [], 'q': [], 'groups': [], 'gloss': {}, '_gap': False}
            book['items'].append(cur); sect = 'text'; q = None
            continue
        if cur is None:                        # before the first test: GLOSS: words for the whole book
            if book and '=' in line:
                en, uz = [x.strip() for x in line.split('=', 1)]
                book['gloss'].update({e.strip().lower().replace('’', "'"): rb.clean_uz(uz) for e in en.split(',')})
            continue
        if line.strip() in ('Q:', 'GLOSS:'):
            sect = line.strip()[:-1].lower(); continue
        if sect == 'text':
            if line.strip():
                if cur['paras'] and not cur['_gap']:
                    cur['paras'][-1] += ' ' + line.strip()
                else:
                    cur['paras'].append(line.strip())
                cur['_gap'] = False
            else:
                cur['_gap'] = True
            continue
        if not line.strip():
            continue
        if sect == 'gloss':
            en, uz = [x.strip() for x in line.split('=', 1)]
            cur['gloss'].update({e.strip().lower().replace('’', "'"): rb.clean_uz(uz) for e in en.split(',')})
            continue
        # questions
        if line.startswith('HEAD:'):
            parts = [x.strip() for x in line[5:].split('|')]
            summary = 'summary' in parts[2:]
            cur['groups'].append({'at': len(cur['q']), 'head': [x for x in parts if x != 'summary'], 'summary': summary}); continue
        if line.startswith('LIST:'):
            k, text = [x.strip() for x in line[5:].split('|', 1)]
            cur['groups'][-1].setdefault('list', []).append({'k': k, 'text': text}); continue
        if line.startswith('SPOT:'):
            assert q, line; q['spotQuotes'].append(line[5:].strip()); continue
        if line.startswith('WHY:'):
            assert q, line; q['why'] = (q.get('why', '') + ' ' + line[4:].strip()).strip(); continue
        parts = [x.strip() for x in line.split(' | ')]
        kind = parts[0]
        if kind in ('TFNG', 'TFNI'):
            assert parts[2] in ('T', 'F', 'NG'), line
            q = {'type': 'tfng', 'q': parts[1], 'answer': parts[2]}
            if kind == 'TFNI':
                q['ni'] = True             # the book says "No Information" for NOT GIVEN
        elif kind == 'MC':
            opts = parts[2:]
            right = [i for i, o in enumerate(opts) if o.startswith('*')]
            assert len(right) == 1, line
            q = {'type': 'mc', 'q': parts[1], 'options': [o.lstrip('*').strip() for o in opts], 'answer': right[0]}
        elif kind == 'MATCH':
            keys = [x['k'] for x in cur['groups'][-1]['list']]
            q = {'type': 'match', 'q': parts[1], 'answer': keys.index(parts[2])}
        elif kind == 'GAP':
            assert '___' in parts[1], line
            q = {'type': 'gap', 'q': parts[1], 'answer': parts[2].replace('/', '|')}
        else:
            raise SystemExit(f'{path}: bad question line: {line}')
        q['spotQuotes'] = []
        cur['q'].append(q)
    assert book, f'{path}: no BOOK: line'
    return book


def build_item(it, base, packs, problems, glossary={}):
    name = f"Test {it['test']} Part {it['part']}"
    named = [re.match(r'^\[([^\]]+)\]\s*(.+)$', p, re.S) for p in it['paras']]
    heads = [m.group(1) if m else '' for m in named]
    it['paras'] = [m.group(2) if m else p for m, p in zip(named, it['paras'])]
    paras = [sentences(p) for p in it['paras']]
    flat = [s for p in paras for s in p]
    # character spans of each sentence in the normalised text
    spans, text, at = [], '', 0
    for s in flat:
        n = norm(s)
        spans.append((len(text), len(text) + len(n)))
        text += n + ' '
    for k, q in enumerate(it['q']):
        qn = it['from'] + k
        ids = []
        for quote in q.pop('spotQuotes'):
            nq = norm(quote)
            pos = text.find(nq)
            if pos < 0 or text.find(nq, pos + 1) >= 0:
                problems.append(f"{name} Q{qn}: SPOT '{quote}' {'is not in' if pos < 0 else 'is more than once in'} the text"); continue
            ids += [i for i, (a, b) in enumerate(spans) if a < pos + len(nq) and b > pos]
        q['spot'] = sorted(set(ids))
        if not q['spot'] and not (q['type'] == 'tfng' and q['answer'] == 'NG'):
            problems.append(f'{name} Q{qn}: no SPOT')
        if not q.get('why'):
            problems.append(f'{name} Q{qn}: no WHY')
        if q['type'] == 'gap':
            alts = q['answer'].split('|')
            if not any(re.search(r'(?<![A-Za-z0-9])' + re.escape(a) + r'(?![A-Za-z0-9])', ' '.join(it['paras']), re.I) for a in alts):
                problems.append(f"{name} Q{qn}: gap answer '{q['answer']}' is not in the text")
    groups = it['groups'] or [{'at': 0, 'head': None}]
    if groups[0]['at'] != 0:
        groups.insert(0, {'at': 0, 'head': None})
    out_groups = []
    for g, nxt in zip(groups, groups[1:] + [{'at': len(it['q'])}]):
        qs = it['q'][g['at']:nxt['at']]
        if not qs:
            continue
        head = g['head'] or DEFAULT_HEAD[qs[0]['type']]
        og = {'from': g['at'], 'to': nxt['at'] - 1, 'head': head[0], 'help': head[1] if len(head) > 1 else ''}
        if g.get('summary'):
            assert all(q['type'] == 'gap' for q in qs), f'{name}: a summary holds gaps only'
            og['summary'] = True
        if g.get('list'):
            assert all(q['type'] == 'match' for q in qs), f'{name}: a list is for MATCH only'
            used = [q['answer'] for q in qs]
            assert len(set(used)) == len(used), f'{name}: a letter is used twice'
            og['list'] = g['list']
        out_groups.append(og)
    words = rb.WORD.findall(' '.join(it['paras']))
    # Names of paragraphs and the statements / headings of a MATCH group tap to Uzbek too.
    more = rb.WORD.findall(' '.join(heads + [x['text'] for g in out_groups for x in g.get('list', [])]))
    gloss, missing = {}, []
    for w in dict.fromkeys(x.lower().replace('’', "'") for x in words + more):
        hit = None
        for cand in rb.lemmas(w):
            for src in (it['gloss'], glossary, base, packs):
                if cand in src:
                    hit = src[cand]; break
            if hit:
                break
        if hit:
            gloss[w] = hit
        else:
            missing.append(w)
    if missing:
        problems.append(f"{name} no meaning: {', '.join(missing)}")
    return {'id': f"{it['test']}-{it['part']}", 'test': it['test'], 'part': it['part'], 'title': it['title'], 'from': it['from'],
            'text': paras, **({'heads': heads} if any(heads) else {}), 'length': len(words), 'groups': out_groups, 'gloss': gloss, 'questions': it['q']}


def write_index():
    keys = sorted(os.path.basename(f)[:-3] for f in glob.glob(os.path.join(OUT, '*.js')) if not f.endswith('index.js'))
    ident = lambda k: 'B_' + re.sub(r'\W', '_', k)
    body = '\n'.join(f"import {ident(k)} from './{k}.js';" for k in keys)
    open(os.path.join(OUT, 'index.js'), 'w', encoding='utf8').write(f"""/**
 * CEFR books analysis (2026-12-19): the books in Reading › CEFR books analysis, in this order.
 * Written by tools/cefr-books/build.py — do not edit by hand.
 */
{body}

export const CEFR_BOOKS = [{', '.join(ident(k) for k in keys)}];
export default CEFR_BOOKS;
""")


def build(path, base, packs):
    book = parse(path)
    problems = []
    glossary = book.pop('gloss')
    items = [build_item(it, base, packs, problems, glossary) for it in book['items']]
    ids = [i['id'] for i in items]
    if len(set(ids)) != len(ids):
        problems.append(f"{book['key']}: a test has the same part twice")
    if problems:
        print('\n'.join(problems)); raise SystemExit(1)
    book['items'] = sorted(items, key=lambda i: (i['test'], i['part']))
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, f"{book['key']}.js"), 'w', encoding='utf8').write(f"""/**
 * CEFR books analysis: {book['title']} (its readings).
 * Written by tools/cefr-books/build.py from tools/cefr-books/src/{os.path.basename(path)} — edit that, then build again.
 * Each question: answer, spot (the sentence numbers that hold the answer, counted through the whole text)
 * and why (the explanation). None of these leave the server before the student checks their answers.
 */
export default {json.dumps(book, ensure_ascii=False, indent=1)};
""")
    print(f"{book['key']}: {len(items)} readings, {sum(len(i['questions']) for i in items)} questions")


if __name__ == '__main__':
    base, packs = rb.base_dict(), rb.pack_dict()
    wanted = [a for a in sys.argv[1:] if not a.startswith('-')]
    files = sorted(glob.glob(os.path.join(SRC, '*.txt')))
    for f in files:
        if not wanted or os.path.basename(f)[:-4] in wanted:
            build(f, base, packs)
    write_index()
