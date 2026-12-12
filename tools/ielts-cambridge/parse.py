"""IELTS CAMBRIDGE words (2026-12-12): parse Jamshid's "Cambridge 14+ Vocabularies" text
(30 units, 600 words, English - O'zbek) into content/vocabPackIeltsCambridge.js.

Usage: python3 -I tools/ielts-cambridge/parse.py <source.txt> <out.js>
"""
import json, re, sys

src, out = sys.argv[1], sys.argv[2]
lines = [l.rstrip() for l in open(src, encoding='utf-8')]

def uz_latin(s):
    # o' / g' -> o‘ / g‘ ; any other apostrophe -> ’ (tutuq belgisi), as in the other books
    s = re.sub(r"([oOgG])['’`ʻ‘]", lambda m: m.group(1) + '‘', s)
    s = re.sub(r"(?<=\w)['`ʼ](?=\w)", '’', s)
    return s

def en_quote(s):
    return s.replace("'", '’')

# Contents: "01 Education & Child Development Ta'lim va bola rivojlanishi 3"
titles = {}
start = lines.index('Contents')
for l in lines[start:start + 40]:
    m = re.match(r'^(\d\d) (.+) (\d+)$', l)
    if m:
        titles[int(m.group(1))] = m.group(2)

units = []
i = 0
n = len(lines)
while i < n:
    m = re.match(r'^UNIT (\d\d)$', lines[i])
    if m and i + 1 < n and lines[i + 1] != 'Mistakes · Review':
        num = int(m.group(1))
        en_title, uz_title = lines[i + 1].strip(), lines[i + 2].strip()
        i += 3
        body = []
        while i < n and not lines[i].startswith('WRITING BANK'):
            l = lines[i]
            if l == 'CAMBRIDGE 14 + VOCABULARIES' and i + 1 < n and re.match(r'^\d+$', lines[i + 1]):
                i += 2
                continue
            if l.strip():
                body.append(l.strip())
            i += 1
        # split into entries
        entries, cur = [], None
        for l in body:
            em = re.match(r'^(\d\d) (.+?) \(([^)]+)\) = (.+)$', l)
            if em and (cur is None or int(em.group(1)) == cur['n'] + 1):
                if cur: entries.append(cur)
                cur = {'n': int(em.group(1)), 'word': em.group(2).strip(), 'pos': em.group(3).strip(),
                       'def': em.group(4).strip(), 'rest': []}
            else:
                if cur is None:
                    raise SystemExit(f'unit {num}: text before first word: {l!r}')
                cur['rest'].append(l)
        if cur: entries.append(cur)
        words = []
        for e in entries:
            rest = e['rest']
            ci = next((k for k, x in enumerate(rest) if x.startswith('›')), None)
            if ci is None:
                raise SystemExit(f'unit {num} word {e["word"]}: no collocations line: {rest}')
            uz = ' '.join(rest[:ci])
            # collocation lines: the › line plus continuation lines; the example sentence is the rest
            coll = [rest[ci][1:].strip()]
            k = ci + 1
            while k < len(rest) and (coll[-1].endswith('·') or rest[k].startswith('·') or (rest[k][:1].islower() and not rest[k].endswith('.'))):
                coll.append(rest[k]); k += 1
            example = ' '.join(rest[k:]).strip()
            colls = [c.strip() for c in ' '.join(coll).split('·') if c.strip()]
            if not uz or not example:
                raise SystemExit(f'unit {num} word {e["word"]}: missing uz/example: {rest}')
            words.append({'word': en_quote(e['word']), 'pos': e['pos'], 'uz': uz_latin(uz),
                          'def': en_quote(e['def']), 'collocations': [en_quote(c) for c in colls],
                          'example': en_quote(example)})
        units.append({'num': num, 'en': en_title, 'uz': uz_title, 'words': words})
    else:
        i += 1

pack = {
    'key': 'ielts-cambridge',
    'title': 'IELTS CAMBRIDGE words',
    'units': [{'id': str(u['num']), 'title': f"Unit {u['num']}: {en_quote(u['en'])} · {uz_latin(u['uz'])}", 'words': u['words']}
              for u in units],
}

head = '''// IELTS CAMBRIDGE words (Jamshid, 2026-12-12): his "Cambridge 14+ Vocabularies" book — 30 units,
// 600 words, English – O‘zbek. Each word has its part of speech, the Uzbek meaning, a short English
// meaning (asked as "the word from its English definition"), its common collocations and an example
// sentence. The units' Writing Bank and Mistakes pages are not carried over (the test asks about words).
// Made by tools/ielts-cambridge/parse.py — regenerate rather than hand-edit.

export const VOCAB_PACK_IELTS_CAMBRIDGE = '''
with open(out, 'w', encoding='utf-8') as f:
    f.write(head + json.dumps(pack, ensure_ascii=False, indent=1) + ';\n\nexport default VOCAB_PACK_IELTS_CAMBRIDGE;\n')

total = sum(len(u['words']) for u in units)
print('units', len(units), 'words', total)
for u in units:
    nums = [w for w in u['words']]
    if len(u['words']) != 20 or titles.get(u['num'], '').find(u['en']) != 0:
        print('CHECK unit', u['num'], len(u['words']), u['en'], '|', titles.get(u['num']))
