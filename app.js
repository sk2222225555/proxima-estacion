/* Próxima estación: the game. Course content is in course.js. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const range = n => [...Array(n).keys()];
const plain = s => s.normalize('NFC').toLowerCase().replace(/[^a-záéíóúüñ0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const flat = s => plain(s).replace(/[áéíóúü]/g, c => 'aeiouu'['áéíóúü'.indexOf(c)]);
const ST = Object.fromEntries(COURSE.map(c => [c.id, c]));

const ICON = {
  play: '<path d="M4 9v6h4l5 4V5L8 9ZM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/>',
  off: '<path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="m16.5 9.5 5 5m0-5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  x: '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  back: '<path d="m14.5 5.5-7 6.5 7 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-4.5 2.5-6 .5 1.5 1 2 2 2.5C10.5 7.5 10.5 4.5 12 2Z" fill="currentColor"/>'
};
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
/* The train: one colour, with open windows. MINI is the small one that moves along the progress line. */
const MINI = 'M3 0H25C32 0 35.500 6 37.700 12.500Q38.300 15 35.500 15H3Q0 15 0 12V3Q0 0 3 0ZM5 4V9H11V4ZM15 4V9H21V4ZM25 4V9H32Q30 4 26.500 4Z';
const DOORS = x => `M${x} 12v36h11v-36ZM${x + 14} 12v36h11v-36Z`, WIN = (x, w) => `M${x + 3} 13h${w - 6}q3 0 3 3v12q0 3-3 3h-${w - 6}q-3 0-3-3v-12q0-3 3-3Z`;
const CAR = `M8 0H202q8 0 8 8V48q0 8-8 8H8q-8 0-8-8V8q0-8 8-8Z${WIN(12, 36)}${DOORS(58)}${WIN(92, 26)}${DOORS(128)}${WIN(162, 36)}`;
const HEAD = `M8 0H166C190 0 200 16 208 41Q213 56 200 56H8q-8 0-8-8V8q0-8 8-8Z${WIN(12, 36)}${DOORS(58)}${WIN(92, 36)}M141 13q-3 0-3 3v12q0 3 3 3h46q4 0 2-4-7-14-21-14Z`;
const wheels = [24, 44, 162, 182].map(x => `<circle cx="${x}" cy="57" r="5.500"/>`).join('');
const track = (to = 0, from = -1.2) => `<div class="track" aria-hidden="true"><div class="ride" style="--p:${to};--f:${from}"><svg viewBox="0 0 860 62" fill="currentColor" fill-rule="evenodd">${[0, 216, 432].map(x => `<g transform="translate(${x})"><path d="${CAR}"/>${wheels}<path d="M209 40h8v6h-8Z"/></g>`).join('')}<g transform="translate(648)"><path d="${HEAD}"/>${wheels}</g></svg></div></div>`;

/* ---------- dates ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => iso(new Date());
const num = (s = today()) => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };

/* ---------- saved progress ---------- */
const KEY = 'proxima-v1';
const blank = () => ({ days: {}, best: {}, done: {}, cards: {}, talks: {}, first: {}, last: {}, ep: {}, check: null, final: null, prefs: { flight: '', set: false, pace: 3, hard: false, mute: false, u: 0 } });
const later = (a, b, k) => !a ? b : !b ? a : (b[k] || 0) > (a[k] || 0) ? b : a;
const merge = (a, b) => {
  const o = blank(), keys = (x, y) => new Set([...Object.keys(x || {}), ...Object.keys(y || {})]);
  for (const f of ['days', 'best', 'talks', 'first', 'last']) for (const k of keys(a[f], b[f])) o[f][k] = Math.max(a[f]?.[k] || 0, b[f]?.[k] || 0);
  for (const k of keys(a.done, b.done)) o.done[k] = [a.done?.[k], b.done?.[k]].filter(Boolean).sort()[0];
  for (const k of keys(a.ep, b.ep)) o.ep[k] = a.ep?.[k] ?? b.ep?.[k];
  for (const k of keys(a.cards, b.cards)) o.cards[k] = later(a.cards?.[k], b.cards?.[k], 'u');
  o.check = later(a.check, b.check, 't'); o.final = later(a.final, b.final, 't');
  o.prefs = { ...o.prefs, ...later(a.prefs, b.prefs, 'u') };
  return o;
};
let S = blank();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) S = merge(S, s); } catch { /* storage is not available */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* keep playing */ } stats(); };
const pref = p => { Object.assign(S.prefs, p, { u: Date.now() }); save(); };
const total = () => Object.values(S.days).reduce((a, b) => a + b, 0);
const gain = n => { S.days[today()] = (S.days[today()] || 0) + n; };
const streak = () => { let d = num(), n = 0; const on = new Set(Object.keys(S.days).filter(k => S.days[k] > 0).map(num)); if (!on.has(d)) d--; while (on.has(d)) { n++; d--; } return n; };

/* ---------- sound ---------- */
const synth = window.speechSynthesis; let spain = null, anyEs = null;
const TOY = /eddy|\bflo\b|grandm|grandp|abuel|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|\bfred\b|junior|kathy|ralph/i; let soon = 0, told = 0; // the robot voices of an iPhone or a Mac: they stand first in the list
const voices = () => {
  const v = (synth?.getVoices?.() || []).map(x => [x, x.name.normalize('NFD').replace(/\p{M}/gu, '')]);
  const best = re => { const a = v.filter(([x]) => re.test(x.lang)); return (a.find(([, n]) => /monica|marisol|jorge|google/i.test(n)) || a.find(([, n]) => !TOY.test(n)) || a[0])?.[0] || null; };
  spain = best(/^es[-_]ES/i); anyEs = best(/^es\b/i);
};
voices(); if (synth) synth.onvoiceschanged = voices;
const canSay = () => { if (!spain) voices(); return !!(spain || anyEs); };
const say = (text, slow) => {
  if (S.prefs.mute && !slow && slow !== 0) return;
  const list = [text].flat().map(t => t.replace(/___| \([^)]*\)/g, '').replace(/^—/, '')); // a story plays line by line: some browsers stop a voice after 15 seconds
  const v = spain || anyEs;
  if (v) { const go = () => list.forEach(t => { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = slow ? .65 : .95; synth.speak(u); }); clearTimeout(soon); if (synth.speaking || synth.pending) { synth.cancel(); soon = setTimeout(go, 70); } else go(); } // some browsers lose a voice that starts in the same moment as a cancel
};
const hush = () => { told++; clearTimeout(soon); synth?.cancel?.(); };
let ac = null;
const beep = ok => {
  if (S.prefs.mute) return;
  try {
    ac ||= new AudioContext(); if (ac.state !== 'running') ac.resume().catch(() => {}); const t = ac.currentTime;
    (ok ? [[660, 0], [880, .09]] : [[196, 0], [165, .12]]).forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.12, t + d + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d + .2); o.connect(g).connect(ac.destination); o.start(t + d); o.stop(t + d + .22); });
  } catch { /* no audio */ }
};

/* ---------- this version: an app on the Home Screen that works without internet ---------- */
const alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; // the app started from its icon
const ios = 'standalone' in navigator;
let saved = !!navigator.serviceWorker?.controller; // all the files are on this phone
let canInstall = false, offer = null; // Android and computers can show an install button
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; canInstall = true; const b = $('#install'); if (b) b.hidden = false; });
const safariV = +(/Version\/(\d+)/.exec(navigator.userAgent)?.[1] || 0), ink = t => `<span style="color:var(--ink);font-weight:600">${t}</span>`;
const menuIcon = '<svg role="img" aria-label="the three lines" viewBox="0 0 20 20" width="19" height="19" style="vertical-align:-3px;color:var(--ink)"><path d="M2 5h16M2 10h16M2 15h10" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
const findShare = safariV > 26 ? `Tap ${menuIcon} next to the web address, then tap ${ink('Share')}.` : safariV > 25 ? `Tap ${ink('···')} next to the web address, then tap ${ink('Share')}.` : `Tap the ${ink('Share')} button.`; // Apple moved Share in version 26, and again in version 27
const tip = () => ios && !alone ? `<div class="tip"><b>Put this app on your phone</b><ol style="list-style:decimal;padding-left:1.3em;margin:4px 0 8px"><li>${findShare}</li><li>Scroll down or tap ${ink('View More')}. Then tap ${ink('Add to Home Screen')}.</li><li>If you see ${ink('Open as Web App')}, keep it on. Tap ${ink('Add')}.</li><li>Open the new icon one time with internet.</li></ol>Always play from the icon, because it keeps its own progress.</div>`
  : alone && !total() ? `<p class="tip">${saved ? 'The app is on your phone. It works without internet now.' : 'Keep your internet on for some seconds. The app saves its files.'}</p>` : '';
const note = () => [
  [S.prefs.flight ? '' : 'Set your flight date. Then the app counts the days to Madrid.', ios ? 'For a daily reminder, tell Siri: "Remind me every day at 9 PM to take the last train."' : ''].filter(Boolean).join(' '),
  `${saved ? 'This app works without internet.' : 'This app is not ready for use without internet. Open it one time with internet.'} Your progress is only on this device. Copy your code before you delete the app.`,
  'This is not an official app of Metro de Madrid.'].filter(Boolean).map(t => `<p class="what">${t}</p>`).join('');

/* ---------- course logic ---------- */
// One station = one micro lesson. Its parts run one after the other; each part that is complete is saved.
const PART = { lecture: 'Lecture', why: 'Try it', words: 'Words', pick: 'Choose', fill: 'Gaps', build: 'Sentences', listen: 'Listen', sprint: 'Verb sprint', story: 'Story' };
COURSE.forEach(c => { c.why = WHY[c.id]; c.parts = Object.keys(PART).filter(k => k === 'story' || c[{ words: 'vocab', lecture: 'why' }[k] || k]); });
const quiz = c => c.parts.filter(k => k !== 'lecture'); // to play a station again
const best = (sid, k) => S.best[sid + '.' + k];
const todo = sid => ST[sid].parts.filter(k => best(sid, k) == null);
const doneN = sid => ST[sid].parts.length - todo(sid).length;
const complete = sid => !!S.done[sid] || !todo(sid).length;
const unheard = sid => complete(sid) && best(sid, 'lecture') == null; // this station was complete before the lectures were there
const know = sid => S.check?.r?.[sid]; // level check: 1 = correct, 0 = wrong
const plan = () => COURSE.filter(c => !complete(c.id)).sort((a, b) => (doneN(b.id) > 0) - (doneN(a.id) > 0) || (know(a.id) === 1) - (know(b.id) === 1) || COURSE.indexOf(a) - COURSE.indexOf(b));
const doneToday = () => COURSE.filter(c => S.done[c.id] === today());
// the story runs in order, also when a person takes the stations in a different order
const nextTale = () => range(STORY.length).find(n => !Object.values(S.ep).includes(n));

/* ---------- memory ---------- */
// A card is one word, gap, sentence or verb. A correct answer moves it one step up, but only on a day when it is due. Then it waits longer.
const GAPS = [0, 1, 3, 6, 12, 24];
const file = (id, ok) => {
  const c = S.cards[id]; if (ok && c && c.d > num()) return;
  const b = !ok ? 0 : c ? Math.min(c.b + 1, 5) : 2; S.cards[id] = { b, d: num() + GAPS[b], u: Date.now() };
};
const fresh = id => iso(new Date(S.cards[id].u)) === today(); // the person saw this card today
const due = () => Object.keys(S.cards).filter(id => S.cards[id].d <= num() && known(id)).sort((a, b) => S.cards[a].b - S.cards[b].b || S.cards[a].d - S.cards[b].d);
const waiting = () => due().filter(id => !fresh(id)); // cards from the days before: they go into the first train
const power = c => Math.max(0, Math.min(4, c.b) - Math.ceil(Math.max(0, num() - c.d) / (GAPS[c.b] || 1))); // 0 to 4: it goes down when a card waits too long
const memory = sid => { const p = Object.keys(S.cards).filter(k => k.startsWith(sid + '.')).map(k => power(S.cards[k])); return p.length ? Math.max(1, Math.round(p.reduce((a, b) => a + b, 0) / p.length)) : 1; };
const wordsIn = (sid = '') => Object.keys(S.cards).filter(k => k.startsWith(sid) && /\.v\d/.test(k) && power(S.cards[k]) > 1).length;
const bars = n => `<span class="bars" role="img" aria-label="Memory: ${n} of 4">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;

/* ---------- parts of a word: lle-gar, es-cri-bir, a-bue-lo ---------- */
const syl = w => {
  const t = w.match(/ch|ll|rr|qu(?=[eiéí])|gu(?=[eiéí])|[pbcgf][lr]|[dt]r|y(?=[aeiouáéíóú])|./gi) || [], A = /^[aeiouáéíóúü]$/i, weak = /^[iuüy]$/i, out = [];
  const V = n => A.test(t[n] || '') || (t[n] === 'y' && !A.test(t[n + 1] || '')); // y is a vowel only at the end: hoy
  let on = [], i = 0;
  while (i < t.length) {
    if (!V(i)) { on.push(t[i++]); continue; }
    let v = t[i++]; while (V(i) && (weak.test(t[i]) || weak.test(t[i - 1]))) v += t[i++];
    if (out.length && on.length > 1) out[out.length - 1] += on.slice(0, -1).join(''); // the last consonant starts the next part
    out.push((out.length ? on.slice(-1) : on).join('') + v); on = [];
  }
  if (on.length) out[out.length - 1] = (out[out.length - 1] || '') + on.join('');
  return out;
};
const tiles = a => a.split(' ').flatMap(syl);
const decoys = t => { // two parts that look correct: the other article, or a different vowel
  const also = { elestudiante: 'la', perdona: 'ne' }[t.join('')]; // la estudiante and perdone are correct too
  const out = [], put = x => { if (x && x !== also && out.length < 2 && !t.includes(x) && !out.includes(x)) out.push(x); }, art = { el: 'la', la: 'el', los: 'las', las: 'los' };
  const W = { a: 'ei', e: 'ao', i: 'eu', o: 'ue', u: 'oi', á: 'éí', é: 'áó', í: 'éú', ó: 'úé', ú: 'óí' }, soft = { e: 'i', i: 'e', é: 'í', í: 'é' };
  const noun = t.length > 1 && art[t[0]]; put(noun);
  for (const n of [0, 1]) for (const x of shuffle(noun ? t.slice(1) : t)) put(/^[qg]u[eiéí]/.test(x) ? x.replace(/[eiéí]/, v => soft[v]) : x.replace(/[aeoáéóíú]/.test(x) ? /[aeoáéóíú]/ : /[iu]/, v => W[v][n]));
  return out;
};

const mk = {
  gap(sid, k, n) { const f = ST[sid][k][n]; return { k: 'mc', kind: 'gap', id: `${sid}.${k === 'fill' ? 'f' : 'k'}${n}`, sid, q: f.q, a: f.a, o: shuffle([f.a, ...f.o]), en: f.en, w: f.w || '', say: f.q.replace('___', f.a) }; },
  word(sid, n) { const v = ST[sid].vocab; return { k: 'mc', kind: 'word', id: `${sid}.v${n}`, sid, q: v[n][1], a: v[n][0], o: shuffle([v[n][0], ...shuffle(v.filter((_, i) => i !== n)).slice(0, 3).map(x => x[0])]), w: HOOK[v[n][0]] || '', say: v[n][0] }; },
  // build the word from its parts: more difficult than a choice, and no keyboard is necessary
  spell(sid, n) { const a = ST[sid].vocab[n][0].split(',')[0].replace(/[¿?¡!]/g, ''), t = tiles(a); return t.length < 2 ? mk.word(sid, n) : { k: 'spell', id: `${sid}.v${n}`, sid, n, a, t: shuffle([...t, ...decoys(t)]) }; },
  listen(sid, n) { const l = ST[sid].listen[n]; return { k: 'mc', kind: 'listen', id: `${sid}.l${n}`, q: l.q, a: l.a, o: shuffle([l.a, ...l.o]), say: l.say }; },
  read(n) { const [q, a, o] = STORY[n].q; return { k: 'mc', kind: 'read', q, a, o: shuffle([a, ...o]) }; },
  // wrong answers: the "regular" form of an irregular verb, the present for a past tense, then the other persons
  verb(id, both) {
    const [, t, v, p] = id.split('.'), i = +p, f = conj(v, t), a = f[i], now = conj(v, 'pres');
    const far = t === 'imp' ? [v, now[0], now[1]] : [slips(v, t)[i], ...(both ? [conj(v, t === 'pret' ? 'impf' : 'pret')[i]] : []), ...(t === 'pret' || t === 'impf' ? [now[i]] : [])];
    const o = [...new Set([...(t === 'imp' ? [slips(v, t)[i]] : []), ...far, ...shuffle(t === 'imp' ? [] : f)])].filter(x => x && x !== a && flat(x) !== flat(a)).slice(0, 3);
    const spare = [...new Set([...far, ...f, ...now])].filter(x => x && x !== a && !o.includes(x)); while (o.length < 3) o.push(spare.shift());
    return { k: 'mc', kind: 'verb', id, who: PERSONS[i], v, t, a, o: shuffle([a, ...o]), say: a };
  }
};
const known = id => { // is this card in the course?
  if (id.startsWith('V.')) { const [, t, v, p] = id.split('.'); return !!(TENSES[t] && VERBS[v] && conj(v, t)[+p]); }
  const [sid, r = ''] = id.split('.'); return !!ST[sid]?.[{ v: 'vocab', f: 'fill', b: 'build' }[r[0]]]?.[+r.slice(1)];
};
// The question for a card. Each step up makes it more difficult: choose, then build, then type.
const fromId = id => {
  const b = S.cards[id]?.b || 0;
  if (id.startsWith('V.')) return { ...mk.verb(id), typed: b > 1 };
  const [sid, r] = id.split('.'), n = +r.slice(1);
  return r[0] === 'v' ? b === 2 ? mk.spell(sid, n) : { ...mk.word(sid, n), typed: b > 2 } : r[0] === 'f' ? { ...mk.gap(sid, 'fill', n), typed: b > 1 } : { k: b > 1 && canSay() ? 'type' : 'build', id, sid, n };
};
// n questions from these stations: today's mistakes first, then the same number from each station
const mix = (sids, n, kinds) => {
  const miss = shuffle(due().filter(id => fresh(id) && (id.startsWith('V.') || sids.includes(id.split('.')[0])))), held = id => S.cards[id]?.b === 1 && S.cards[id].d > num(); // a held gap waits for tomorrow
  const rows = shuffle(sids).map(s => { const of = { f: shuffle(range(8)).map(i => `${s}.f${i}`).filter(id => !held(id)), v: shuffle(range(12)).map(i => `${s}.v${i}`), b: shuffle(range(3)).map(i => `${s}.b${i}`) }; return [...kinds].map(k => of[k].shift()); });
  return [...new Set([...miss.slice(0, Math.ceil(n / 2)), ...range(kinds.length).flatMap(i => rows.map(r => r[i])), ...miss])].filter(Boolean).slice(0, n);
};
const before = sid => COURSE.filter(c => c.id !== sid && S.done[c.id]).sort((a, b) => S.done[a.id] < S.done[b.id] ? 1 : S.done[a.id] > S.done[b.id] ? -1 : COURSE.indexOf(b) - COURSE.indexOf(a))[0]?.id; // the last station that is complete
const sprintId = s => { const t = pick(s.t); return `V.${t}.${pick(s.v)}.${t === 'imp' ? 1 : pick(range(6))}`; };

/* ---------- people and pictures ---------- */
// Each person is a bust on a round sign. The head can be higher than the sign. Moods: '' (calm), yes, ask, no, sad, wow, bored
const NAME = { T: 'Profe', A: 'You', L: 'Lucía', P: 'Pablo', W: 'Waiter', C: 'Carmen', J: 'Julián', V: 'Emma' };
const LOOK = { // sign, clothes, skin, shade of the skin, hair
  T: ['#f7b9cc', '#2b3a67', '#e9b690', '#d09a72', '#a94a25'],
  A: ['#ff9d8a', '#dc241c', '#f0bf97', '#dca27a', '#7a4a2a'], L: ['#ffd24a', '#1f7a6d', '#d99a6c', '#c08053', '#35201a'], P: ['#8fd0f2', '#23406e', '#c98d62', '#ad734b', '#1f1a1c'],
  W: ['#ffc08a', '#26282d', '#efc3a0', '#d9a57f', '#4b2f22'], C: ['#d6b6ee', '#6b2f73', '#e8b793', '#d19a75', '#b9bcc4'], J: ['#a9d9b4', '#3d4f6b', '#ecc4a4', '#d6a685', '#eceef1'], V: ['#c9ced6', '#8a5a2b', '#c98d62', '#ad734b', '#4a2b20']
};
const HAIR = { // [behind the head, in front of the head]
  T: ['M29 64a13 13 0 0 1 0-23 14 14 0 0 1 13-19 17 17 0 0 1 36 0 14 14 0 0 1 13 19 13 13 0 0 1 0 23q-5 9-13 6H42q-8 3-13-6Z', 'M36 53a9 9 0 0 1 6-17 11 11 0 0 1 18-7 11 11 0 0 1 18 7 9 9 0 0 1 6 17c-4-3-7-7-8-12-5 3-10 3-14 0-6 4-12 4-17 0-1 6-4 10-9 12Z'],
  A: ['M30 66c-5-34 8-48 30-48s35 14 30 48c-3 6-57 6-60 0Z', 'M34 58c-4-26 9-37 27-37 17 0 29 11 25 37-2-9-6-14-11-17-9 4-20 3-27-2-6 3-11 9-14 19Z'],
  L: ['M27 88c-9-10-3-20-3-31C22 30 38 17 60 17s38 13 36 40c0 11 6 21-3 31-9 5-57 5-66 0Z', 'M35 55c-1-21 9-31 25-31s26 10 25 31c-7-3-13-8-16-15-6 8-20 14-34 15Z'],
  P: ['', 'M36 52c-5-20 6-32 24-32s29 12 24 32c-1-6-3-11-7-14-9 3-25 3-34 0-4 3-6 8-7 14Z'],
  W: ['', 'M36 50c-3-19 7-29 24-29 18 0 27 10 24 29-2-6-4-9-7-12-13 1-24-1-32-6-4 5-7 11-9 18Z'],
  C: ['M60 6a13 13 0 1 1 0 26 13 13 0 0 1 0-26ZM33 58c-4-26 8-38 27-38s31 12 27 38Z', 'M35 56c-1-21 8-32 25-32s26 11 25 32c-4-10-12-17-25-17S39 46 35 56Z'],
  J: ['M31 46h58v17q0 7-7 7H38q-7 0-7-7Z', ''], V: ['M33 74c-6-34 4-54 27-54s33 20 27 54Z', 'M35 55c-1-21 9-31 25-31s26 10 25 31c-14 0-27-5-34-15-3 7-9 13-16 15Z']
};
const MOUTH = { '': 'M52 69q8 6 16 0', yes: 'M50 67q10 13 20 0Z', ask: 'M55 71q5-4 10 0', no: 'M52 72q8-7 16 0', sad: 'M52 73q8-8 16 0', wow: 'M60 66a4.500 5.500 0 1 1 0 11 4.500 5.500 0 0 1 0-11Z', bored: 'M53 71h14' };
const BROW = { '': 'M46 48q5-3 10 0M64 48q5-3 10 0', yes: 'M46 46q5-4 10 0M64 46q5-4 10 0', ask: 'M46 48q5-3 10 0M64 43q5-4 10-1', no: 'M46 45l10 4M74 45l-10 4', sad: 'M46 49l10-4M74 49l-10-4', wow: 'M46 43q5-4 10 0M64 43q5-4 10 0', bored: 'M46 47h10M64 47h10' };
let cuts = 0;
const face = (id, mood = '') => {
  const [sign, wear, skin, shade, hair] = LOOK[id], [back, front] = HAIR[id], n = 'cut' + cuts++, line = (d, w = 2.4, c = '#1d1b20') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, full = mood === 'yes' || mood === 'wow';
  const more = {
    T: '<path d="M42 86l18 18 18-18 5 5-13 30H50L37 91Z" fill="#fff"/><path d="M38 87l12 34h-9L28 93ZM82 87l-12 34h9l13-28Z" fill="#1e2a4f"/>',
    A: '<path d="M46 84q14 13 28 0l5 5q-19 17-38 0Z" fill="#b51a13"/>' + line('M54 95v9M66 95v7', 2, '#fff'), L: '', V: '',
    P: `<path d="M37 58c0 17 8 27 23 27s23-10 23-27c-2 6-5 8-9 6-8-3-20-3-28 0-4 2-7 0-9-6Z" fill="${hair}"/>`,
    W: '<path d="M44 84l16 14 16-14 6 4-8 32H46l-8-32Z" fill="#fff"/><path d="M60 92l-10-6v12ZM60 92l10-6v12Z" fill="#dc241c"/>',
    C: '<path d="M24 98q36 30 72 0l6 22H18Z" fill="#8d4a97"/><circle cx="36" cy="66" r="3.600" fill="none" stroke="#e2a93b" stroke-width="2"/><circle cx="84" cy="66" r="3.600" fill="none" stroke="#e2a93b" stroke-width="2"/><path d="M78 21a5 5 0 1 1 6 5 5 5 0 1 1-6 5 5 5 0 1 1-6-6 5 5 0 1 1 6-4Z" fill="#dc241c"/>',
    J: '<path d="M46 84l14 14 14-14 5 4-9 32H50l-9-32Z" fill="#f4f1ea"/>'
  }[id], hat = id === 'J' ? '<path d="M22 42q38-10 76 0 3 5-3 6-35-6-70 0-6-1-3-6Z" fill="#4a3b33"/><path d="M38 40c0-20 6-27 13-27 5 0 6 3 9 3s4-3 9-3c7 0 13 7 13 27q-22-5-44 0Z" fill="#5d4b41"/><path d="M38 40c0-3 0-5 .4-7q21.600-5 43.200 0 .4 3 .4 7-22-5-44 0Z" fill="#dc241c"/>' : '';
  const lip = id === 'J' || id === 'W' ? `<path d="M47 68q6-7 13-3 7-4 13 3-7 4-13 1-6 3-13-1Z" fill="${id === 'J' ? '#fff' : hair}"/>` : '';
  return `<svg class="face" viewBox="0 0 120 120" aria-hidden="true"><clipPath id="${n}"><path d="M0-10H120V60a60 60 0 0 1-120 0Z"/></clipPath><circle cx="60" cy="60" r="60" fill="${sign}" class="sign"/><g clip-path="url(#${n})"><g class="bob">${back ? `<path d="${back}" fill="${hair}"/>` : ''}<path d="M10 124c0-28 20-39 50-39s50 11 50 39Z" fill="${wear}"/><path d="M50 72h20v14q-10 9-20 0Z" fill="${shade}"/>${id === 'P' ? '' : more}<ellipse cx="36" cy="57" rx="4.500" ry="6" fill="${shade}"/><ellipse cx="84" cy="57" rx="4.500" ry="6" fill="${shade}"/><rect x="36.500" y="26" width="47" height="56" rx="23.500" fill="${skin}"/><g class="eyes" fill="#1d1b20"><circle cx="51" cy="56" r="2.700"/><circle cx="69" cy="56" r="2.700"/></g>${mood === 'bored' ? `<path d="M46 50h10v6H46ZM64 50h10v6H64Z" fill="${shade}"/>` : ''}${id === 'P' ? more : ''}${front ? `<path d="${front}" fill="${hair}"/>` : ''}${hat}${line(BROW[mood], 2.2, id === 'C' || id === 'J' ? '#8f939c' : hair)}${id === 'J' || id === 'T' ? line('M51 49.500a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13ZM69 49.500a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13ZM57.500 56h5', 1.8, id === 'T' ? '#2a2326' : '#5d4b41') : ''}<g class="mouth">${full ? `<path d="${MOUTH[mood]}" fill="${mood === 'yes' ? '#fff' : '#7c2d26'}"${mood === 'yes' ? ' stroke="#7c2d26" stroke-width="1.600" stroke-linejoin="round"' : ''}/>` : line(MOUTH[mood], 2.6, id === 'P' ? '#e59a86' : '#7c2d26')}</g>${lip}<ellipse class="lips" cx="60" cy="71" rx="6" ry="4.500" fill="#7c2d26"/></g></g></svg>`;
};

// Things: flat pictures on the same round sign
const THING = {
  book: ['#ffd0c8', '<path d="M30 34h54a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H36a8 8 0 0 1-8-8V36a2 2 0 0 1 2-2Z" fill="#2b4c7e"/><path d="M36 78h54v14H36a7 7 0 0 1 0-14Z" fill="#fff"/><path d="M28 84a8 8 0 0 1 8-8h54v4H37a5 5 0 0 0 0 9h53v3H36a8 8 0 0 1-8-8Z" fill="#1c3356"/><path d="M46 46h30v5H46ZM46 56h20v5H46Z" fill="#9cc1ea"/>'],
  table: ['#cfe9d4', '<path d="M34 58h9l-5 38h-7ZM77 58h9l3 38h-7Z" fill="#7a4a24"/><path d="M22 48h76v12H22Z" fill="#a9693a"/><path d="M22 48h76v4H22Z" fill="#c98a55"/><path d="M52 48c-2-6-1-12 8-12s10 6 8 12Z" fill="#fff"/>'],
  key: ['#d9dee7', '<path d="M41 36a19 19 0 1 1 0 38 19 19 0 0 1 0-38Zm0 11a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z" fill="#d79a2b" fill-rule="evenodd"/><path d="M58 50h42v10h-6v11h-9V60h-5v7h-8v-7H58Z" fill="#d79a2b"/><path d="M58 56h42v4H58Z" fill="#b47c1b"/>'],
  coffee: ['#ecd6c2', '<path d="M76 53h8a11 11 0 0 1 0 22h-9" fill="none" stroke="#fff" stroke-width="6"/><path d="M30 48h50v18c0 13-9 22-22 22h-6c-13 0-22-9-22-22Z" fill="#fff"/><ellipse cx="55" cy="49" rx="25" ry="6" fill="#74462a"/><path d="M26 91h58v6H26Z" fill="#fff"/><path d="M46 37q-5-6 0-12M60 37q-5-6 0-12" stroke="#b58c6c" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  churros: ['#ffdfae', '<g stroke="#b86f28" stroke-width="13" stroke-linecap="round"><path d="M36 90 62 30M58 94l20-60M80 92l14-46"/></g><g stroke="#e09a48" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 9"><path d="M36 90 62 30M58 94l20-60M80 92l14-46"/></g>'],
  bill: ['#c7e2f4', '<path d="M38 24h44v72l-7.300-6-7.300 6-7.400-6-7.300 6-7.300-6-7.400 6Z" fill="#fff"/><path d="M46 38h28v5H46ZM46 50h18v5H46Z" fill="#aab6c2"/><path d="M46 66h28v9H46Z" fill="#dc241c"/>'],
  chair: ['#f9dd94', '<path d="M40 22h8v74h-8ZM74 62h8v34h-8Z" fill="#9b1c16"/><path d="M40 24h32v26H40Z" fill="#dc241c"/><path d="M38 56h46v10H38Z" fill="#dc241c"/><path d="M48 32h16v4H48ZM48 40h16v4H48Z" fill="#ff8a7f"/>'],
  music: ['#dfcdf2', '<path d="M46 34l42-10v50a11 9 0 1 1-8-9V42l-26 6v36a11 9 0 1 1-8-9Z" fill="#5c2f7d"/>'],
  bread: ['#f3e0c4', '<path d="M22 72c0-16 18-30 40-30s38 10 38 24-10 18-22 20-56 6-56-14Z" fill="#c98443"/><path d="M40 52l8 14M56 46l8 15M73 45l7 14" stroke="#f3cf9c" stroke-width="5" stroke-linecap="round"/>']
};
const thing = id => `<svg class="face" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="${THING[id][0]}"/>${THING[id][1]}</svg>`;

// where the voice is strong: a word with an accent mark, or the rule (the last part but one after a vowel, n or s; if not, the last part)
const beatOf = w => { const p = syl(w), a = p.findIndex(x => /[áéíóú]/.test(x)); return [p, a >= 0 ? a : p.length < 2 ? 0 : p.length - (/[aeiouns]$/.test(w) ? 2 : 1)]; };
const group = ids => `<span class="group">${ids.map(([id, mood]) => face(id, mood)).join('')}</span>`;
const arrow = '<svg class="arrow" viewBox="0 0 84 40" aria-hidden="true"><path d="M4 20h70M58 5l17 15-17 15"/></svg>', turn = '<svg class="arrow turn" viewBox="0 0 84 64" aria-hidden="true"><path d="M8 10h42a21 21 0 0 1 0 42H12M27 38 11 52l16 11"/></svg>';
// The pictures of a lesson. Each one gives [html, variables, state]. When only the variables change, the picture moves.
const PIC = {
  clock: (h, m) => [`<svg class="dial" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="75" class="rim"/><path class="s15" d="M80 80V14a66 66 0 0 1 66 66Z"/><path class="s30" d="M80 80V14a66 66 0 0 1 0 132Z"/><path class="s45" d="M80 80V14a66 66 0 0 0-66 66Z"/>${range(12).map(i => `<path d="M80 ${i % 3 ? 15 : 13}v${i % 3 ? 6 : 12}" transform="rotate(${i * 30} 80 80)" class="tick"/>`).join('')}<path d="M80 86V44" class="hh"/><path d="M80 92V24" class="mm"/><circle cx="80" cy="80" r="5"/></svg>`, { '--h': (h % 12 + m / 60) * 30 + 'deg', '--m': m * 6 + 'deg' }, m],
  sky: i => [`<svg class="sky" viewBox="0 0 340 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="340" height="130" class="air"/><g class="stars" fill="#fff"><circle cx="40" cy="30" r="2"/><circle cx="92" cy="52" r="1.500"/><circle cx="150" cy="24" r="2"/><circle cx="300" cy="58" r="1.500"/><circle cx="226" cy="18" r="1.500"/></g><g class="orb"><circle r="19" class="sun"/><circle cx="7" cy="-5" r="16" class="bite"/></g><path class="town" d="M0 130V92h28V78h22v14h24V70l13-12 13 12v22h22V84h30v10h16V64h6V52l12-13 12 13v12h6v30h22V80h26v14h20V72l12-10 12 10v22h20V86h28v44Z"/><g class="lit"><path d="M34 86h5v6h-5ZM84 78h6v7h-6ZM128 92h5v6h-5ZM186 70h6v8h-6ZM240 88h5v6h-5ZM276 80h6v7h-6ZM318 94h5v6h-5Z"/></g></svg>`, {}, i],
  things: (id, n = 1) => [`<span class="group">${thing(id).repeat(n)}</span>`],
  row: (...ids) => [`<span class="group">${ids.map(thing).join('')}</span>`],
  people: (...crew) => [group(crew)],
  beat: w => { const [p, k] = beatOf(w); return [`<div class="beat" lang="es">${p.map((x, i) => `<span${i === k ? ' class="hit"' : ''}>${x}</span>`).join('')}</div>`]; },
  flow: (id, crew) => [`<div class="flow">${thing(id)}${arrow}${group(crew)}</div>`],     // the thing does it to the person
  act: (id, crew) => [`<div class="flow">${group(crew)}${id ? arrow + thing(id) : turn}</div>`], // the person does it to a thing, or to the same person
  card: (id, text, mood) => [`<div class="idc"><span>${face(id, mood)}</span><div><b>${NAME[id]}</b><p>${esc(text)}</p><i></i><i></i></div></div>`],
  photo: (id, text, mood) => [`<div class="shot"><span>${face(id, mood)}</span><p>${esc(text)}</p></div>`],
  box: (shut, text) => [`<svg class="crate" viewBox="0 0 220 120" aria-hidden="true"><g class="dish"><ellipse cx="110" cy="30" rx="34" ry="11" fill="#2a2c31"/><ellipse cx="110" cy="27" rx="28" ry="8" fill="#f2b632"/><circle cx="100" cy="26" r="3" fill="#dc241c"/><circle cx="116" cy="29" r="3" fill="#2f8f4e"/><circle cx="123" cy="25" r="3" fill="#dc241c"/></g><path d="M50 56h120v58H50Z" fill="#c98f55"/><path d="M50 56h120v10H50Z" fill="#a8733d"/><g class="flap l"><path d="M50 56h60v9H50Z" fill="#dba56b"/></g><g class="flap r"><path d="M110 56h60v9h-60Z" fill="#dba56b"/></g></svg><b class="tagged" lang="es">${esc(text)}</b>`, {}, shut ? 'shut' : 'open'],
  rail: (on, stops) => [`<div class="rl${on ? ' on' : ''}"><b lang="es">${esc(on || '')}</b><i></i>${stops.map(([x, t]) => `<span style="left:${x}%"><u></u><b lang="es">${esc(t)}</b></span>`).join('')}</div>`],
  big: n => [`<p class="digits">${n}</p>`]
};

/* ---------- pages ---------- */
const RANKS = [[0, 'Turista'], [500, 'Estudiante'], [3000, 'Residente'], [7000, 'Gato']]; // gato: nickname for a person from Madrid
const rank = (n = total()) => RANKS.filter(r => n >= r[0]).pop()[1];
const sound = b => { b.innerHTML = ic(S.prefs.mute ? 'off' : 'play'); b.title = S.prefs.mute ? 'Turn sound on' : 'Turn sound off'; b.setAttribute('aria-label', b.title); };
const toggle = () => { pref({ mute: !S.prefs.mute }); if (S.prefs.mute) hush(); $$('.snd, #mute').forEach(sound); klass?.sound(); };
const stats = () => {
  const n = total(), nx = RANKS.find(r => r[0] > n);
  $('#points').textContent = `${n} point${n === 1 ? '' : 's'}`; $('#streak').innerHTML = ic('flame') + streak();
  $('#rank').textContent = rank(); $('#rank').title = nx ? `Next rank: ${nx[1]}, at ${nx[0]} points` : 'This is the top rank';
  sound($('#mute'));
};
$('#mute').onclick = toggle; $('#track').innerHTML = track();
const page = html => { $('#home').hidden = true; const p = $('#page'); p.hidden = false; p.innerHTML = html; return p; };
let at = null; // the page that is on the screen: the change is immediate, and the later hashchange event does nothing
const go = h => { if (location.hash.slice(1) !== h) location.hash = h; route(); };
const route = keep => {
  if (run) endRun(); 
  const h = at = location.hash.slice(1), f = { story: tales, move }[h];
  if (ST[h]) station(h); else if (f) f(); else home();
  if (keep !== true) scrollTo(0, 0);
};
addEventListener('hashchange', () => { if (location.hash.slice(1) !== at) route(); });

const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const stop = (attr, name, what, part, cls) => `<li class="${cls}"><button class="stop" ${attr}><span class="dot"></span><span class="txt"><b class="name">${name}</b>${what ? `<span class="what">${what}</span>` : ''}</span><span class="part">${part}</span></button></li>`;
// The day is a small line: first train (cards from the days before), the stations, last train (questions about today)
const TRAIN = { get first() { return plan().length ? 15 : 25; }, last: 10 }; // more review when all the stations are complete
const now = () => {
  const t = today(), c = plan()[0], n = doneToday().length, w = waiting().length, answered = Math.max(0, ...Object.values(S.cards).map(x => x.u || 0));
  const late = new Date().getHours() > 20 && Date.now() - answered > 27e5; // back in the evening after a pause of 45 minutes: the last train comes first
  const st = { s: c?.name, p: c?.topic, b: !c || !doneN(c.id) ? 'Start' : todo(c.id)[0] === 'lecture' ? 'Go to the lecture' : 'Continue', f: () => play(c.id), n: `Next: ${c?.topic}`, go: () => go(c.id) };
  const heard = Object.keys(S.best).some(k => k.endsWith('.lecture')); // the first lecture comes before the review, also with progress from a version without lectures
  if (w && !S.first[t] && (heard || !c)) return { sup: 'Próxima salida', s: 'Primer tren', p: `First train: ${many(Math.min(TRAIN.first, w), 'question')} from the days before`, b: 'Start', f: first, n: 'Take the first train' };
  if (c && n < S.prefs.pace && !(late && n && !S.last[t])) return st;
  if (!c && !(S.final?.p >= 80)) return { s: 'Madrid', p: S.final ? `Final test. Your best score is ${S.final.p}%, and you need 80%` : 'Final test: 40 new questions', b: 'Start the final test', f: () => test('final'), n: 'Go to the final test' };
  if (!S.last[t] && (n || !c)) return { sup: 'Próxima salida', s: 'Último tren', p: `Last train: ${TRAIN.last} questions${n ? ' about today' : ''}`, b: 'Start', f: last, n: 'Take the last train' };
  if (c) return { ...st, p: `You completed today. More? ${c.topic}`, b: 'One more station', n: 'Done for today', go: () => go('') };
  return { s: 'Madrid', p: `You passed the final test with ${S.final.p}%`, b: due().length ? `Review ${many(Math.min(15, due().length), 'card')}` : 'Take the final test again', f: due().length ? review : () => test('final'), n: 'Done for today', go: () => go('') };
};
const day = () => {
  const t = today(), d = doneToday().length, n = Math.max(d, Math.min(S.prefs.pace, d + plan().length)), a = [...(S.first[t] || waiting().length ? [S.first[t]] : []), ...range(n).map(i => i < d), S.last[t]];
  return `<span class="day" role="img" aria-label="Today: ${a.filter(Boolean).length} of ${a.length} stops">${a.map(x => `<i class="${x ? 'on' : ''}"></i>`).join('')}</span>`;
};
let open = null; // the group of stations that is open in the list
const home = () => {
  $('#page').hidden = true; $('#home').hidden = false; stats();
  const P = S.prefs, left = plan(), c = left[0], t = now(), cards = due().length, n = P.flight ? num(P.flight) - num() : null, end = new Date(), w = wordsIn(), ep = Object.keys(S.ep).length;
  $('#home h1 small').textContent = t.sup || 'Próxima estación'; $('#board').textContent = t.s; $('#lead').textContent = t.p; $('#go').textContent = t.b; $('#go').onclick = t.f;
  $('.ride', $('#track')).style.setProperty('--p', c ? t.s === c.name ? doneN(c.id) / c.parts.length : 0 : 1);
  $('#when').innerHTML = `<span class="when"><span>Today</span>${day()}</span>${[n == null ? '' : `${n > 1 ? n + ' days to Madrid' : n === 1 ? 'Tomorrow you fly to Madrid' : n === 0 ? 'Today you fly to Madrid' : 'You are in Madrid'}.`, w ? `${many(w, 'word')} in your memory.` : ''].filter(Boolean).join(' ')}`;
  end.setDate(end.getDate() + Math.max(0, Math.ceil((left.length - Math.max(0, P.pace - doneToday().length)) / P.pace)));
  if (open == null) open = c ? c.u : -1;
  const mark = c => unheard(c.id) ? '<b>New lecture</b>' : complete(c.id) ? bars(memory(c.id)) : doneN(c.id) ? `${doneN(c.id)} of ${c.parts.length}` : know(c.id) === 0 ? '<b>Weak point</b>' : know(c.id) === 1 ? 'You know this' : '';
  const switchy = (id, name, on) => `<button class="item toggle" id="${id}" role="switch" aria-checked="${on}"><b>${name}</b><i></i></button>`, item = (id, name, part, more = '') => `<button class="item" id="${id}" ${more}><b>${name}</b><span class="part">${part}</span></button>`;
  $('#homebody').innerHTML = tip() + UNITS.map((u, i) => {
    const cs = COURSE.filter(x => x.u === i), d = cs.filter(x => complete(x.id)).length;
    return `<details class="unit" data-u="${i}" ${i === open ? 'open' : ''}><summary><h2>${u}</h2><span class="part">${d} of ${cs.length}</span></summary><ol class="line">${cs.map(x => stop(`data-s="${x.id}"`, x.topic, x.name, mark(x), complete(x.id) ? 'done' : x === c ? 'here' : '')).join('')}</ol></details>`;
  }).join('') + `<details class="unit" id="more"><summary><h2>Practice</h2></summary><div class="items">${item('rev', 'Review', cards ? `${many(cards, 'card')} now` : 'Nothing now', cards ? '' : 'disabled')}${item('tale', `The story: <span lang="es">${TALE}</span>`, `${ep} of ${STORY.length}`)}${item('check', 'Level check', S.check ? S.check.p + '%' : '20 questions')}${item('final', 'Final test', S.final ? S.final.p + '%' : '40 questions')}</div></details>
  <details class="unit" id="setup"><summary><h2>Your plan</h2></summary><div class="items"><div class="item"><b id="pl">Stations a day</b><span class="seg" role="group" aria-labelledby="pl">${[1, 2, 3, 5].map(x => `<button data-p="${x}" aria-pressed="${x === P.pace}">${x}</button>`).join('')}</span></div>
    <div class="item"><label for="flight"><b>Flight date</b></label><input type="date" id="flight" value="${esc(P.flight)}"></div>${switchy('hard', 'Type the answers', P.hard)}${item('move', 'Save or move your progress', '')}<button class="item" id="install" ${canInstall ? '' : 'hidden'}><b>Install as an app</b></button></div>
    <p class="what">${P.set || !P.flight ? '' : 'The flight date is an estimate. Set your real date. '}${left.length ? `With ${many(P.pace, 'station')} a day, you complete the line on ${end.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}. ` : ''}Your college can use a different placement test.</p>${note()}</details>`;
  const box = $('#homebody'), on = (id, f) => { const b = $('#' + id); if (b) b.onclick = f; };
  $$('.unit', box).forEach(d => { if (d.id && d.id === open) d.open = true; $('summary', d).onclick = () => { if (!d.open) { $$('.unit', box).forEach(x => { if (x !== d) x.open = false; }); open = d.id || +d.dataset.u; } else open = -1; }; });
  $$('[data-s]', box).forEach(b => b.onclick = () => go(b.dataset.s));
  $$('[data-p]', box).forEach(b => b.onclick = () => { pref({ pace: +b.dataset.p }); home(); });
  on('rev', review); on('tale', () => go('story')); on('check', () => test('check')); on('final', () => test('final')); on('move', () => go('move'));
  on('hard', e => { pref({ hard: !S.prefs.hard }); e.currentTarget.setAttribute('aria-checked', S.prefs.hard); });
  $('#flight').onchange = e => { if (e.target.value) { pref({ flight: e.target.value, set: true }); home(); } };
  on('install', () => { offer?.prompt(); canInstall = false; $('#install').hidden = true; });
};
// the rules of a station, to look at again: a line with stops, verb tables, a table, examples
const rule = n => {
  const tag = (x, k) => x ? `<p class="${k}"><b lang="es">${x[0]}</b><small>${x[1]}</small></p>` : '';
  return `<h3><b>${n.h}</b></h3><p>${n.p}</p>${n.pic ? `<div class="time ${n.pic[0] ? 'goes' : ''} ${n.pic[1] ? 'halt' : ''}">${tag(n.pic[0], 'on')}<i></i>${tag(n.pic[1], 'at')}</div>` : ''}${
    n.v ? `<div class="verbs">${n.v.map(([t, v]) => { const f = conj(v, t); return `<div><h3>${v}, ${VERBS[v]}</h3><div lang="es">${[0, 3, 1, 4, 2, 5].map(i => `<small>${PERSONS[i]}</small><span>${f[i]}</span>`).join('')}</div></div>`; }).join('')}</div>` : ''}${
    n.t ? `<table>${n.t.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>` : ''}${
    n.ex ? `<div class="exs">${n.ex.map(([e, x]) => `<button data-say="${esc(e)}"><span lang="es">${esc(e)}</span><small>${esc(x)}</small></button>`).join('')}</div>` : ''}`;
};
const station = id => {
  const c = ST[id], left = todo(id), done = complete(id), mine = due().filter(x => x.startsWith(id + '.')); stats(); open = c.u;
  const p = page(`<div class="two"><section class="sign"><button class="back" id="back">${ic('back')}All stations</button><h1 lang="es">${c.name}</h1><p class="lead">${c.topic}</p><button class="next" id="nx">${!left.length ? mine.length ? `Review ${many(Math.min(15, mine.length), 'card')}` : 'Play again' : left.length === c.parts.length ? 'Start' : left[0] === 'lecture' ? 'Go to the lecture' : 'Continue'}</button><p class="what">${done ? `${bars(memory(id))} ${wordsIn(id + '.')} of ${c.vocab.length} words in your memory` : `About ${c.sprint || c.pick ? 15 : 13} minutes. You can stop after each part.`}</p></section>
  <section class="map"><ol class="line">${c.parts.map(k => { const b = best(id, k); return stop(`data-a="${k}"`, PART[k], '', b == null ? '' : /lecture|why|story/.test(k) ? 'Done' : b + '%', b != null ? 'done' : k === left[0] ? 'here' : ''); }).join('')}</ol>
  <details class="unit"><summary><h2>The rules</h2></summary><div class="note rules">${c.notes.map(rule).join('')}</div></details>
  <details class="unit"><summary><h2>All ${c.vocab.length} words</h2></summary><div class="exs flat">${c.vocab.map(([e, n]) => `<button data-say="${esc(e)}"><span lang="es">${esc(e)}</span><small>${esc(n)}</small>${HOOK[e] ? `<em>${esc(HOOK[e])}</em>` : ''}</button>`).join('')}</div></details>
  ${c.fact ? `<p class="what fact">${c.fact}</p>` : ''}</section></div>`);
  $('#back', p).onclick = () => go(''); $('#nx', p).onclick = () => !left.length && mine.length ? cards(shuffle(mine.slice(0, 15))) : play(id);
  $$('[data-a]', p).forEach(b => b.onclick = () => play(id, [b.dataset.a]));
  $$('[data-say]', p).forEach(b => b.onclick = () => say(b.dataset.say, 0));
};

/* ---------- the story ---------- */
const lines = n => STORY[n].l.map(([who, es, en]) => `<button data-say="${esc(es)}">${who ? `<b>${who}</b>` : ''}<span lang="es">${esc(es)}</span><small hidden>${esc(en)}</small></button>`).join('');
const openLines = box => $$('[data-say]', box).forEach(b => b.onclick = () => { b.lastElementChild.hidden = false; say(b.dataset.say, 0); });
const whole = n => STORY[n].l.map(x => x[1]);
const tales = () => {
  stats(); const have = Object.values(S.ep).sort((a, b) => a - b), n = nextTale(), c = plan()[0], owed = n != null && COURSE.find(x => S.done[x.id] && S.ep[x.id] == null); // a station that was complete before the story was there
  const p = page(`<div class="two"><section class="sign"><button class="back" id="back">${ic('back')}All stations</button><h1 lang="es">${TALE}</h1><p class="lead">${have.length} of ${STORY.length} episodes</p>${owed ? `<button class="next" id="nx">Read episode ${n + 1}</button>` : ''}<p class="what">${n == null ? 'You know the full story.' : `Each station has one episode. The next one is <span lang="es">${STORY[n].t}</span>${c ? `, at <span lang="es">${c.name}</span>` : ''}.`}</p></section>
  <section class="map">${have.map(i => `<details class="unit"><summary><h2 lang="es">${i + 1}. ${STORY[i].t}</h2></summary>${STORY[i].set ? `<p>${STORY[i].set}</p>` : ''}<div class="exs tale">${lines(i)}</div>${canSay() ? `<button class="more" data-n="${i}">${ic('play')}Play</button>` : ''}</details>`).join('')}</section></div>`);
  $('#back', p).onclick = () => go(''); if (owed) $('#nx', p).onclick = () => play(owed.id, ['story']); openLines(p); $$('[data-n]', p).forEach(b => b.onclick = () => say(whole(+b.dataset.n), 0));
};

/* ---------- save or move the progress: the same code works in each version of this app ---------- */
const tidy = o => { // keep only data that has the correct form
  const N = Number.isFinite, D = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x), map = (x, ok) => Object.fromEntries(Object.entries(x && typeof x === 'object' ? x : {}).filter(([k, v]) => /^[\w.\-áéíóúüñ]{1,60}$/.test(k) && ok(v)));
  const card = c => c && N(c.b) && N(c.d) && N(c.u), res = r => r && N(r.t) && N(r.p) ? { t: r.t, p: r.p, r: map(r.r, N) } : null, P = o.prefs || {};
  return { days: map(o.days, N), best: map(o.best, N), done: map(o.done, D), cards: map(o.cards, card), talks: map(o.talks, N), first: map(o.first, N), last: map(o.last, N), ep: map(o.ep, v => Number.isInteger(v) && STORY[v]), check: res(o.check), final: res(o.final),
    prefs: { ...(D(P.flight) ? { flight: P.flight, set: !!P.set } : {}), pace: [1, 2, 3, 5].includes(P.pace) ? P.pace : 3, hard: !!P.hard, mute: !!P.mute, u: N(P.u) ? P.u : 0 } };
};
const move = () => {
  stats();
  const p = page(`<div class="two"><section class="sign"><button class="back" id="back">${ic('back')}All stations</button><h1>Your progress</h1><p class="lead">This code holds all of your progress. Keep it in a note, or put it in this app on a different device.</p><button class="next" id="copy">Copy my code</button><p class="what" id="said" aria-live="polite"></p></section>
  <section class="map"><form class="typed"><label for="code"><b>Do you have a code?</b></label><textarea id="code" rows="4" placeholder="Put the code here" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button class="more">Load it</button></form></section></div>`);
  const t = $('#code', p), said = x => { $('#said', p).textContent = x; };
  $('#back', p).onclick = () => go('');
  $('#copy', p).onclick = async () => { const c = 'PE1.' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(c); said('Copied.'); } catch { t.value = c; t.focus(); t.select(); said('Copy the text in the box.'); } };
  $('form', p).onsubmit = e => {
    e.preventDefault();
    try { const o = JSON.parse(decodeURIComponent(escape(atob(t.value.trim().replace(/^PE1\./, ''))))); if (!o?.days) throw 0; S = merge(S, tidy(o)); save(); t.value = ''; said(`Loaded. You have ${many(total(), 'point')} and ${many(COURSE.filter(c => S.done[c.id]).length, 'station')}.`); scrollTo(0, 0); } catch { said('This is not a correct code. Copy it again.'); scrollTo(0, 0); }
  };
};

/* ---------- play ---------- */
let run = null, tick = 0;
const R = $('#run');
const begin = r => {
  run = { i: 0, first: 0, total: 0, pts: 0, combo: 0, wrong: [], mark: [0, 0], ...r }; hush();
  R.hidden = false; document.body.style.overflow = 'hidden'; step();
};
const endRun = () => { klass = null; clearInterval(tick); hush(); run = null; R.hidden = true; R.className = 'run'; R.innerHTML = ''; document.body.style.overflow = ''; };
const play = (sid, only) => { // the parts that are not complete, one after the other; or only the given part
  const c = ST[sid], left = todo(sid), new1 = k => best(sid, k) == null, w = new1('words') ? range(c.vocab.length) : shuffle(range(c.vocab.length)), prev = !only && new1('words') && before(sid);
  // The first time, three gaps and one sentence stay out of the exercises. The sentence comes back in "Listen", the gaps come back tomorrow.
  const f = shuffle(range(c.fill.length)), b = shuffle(range(c.build.length)), held = new1('fill') ? f.splice(5) : [], heard = canSay() ? new1('build') ? b.pop() : pick(b) : null, ep = S.ep[sid] ?? nextTale() ?? COURSE.indexOf(c);
  const screens = c.why.map((x, n) => ({ k: Object.keys(x)[0], n })), make = {
    lecture: () => screens.filter(x => /scene|class/.test(x.k)), // two people talk, then the professor explains
    why: () => [...screens.filter(x => !/scene|class/.test(x.k)), { k: 'trick' }], // change things, answer people, then the picture to remember
    words: () => [...[0, 6].flatMap(i => [...(new1('words') ? [{ k: 'look', ids: w.slice(i, i + 6) }] : []), { k: 'match', ids: w.slice(i, i + 6) }]), ...range(3).map(i => ({ k: 'recall', nth: i }))],
    pick: () => c.pick.map((_, n) => ({ k: 'pick', n })),
    fill: () => f.map(n => mk.gap(sid, 'fill', n)),
    build: () => b.map(n => ({ k: 'build', id: `${sid}.b${n}`, n })),
    listen: () => [...range(c.listen.length).map(n => mk.listen(sid, n)), ...(heard == null ? [] : [{ k: 'type', id: `${sid}.b${heard}`, n: heard }])],
    sprint: () => [{ k: 'sprint' }],
    story: () => [{ k: 'story', ep }, mk.read(ep), { k: 'you' }]
  };
  // First the lecture, then the practice, then the quiz. The quiz starts with a short look back at the station before.
  const look = prev ? mix([prev], 3, 'fvv').map(fromId).map(s => ({ ...s, part: 'old' })) : [];
  begin({ kind: 'act', sid, only, was: doneN(sid), held, ep, steps: (only || (left.length ? left : quiz(c))).flatMap(k => [...(k === 'words' ? look : []), ...make[k]().map(s => ({ ...s, sid, part: k }))]) });
};
const test = kind => { // level check: one question for each station, from easy to difficult; final test: two for each station
  const s = COURSE.flatMap(c => (kind === 'check' ? [0] : [1, 2]).map(n => mk.gap(c.id, 'check', n)));
  begin({ kind, steps: kind === 'check' ? s : shuffle(s), r: {} });
};
const cards = (ids, more) => { const s = ids.filter(known).map(fromId); if (s.length) begin({ kind: 'cards', steps: s, ...more }); else route(); };
const review = () => cards(shuffle(due().slice(0, 15)));
const first = () => cards(shuffle(waiting().slice(0, TRAIN.first)), { train: 'first' });
const last = () => { const d = doneToday().map(c => c.id), old = COURSE.filter(c => S.done[c.id]).map(c => c.id).sort((a, b) => memory(a) - memory(b)).slice(0, 5); cards(shuffle(mix(d.length ? d : old, TRAIN.last, 'fvbfvfvbvf')), { train: 'last' }); };

// q is the question half, a is the answer half. They stand side by side on a wide screen, with a clear space on the fold.
const frame = (q, a, cls = '') => {
  const old = run.seen ?? run.i / run.steps.length * 100, pct = Math.max(old, Math.min(100, run.i / run.steps.length * 100)); run.seen = pct;
  R.className = 'run' + (cls.includes('poster') ? ' poster' : '');
  R.innerHTML = `<div class="bar"><button class="x" aria-label="Stop and go back">${ic('x')}</button><div class="rail" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i style="width:${old}%"></i><svg viewBox="0 0 38 16" fill="currentColor" fill-rule="evenodd" style="left:${old}%" aria-hidden="true"><path d="${MINI}"/></svg></div><span class="pts">${run.pts}</span><button class="x snd"></button></div><div class="stage ${cls}"><div class="q">${q}</div><div class="a">${a}</div></div><div class="fb" aria-live="polite" hidden></div>`;
  if (old !== pct) { R.offsetWidth; $('.rail i', R).style.width = $('.rail svg', R).style.left = pct + '%'; }
  $('.x', R).onclick = () => { save(); endRun(); route(); }; const sb = $('.snd', R); sound(sb); sb.onclick = toggle; R.scrollTop = 0;
};
const score = (id, ok, points = 10) => { // first try only
  const s = run.steps[run.i], twice = s?.again;
  if (!twice) { run.total++; if (ok) run.first++; }
  if (ok) { run.combo++; const p = twice ? 5 : (points + Math.min(run.combo - 1, 5)) * ((S.prefs.hard || s?.typed) && ['gap', 'word', 'verb'].includes(s?.kind) ? 2 : 1); run.pts += p; gain(p); } else run.combo = 0;
  if (id && /\.[vfb]\d|^V\./.test(id)) { if (!ok) file(id, false); else if (S.cards[id] && !twice) file(id, true); }
  save(); const p = $('.pts', R); if (p) p.textContent = run.pts;
};
const reward = n => { run.pts += n; gain(n); save(); next(); };
const feedback = (ok, title, text, sound) => { // ok = null: no judgment
  if (ok != null) beep(ok); const f = $('.fb', R); f.hidden = false; f.className = 'fb ' + (ok == null ? '' : ok ? 'yes' : 'non');
  f.innerHTML = `<div><div><b>${title}</b>${text ? `<p>${text}</p>` : ''}</div><div class="btns">${sound && canSay() ? `<button class="hear" aria-label="Hear it">${ic('play')}</button>` : ''}<button class="next">Continue</button></div></div>`;
  if (sound && canSay()) $('.hear', f).onclick = () => say(sound, 0);
  $('.next', f).onclick = next; $('.next', f).focus({ preventScroll: true });
};
const next = () => {
  hush(); const a = run.steps[run.i]?.part, b = run.steps[++run.i]?.part;
  if (a && a !== b) shut(a);
  run.i < run.steps.length ? step() : finish();
};
const shut = k => { // one part of the lesson is complete: save its result
  const key = run.sid + '.' + k, n = run.total - run.mark[1], p = n ? Math.round(100 * (run.first - run.mark[0]) / n) : 100; run.mark = [run.first, run.total];
  if (!PART[k]) return; // the look back is not a part of the station
  S.best[key] = Math.max(S.best[key] || 0, p);
  if (k === 'fill') run.held.forEach(i => { S.cards[`${run.sid}.f${i}`] ??= { b: 1, d: num() + 1, u: Date.now() }; });
  if (k === 'story') S.ep[run.sid] ??= run.ep;
  if (!todo(run.sid).length && !S.done[run.sid]) { S.done[run.sid] = today(); gain(50); run.pts += 50; run.won = true; }
  save();
};
const redo = s => { // the same item comes again at the end of its part
  if (run.kind === 'check' || run.kind === 'final' || s.again) return;
  let i = run.i + 1; while (i < run.steps.length && run.steps[i].part === s.part) i++;
  run.steps.splice(i, 0, { ...s, again: true, ...(s.o ? { o: shuffle(s.o) } : {}) });
};
const step = () => { const s = run.steps[run.i]; DRAW[s.k](s); };
const once = s => s.again ? 'One more time. ' : s.part === 'old' ? 'Look back. ' : '';
const keysRow = '<div class="keys" aria-label="Spanish letters">' + [...'áéíóúñü'].map(k => `<button type="button" tabindex="-1">${k}</button>`).join('') + '</div>';
const bindKeys = (box, inp) => $$('.keys button', box).forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { const p = inp.selectionStart ?? inp.value.length; inp.setRangeText(b.textContent, p, inp.selectionEnd ?? p, 'end'); inp.focus(); }; });
const inputBox = label => `<form class="typed"><input id="typed" aria-label="${label}" placeholder="${label}" lang="es" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">${keysRow}<button class="next">Check</button></form>`;
const verbQ = q => `<div class="verb"><div class="who">${q.who}</div><p class="inf">${q.v} <small>${VERBS[q.v]}</small></p><p class="tn">${TENSES[q.t]}</p></div>`;
const playRow = `<div class="row"><button class="more" id="hear">${ic('play')}Play</button><button class="more" id="slow">Slow</button></div>`;
const playText = (t, auto = true) => { $('#hear').onclick = () => say(t, 0); $('#slow').onclick = () => say(t, true); if (auto) say(t, 0); };
const mark = (b, ok, right) => { $$('.opt', R).forEach(x => { x.disabled = true; x.classList.add(x.textContent === right ? 'right' : x === b ? 'wrong' : 'dim'); }); if (!ok) b.classList.add('shake'); };
const sayAll = () => $$('[data-say]', R).forEach(b => b.onclick = () => say(b.dataset.say, 0));
const ahead = f => { const b = $('.stage .next', R); b.onclick = f; b.focus({ preventScroll: true }); return b; };
// put tiles in order: the words of a sentence, or the parts of a word
const arrange = (q, all, cls, check) => {
  let put = [];
  frame(`${q}<div class="slots ${cls}" aria-label="Your answer" lang="es"></div>`, `<div class="bank" lang="es">${all.map((w, i) => `<button class="tilez" data-i="${i}">${esc(w)}</button>`).join('')}</div><button class="next" disabled>Check</button>`);
  const box = $('.slots', R), chk = $('.next', R);
  const draw = () => { box.innerHTML = put.map(i => `<button class="tilez" data-i="${i}">${esc(all[i])}</button>`).join(''); $$('.bank .tilez', R).forEach(t => t.classList.toggle('used', put.includes(+t.dataset.i))); chk.disabled = !put.length; $$('.tilez', box).forEach(t => t.onclick = () => { put = put.filter(i => i !== +t.dataset.i); draw(); }); };
  $$('.bank .tilez', R).forEach(t => t.onclick = () => { put.push(+t.dataset.i); draw(); });
  chk.onclick = () => { $$('.tilez', R).forEach(t => t.disabled = true); chk.remove(); check(put.map(i => all[i])); };
};
const BOOT = `<div class="boot" lang="es"><svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M8 3H92Q97 3 97 8V80H188Q197 80 197 90V112Q197 117 192 117H8Q3 117 3 112V8Q3 3 8 3Z" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>${[0, 3, 1, 4, 2, 5].map(i => `<span class="${i === 3 || i === 4 ? 'out' : ''}">${conj('querer', 'pres')[i]}</span>`).join('')}</div>`;
const DOCTOR = `<table>${[['D', 'Description', 'es alta'], ['O', 'Occupation', 'es profesora'], ['C', 'Character', 'es simpática'], ['T', 'Time', 'son las tres'], ['O', 'Origin', 'es de Cádiz'], ['R', 'Relation', 'es mi amiga']].map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td lang="es">${c}</td></tr>`).join('')}</table>`;

const DRAW = {
  trick(s) { // one strong picture for each station
    const [h, p, pic] = TRICK[s.sid];
    frame(`<p class="ask">Remember it</p><h2>${h}</h2>`, `${pic === 'boot' ? BOOT : pic === 'doctor' ? DOCTOR : ''}${p ? `<p>${p}</p>` : ''}<button class="next">Next</button>`, 'note poster');
    ahead(() => reward(5));
  },
  look(s) { // first a guess, then the meaning and a hook
    const v = ST[s.sid].vocab;
    frame('<p class="ask">Guess each word. Then tap it to check.</p><h2>Do you know these?</h2>', `<div class="exs flat">${s.ids.map(n => `<button data-n="${n}" aria-expanded="false"><span lang="es">${esc(v[n][0])}</span><small>Show</small></button>`).join('')}</div><button class="next">Show all</button>`, 'note look');
    const rows = $$('[data-n]', R), shut = () => rows.filter(x => x.getAttribute('aria-expanded') === 'false');
    const show = x => { const [es, en] = v[+x.dataset.n]; x.setAttribute('aria-expanded', 'true'); x.innerHTML = `<span lang="es">${esc(es)}</span><small>${esc(en)}</small>${HOOK[es] ? `<em>${esc(HOOK[es])}</em>` : ''}`; if (!shut().length) b.textContent = 'Next'; };
    const b = ahead(() => { if (shut().length) shut().forEach(show); else next(); });
    rows.forEach(x => x.onclick = () => { if (x.getAttribute('aria-expanded') === 'false') show(x); say(v[+x.dataset.n][0], 0); });
  },
  match(s) {
    const v = ST[s.sid].vocab, miss = new Set(), L = shuffle(s.ids), E = shuffle(s.ids); let sel = null, left = L.length;
    frame('<p class="ask">Tap a Spanish word, then its meaning</p>', `<div class="pairs">${L.map((n, i) => `<button class="opt" data-n="${n}" data-c="es" lang="es">${esc(v[n][0])}</button><button class="opt" data-n="${E[i]}" data-c="en">${esc(v[E[i]][1])}</button>`).join('')}</div>`, 'full');
    $$('.pairs .opt', R).forEach(b => b.onclick = () => {
      if (b.dataset.c === 'es') say(v[+b.dataset.n][0]);
      if (!sel || sel.dataset.c === b.dataset.c) { sel?.classList.remove('sel'); sel = sel === b ? null : b; sel?.classList.add('sel'); return; }
      const a = sel, es = a.dataset.c === 'es' ? a : b; sel = null; a.classList.remove('sel');
      if (a.dataset.n === b.dataset.n) {
        beep(true); [a, b].forEach(x => { x.classList.add('right'); x.disabled = true; setTimeout(() => x.classList.add('gone'), 380); });
        const n = +es.dataset.n, ok = !miss.has(n); run.total++; if (ok) { run.first++; run.combo++; } else (run.miss ??= []).push(n); const p = ok ? 5 : 2; run.pts += p; gain(p); $('.pts', R).textContent = run.pts; file(`${s.sid}.v${n}`, ok);
        if (!--left) { save(); const me = run; setTimeout(() => { if (run === me) next(); }, 520); }
      } else {
        beep(false); run.combo = 0; const n = +es.dataset.n; if (!miss.has(n)) { miss.add(n); run.wrong.push({ a: v[n][0], w: v[n][1] }); }
        [a, b].forEach(x => { x.classList.add('wrong', 'shake'); setTimeout(() => x.classList.remove('wrong', 'shake'), 420); });
      }
    });
  },
  recall(s) { // three words from memory, right after the pairs: the words that were wrong come first
    const used = run.steps.filter(x => x.part === s.part && x.k === 'spell').map(x => x.n), free = a => shuffle(a).find(n => !used.includes(n) && mk.spell(s.sid, n).k === 'spell'), n = free(run.miss || []) ?? free(range(ST[s.sid].vocab.length));
    run.steps[run.i] = { ...mk.spell(s.sid, n), part: s.part }; step();
  },
  spell(s) {
    const [es, en] = ST[s.sid].vocab[s.n];
    arrange(`<p class="ask">${once(s)}Build the word. Two parts are extra.</p><h2>${esc(en)}</h2>`, s.t, 'one', put => {
      const ok = plain(put.join('')).replace(/ /g, '') === plain(s.a).replace(/ /g, ''); score(s.id, ok); if (!ok) { run.wrong.push({ a: es, w: en }); redo({ ...s, t: shuffle(s.t) }); }
      feedback(ok, ok ? 'Correct' : 'The correct word:', `<b class="big" lang="es">${esc(s.a)}</b>${ok ? '' : esc(HOOK[es] || '')}`, s.a); if (ok) say(s.a);
    });
  },
  pick(s) { // which of two verbs or tenses does the English sentence need?
    const c = ST[s.sid], [en, a, why] = c.pick[s.n], [ask, ...o] = c.ask;
    frame(`<p class="ask">${once(s)}${ask}</p><h2>${esc(en).replace(/\*(.+?)\*/, '<span class="hot">$1</span>')}</h2>`, `<div class="opts">${o.map(x => `<button class="opt">${x}</button>`).join('')}</div>`, 'pick');
    $$('.opt', R).forEach(b => b.onclick = () => {
      const ok = b.textContent === a; mark(b, ok, a); score(null, ok); if (!ok) { run.wrong.push({ a: en.replace(/\*/g, ''), w: `${a}. ${why}`, lang: 'en' }); redo(s); }
      feedback(ok, ok ? 'Correct' : `The answer is: ${a}`, esc(why));
    });
  },
  mc(s) {
    const exam = run.kind === 'check' || run.kind === 'final', typed = (S.prefs.hard || s.typed) && !exam && ['gap', 'word', 'verb'].includes(s.kind), heard = s.kind === 'listen' && canSay();
    const ask = { gap: typed ? 'Type the missing word' : 'Complete the sentence', word: 'Say it in Spanish', verb: typed ? 'Type the correct form' : 'Choose the correct form', listen: heard ? 'Listen and answer' : 'Read and answer', read: 'What happened in the story?' }[s.kind];
    const top = s.kind === 'verb' ? verbQ(s)
      : s.kind === 'listen' ? `${heard ? playRow : `<p lang="es" class="read">${esc(s.say)}</p>`}<h2>${esc(s.q)}</h2><p class="en" id="script" hidden lang="es">${esc(s.say)}</p>`
      : `<h2 ${s.kind === 'gap' ? 'lang="es"' : ''}>${esc(s.q).replace('___', '<span class="gap">&nbsp;</span>')}</h2>${s.en ? `<p class="en">${esc(s.en)}</p>` : ''}`;
    const right = s.a.split(', '), hint = typed && s.kind !== 'verb' ? ` <span class="cue" lang="es">${esc(right[0].replace(/\p{L}+/gu, w => w[0] + '·'.repeat(w.length - 1)))}</span>` : '';
    const en = s.kind === 'listen' || s.kind === 'read', long = en || s.o.some(x => x.length > 17);
    frame(`<p class="ask">${once(s)}${ask}${hint}</p>${top}`, typed ? inputBox('Type your answer') : `<div class="opts ${long ? 'long' : ''}">${s.o.map(x => `<button class="opt" ${en ? '' : 'lang="es"'}>${esc(x)}</button>`).join('')}${exam ? '<button class="opt ghost">I do not know</button>' : ''}</div>`, typed ? '' : 'pick');
    if (heard) playText(s.say);
    const fill = () => { const g = $('.gap', R); if (g) { g.textContent = s.a; g.classList.add('full'); } };
    const end = (ok, near) => {
      if (exam) { run.r[s.sid] = (run.r[s.sid] || 0) + (ok ? 1 : 0); run.total++; if (ok) { run.first++; run.pts += 5; gain(5); } else run.wrong.push(s); return setTimeout(next, 180); }
      fill(); const sc = $('#script'); if (sc) sc.hidden = !heard;
      score(s.id, ok); if (!ok && s.kind !== 'read') { run.wrong.push(s); redo(s); }
      const tip = !ok && s.kind === 'gap' && run.kind === 'cards' ? `<br>Remember: ${TRICK[s.sid][0]}` : ''; // on a later day, the trick helps to find the rule again
      feedback(ok, ok ? near ? `Almost: ${esc(s.a)}` : run.combo > 2 ? `Correct. ${run.combo} in a row!` : 'Correct' : `The answer is: ${esc(s.a)}`, near ? 'Watch the accent mark.' : ok && s.kind === 'word' ? '' : esc(s.w || '') + tip, s.say);
      if (ok && s.say && s.kind !== 'listen') say(s.say);
    };
    if (typed) {
      const f = $('.typed', R), i = $('#typed'); bindKeys(f, i); i.focus();
      f.onsubmit = e => { e.preventDefault(); if (!i.value.trim() || i.disabled) return; const all = [s.a, ...right], ok = all.some(a => plain(i.value) === plain(a)), near = !ok && all.some(a => flat(i.value) === flat(a)) && !s.o.some(x => x !== s.a && plain(x) === plain(i.value)); i.blur(); i.disabled = true; f.lastElementChild.remove(); end(ok || near, near); };
    } else $$('.opt', R).forEach(b => b.onclick = () => {
      const ok = !b.classList.contains('ghost') && b.textContent === s.a;
      if (exam) $$('.opt', R).forEach(x => { x.disabled = true; if (x !== b) x.classList.add('dim'); }); else mark(b, ok, s.a);
      end(ok);
    });
  },
  build(s) {
    // a capital letter at the start of a sentence would show the first word
    const b = ST[s.sid].build[s.n], tok = b.es.split(/\s+/).map((w, i, all) => { const t = w.replace(/[¿?¡!.,:;]/g, ''); return !i || /[?!.:]$/.test(all[i - 1]) ? t.toLowerCase() : t; });
    arrange(`<p class="ask">${once(s)}Put the words in order. Two words are extra.</p><h2>${esc(b.en)}</h2>`, shuffle([...tok, ...b.x]), '', put => {
      const ok = [b.es, ...(b.alt || [])].some(x => plain(x) === plain(put.join(' '))); score(s.id, ok); if (!ok) { run.wrong.push({ a: b.es, w: b.en }); redo(s); }
      feedback(ok, ok ? 'Correct' : 'The correct sentence:', esc(b.es), b.es); if (ok) say(b.es);
    });
  },
  type(s) {
    const b = ST[s.sid].build[s.n];
    frame(`<p class="ask">${once(s)}Write the sentence that you hear</p>${playRow}<p class="en">It means: ${esc(b.en)}</p>`, inputBox('Write in Spanish'));
    playText(b.es);
    const f = $('.typed', R), i = $('#typed'); bindKeys(f, i); i.focus();
    f.onsubmit = e => {
      e.preventDefault(); if (!i.value.trim() || i.disabled) return; i.blur(); i.disabled = true; f.lastElementChild.remove();
      const bag = flat(i.value).split(' '), want = b.es.split(/\s+/); let hit = 0;
      const shown = want.map(w => { const p = bag.indexOf(flat(w)); if (p >= 0) { bag.splice(p, 1); hit++; return esc(w); } return `<u>${esc(w)}</u>`; }).join(' ');
      const ok = hit / want.length >= .8; score(s.id, ok, 15); if (!ok) { run.wrong.push({ a: b.es, w: b.en }); redo(s); }
      feedback(ok, ok ? hit === want.length ? 'Correct' : 'Very near' : 'Not yet. The sentence is:', shown, b.es);
    };
  },
  story(s) {
    const e = STORY[s.ep], snd = canSay();
    frame(`<p class="ask"><span lang="es">${TALE}</span>, episode ${s.ep + 1}</p><h2 lang="es">${e.t}</h2>${e.set ? `<p>${e.set}</p>` : ''}${snd ? playRow : ''}<p class="en">Tap a line to see it in English.</p>`, `<div class="exs tale">${lines(s.ep)}</div><button class="next">Next</button>`, 'note');
    if (snd) playText(whole(s.ep), false); openLines(R); ahead(() => reward(10));
  },
  you(s) { // a true sentence about yourself, out loud
    const [q, en, a, aen] = YOU[s.sid];
    frame(`<p class="ask">Your turn. Say your answer out loud.</p><h2 lang="es">${esc(q)}</h2><p class="en">${esc(en)}</p>`, `<div class="exs" hidden><button data-say="${esc(a)}"><span lang="es">${esc(a)}</span><small>${esc(aen)}</small></button></div><button class="next">Show an example</button>`, 'note');
    const box = $('.exs', R), b = ahead(() => { if (!box.hidden) return reward(10); box.hidden = false; b.textContent = 'I said it'; say(a, 0); }); sayAll(); say(q);
  },
  sprint(s) {
    const p = ST[s.sid].sprint, sec = p.s || 60, goal = sec / 5; let left = sec, good = 0, bad = 0, last = '', lock = true;
    frame(`<p class="ask">Verb sprint</p><h2>${sec} seconds. Answer ${goal} or more verbs.</h2>`, '<button class="next">Start the clock</button>');
    const me = run, ask = () => {
      let id; do id = sprintId(p); while (id === last); last = id; const q = mk.verb(id, p.t.length > 1); lock = false;
      $('.stage', R).classList.add('pick'); $('.q', R).innerHTML = `<div class="clock"><i style="width:${left / sec * 100}%"></i></div><p class="ask">${good} correct</p>${verbQ(q)}`;
      $('.a', R).innerHTML = `<div class="opts ${q.o.some(x => x.length > 17) ? 'long' : ''}">${q.o.map(x => `<button class="opt" lang="es">${x}</button>`).join('')}</div>`;
      $$('.opt', R).forEach(b => b.onclick = () => {
        if (lock) return; lock = true; const ok = b.textContent === q.a; beep(ok); $$('.opt', R).forEach(x => { x.disabled = true; if (x.textContent === q.a) x.classList.add('right'); });
        if (ok) { good++; run.combo++; const p = 5 + Math.min(run.combo - 1, 5); run.pts += p; gain(p); $('.pts', R).textContent = run.pts; } else { bad++; run.combo = 0; b.classList.add('wrong', 'shake'); file(id, false); run.wrong.push({ a: q.a, w: `${q.who}, ${q.v}, ${TENSES[q.t]}` }); }
        setTimeout(() => { if (run === me && left > 0) ask(); }, ok ? 260 : 1150);
      });
    };
    $('.next', R).onclick = () => {
      ask(); const t0 = Date.now(); clearInterval(tick);
      tick = setInterval(() => { left = Math.max(0, sec - (Date.now() - t0) / 1000); const i = $('.clock i', R); if (i) i.style.width = left / sec * 100 + '%'; if (!left) { clearInterval(tick); if (run !== me) return; run.first += good; run.total += Math.max(goal, good + bad); run.note = `${good} correct verbs in ${sec} seconds`; next(); } }, 100);
    };
  }
};
addEventListener('keydown', e => {
  if (!run || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const o = $$('.opts .opt', R); if (/^[1-5]$/.test(e.key) && o[e.key - 1] && !o[e.key - 1].disabled) { e.preventDefault(); o[e.key - 1].click(); }
});

/* ---------- results ---------- */
const PRAISE = [[90, '¡Genial!'], [70, '¡Muy bien!'], [40, '¡Vas bien!'], [0, '¡Otra vez!']];
const finish = () => {
  hush(); const r = run, pct = r.total ? Math.round(100 * r.first / r.total) : 100, word = PRAISE.find(p => pct >= p[0])[1];
  const list = (w, max = 10) => {
    const seen = {}, rows = w.map(x => [x.kind === 'gap' ? x.say : x.a, x.kind === 'word' ? x.q : x.w || x.en || (x.kind === 'verb' ? `${x.who}, ${x.v}, ${TENSES[x.t]}` : x.q) || '', x.lang || 'es']).filter(([k]) => !seen[k] && (seen[k] = 1)).slice(0, max);
    return rows.length ? `<ul class="list">${rows.map(([k, t, l]) => `<li><b lang="${l}">${esc(k)}</b><small>${esc(t)}</small></li>`).join('')}</ul>` : '';
  };
  if (r.kind === 'cards') { gain(20); r.pts += 20; if (r.train) S[r.train][today()] = 1; }
  const before = rank(Math.max(0, total() - r.pts)), won = `${r.pts ? `<p class="what">+${r.pts} points${r.won ? `. ${doneToday().length} of ${S.prefs.pace} stations today` : ''}</p>` : ''}${rank() !== before ? `<p class="tag">New rank: ${rank()}${rank() === 'Gato' ? ', a person from Madrid' : ''}</p>` : ''}`;
  const out = (q, a, wire) => { save(); R.className = 'run'; R.innerHTML = `<div class="stage res"><div class="q">${q}</div><div class="a">${a}</div></div>`; R.scrollTop = 0; $$('[data-x]', R).forEach(b => b.onclick = () => { endRun(); wire[b.dataset.x](); }); $$('[data-c]', R).forEach(b => b.onclick = () => { endRun(); go(b.dataset.c); }); $('.next', R)?.focus({ preventScroll: true }); };
  const line = () => { open = null; go(''); }, two = (a, b) => `<div class="row"><button class="more" data-x="a">${a}</button><button class="more" data-x="b">${b}</button></div>`, t = now(), on = t.go || t.f, end = r.won && !S.last[today()] && t.f !== last; // to stop here: end the day with the last train
  if (r.kind === 'act') {
    const c = ST[r.sid], n = c.parts.length, all = !todo(r.sid).length, ep = nextTale(), mem = r.won || complete(r.sid), w = wordsIn(r.sid + '.');
    out(`${track(doneN(r.sid) / n, r.was / n)}<h1 lang="es">${r.won ? '¡Estación completa!' : word}</h1><p>${!r.total ? r.only?.[0] === 'story' ? 'You read this episode.' : r.only?.[0] === 'lecture' ? 'You were in the lecture. Now try it.' : 'Now you know why. The quiz makes it strong.' : r.note && r.only ? r.note : `${r.first} of ${r.total} correct on the first try`}</p>${mem ? `<p class="mem">${bars(memory(r.sid))}<span>${w ? `${many(w, 'word')} of this station in your memory. ` : ''}${r.won || !w ? 'The next trains make this station stronger.' : ''}</span></p>` : ''}${won}`,
      `<button class="next" data-x="n">${all ? t.n : 'Continue'}</button>${r.won && ep != null ? `<p class="what">Next episode: <span lang="es">${STORY[ep].t}</span></p>` : ''}${two(end ? 'Last train' : 'Play again', 'All stations')}${r.wrong.length ? `<h2>Look at these again</h2>${list(r.wrong)}` : ''}`,
      { n: () => { if (all) { open = null; on(); } else { route(true); play(r.sid); } }, a: () => end ? last() : play(r.sid, r.only || quiz(c)), b: line });
  } else if (r.kind === 'cards') {
    const ep = nextTale(), w = wordsIn(), night = r.train === 'last';
    out(`<h1 lang="es">${night ? '¡Hasta mañana!' : r.train === 'first' ? '¡Buen viaje!' : word}</h1><p>${r.first} of ${r.total} correct</p>${w ? `<p>${many(w, 'word')} in your memory</p>` : ''}${night ? `<p class="stat">${ic('flame')}${many(streak(), 'day')} in a row</p>` : ''}${won}`, `<button class="next" data-x="n">${r.train === 'first' ? t.n : r.train ? 'Done for today' : 'Continue'}</button>${night && ep != null && plan().length ? `<p class="what">Tomorrow, episode ${ep + 1}: <span lang="es">${STORY[ep].t}</span></p>` : ''}${r.wrong.length ? `<h2>Look at these again</h2>${list(r.wrong)}` : ''}`, { n: r.train === 'first' ? on : night ? line : route });
  } else {
    const exam = r.kind === 'final', old = S.final;
    if (exam) S.final = { t: Date.now(), p: Math.max(pct, old?.p || 0), last: pct, r: r.r }; else S.check = { t: Date.now(), p: pct, r: r.r };
    const pass = pct >= 80, weak = COURSE.filter(c => (r.r[c.id] || 0) < (exam ? 2 : 1)), first = plan()[0] || weak[0];
    const text = exam ? pass ? 'You passed. You are ready for a Beginner 2 course.' : 'You need 80%. Play these stations again, then try one more time.'
      : weak.length ? 'This is your start point. The stations that you know are now at the end of your plan.' : 'You have no weak points. You can go through the stations fast.';
    const to = exam ? pass ? null : weak[0] : first;
    out(`${exam && pass ? track(1, 0) : ''}<h1>${pct}%</h1><p>${text}</p>${won}`,
      `<button class="next" data-x="n">${to ? 'Go to: ' + to.topic : 'All stations'}</button>${weak.length ? `<h2>Your weak points</h2><div class="items">${weak.map(c => `<button class="item" data-c="${c.id}"><b>${c.topic}</b></button>`).join('')}</div>` : ''}${r.wrong.length ? `<h2>Your mistakes</h2>${list(r.wrong, 40)}` : ''}`,
      { n: () => to ? go(to.id) : line() });
  }
};

/* ---------- the lessons: why the grammar is like that ---------- */
// The text of the lessons is in WHY (course.js). *x* shows Spanish in English text, and the important letters in Spanish text.
const spa = t => esc(t).replace(/\*(-[^*\s]{1,8})\*/g, '<b lang="es" class="nb">$1</b>').replace(/\*(.+?)\*/g, '<b lang="es">$1</b>').replace(/_([^_]+)_/g, '<b>$1</b>'), key = t => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>'), bare = t => t.replace(/[*_]/g, '');
const calm = !matchMedia('(prefers-reduced-motion:reduce)').matches;
const per = (id, mood, cls = '') => `<div class="per ${cls}">${face(id, mood)}<small>${NAME[id]}</small></div>`;
const bubble = (id, mood, html, cls = '') => `<div class="says ${cls}" aria-live="polite">${per(id, mood)}<div class="word"><p>${html}</p></div></div>`;
const talkTo = (box, id, mood, html, cls = '') => { // the same person says something new, with a new look on the face
  box.className = 'says on ' + cls; $('.face', box).outerHTML = face(id, mood); $('.per small', box).textContent = NAME[id]; $('.word', box).innerHTML = `<p>${html}</p>`; box.classList.remove('on'); box.offsetWidth; box.classList.add('on');
};
const earn = n => { run.pts += n; gain(n); save(); const p = $('.pts', R); if (p) p.textContent = run.pts; };
// Who does the action? You can be in the group, or a person that you speak to, or only other people. This gives the six forms.
const TO = 'PL', group6 = set => set.includes('A') ? set.length > 1 ? 3 : 0 : set.some(x => TO.includes(x)) ? set.length > 1 ? 4 : 1 : set.length > 1 ? 5 : 2;
const CREW = ['A', 'P', 'L', 'V', 'W'];

Object.assign(DRAW, {
  scene(s) { // two people talk. One line comes at a time
    const L = ST[s.sid].why[s.n].scene, end = ST[s.sid].why[s.n].end, two = [...new Set(L.map(x => x[0]))], side = x => two.indexOf(x[0]) ? 'b' : ''; let i = 0, row = 0; const rows = L.map((x, j) => row += j && L[j - 1][0] === x[0] ? 2 : 1);
    frame(`<div class="scene">${two.map((id, n) => per(id, '', n ? 'b' : '')).join('')}</div>`, '<button class="next">Next</button>', 'full lesson');
    const box = $('.scene', R), b = ahead(() => i < L.length ? add() : reward(5)); box.style.setProperty('--n', row + 1);
    const add = () => {
      const [id, es, en, mood = ''] = L[i++], el = document.createElement(es ? 'button' : 'p');
      $$('.line1', box).forEach(x => x.classList.add('old')); $$('.per', box).forEach((x, n) => { x.classList.toggle('on', two[n] === id); if (two[n] === id) $('.face', x).outerHTML = face(id, mood); });
      el.className = `line1 ${side([id])}`; el.style.setProperty('--r', rows[i - 1]); el.innerHTML = `${es ? `<span lang="es">${key(es)}</span>` : ''}${en ? `<small>${spa(en)}</small>` : ''}`; if (es) { el.onclick = () => say(bare(es), 0); say(bare(es)); }
      box.append(el); el.scrollIntoView?.({ block: 'nearest' }); if (i === L.length) b.textContent = end || 'Go to class';
    };
    add();
  },
  parts(s) { // take the sentence apart: each word has a job
    const { parts: W, en, who = 'T', all } = ST[s.sid].why[s.n], seen = new Set(), real = W.map((w, i) => i).filter(i => W[i][0][0] !== '+'), left = () => real.length - seen.size;
    frame(`<p class="ask">Take it apart. Tap each word.</p><div class="split" lang="es">${W.map((w, i) => w[0][0] === '+' ? `<span class="ghost1" data-by="${w.slice(1)}" hidden>${esc(w[0].slice(1))}</span>` : `<button data-i="${i}"><span>${key(w[0])}</span><small lang="en">${'?'}</small></button>`).join('')}</div><p class="en">${esc(en)}</p>`,
      `${bubble(who, '', 'What is the job of each word?')}<button class="next" disabled></button>`, 'lesson');
    const box = $('.says', R), b = $('.next', R), show = () => { b.disabled = !!left(); b.textContent = left() ? `${many(left(), 'word')} to go` : 'Next'; if (!left()) b.focus({ preventScroll: true }); }; show();
    $$('.split button', R).forEach(x => x.onclick = () => {
      const i = +x.dataset.i, [es, gl, why, mood] = W[i]; $$('.split button', R).forEach(y => y.classList.toggle('sel', y === x)); $('small', x).textContent = gl; x.classList.add('seen');
      $$('.ghost1', R).forEach(g => { if (g.dataset.by.split(',').includes(String(i))) g.hidden = false; });
      const first = !seen.has(i); seen.add(i); say(bare(es)); talkTo(box, who, mood || (left() ? '' : 'yes'), spa(why) + (all && !left() && first ? ` <span class="sum1">${spa(all)}</span>` : '')); show();
    });
    b.onclick = () => reward(5);
  },
  dial(s) { // change one thing, and see what changes with it
    const D = ST[s.sid].why[s.n], { dial, show, goals, who = 'T', en1 } = D; let at = [...D.at], n = 0, done = false, set = null;
    const w = dial.findIndex(d => d === 'who'); if (w >= 0) set = [...SETS[at[w]]];
    frame(`<p class="ask goal"></p><div class="pic"></div><button class="live" lang="es" aria-live="polite"></button><p class="en"></p>`,
      `${dial.map((d, i) => d === 'who' ? `<div class="crew" role="group" aria-label="Tap the people">${CREW.map(id => `<button data-c="${id}">${face(id)}<small>${NAME[id]}</small></button>`).join('')}</div>` : `<div class="knob" role="group" aria-label="${d[0]}"><small>${d[0]}</small><span>${d[1].map((x, j) => `<button data-d="${i}" data-j="${j}"${/[áéíóúñ]|^(yo|un|una|el|la|los|las|me|te|le)$/i.test(x) ? ' lang="es"' : ''}>${esc(x)}</button>`).join('')}</span></div>`).join('')}${bubble(who, '', '')}<button class="next"></button>`, 'lesson dials');
    const box = $('.says', R), b = $('.next', R), pic = $('.pic', R), live = $('.live', R), hit = g => typeof g[1] === 'function' ? g[1](...at) : g[1].every((v, i) => v == null || v === at[i]);
    const draw = () => {
      const [es, en, p] = show(...at, set); live.innerHTML = key(es); live.onclick = () => say(bare(es), 0); $('.q .en', R).textContent = en;
      if (p) { const [html, vars = {}, st = ''] = PIC[p[0]](...p.slice(1)); if (pic.dataset.k !== p[0] || !['clock', 'sky', 'box'].includes(p[0])) { pic.dataset.k = p[0]; pic.innerHTML = html; } else if (p[0] === 'box') $('.tagged', pic).textContent = p[2]; pic.dataset.st = st; for (const k in vars) pic.style.setProperty(k, vars[k]); } pic.hidden = !p;
      $$('.knob button', R).forEach(x => x.setAttribute('aria-pressed', at[+x.dataset.d] === +x.dataset.j)); $$('.crew button', R).forEach(x => { const on = set.includes(x.dataset.c); if (x.getAttribute('aria-pressed') !== String(on)) { x.setAttribute('aria-pressed', on); $('.face', x).outerHTML = face(x.dataset.c, on ? 'yes' : ''); } });
      if (!done && hit(goals[n])) { done = true; beep(true); say(bare(es)); talkTo(box, who, 'yes', spa(goals[n][2]), 'good'); $('.goal', R).classList.add('ok'); b.disabled = false; b.textContent = 'Next'; b.focus({ preventScroll: true }); earn(5); }
    };
    const task = () => { done = false; const g = $('.goal', R); g.className = 'ask goal'; g.innerHTML = `<b>${goals.length > 1 ? `${n + 1} of ${goals.length}. ` : ''}</b>${spa(goals[n][0])}`; b.disabled = true; b.textContent = 'Change it'; talkTo(box, who, 'ask', spa(goals[n][3] || (n ? 'What changes now?' : en1 || 'What changes? Look at the red letters.'))); };
    task(); draw();
    $$('.knob button', R).forEach(x => x.onclick = () => { at[+x.dataset.d] = +x.dataset.j; draw(); });
    $$('.crew button', R).forEach(x => x.onclick = () => { const c = x.dataset.c, t = set.includes(c) ? set.filter(y => y !== c) : [...set, c]; if (!t.length) return; set = t; at[w] = group6(set); draw(); });
    b.onclick = () => { if (++n < goals.length) { task(); draw(); } else reward(5); };
  },
  ask(s) { // a person asks. A wrong answer has a reason too
    const { ask, who = 'L', o, en, es } = ST[s.sid].why[s.n], all = shuffle(o.map((x, i) => i)), long = o.some(x => bare(x[0]).length > 17); let tries = 0;
    frame(`${bubble(who, 'ask', `${es ? `<span lang="es" class="big">${key(es)}</span>` : ''}${spa(ask)}`, 'large on')}${en ? `<p class="en">${esc(en)}</p>` : ''}`, `<div class="opts ${long ? 'long' : ''}">${all.map(i => `<button class="opt" data-i="${i}">${spa(o[i][0])}</button>`).join('')}</div>`, 'pick lesson');
    const p = $('.says', R);
    $$('.opt', R).forEach(x => x.onclick = () => {
      const i = +x.dataset.i, ok = !i; tries++; beep(ok); $('.face', p).outerHTML = face(who, ok ? 'yes' : 'no'); p.classList.remove('on'); p.offsetWidth; p.classList.add('on');
      $$('.opt', R).forEach(y => { y.disabled = true; y.classList.toggle('right', ok && y === x); if (y === x && !ok) y.classList.add('wrong', 'shake'); else if (y !== x) y.classList.add('dim'); });
      if (ok) earn(tries > 1 ? 5 : 10);
      feedback(null, ok ? 'Yes!' : 'Not quite', spa(o[i][1]), ok && o[i][2]); const f = $('.fb', R); f.className = 'fb ' + (ok ? 'yes' : 'non');
      if (ok && o[i][2]) say(o[i][2]);
      if (!ok) { const again = $('.next', f); again.textContent = 'Try again'; again.onclick = () => { f.hidden = true; x.classList.add('out'); $$('.opt', R).forEach(y => { const out = y.classList.contains('out'); y.classList.remove('wrong', 'shake', 'dim'); y.classList.toggle('dim', out); y.disabled = out; }); $('.face', p).outerHTML = face(who, 'ask'); }; }
    });
  },
  sum(s) { // say the reasons from memory
    const { sum, who = 'T' } = ST[s.sid].why[s.n];
    frame(`<p class="ask">Answer in your head. Then tap to check.</p><h2>Now you know why</h2>${bubble(who, '', 'Can you explain it to me?', 'large')}`, `<div class="exs whys">${sum.map(([q, a]) => `<button aria-expanded="false"><span>${spa(q)}</span><small hidden>${spa(a)}</small></button>`).join('')}</div><button class="next">Show all</button>`, 'note lesson');
    const rows = $$('.whys button', R), left = () => rows.filter(x => x.getAttribute('aria-expanded') === 'false'), box = $('.says', R);
    const open1 = x => { x.setAttribute('aria-expanded', 'true'); x.lastElementChild.hidden = false; if (!left().length) { b.textContent = 'Next'; talkTo(box, who, 'yes', 'Very good. You know the reason, so you can make new sentences.', 'large'); } };
    const b = ahead(() => { if (left().length) left().forEach(open1); else reward(5); });
    rows.forEach(x => x.onclick = () => { if (x.getAttribute('aria-expanded') === 'false') open1(x); });
  }
});

/* ---------- the lecture: a professor at a board ---------- */
Object.assign(ICON, { hold: '<path d="M8.500 6v12M15.500 6v12" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/>', run: '<path d="M8.500 6v12l9.500-6Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' });
const english = () => { const v = (synth?.getVoices?.() || []).filter(x => /^en[-_]/i.test(x.lang) && !TOY.test(x.name)); return v.find(x => /samantha|ava|allison|google us|aria|jenny/i.test(x.name)) || v.find(x => x.default) || v.find(x => /US$/i.test(x.lang)) || v[0] || null; };
const hasVoice = () => !!english();
const tell = (text, who, done) => { // English text with Spanish words in it: each language has its own voice
  hush(); if (S.prefs.mute || !hasVoice()) return false;
  const id = told, end = ok => id === told && done(ok), bits = text.split(/(\*[^*]+\*)/).map(x => [x[0] === '*', bare(x).replace(/(^|\s)-(?=\p{L})/gu, '$1')]).filter(x => /[\p{L}\d]/u.test(x[1]));
  const en = english(), es = spain || anyEs || en, list = bits.map(([sp, t]) => { const u = new SpeechSynthesisUtterance(t), v = sp ? es : en; u.voice = v; u.lang = v.lang; u.rate = sp ? .88 : 1; u.pitch = who === 'T' ? 1 : 1.25; return u; });
  soon = setTimeout(() => {
    let gap = 0, heard = false; const t0 = Date.now(); list.forEach(u => synth.speak(u));
    const look = setInterval(() => { // some phones do not say when a voice ends: look at it
      if (id !== told) return clearInterval(look);
      if (synth.speaking || synth.pending) { heard = true; gap = 0; } else if (heard ? ++gap > 2 : Date.now() - t0 > 2500) { clearInterval(look); end(heard); }
    }, 140);
  }, 60);
  return true;
};
// A board is a list of lines: "es | en", "left → right", "a ; b ; c", "# title", "- wrong", "= English", or a picture. *x* is yellow chalk, ~x~ is a hidden word
const chalk = (list, from) => {
  const put = t => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/~(.+?)~/g, '<i>$1</i>'), neu = j => j >= from ? ` neu" style="--d:${(j - from) * .4}s` : '';
  let out = '', rows = ''; const close = () => { if (rows) out += `<table>${rows}</table>`; rows = ''; };
  list.forEach((x, j) => {
    if (typeof x !== 'string') { close(); const [h, v = {}, st = ''] = PIC[x[0]](...x.slice(1)); out += `<div class="draw1${neu(j)}"><div class="pic" data-st="${st}" style="${Object.entries(v).map(([k, y]) => `${k}:${y}`).join(';')}">${h}</div></div>`; return; }
    if (/ → | ; /.test(x)) { rows += `<tr class="r${neu(j)}">${x.split(/ → | ; /).map(c => `<td>${put(c)}</td>`).join(x.includes(' → ') ? '<td class="to">→</td>' : '')}</tr>`; return; }
    close(); const m = /^([#=-]) (.+)$/.exec(x), [es, en] = (m ? m[2] : x).split(' | ');
    out += `<p class="${{ '#': 'h', '=': 'eng', '-': 'bad' }[m?.[1]] || 'sp'}${neu(j)}"><span${m && m[1] !== '-' ? '' : ' lang="es"'}>${put(es)}</span>${en ? `<small>${put(en)}</small>` : ''}</p>`;
  });
  close(); return out;
};
const more1 = x => typeof x === 'string' || x?.[0] === '+', onto = (a, x) => x == null ? a : typeof x === 'string' ? [...a, x] : x[0] === '+' ? [...a, ...x.slice(1)] : x;
const MOOD = { '?': 'ask', '!': 'yes', '*': 'wow', '-': 'no' };
let flow = true, klass = null; // flow: the lecture goes on by itself after each text. klass: the lecture that is on the screen
document.addEventListener('visibilitychange', () => { if (document.hidden) klass?.hold(); });

// The professor explains one idea at a time. A slide is [who, text, board, answers, board after the answer]
DRAW.class = s => {
  const L = ST[s.sid].why[s.n].class, me = run, got = {}; let i = Math.min(s.at || 0, L.length - 1), on = flow && hasVoice() && !S.prefs.mute, later = 0;
  frame('<div class="board"><div class="in"></div></div>', `${bubble('T', '', '')}<div class="opts long" hidden></div><div class="ctl"><button class="x" aria-label="One step back">${ic('back')}</button><button class="x play1"></button><small class="part"></small><button class="next">Next</button></div>`, 'lesson lecture');
  const board = $('.board', R), text = $('.in', board), box = $('.says', R), opts = $('.opts', R), [back, auto] = $$('.ctl .x', R), b = $('.ctl .next', R), stage = board.closest('.stage'), here = () => run === me && board.isConnected;
  const lines = (n, ans = got[n]) => L.slice(0, n + 1).reduce((a, x, j) => { const y = onto(a, x[2]); return x[4] && (j < n || ans) ? onto(y, x[4]) : y; }, []);
  const fit = () => { // first try: each line stays in one row. If the text is then too small, long lines can break
    const w = board.clientWidth - 16, h = board.clientHeight - 16, full = () => text.scrollHeight > h || [...text.children].some(x => x.offsetWidth > w), size = to => { let f = Math.min(46, w / 8); do text.style.fontSize = f + 'px'; while (full() && (f -= 1) > to); return f > to; };
    text.className = 'in row1'; if (!size(Math.max(20, w / 17))) { text.className = 'in'; size(12); }
  };
  const write = (list, from) => { text.innerHTML = chalk(list, from); fit(); };
  const set = v => { on = v; auto.innerHTML = ic(on ? 'hold' : 'run'); auto.setAttribute('aria-label', on ? 'Pause the lecture' : 'Play the lecture'); auto.hidden = !hasVoice(); };
  const talk = (id, mood, t) => { // the voice reads the text. Then the lecture goes on, if it plays by itself
    talkTo(box, id, mood, spa(t)); if (!on) return;
    const f = $('.face', box), was = tell(t, id, ok => {
      if (!here()) return; f.classList.remove('talks'); if (!ok) return set(false);
      if (on && opts.hidden) { const n = told; later = setTimeout(() => n === told && here() && go(1), 450); }
    });
    if (was) f.classList.add('talks'); else set(false);
  };
  const show = () => {
    clearTimeout(later); hush(); s.at = i;
    const [w, t, x, o, end] = L[i], q = !!o && !got[i], old = i ? lines(i - 1, true) : [], pct = run.seen = (run.i + i / L.length) / run.steps.length * 100;
    $('.rail i', R).style.width = $('.rail svg', R).style.left = pct + '%'; $('.ctl .part', R).textContent = `${i + 1} of ${L.length}`; back.disabled = !i; b.hidden = q; opts.hidden = !q; stage.classList.toggle('asks', q); stage.classList.toggle('open', q);
    write(lines(i), more1(x) ? old.length : x ? 0 : 99);
    if (q) {
      let tries = 0; opts.innerHTML = shuffle(range(o.length)).map(n => `<button class="opt" data-i="${n}">${spa(o[n][0])}</button>`).join('');
      $$('.opt', opts).forEach(y => y.onclick = () => {
        const n = +y.dataset.i, ok = !n; tries++; beep(ok); y.disabled = true; y.classList.add(ok ? 'right' : 'dim');
        if (ok) { got[i] = true; opts.hidden = true; b.hidden = false; stage.classList.remove('open'); b.focus({ preventScroll: true }); earn(tries > 1 ? 5 : 10); if (end) write(lines(i), more1(end) ? lines(i, false).length : 0); } else y.classList.add('shake');
        talk('T', ok ? 'yes' : 'no', o[n][1]);
      });
    } else b.focus({ preventScroll: true });
    talk(w[0], MOOD[w[1]] || '', t);
  };
  const go = d => { if (i + d >= L.length) { klass = null; return reward(10); } i += d; show(); };
  klass = {
    hold: () => { if (here() && on) { hush(); clearTimeout(later); $('.face', box).classList.remove('talks'); set(false); } },
    sound: () => { if (!here()) return; if (S.prefs.mute) set(false); else { flow = true; set(true); show(); } }
  };
  new ResizeObserver(() => here() && fit()).observe(board);
  back.onclick = () => go(-1); b.onclick = () => go(1); auto.onclick = () => { if (on) { flow = false; klass.hold(); } else if (S.prefs.mute) toggle(); else { flow = true; set(true); show(); } };
  set(on); show();
};

/* ---------- start ---------- */
addEventListener('touchstart', () => {}, { passive: true }); // iPhone shows the pressed state of a button only with a touch listener
R.addEventListener('focusout', () => setTimeout(() => scrollTo(scrollX, scrollY), 60)); // some iPhones do not move the page back when the keyboard closes
let seen = today(); // a phone keeps the page open for days: show the new day when the player comes back
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hush(); return; }
  const next = today() !== seen; seen = today();
  if (run) { if (next && $('.res', R)) { endRun(); open = null; go(''); } } else if (next || !at) { if (next) open = null; route(true); }
});
// A phone can close the app when it is in the background. The open lesson waits in the storage, and continues at the next start.
const COURSE_V = 4, OPEN = 'proxima-open', held = f => { try { return f(); } catch { return null; } };
document.addEventListener('visibilitychange', () => held(() => document.hidden && run && !$('.res', R) ? localStorage.setItem(OPEN, JSON.stringify({ v: COURSE_V, t: Date.now(), run })) : localStorage.removeItem(OPEN)));
const kept = held(() => JSON.parse(localStorage.getItem(OPEN))); held(() => localStorage.removeItem(OPEN));
route();
if (kept?.v === COURSE_V && kept.run?.steps && Date.now() - kept.t < 3 * 36e5) { run = kept.run; R.hidden = false; document.body.style.overflow = 'hidden'; step(); }

// The service worker saves all the files. A new version starts at the line, never in a lesson.
const sw = navigator.serviceWorker;
if (sw) {
  let had = !!sw.controller, reg = null; const swap = () => { if (!run && !at) reg?.waiting?.postMessage('go'); }, look = () => reg.update().catch(() => { /* no internet */ });
  sw.addEventListener('controllerchange', () => { if (had && !run) location.reload(); had = true; });
  sw.register('sw.js').then(r => { reg = r; swap(); look(); return sw.ready; }).then(() => { if (!saved) { saved = true; if (!run && !at) route(true); } }).catch(() => { /* this browser cannot save the app */ });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && reg) { swap(); look(); } });
}
navigator.storage?.persist?.().catch(() => {}); // ask the phone to keep the progress
}
