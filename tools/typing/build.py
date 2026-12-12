#!/usr/bin/env python3
"""Listen & Type ("Eshit va yoz") content: src/<LEVEL>-*.txt -> /tmp/push-repo/content/typing/<LEVEL>.json

Source format (written by hand), one lesson header then its sentences:
    ## 7 | Mening kunim | My day
    [S I/pn] [V get/v up/prt] [P at/p seven/num] .
[ROLE ...] is a chunk of the sentence (S subject, V verb, O object, C complement, A adverbial,
P prepositional phrase, Q question word, X other); word/pos is one word and its type. A bare , . ? !
attaches to the word before it. IPA comes from eng_to_ipa (CMU dictionary); words it does not know
get none and are listed so they can be checked.
"""
import json, re, sys, glob, os, warnings
warnings.filterwarnings('ignore')
import eng_to_ipa

ROLES = {'S', 'V', 'O', 'C', 'A', 'P', 'Q', 'X'}
POS = {'n', 'pr', 'pn', 'v', 'aux', 'm', 'adj', 'adv', 'p', 'd', 'c', 'num', 'q', 'neg', 'to', 'i', 'prt', 'ex'}
TOK = re.compile(r"\[([A-Z])\s|\]|([^\s\[\]]+)/([a-z+]+)|([,.?!;:])")
IPA_FIX = {  # word -> ipa for words the dictionary lacks (Uzbek names and places, a few others)
    'andijan': 'ændiˈʒɑn', 'aziza': 'ɑˈzizɑ', 'bobur': 'bɔˈbur', 'bukhara': 'buˈxɑrɑ', 'café': 'kæˈfeɪ',
    'dilnoza': 'dilˈnɔzɑ', 'khiva': 'ˈxivɑ', 'kamola': 'kɑˈmɔlɑ', 'karimov': 'kɑˈrimɔv', 'laylo': 'lɑjˈlɔ', 'malika': 'ˈmɑlikɑ', 'podcasts': 'ˈpɑdˌkæsts',
    'maths': 'mæθs', 'navruz': 'nɑvˈruz', 'pe': 'ˌpiˈi', 'plov': 'plɔv', 'rustam': 'rusˈtɑm', 'sardor': 'sɑrˈdɔr', 'smartphone': 'ˈsmɑrtˌfoʊn',
    'sumalak': 'sumɑˈlɑk', 'tidied': 'ˈtaɪdid', 'tv': 'ˌtiˈvi',
    'advert': 'ˈædvɝt', 'adverts': 'ˈædvɝts', 'alisher': 'ɑliˈʃɛr', 'audiobooks': 'ˈɔdioʊˌbʊks',
    'colours': 'ˈkʌlɝz', 'crisps': 'krɪsps', 'cv': 'ˌsiˈvi', 'fizzy': 'ˈfɪzi', 'footballers': 'ˈfʊtˌbɔlɝz',
    'khorezm': 'xɔˈrɛzm', 'madrasa': 'mɑˈdrɑsɑ', 'madrasas': 'mɑˈdrɑsɑz', 'margilan': 'mɑrɡiˈlɑn',
    'navoiy': 'nɑvɔˈij', 'organised': 'ˈɔrɡəˌnaɪzd', 'organises': 'ˈɔrɡəˌnaɪzɪz', 'piyola': 'pijɔˈlɑ',
    'qozon': 'qɔˈzɔn', 'registan': 'rɛɡiˈstɑn', 'samsa': 'sɑmˈsɑ', 'smartphones': 'ˈsmɑrtˌfoʊnz',
    'ulugbek': 'uluɡˈbɛk', 'unfollowed': 'ənˈfɑloʊd',
    'ageing': 'ˈeɪdʒɪŋ', 'chatbots': 'ˈtʃætˌbɑts', 'doping': 'ˈdoʊpɪŋ', 'emojis': 'ɪˈmoʊdʒiz',
    'globalisation': 'ˌɡloʊbələˈzeɪʃən', 'honours': 'ˈɑnɝz', 'memorise': 'ˈmɛməˌraɪz', 'modernise': 'ˈmɑdɝˌnaɪz',
    'offences': 'əˈfɛnsɪz', 'rumoured': 'ˈrumɝd', 'summarise': 'ˈsʌməˌraɪz',
    'alpomish': 'ælpoʊˈmiʃ', 'artefacts': 'ˈɑrtəˌfækts', 'bilinguals': 'baɪˈlɪŋgwəlz', 'caravanserais': 'ˌkærəˈvænsəˌraɪz',
    'carers': 'ˈkɛrɝz', 'civilisation': 'ˌsɪvəlɪˈzeɪʃən', 'criticise': 'ˈkrɪtɪˌsaɪz', 'criticised': 'ˈkrɪtɪˌsaɪzd',
    'cryptocurrencies': 'ˌkrɪptoʊˈkɝənsiz', 'democratised': 'dɪˈmɑkrəˌtaɪzd', 'detoxes': 'ˈditɑksɪz', 'digitising': 'ˈdɪʤɪˌtaɪzɪŋ',
    'emphasise': 'ˈɛmfəˌsaɪz', 'fergana': 'fɛrˈgɑnə', 'greenwashing': 'ˈgrinˌwɑʃɪŋ', 'headhunted': 'ˈhɛdˌhʌntɪd',
    'herat': 'hɛˈrɑt', 'introverts': 'ˈɪntrəˌvɝts', 'normalise': 'ˈnɔrməˌlaɪz', 'personalised': 'ˈpɝsənəˌlaɪzd',
    'polarisation': 'ˌpoʊlɝɪˈzeɪʃən', 'programmes': 'ˈproʊˌgræmz', 'reinterprets': 'ˌriɪnˈtɝprɪts', 'renewables': 'rɪˈnuəbəlz',
    'rishton': 'rɪʃˈtɔn', 'scepticism': 'ˈskɛptɪˌsɪzəm', 'temur': 'tɛˈmur', 'trialled': 'ˈtraɪəld',
    'urbanisation': 'ˌɝbənɪˈzeɪʃən',
}

def ipa(word):
    w = re.sub(r"[^\w'’-]", '', word).replace('’', "'").lower()
    if not w: return ''
    if w in IPA_FIX: return IPA_FIX[w]
    if w.endswith("'s") and len(w) > 2:  # Kamola's, father's: the word + /z/ (/s/ after a voiceless sound)
        base = ipa(w[:-2])
        return base + ('s' if base and base[-1] in 'ptkfθ' else 'z') if base else ''
    out = eng_to_ipa.convert(w)
    return '' if '*' in out else out

def parse_sentence(line, where):
    words, chunks, cur = [], [], None
    pos_ = 0
    for m in TOK.finditer(line):
        if line[pos_:m.start()].strip(): raise ValueError(f'{where}: cannot read "{line[pos_:m.start()].strip()}"')
        pos_ = m.end()
        if m.group(1):
            if cur: raise ValueError(f'{where}: chunk inside a chunk')
            if m.group(1) not in ROLES: raise ValueError(f'{where}: role {m.group(1)}')
            cur = {'role': m.group(1), 'from': len(words)}
        elif m.group(0) == ']':
            if not cur or cur['from'] == len(words): raise ValueError(f'{where}: empty or stray ]')
            cur['to'] = len(words) - 1; chunks.append(cur); cur = None
        elif m.group(2):
            for p in m.group(3).split('+'):
                if p not in POS: raise ValueError(f'{where}: word type {p} ({m.group(2)})')
            if not cur: raise ValueError(f'{where}: word outside a chunk ({m.group(2)})')
            words.append({'w': m.group(2), 'pos': m.group(3)})
        else:
            if not words: raise ValueError(f'{where}: punctuation first')
            words[-1]['after'] = words[-1].get('after', '') + m.group(4)
    if line[pos_:].strip(): raise ValueError(f'{where}: cannot read "{line[pos_:].strip()}"')
    if cur: raise ValueError(f'{where}: chunk not closed')
    text = ' '.join(w['w'] + w.get('after', '') for w in words)
    text = text[0].upper() + text[1:]
    for w in words: w['ipa'] = ipa(w['w'])
    return {'text': text, 'words': words, 'chunks': chunks}

def build(level, src_dir, out_dir, want_lessons=36, want_sentences=20):
    lessons, missing = [], {}
    files = sorted(glob.glob(f'{src_dir}/{level}-*.txt'), key=lambda f: int(re.search(r'-(\d+)\.txt$', f).group(1)))
    for f in files:
        cur = None
        for k, line in enumerate(open(f, encoding='utf-8'), 1):
            line = line.strip()
            if not line: continue
            if line.startswith('##'):
                n, uz, en = [x.strip() for x in line[2:].split('|')]
                cur = {'n': int(n), 'title': uz, 'en': en, 'sentences': []}; lessons.append(cur); continue
            s = parse_sentence(line, f'{os.path.basename(f)}:{k}')
            for w in s['words']:
                if not w['ipa']: missing.setdefault(w['w'].lower(), f'{os.path.basename(f)}:{k}')
            cur['sentences'].append(s)
    problems = []
    if [l['n'] for l in lessons] != list(range(1, len(lessons) + 1)): problems.append('lesson numbers are not 1..n in order')
    for l in lessons:
        if len(l['sentences']) != want_sentences: problems.append(f"lesson {l['n']}: {len(l['sentences'])} sentences")
        seen = set()
        for s in l['sentences']:
            if s['text'].lower() in seen: problems.append(f"lesson {l['n']}: repeated \"{s['text']}\"")
            seen.add(s['text'].lower())
    allt = [s['text'].lower() for l in lessons for s in l['sentences']]
    dup = {t for t in allt if allt.count(t) > 1}
    os.makedirs(out_dir, exist_ok=True)
    json.dump({'level': level, 'lessons': lessons}, open(f'{out_dir}/{level}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{level}: {len(lessons)} lessons, {sum(len(l["sentences"]) for l in lessons)} sentences')
    if len(lessons) != want_lessons: print(f'  (want {want_lessons} lessons)')
    for p in problems: print('  !', p)
    if dup: print('  repeated across lessons:', sorted(dup)[:20])
    if missing: print('  no IPA:', ', '.join(f'{w} ({where})' for w, where in sorted(missing.items())))

if __name__ == '__main__':
    for lv in sys.argv[1:] or ['A1']:
        build(lv, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src'), os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'content', 'typing'))
