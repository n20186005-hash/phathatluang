const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'src', 'i18n');
const files = { en: 'en.json', zh: 'zh.json', lo: 'lo.json' };
const data = {};
for (const [k, f] of Object.entries(files)) {
  data[k] = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
}

function walk(obj, prefix, out) {
  if (Array.isArray(obj)) {
    out[prefix] = { type: 'array', len: obj.length };
    obj.forEach((v, i) => {
      if (v && typeof v === 'object' && !Array.isArray(v)) walk(v, `${prefix}[${i}]`, out);
    });
  } else if (obj && typeof obj === 'object') {
    for (const key of Object.keys(obj)) walk(obj[key], prefix ? `${prefix}.${key}` : key, out);
  } else {
    out[prefix] = { type: typeof obj };
  }
}

const keys = {};
for (const lang of Object.keys(data)) {
  keys[lang] = {};
  walk(data[lang], '', keys[lang]);
}

const allKeys = new Set();
for (const lang of Object.keys(keys)) for (const k of Object.keys(keys[lang])) allKeys.add(k);

let missing = false;
console.log('=== KEY PARITY ===');
for (const k of [...allKeys].sort()) {
  const present = Object.keys(keys).filter((l) => keys[l][k]);
  if (present.length < 3) {
    missing = true;
    console.log(`MISSING [${k}] only in: ${present.join(', ')}`);
  } else {
    const lens = new Set(Object.keys(keys).map((l) => keys[l][k].len ?? 0));
    if (lens.size > 1) {
      missing = true;
      console.log(`LEN-MISMATCH [${k}] ${Object.keys(keys).map((l) => `${l}=${keys[l][k].len}`).join(' ')}`);
    }
  }
}
if (!missing) console.log('All keys present & arrays same length across en/zh/lo OK');

function isCJK(ch) { return /[一-鿿]/.test(ch); }
function isLao(ch) { return /[຀-໿]/.test(ch); }

console.log('\n=== LANGUAGE MIXING ===');
for (const lang of Object.keys(data)) {
  const text = JSON.stringify(data[lang]);
  let cjk = 0, lao = 0;
  for (const ch of text) { if (isCJK(ch)) cjk++; if (isLao(ch)) lao++; }
  if (lang === 'lo' && cjk > 0) console.log(`lo.json contains ${cjk} CJK (Chinese) chars — possible zh leak`);
  if (lang === 'zh' && lao > 0) console.log(`zh.json contains ${lao} Lao chars — possible lo leak`);
  if (lang === 'en' && lao > 0) console.log(`en.json contains ${lao} Lao chars`);
  if (lang === 'en' && cjk > 0) console.log(`en.json contains ${cjk} CJK chars (likely proper nouns — review)`);
  if (!((lang === 'lo' && cjk > 0) || (lang === 'zh' && lao > 0) || (lang === 'en' && lao > 0))) {
    // nothing alarming for this lang
  }
}
console.log('Mixing scan done.');
