/**
 * Uzbek in Cyrillic → Uzbek in Latin (Jamshid, 2026-12-03: "some students'
 * words are in the Russian alphabet"). A few book meanings had Cyrillic
 * letters mixed in (some only one look-alike "о"), and Xatolarim keeps the
 * meaning it saved when the word was missed — so meanings are converted when
 * they are shown, and stored words never need rewriting.
 *
 * Latin-only text comes back unchanged.
 */
const MAP = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
  ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '’', ы: 'i', ь: '', э: 'e',
  ю: 'yu', я: 'ya', ў: 'o‘', қ: 'q', ғ: 'g‘', ҳ: 'h'
};
const CYR = /[Ѐ-ӿ]/;

export function toLatinUz(text) {
  const s = String(text ?? '');
  if (!CYR.test(s)) return s;
  let out = '';
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    const low = ch.toLowerCase();
    let lat;
    if (low === 'е') {
      // "ye" at the start of a word or after a vowel, otherwise "e".
      const prev = s[i - 1]?.toLowerCase() || '';
      lat = !prev || /[\s\-(«"'“]/.test(prev) || /[аеёиоуэюяўaeiou]/.test(prev) ? 'ye' : 'e';
    } else if (low in MAP) lat = MAP[low];
    else { out += ch; continue; }
    out += ch !== low && lat ? lat[0].toUpperCase() + lat.slice(1) : lat;
  }
  return out;
}

export default toLatinUz;
