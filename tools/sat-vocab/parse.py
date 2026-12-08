# SAT prep vocab: reads the word tables of SAT_Vocabulary_Book_EN_UZ.pdf by column position (python3 parse.py book.pdf -> sets.json);
# content/vocabPackSAT.js was made from sets.json (word lower-cased, synonyms/antonyms split on , ; with brackets removed).
import sys, pdfplumber, re, json
F = sys.argv[1]
pdf = pdfplumber.open(F)
sets = []; cur = None
for pi in range(3, 72):
    page = pdf.pages[pi]
    txt = page.extract_text() or ''
    mp = re.search(r'Part (\d) ·', txt); ms = re.search(r'^Set (\d+)', txt, re.M)
    if not (mp and ms): continue
    p, s = int(mp.group(1)), int(ms.group(1))
    if not cur or (cur['part'], cur['set']) != (p, s):
        cur = {'part': p, 'set': s, 'words': []}; sets.append(cur)
    words = page.extract_words(keep_blank_chars=False, use_text_flow=False, x_tolerance=1.5)
    htop = min(w['top'] for w in words if w['text'] == 'Definition')
    hdr = {w['text']: w['x0'] for w in words if abs(w['top'] - htop) < 3 and w['text'] in ('#', 'Word', 'Definition', 'O‘zbekcha', 'Synonyms', 'Antonym')}
    cols = [hdr['Word'] - 4, hdr['Definition'] - 4, hdr['O‘zbekcha'] - 4, hdr['Synonyms'] - 4, hdr['Antonym'] - 4]
    body = [w for w in words if w['top'] > htop + 5 and not w['text'].startswith('SAT') and w['top'] < page.height - 40]
    lines = {}
    for w in body:
        key = round(w['top'] / 3)
        lines.setdefault(key, []).append(w)
    row = None
    for key in sorted(lines):
        ws = sorted(lines[key], key=lambda w: w['x0'])
        cells = ['', '', '', '', '', '']
        for w in ws:
            c = 0
            for i, x in enumerate(cols):
                if w['x0'] >= x: c = i + 1
            cells[c] = (cells[c] + ' ' + w['text']).strip()
        if cells[0].isdigit():
            row = {'n': int(cells[0]), 'cells': cells[1:]}; cur['words'].append(row)
        elif row:
            row['cells'] = [(a + ' ' + b).strip() for a, b in zip(row['cells'], cells[1:])]
        # page footer number lines etc. ignored
out = []
for s_ in sets:
    ws = []
    for r in s_['words']:
        word, d, uz, syn, ant = r['cells']
        ws.append({'n': r['n'], 'word': word, 'def': d, 'uz': uz, 'syn': syn, 'ant': ant})
    out.append({'part': s_['part'], 'set': s_['set'], 'words': ws})
print(len(out), sum(len(s['words']) for s in out))
print([(s['part'], s['set'], len(s['words']), s['words'][-1]['n'] if s['words'] else None) for s in out])
json.dump(out, open('sets.json', 'w'), ensure_ascii=False, indent=1)
