#!/usr/bin/env python3
"""
Reading passages (IELTS Passage 1 style, Jamshid 2026-12-13) -> content/stories/reading<LEVEL>.js

    python3 tools/reading/build.py A1 [--report]

Sources: tools/reading/src/<LEVEL>-*.txt (see the format at the top of A1-1.txt).
For every word in a passage the build finds an Uzbek meaning, so students can tap any word:
the passage's GLOSS, then its VOCAB, then tools/reading/base_uz.txt (common words), then the
site's vocabulary books (content/vocabPacks.js, read through node). Words still without a
meaning are listed; the build stops until each has one.
"""
import json, re, subprocess, sys, glob, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'tools', 'reading', 'src')
LEN = {'A1': (140, 220), 'A2': (240, 360), 'B1': (390, 560), 'B2': (520, 740)}
# Sentence completion: how many words an answer may have (IELTS: ONE WORD / NO MORE THAN TWO WORDS…).
GAP_WORDS = {'A1': 1, 'A2': 2, 'B1': 2, 'B2': 3}
QMIX = {'tfng': 'TFNG', 'mc': 'MC', 'gap': 'GAP'}

def clean_uz(s):
    s = re.sub(r'\s*\((?:va turdosh|turdosh)[^)]*\)', '', s)
    s = re.sub(r"([oOgG])['`ʻ]", r'\1‘', s)            # o' g' -> o‘ g‘
    s = re.sub(r"(?<=[A-Za-z])['`ʼ](?=[A-Za-z])", '’', s)  # ta'lim -> ta’lim
    return s.strip().strip(';').strip()

def pack_dict():
    js = ("import('" + os.path.join(ROOT, 'content', 'vocabPacks.js') + "').then(m=>{const o={};"
          "for(const p of m.VOCAB_PACKS)for(const u of p.units)for(const w of (u.words||[])){"
          "const k=String(w.word||'').toLowerCase().trim();if(k&&w.uz&&!(k in o))o[k]=w.uz}"
          "process.stdout.write(JSON.stringify(o))})")
    out = subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout
    return {k: clean_uz(v) for k, v in json.loads(out).items()}

def base_dict():
    d = {}
    for line in open(os.path.join(ROOT, 'tools', 'reading', 'base_uz.txt'), encoding='utf8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        en, uz = [x.strip() for x in line.split('=', 1)]
        for form in [f.strip() for f in en.split(',')]:
            d[form.lower()] = uz
    return d

def lemmas(w):
    """Possible dictionary forms of a word form (rough, English)."""
    out = [w]
    if w.endswith("'s") or w.endswith("’s"):
        out.append(w[:-2])
    if w.endswith("s'"):
        out.append(w[:-1])
    rules = [('ies', 'y'), ('ied', 'y'), ('ves', 'f'), ('ves', 'fe'), ('es', ''), ('s', ''), ('ed', ''), ('ed', 'e'), ('d', ''),
             ('ing', ''), ('ing', 'e'), ('er', ''), ('er', 'e'), ('est', ''), ('est', 'e'), ('ly', ''), ('ily', 'y'), ('ier', 'y'), ('iest', 'y')]
    for suf, rep in rules:
        if w.endswith(suf) and len(w) - len(suf) + len(rep) >= 3:
            stem = w[: len(w) - len(suf)] + rep
            out.append(stem)
            if rep == '' and len(stem) >= 3 and stem[-1] == stem[-2]:
                out.append(stem[:-1])          # stopped -> stop, bigger -> big
    return out

def forms_of(en):
    """'thief (thieves)' -> ['thief', 'thieves']; 'cut down' -> ['cut down']."""
    m = re.match(r'^(.*?)\s*\(([^)]*)\)\s*$', en)
    base = [m.group(1).strip()] + [x.strip() for x in m.group(2).split(',')] if m else [en.strip()]
    out = []
    for b in base:
        out.append(b)
        words = b.split(' ')
        for i in ({0, len(words) - 1} if len(words) > 1 else {0}):
          head = words[i]
          for v in (head + 's', head + 'es', head[:-1] + 'ies' if head.endswith('y') else None, head + 'ed', head + 'd',
                  head + 'ing', head[:-1] + 'ing' if head.endswith('e') else None, head[:-1] + 'ied' if head.endswith('y') else None,
                  head + head[-1] + 'ed', head + head[-1] + 'ing'):
            if v:
                out.append(' '.join(words[:i] + [v] + words[i + 1:]))
    return list(dict.fromkeys(out))

WORD = re.compile(r"[^\W\d_]+(?:['’][^\W\d_]+)?")

def parse(level):
    files = sorted(glob.glob(os.path.join(SRC, f'{level}-*.txt')))
    passages, cur, sect = [], None, None
    for f in files:
        for raw in open(f, encoding='utf8'):
            line = raw.rstrip('\n')
            if line.startswith('#') and not line.startswith('## '):
                continue
            m = re.match(r'^## (\d+) \| ([^|]+) \| (.+)$', line)
            if m:
                cur = {'n': int(m.group(1)), 'topic': m.group(2).strip(), 'title': m.group(3).strip(), 'paras': [], 'vocab': [], 'ideas': [], 'q': [], 'gloss': {}}
                passages.append(cur); sect = 'text'; buf = []
                continue
            if cur is None:
                continue
            if line.strip() in ('VOCAB:', 'IDEAS:', 'Q:', 'GLOSS:'):
                sect = line.strip()[:-1].lower(); continue
            if sect == 'text':
                if line.strip():
                    if cur['paras'] and not cur.get('_gap'):
                        cur['paras'][-1] += ' ' + line.strip()
                    else:
                        cur['paras'].append(line.strip())
                    cur['_gap'] = False
                else:
                    cur['_gap'] = True
                continue
            if not line.strip():
                continue
            if sect == 'vocab' or sect == 'gloss':
                en, uz = [x.strip() for x in line.split('=', 1)]
                (cur['vocab'].append({'en': en, 'uz': uz}) if sect == 'vocab' else cur['gloss'].update({e.strip().lower(): uz for e in en.split(',')}))
            elif sect == 'ideas':
                label, text = [x.strip() for x in line.split(':', 1)]
                cur['ideas'].append({'label': label, 'text': text})
            elif sect == 'q':
                parts = [x.strip() for x in line.split(' | ')]
                kind = parts[0]
                if kind == 'TFNG':
                    assert parts[2] in ('T', 'F', 'NG'), line
                    cur['q'].append({'type': 'tfng', 'q': parts[1], 'answer': parts[2]})
                elif kind == 'MC':
                    opts = parts[2:]
                    right = [i for i, o in enumerate(opts) if o.startswith('*')]
                    assert len(right) == 1, line
                    cur['q'].append({'type': 'mc', 'q': parts[1], 'options': [o.lstrip('*') for o in opts], 'answer': right[0]})
                elif kind == 'GAP':
                    assert '___' in parts[1], line
                    cur['q'].append({'type': 'gap', 'q': parts[1], 'answer': parts[2].replace('/', '|')})
                else:
                    raise SystemExit(f'bad question line: {line}')
    for p in passages:
        p.pop('_gap', None)
    return passages

def build(level, report=False):
    passages = parse(level)
    base, packs = base_dict(), pack_dict()
    lo, hi = LEN[level]
    problems, out, from_packs = [], [], {}
    for i, p in enumerate(passages, 1):
        if p['n'] != i: problems.append(f"{level} passage numbers: expected {i}, got {p['n']}")
        words = WORD.findall(' '.join(p['paras']))
        if not lo <= len(words) <= hi: problems.append(f"{level} {p['n']} {p['title']}: {len(words)} words (want {lo}-{hi})")
        if len(p['q']) != 10: problems.append(f"{level} {p['n']}: {len(p['q'])} questions")
        text = ' '.join(p['paras'])
        for q in p['q']:
            if q['type'] == 'gap':
                alts = q['answer'].split('|')
                if not any(re.search(r'(?<![A-Za-z0-9])' + re.escape(a) + r'(?![A-Za-z0-9])', text, re.I) for a in alts):
                    problems.append(f"{level} {p['n']}: gap answer '{q['answer']}' is not in the text")
        # vocabulary: every item must be in the text; its forms there are highlighted
        vocab, marks = [], []
        for v in p['vocab']:
            found = [f for f in forms_of(v['en']) if re.search(r'(?<![A-Za-z])' + re.escape(f) + r'(?![A-Za-z])', text, re.I)]
            if not found: problems.append(f"{level} {p['n']}: vocabulary '{v['en']}' not found in the text")
            vocab.append({'en': v['en'], 'uz': v['uz']})
            for f in found: marks.append({'f': f.lower(), 'uz': v['uz'], 'en': v['en']})
        vmap = {}
        for v in p['vocab']:
            for f in forms_of(v['en']):
                if ' ' not in f: vmap.setdefault(f.lower(), v['uz'])
        gloss, missing = {}, []
        for w in dict.fromkeys(x.lower().replace('’', "'") for x in words):
            hit = None
            for cand in lemmas(w):          # the word as it is first, in every source; then its dictionary forms
                for name, src in (('gloss', p['gloss']), ('vocab', vmap), ('base', base), ('packs', packs)):
                    if cand in src: hit = src[cand]; break
                if hit: break
            if hit:
                gloss[w] = hit
                if name == 'packs': from_packs.setdefault(w, hit)
            else: missing.append(w)
        if missing: problems.append(f"{level} {p['n']} no meaning: {', '.join(missing)}")
        for q in p['q']:
            if q['type'] == 'gap' and any(len(a.split()) > GAP_WORDS[level] for a in q['answer'].split('|')):
                problems.append(f"{level} {p['n']}: gap answer '{q['answer']}' has more than {GAP_WORDS[level]} word(s)")
        out.append({'n': p['n'], 'week': (p['n'] + 2) // 3, 'topic': p['topic'], 'title': p['title'], 'gapWords': GAP_WORDS[level], 'text': p['paras'],
                    'words': vocab, 'marks': sorted(marks, key=lambda m: -len(m['f'])), 'ideas': p['ideas'], 'gloss': gloss, 'questions': p['q'],
                    'length': len(words)})
        if report:
            mix = {k: sum(1 for q in p['q'] if q['type'] == k) for k in QMIX}
            print(f"{p['n']:>2} {p['topic']:<12} {len(words):>4}w  tfng {mix['tfng']} mc {mix['mc']} gap {mix['gap']}  vocab {len(vocab)}  {p['title']}")
    if '--packs' in sys.argv:
        print('FROM PACKS:', ' | '.join(f'{k}={v}' for k, v in sorted(from_packs.items())))
    if problems:
        print('\n'.join(problems)); raise SystemExit(1)
    head = f"""/**
 * Reading {level} (Jamshid, 2026-12-13): {len(out)} original informational passages in the style of IELTS
 * Reading Passage 1 — Education, Technology, Environment, Health, Work, Crime and other useful topics —
 * so students learn about the world and gather ideas for their essays. 3 a week over 12 weeks.
 * Each passage: text, topic vocabulary (highlighted in the text: `marks`), an idea bank for essays,
 * `gloss` (an Uzbek meaning for every word, shown when the student taps it) and 10 questions:
 * True / False / Not Given (`answer` T | F | NG), multiple choice (`answer` = option index; the site
 * shuffles them) and sentence completion (typed; `answer` alternatives split by |).
 * 8/10 (80%) passes. The answers never leave the server.
 * Made by tools/reading/build.py from tools/reading/src/{level}-*.txt — edit those, then build again.
 */
export const READING_{level} = {json.dumps(out, ensure_ascii=False, indent=1)};

export default READING_{level};
"""
    open(os.path.join(ROOT, 'content', 'stories', f'reading{level}.js'), 'w', encoding='utf8').write(head)
    print(f'{level}: {len(out)} passages written')

if __name__ == '__main__':
    build(sys.argv[1], '--report' in sys.argv)
