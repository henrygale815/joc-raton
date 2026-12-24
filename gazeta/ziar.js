/* Miezul ziarului: starea, sunetele, răsfoitul și ecranele dinainte și de după ziar. Textele sunt în continut.js. */
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const img = (n, alt = '', c = '') => `<img src="imagini/${n}" alt="${alt}"${c ? ` class="${c}"` : ''} draggable="false">`;
/* paginile, în ordinea din ziar: [cheia, numele, e de terminat?]. O pagină nouă se adaugă aici, iar trimiterile „pagina X” se refac singure. */
const LISTA = [
  ['prima', 'Prima pagină', 0], ['evadare', 'Evadarea, pas cu pas', 0], ['ce', 'CE a furat hoțul?', 1], ['operatiunea', 'Ce este Operațiunea T?', 0],
  ['anunturi', 'Mica publicitate', 1], ['jurnal', 'Jurnalul din Ajun', 0], ['cand', 'CÂND a venit hoțul?', 1], ['comic', 'Comic: Țara Șomnului', 1],
  ['concurs', 'Concurs: ce înseamnă T?', 1], ['tiparnita', 'Tiparnița', 0]];
const ORDINE = ['', ...LISTA.map(l => l[0])], NUME = ['', ...LISTA.map(l => l[1])], ULTIMA = LISTA.length;
const PAG = Object.fromEntries(ORDINE.map((k, i) => [k, i]));

/* ---------- starea: tot ce a făcut David, ținută minte pe iPad ---------- */
const CHEIE = 'gazeta-nr1-d';
const nou = () => ({ ecran: DEMO ? 'acasa' : 'poarta', p: 1, g: {}, semnT: 0, cio: 0, stampile: [],
  poarta: { rot: 0, cod: [], gres: 0, tip: 0, deschis: 0 }, cel: { ind: {}, rap: {}, tip: '', scris: 0, iar: 0, intrat: 0 },
  ce: { pas: 1, gasite: [], puse: [], nu: [], tip: 0, x: 38, y: 68 }, anunturi: [], cand: { ord: [3, 4, 0, 1, 2], pas: 1, tip: 0, rau: 0 }, hot: [],
  tiparnita: { pas: 'cere', rot: 0, cod: [], gres: 0, tip: 0, titlu: -1 }, palarie: 0, cap: '', ghiciri: [], note: false });
let S = nou();
const salveaza = () => { try { localStorage.setItem(CHEIE, JSON.stringify(S)); } catch (e) {} };
const reia = () => { try { return JSON.parse(localStorage.getItem(CHEIE)); } catch (e) { return null; } };
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const putinaMiscare = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- ciorna: ce pagini mai sunt de terminat ---------- */
const DE_FACUT = LISTA.filter(l => l[2]).map(l => l[0]);
const cadreCuHot = G.comic.cadre.filter(c => c.hot).length;
const tiparit = () => ['editie', 'medalie'].includes(S.tiparnita.pas);
const GATA = { ce: () => S.g.ce && S.g.cine, anunturi: () => S.anunturi.length === 4, cand: () => S.g.cand, comic: () => S.hot.length === cadreCuHot, concurs: () => S.g.dece,
  prima: () => tiparit(), tiparnita: () => tiparit() };
const gata = k => !GATA[k] || !!GATA[k]();
const ramase = () => DE_FACUT.filter(k => !gata(k));
const eticheta = k => tiparit() ? G.tiparit : gata(k) ? G.bun : G.deTerminat;
/* misiunea unei pagini stă mereu sus, deasupra locului în care se lucrează: capul lui Tenneșșee, eticheta și instrucțiunea */
const misiune = (t, k = ORDINE[S.p], c = '') => {
  const b = gata(k), n = Math.min(ULTIMA, PAG[k] + 1);
  return `<div class="mis ${b ? 'bun' : ''} ${c}" id="mis">${img('tennessee-cap.webp', 'Tenneșșee')}<div><b class="et ${b ? 'bun' : ''}">${eticheta(k)}</b><p id="mist" aria-live="polite">${cuPagini(t)}</p></div>${b && n !== S.p ? `<button class="btn mica" data-go="${n}">${G.urm.replace('{n}', n)}</button>` : ''}</div>`;
};
/* un text care se schimbă clipește o dată și rămâne scris cu cerneală proaspătă */
const schimba = (el, t) => { if (!el) return; el.innerHTML = t; el.classList.remove('nou-t'); void el.offsetWidth; if (t) el.classList.add('nou-t'); };
/* ștampila cade o singură dată, când pagina a devenit bună de tipar */
function stampileaza() {
  const k = ORDINE[S.p]; if (S.ecran !== 'ziar') return; capul();
  if (!DE_FACUT.includes(k) || !gata(k) || S.stampile.includes(k)) return;
  S.stampile.push(k); salveaza();
  setTimeout(() => { const F = $('#foaie'); if (!F || ORDINE[S.p] !== k) return; F.insertAdjacentHTML('beforeend', `<div class="cade"><span>${G.bun}</span></div>`); setTimeout(SFX.stampila, 180); setTimeout(SFX.bravo, 420); setTimeout(() => $('.cade')?.remove(), 1900); }, 500);
}

/* ---------- sunete făcute pe loc, fără fișiere ---------- */
let AC;
try { navigator.audioSession.type = 'playback'; } catch (e) {}   // pe iPad, vocea se aude și cu soneria oprită
const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) {} return AC; };
// pe iPad sunetul pornește abia când degetul se ridică prima dată, de aceea îl pregătim la orice atingere
['pointerup', 'touchend', 'click', 'keydown'].forEach(t => addEventListener(t, ac, { capture: true, passive: true }));
function tone(f, d, type, vol, delay = 0, slide) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02);
}
function noise(d, vol, f0, delay = 0, urca) {
  const a = ac(); if (!a) return;
  const b = a.createBuffer(1, Math.floor(a.sampleRate * d), a.sampleRate), x = b.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + delay;
  s.buffer = b; f.type = 'lowpass'; f.frequency.value = f0;
  if (urca) { g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(vol, t + d * .6); } else g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(.001, t + d);
  s.connect(f).connect(g).connect(a.destination); s.start(t);
}
/* T-ul de la pagina 4: 151 de miimi de secundă, 22050 de valori pe secundă, câte un octet fiecare */
const T_ROSTIT = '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';
const SFX = {
  clic: () => noise(.03, .25, 4000),
  clanc: () => { noise(.12, .6, 1800); tone(180, .35, 'square', .12); tone(1240, .5, 'triangle', .12, .03); },
  litera: () => { noise(.04, .4, 5000); tone(1700, .05, 'square', .04, .05); },
  gresit: () => tone(220, .22, 'sawtooth', .1, 0, 140),
  stampila: () => { noise(.25, .55, 600); tone(90, .2, 'sine', .4); },
  bravo: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'triangle', .18, i * .11)),
  pagina: () => noise(.32, .13, 2600),
  sforait: () => { noise(.8, .3, 420, 0, 1); tone(74, .8, 'sawtooth', .07); noise(.5, .1, 2400, 1); },
  tic: () => tone(2300, .035, 'square', .06), tac: () => tone(1500, .035, 'square', .06),
  tictac: n => { for (let i = 0; i < (n || 6); i++) tone(i % 2 ? 1500 : 2300, .035, 'square', .06, i * .42); },
  gong: () => { tone(392, 1.1, 'sine', .2); tone(784, .8, 'sine', .08); }, puf: () => noise(.2, .4, 900),
  clinc: () => { tone(2093, .5, 'sine', .14); tone(3136, .35, 'sine', .06, .03); },
  declic: () => { noise(.03, .5, 3200); noise(.05, .4, 1500, .07); tone(2600, .5, 'sine', .03, .1, 4200); },
  tuse: () => { noise(.12, .5, 700); noise(.16, .5, 500, .22); },
  buf: () => { noise(.3, .7, 260); tone(64, .3, 'sine', .5); },
  tipar: () => { for (let i = 0; i < 9; i++) { noise(.09, .4, 900, i * .42); tone(130, .12, 'square', .08, i * .42 + .1); noise(.14, .14, 3600, i * .42 + .2); } },
  /* o foaie: apasă tiparnița, foaia iese, apoi cade pe teanc */
  apasa: d => { noise(.09, .45, 900, d); tone(128, .13, 'square', .08, d + .08); tone(84, .16, 'sine', .22, d + .02); noise(.18, .15, 3600, d + .16); }, cade: d => { noise(.07, .3, 1500, d); noise(.12, .22, 420, d + .02); },
  sst: () => noise(1, .22, 7000, 0, 1),
  /* „T” și apoi „îîî”: întâi un T rostit cu adevărat, cu începutul vocalei lui (T_ROSTIT, o bucățică de sunet), care se topește în voce. Întoarce vocea, ca pagina 4 s-o oprească. */
  tiii: a => {
    const t = a.currentTime + .03, q = atob(T_ROSTIT), B = a.createBuffer(1, q.length, 22050), x = B.getChannelData(0), z = a.createBufferSource(), p = a.createGain();
    for (let i = 0; i < q.length; i++) x[i] = (q.charCodeAt(i) << 24 >> 24) / 128;
    z.buffer = B; p.gain.value = .5; z.connect(p).connect(a.destination); z.start(t);
    const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(), u = t + B.duration - .075;
    o.type = 'sawtooth'; o.frequency.setValueAtTime(205, u); o.frequency.linearRampToValueAtTime(190, u + .12); o.frequency.linearRampToValueAtTime(70, u + 9);
    f.type = 'lowpass'; f.frequency.setValueAtTime(1500, u); f.frequency.exponentialRampToValueAtTime(700, u + .09); g.gain.setValueAtTime(0, u); g.gain.linearRampToValueAtTime(.15, u + .02); g.gain.linearRampToValueAtTime(.12, u + .12);
    o.connect(f).connect(g).connect(a.destination); o.start(u); return o;
  },
  /* biletul care intră prin fantă și cade pe fundul cutiei */
  fanta: () => { noise(.26, .2, 3400, 0, 1); noise(.09, .5, 520, .34); tone(150, .16, 'sine', .4, .34, 95); },
  fuga: () => { for (let i = 0; i < 11; i++) { noise(.05, .26, 1100, i * .13); tone(i % 2 ? 170 : 140, .05, 'triangle', .16, i * .13); } },
  clopot: () => [0, .9].forEach(d => { tone(1318, 1.6, 'sine', .035, d); tone(2637, 1, 'sine', .014, d); }),
  miau: () => { tone(620, .32, 'sawtooth', .05, 0, 880); tone(880, .3, 'sawtooth', .05, .3, 520); },
};

/* ---------- vocea înregistrată a lui Tenneșșee (voce.js) ---------- */
const CLIPURI = {};   // înregistrările desfăcute, gata de pornit
const desface = (k, s) => CLIPURI[k] = CLIPURI[k] || new Promise((da, nu) => { const a = ac(); if (!a || !(s = s || (typeof VOCE !== 'undefined' && VOCE[k]?.s))) { nu(); return; } a.decodeAudioData(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, da, nu); });
let seAude = null;
const taceVocea = () => { try { seAude?.stop(); } catch (e) {} seAude = null; };
/* „merge” e chemat în clipa în care începe vocea. Dacă sunetul nu poate porni, e chemat oricum, ca imaginile să nu aștepte. */
function rosteste(k, merge, s) {
  taceVocea(); const a = ac(); let pornit = false; const hai = () => { if (!pornit) { pornit = true; merge(); } }, rezerva = setTimeout(hai, 700);
  Promise.all([desface(k, s), a && a.state !== 'running' ? a.resume() : 0]).then(([b]) => {
    clearTimeout(rezerva); if (!pornit) { const z = a.createBufferSource(), g = a.createGain(); g.gain.value = 1.5; z.buffer = b; z.connect(g).connect(a.destination); z.start(); seAude = z; } hai();
  }).catch(() => { delete CLIPURI[k]; clearTimeout(rezerva); hai(); });
}

/* ---------- găurile din știre se umplu pe măsură ce David termină paginile ---------- */
function gaura(id, dupa = '.') {
  const [q, a, pg] = G.gauri[id], n = PAG[pg];
  if (!S.g[id]) return `<span class="nb"><button class="gap${id === 'ce' && !Object.keys(S.g).length ? ' pulse' : ''}" data-go="${n}" aria-label="${q} Pagina ${n}">${q}</button></span>`;
  return `<span class="gap ok">${id === 'dece' ? `${a} (T = ${esc(S.g.dece)}, crede detectivul)` : a}</span>${dupa}`;
}
const cuPagini = t => t.replace(/\{pag:(\w+)\}/g, (_, k) => PAG[k]);
const cuGauri = t => t.replace(/\{(\w+)\}/g, (_, id) => gaura(id));
const umple = (id, v = 1) => { S.g[id] = v; salveaza(); };

/* cuvintele cu cratimă („Scrie-le”, „T-uri”) nu se rup la capăt de rând */
function leaga(n) {
  if (n.nodeType === 3) {
    if (!/\S-\S/.test(n.data) || n.parentElement?.closest('.nb,svg')) return;
    const f = document.createDocumentFragment(); n.data.split(/(\S+-\S+)/).forEach((t, i) => { if (i % 2) { const s = document.createElement('span'); s.className = 'nb'; s.textContent = t; f.append(s); } else if (t) f.append(t); }); n.replaceWith(f);
  } else if (n.nodeType === 1) [...n.childNodes].forEach(leaga);
}
new MutationObserver(m => m.forEach(x => x.addedNodes.forEach(leaga))).observe($('#loc'), { childList: true, subtree: true });

/* ---------- răsfoitul ---------- */
const IC = { lucru: '<path d="M3 13l1-3.500L11 2.500l2.500 2.500-7 7z"/>', bun: '<path d="M3 8.500l3.500 3.500L13 4.500"/>', lacat: '<path d="M3 7h10v7H3zM5 7V5a3 3 0 0 1 6 0v2"/>' };
const semnul = k => k === 'tiparnita' ? (tiparit() ? 'bun' : ramase().length ? 'lacat' : 'lucru') : gata(k) ? 'bun' : 'lucru';
const iconul = k => { const s = semnul(k); return `<svg class="s-${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[s]}</svg>`; };
const FOAIE = `<main class="paper" id="foaie"><div class="mast" id="mast"><b>GAZETA MIȘȘIȘȘIPPI</b><span><i class="et" id="stare"></i><span id="pag"></span></span></div><div id="scene"></div></main>`;
/* capul foii și butoanele de jos: se refac și când pagina se schimbă doar pe jumătate */
function capul() {
  if (S.ecran !== 'ziar' || !$('#foaie')) return;
  const k = ORDINE[S.p], b = gata(k); $('#pag').textContent = 'Nr. 1 · pagina ' + S.p; $('#mast').hidden = S.p === 1;
  $('#stare').textContent = eticheta(k); $('#stare').className = 'et ' + (b ? 'bun' : '');
  $('#nav').innerHTML = `<button class="arr" data-n="${S.p - 1}" ${S.p === 1 ? 'disabled' : ''} aria-label="Pagina dinainte">←</button>${LISTA.map(([q, t], i) => `<button data-n="${i + 1}" class="${semnul(q)}" ${S.p === i + 1 ? 'aria-current="page"' : ''} aria-label="Pagina ${i + 1}: ${t}. ${semnul(q) === 'bun' ? G.bun : G.deTerminat}">${i + 1}${iconul(q)}</button>`).join('')}<button class="arr" data-n="${S.p + 1}" ${S.p === ULTIMA ? 'disabled' : ''} aria-label="Pagina următoare">→</button>`;
  $$('#nav [data-n]').forEach(x => { x.onclick = () => mergi(+x.dataset.n); }); legaturi();
}
function deseneaza(dir) {
  salveaza(); oprireVideo(); taceVocea();
  const L = $('#loc'), z = S.ecran === 'ziar'; $('#nav').hidden = !z;
  if (!z) { L.innerHTML = ''; $('#nav').innerHTML = ''; ECRANE[S.ecran](L); }
  else {
    if (!$('#foaie')) { L.innerHTML = FOAIE; deget(); }
    PAGINI[ORDINE[S.p]](); capul(); stampileaza();
    if ($('#nav').scrollWidth > innerWidth) { const b = $('#nav [aria-current]'); $('#nav').scrollLeft = b.offsetLeft - innerWidth / 2 + 23; }
  }
  bara();
  if (dir) { const F = $('#foaie'); if (F) { F.classList.remove('inainte', 'inapoi'); void F.offsetWidth; F.classList.add(dir > 0 ? 'inainte' : 'inapoi'); } SFX.pagina(); scrollTo(0, 0); }
  adresa();
}
const legaturi = () => $$('#scene [data-go]').forEach(b => { b.onclick = () => mergi(+b.dataset.go); });
function mergi(n) { if (n < 1 || n > ULTIMA || (n === S.p && S.ecran === 'ziar')) return; $('.taietura')?.remove(); const d = S.ecran === 'ziar' ? n - S.p : 1; S.p = n; S.ecran = 'ziar'; deseneaza(d); }
const ecran = (e, p) => { S.ecran = e; if (p) S.p = p; deseneaza(e === 'ziar' ? 1 : 0); scrollTo(0, 0); };
function deget() {
  let x0, y0; const F = $('#foaie');
  F.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = e.touches.length > 1 || e.target.closest('.turn,.hold,.cam,.pz6,input') ? null : t.clientX; y0 = t.clientY; }, { passive: true });
  F.addEventListener('touchend', e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(t.clientY - y0)) mergi(S.p + (dx < 0 ? 1 : -1)); }, { passive: true });
}
addEventListener('keydown', e => { if (S.ecran !== 'ziar' || e.target.closest?.('input,.wheel') || $('.taietura')) return; if (e.key === 'ArrowRight') mergi(S.p + 1); if (e.key === 'ArrowLeft') mergi(S.p - 1); });

/* legături directe: #inceput, #celula, #stiri, #ciorna, #pagina-4, #final */
const ADRESE = { acasa: 'acasa', poarta: 'inceput', celula: 'celula', raport: 'raport', dezvaluire: 'dezvaluire', video: 'stiri', ciorna: 'ciorna', final: 'final' };
let taceAdresa = false;
function adresa() { const h = ADRESE[S.ecran] || 'pagina-' + S.p; try { if (location.hash !== '#' + h) { taceAdresa = true; history.replaceState(null, '', '#' + h); setTimeout(() => { taceAdresa = false; }, 50); } } catch (e) {} }
function dinAdresa() {
  const h = location.hash.slice(1), m = h.match(/^pagina-(\d+)$/);
  if (m && +m[1] >= 1 && +m[1] <= ULTIMA && (DEMO || S.cio)) { S.ecran = 'ziar'; S.p = +m[1]; return true; }
  const e = DEMO && Object.keys(ADRESE).find(k => ADRESE[k] === h); if (!e) return false;
  if (e === 'final') { totRezolvat(); S.g.unde = 1; S.tiparnita.pas = 'medalie'; } S.ecran = e; return true;
}
addEventListener('hashchange', () => { if (!taceAdresa && dinAdresa()) deseneaza(1); });

/* ---------- pentru părinți: cinci secunde pe caseta „Prețul” de pe prima pagină, și în varianta lui David ---------- */
function totRezolvat() {
  S.poarta.deschis = 1; S.cel.scris = 1; S.cio = 1; Object.assign(S.g, { ce: 1, cine: 1, cand: 1, dece: S.g.dece || 'timp' });
  S.ce = { ...S.ce, pas: 4, gasite: Object.keys(LUCRURI), puse: Object.keys(LUCRURI) }; S.anunturi = [1, 2, 3, 4]; S.cand = { ...S.cand, ord: [0, 1, 2, 3, 4], pas: 4 };
  S.hot = G.comic.cadre.map((c, i) => c.hot ? i : -1).filter(i => i >= 0); S.stampile = [...DE_FACUT];
}
const deLaCapat = () => { const n = S.note; S = nou(); S.note = n; ecran(S.ecran); };
function pentruParinti(el) {
  let t; const gata = () => clearTimeout(t), T = G.parinti;
  el.onpointerdown = () => { gata(); t = setTimeout(() => {
    document.body.insertAdjacentHTML('beforeend', `<div class="parinti" role="dialog" aria-modal="true" aria-labelledby="ptt"><div><h2 id="ptt">${T.titlu}</h2><p>${T.raspunsuri}</p><ul>${S.ghiciri.length ? S.ghiciri.map(r => `<li>${esc(r.t)}</li>`).join('') : `<li>${T.niciunul}</li>`}</ul><p>${T.text}</p><div class="row"><button class="btn blue mica" id="pnu">${T.nu}</button><button class="btn blue mica" id="pte">${T.termina}</button><button class="btn mica" id="pda">${T.da}</button></div></div></div>`);
    const D = $('.parinti'), inchide = () => D.remove(); $('#pnu').focus(); $('#pnu').onclick = inchide; $('#pda').onclick = () => { inchide(); deLaCapat(); };
    $('#pte').onclick = () => { inchide(); totRezolvat(); ecran('ziar', PAG.tiparnita); };
    D.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') inchide(); };
  }, 5000); };
  el.onpointerup = el.onpointerleave = el.onpointercancel = gata; el.oncontextmenu = e => e.preventDefault();
}

/* ---------- bara de lucru și notele: numai în machetă ---------- */
const BARA = [['Hârtiile', ['acasa'], () => ecran('acasa')],
  ['Paznicul', ['poarta'], () => { S.poarta = nou().poarta; ecran('poarta'); }],
  ['Celula', ['celula', 'raport', 'dezvaluire'], () => { S.cel = nou().cel; ecran('celula'); }],
  ['Știrile', ['video', 'ciorna'], () => { S.cio = 0; ecran('video'); }],
  ['Ziarul', ['ziar'], () => { S.cio = 1; ecran('ziar', 1); }],
  ['Sfârșitul', ['final'], () => { totRezolvat(); S.g.unde = 0; S.tiparnita = nou().tiparnita; ecran('ziar', PAG.tiparnita); }]];
function bara() {
  const B = $('#bara'); if (!DEMO) { B.hidden = true; $('#note').hidden = true; return; }
  B.innerHTML = `<b>Machetă</b>${BARA.map(([t, e], i) => `<button data-b="${i}" aria-pressed="${e.includes(S.ecran)}">${t}</button>`).join('')}<button class="dr" data-b="z">De la capăt</button><button data-b="n" aria-pressed="${S.note}">${S.note ? 'Ascunde notele' : 'Note'}</button>`;
  $$('#bara [data-b]').forEach(b => { b.onclick = () => {
    const k = b.dataset.b; SFX.clic();
    if (k === 'n') { S.note = !S.note; salveaza(); bara(); if (S.note) $('#note').scrollIntoView({ block: 'nearest' }); return; }
    if (k === 'z') deLaCapat(); else BARA[+k][2]();
  }; });
  const n = NOTE[S.ecran === 'ziar' ? ORDINE[S.p] : S.ecran], N = $('#note'); N.hidden = !S.note || !n;
  if (n) N.innerHTML = `<dl>${Object.entries(n).map(([k, v]) => `<dt>${k}</dt><dd>${cuPagini(v)}</dd>`).join('')}</dl>`;
}

/* ghinda: din desenul ăsta se face iconul de pe iPad (atelier/site/construieste.js) */
const GHINDA_SVG = `<svg viewBox="-150 -170 300 350" role="button" tabindex="0" aria-label="Ghinda. Ține apăsat și sforăie." id="gh"><defs><linearGradient id="gc" x2="1"><stop offset="0" stop-color="#e9b64c"/><stop offset=".45" stop-color="#ffe2a0"/><stop offset="1" stop-color="#a86f1c"/></linearGradient><linearGradient id="gk" x2="1"><stop offset="0" stop-color="#7b4f28"/><stop offset=".45" stop-color="#b98350"/><stop offset="1" stop-color="#4a2d14"/></linearGradient>
  <clipPath id="g1"><path d="M-160 -180H4L-14 -70L12 -20L-12 40L10 90L0 190H-160Z"/></clipPath><clipPath id="g2"><path d="M160 -180H4L-14 -70L12 -20L-12 40L10 90L0 190H160Z"/></clipPath>
  <g id="gg"><path d="M-84 -30C-92 66 -40 122 0 158C40 122 92 66 84 -30Z" fill="url(#gc)" stroke="#5e3d06" stroke-width="5"/><path d="M-104 -20C-110 -96 -52 -128 0 -128C52 -128 110 -96 104 -20Q0 18 -104 -20Z" fill="url(#gk)" stroke="#3a2412" stroke-width="5"/><path d="M-76 -46L-40 -116M-30 -30L2 -126M24 -28L46 -116M70 -38L84 -84M-98 -60Q0 -30 98 -60M-86 -92Q0 -66 86 -92" stroke="#3a2412" stroke-width="4" fill="none" opacity=".55"/><path d="M0 -128Q4 -150 24 -160" stroke="#3a2412" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-52 10Q-54 60 -22 98" stroke="#fff6da" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/></g></defs>
  <g id="gt"><use href="#gg" class="intreg"/><g class="st1" clip-path="url(#g1)"><use href="#gg"/></g><g class="dr1" clip-path="url(#g2)"><use href="#gg"/></g><path id="cr" d="M4 -128L-14 -70L12 -20L-12 40L10 90L0 156" fill="none" stroke="#fff3b0" stroke-width="7" stroke-linejoin="round" pathLength="100" stroke-dasharray="0 100"/></g></svg>`;

/* ---------- ce scrii de mână: cheia cu număr ---------- */
const cheita = n => `<svg class="cheita" viewBox="0 0 190 86" role="img" aria-label="O cheie desenată, cu numărul ${n}"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="44" cy="43" r="35"/><path d="M79 43H178M146 43V66M168 43V62"/></g><text x="44" y="${n > 9 ? 58 : 60}" text-anchor="middle" font-size="${n > 9 ? 42 : 48}" fill="currentColor">${n}</text></svg>`;

/* ---------- ecranele ---------- */
let oprireVideo = () => {};
const zboaraZiarul = (L, dupa) => { L.insertAdjacentHTML('beforeend', '<div class="zboara"><div>GAZETA<br>MIȘȘIȘȘIPPI</div></div>'); SFX.pagina(); setTimeout(SFX.pagina, 300); const Z = $('.zboara'); setTimeout(() => { if (Z.isConnected) dupa(); }, putinaMiscare ? 700 : 1700); };
const ECRANE = {
  /* numai în machetă: foile scrise de mână, care vin înaintea jocului */
  acasa(L) {
    const H = G.hartii, s = H.scrisoare, p = t => `<p>${t}</p>`;
    L.innerHTML = `<div class="ecran"><h1>${H.titlu}</h1><p class="mic" style="margin:0 0 14px">Foile le scrii tu, de mână. David nu vede ecranul ăsta: la el, jocul începe la poarta închisorii.</p><div class="hartii">
      <div><span class="unde">1. Cutia poștală</span><div class="hart">${s.slice(0, 4).map(p).join('')}<div class="qr">codul QR<br>cu filmul</div>${p(s[5])}<div class="josh"><span>${s[6]}</span><span class="chz">${cheita(G.poarta.cheie)}<small>${H.cheia}</small></span></div></div></div>
      <div><span class="unde">2. Foaia din brad, pe față</span><div class="hart f2">${p(H.fata[0])}${p(H.fata[1])}${p(H.fata[2])}<p class="cod">${incurca(G.poarta.parola, G.poarta.cheie)}</p>${p(H.fata[3])}</div></div>
      <div><span class="unde">Aceeași foaie, pe spate</span><div class="hart f3"><p class="tt3">${H.spate[0]}</p><ol>${H.spate[1].map(t => `<li>${t}</li>`).join('')}</ol><p class="cod">${incurca(G.tiparnita.parola, G.tiparnita.cheie)}</p><p class="chz2">${cheita(G.tiparnita.cheie)}</p>${p(H.spate[2])}<p style="text-align:right">${H.spate[3]}</p></div></div></div>
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn" id="m">Ia iPad-ul: poarta închisorii</button></div></div>`;
    $('#m').onclick = () => { SFX.clic(); S.poarta = nou().poarta; ecran('poarta'); };
  },
  /* știrile: vin după raport. Decorul e unul singur și nu se schimbă: Tenneșșee e pe un strat (POZE), iar pe perete e un ecran (G.stiri.ecran).
     La ce cuvânt se schimbă ceva scrie în G.video, la „scena”. Vocea e în voce.js; gura e un petic mic pus peste poză, iar cuvintele se aprind pe măsură ce se aud.
     O atingere trece la replica următoare. */
  video(L) {
    const GLAS = typeof VOCE !== 'undefined' ? VOCE : {}, V = G.video, banda = G.stiri.banda.map(t => `<i>${t}</i>`).join('');
    /* poza: [stânga, sus, lățimea], în % din ecran; apoi peticul cu gura, la fel, și 1 dacă pe petic gura e deschisă */
    const POZE = { 1: [[29.438, 18.333, 39.625], [43.568, 51.944, 5.104, 0]], 2: [[29.438, 18.333, 39.625], [43.203, 49.861, 5.729, 0]], 3: [[29.375, 19.111, 39.75], [44.453, 50.231, 6.849, 1]],
      4: [[29.438, 18.333, 58.375], [42.188, 50.231, 7.76, 1]], '5a': [[29.5, 18.556, 29.188], [44.036, 52.593, 4.479, 1]], 5: [[32.062, 32.111, 41.75]] };
    const loc = ([s, t, w]) => `left:${s}%;top:${t}%;width:${w}%`, E = G.stiri.ecran;
    L.innerHTML = `<div class="ecran"><div class="tv"><button class="ec" id="ec" aria-label="Mai departe"><span class="tele" id="tele"><span class="cadru stins" id="cd">${img('st-fond.jpg', 'Studioul de știri al Gazetei. Tenneșșee stă la birou, iar pe perete e un ecran.')}
      <span class="st-ec" aria-hidden="true">${Object.entries(E).map(([k, h]) => `<span class="st-${k}" data-e="${k}">${h}</span>`).join('')}</span>
      ${Object.entries(POZE).map(([k, [l, g]]) => `<span class="st-ps" data-p="${k}">${k === '4' ? '<i class="st-umbra"></i>' : ''}<img src="imagini/st-${k}.webp" alt="" style="${loc(l)}">${g ? `<img class="gura" src="imagini/v-gura-${parseInt(k)}.webp" alt="" style="${loc(g)}">` : ''}${k === '4' ? `<b class="st-semn">${G.stiri.semn}</b>` : ''}</span>`).join('')}
      <img class="st-lb" id="lb" src="imagini/st-laba.webp" alt="" style="${loc([0, 53.444, 24.375])}"></span><span class="st-tt" id="tt"></span></span><b class="direct">${G.stiri.direct}</b><span class="crawl" aria-hidden="true"><span>${banda}${banda}</span></span></button>
      <div class="sub" id="sb" aria-live="polite"></div><div class="st-bara"><u id="br"></u></div><div class="row" style="justify-content:center"><button class="btn blue" id="iar" hidden>Încă o dată</button><button class="btn" id="m">${S.cio ? 'Înapoi la ziar' : 'Mai departe'}</button></div></div></div>`;
    let i = 0, pas = 0, T = [], acum = {}; const peste = (s, f) => T.push(setTimeout(f, s * 1000)), stop = () => { cancelAnimationFrame(pas); T.forEach(clearTimeout); T = []; taceVocea(); };
    const clip = j => GLAS['v' + (j + 1)], cheie = j => 'v' + (j + 1), gura = d => { const g = POZE[acum.p]?.[1]; if (g) $('.st-ps.on .gura').classList.toggle('on', !!d === !!g[3]); };
    /* pune poza, ce se vede pe ecranul de pe perete și titlul de jos; ce nu e dat rămâne cum era */
    const pune = ([, p, e, t]) => {
      if (p && p !== acum.p) { const v = $('.st-ps.on'); $$('.st-ps.iese').forEach(x => x.classList.remove('iese')); if (v) { v.classList.replace('on', 'iese'); setTimeout(() => v.classList.remove('iese'), 170); } acum.p = p; $(`.st-ps[data-p="${p}"]`).classList.add('on'); gura(0); if (p === '4') SFX.pagina(); }
      if (e && e !== acum.e) { acum.e = e; $$('.st-ec>span').forEach(x => x.classList.toggle('on', x.dataset.e === e)); }
      if (t && t !== acum.t) { acum.t = t; $('#tt').innerHTML = `<i>GAZETA</i><b class="${t.startsWith('TENN') ? '' : 'r'}">${t}</b>`; }
    };
    /* fără voce, cuvintele se împart după lungime, cu o pauză mică la fiecare semn */
    const imparte = (W, d) => { const g = W.map(w => w.length + 2 + (/[.!?]$/.test(w) ? 7 : /[,:]$/.test(w) ? 3 : 0)), s = g.reduce((a, b) => a + b); let q = 0; return g.map(x => { const c = q / s * d; q += x; return c; }); };
    const INAINTE = [1.75, .8, .3, .35, .35], gataTot = () => S.cio ? ecran('ziar', 1) : ecran('ciorna'), aprinde = () => $('#cd').classList.remove('stins');
    const joaca = () => {
      stop(); const v = V[i], cd = $('#cd'); if (!cd) return;
      if (!v) { pune(['', '5', '', V[V.length - 1].scena.at(-1)[3]]); $('#lb').classList.add('on'); cd.classList.add('stins'); $('#br').style.cssText = 'width:100%'; $('#sb').textContent = 'Zzzzz...'; $('#iar').hidden = false; $('#m').classList.add('pulse2'); return; }
      const c = clip(i), W0 = v.replica.split(' '), d = c ? c.d : v.sec, cl = c ? c.c : imparte(W0, d), tot = INAINTE[i] + d; let q = -1;
      /* momentele replicii, fiecare la cuvântul lui */
      const M = v.scena.map(m => { q = W0.findIndex((w, j) => j > q && w.startsWith(m[0])); return [cl[q] ?? 0, m]; });
      V.slice(0, i).forEach(x => x.scena.forEach(pune)); if (i) aprinde(); else { pune(v.scena[0]); SFX.sforait(); peste(1.4, () => { SFX.clic(); aprinde(); }); } if (i === 1) SFX.gong();
      $('#sb').innerHTML = W0.map(w => `<span>${w}</span>`).join(' '); const W = $$('#sb>span');
      const br = $('#br'); br.style.cssText = `width:${i / V.length * 100}%`; void br.offsetWidth; br.style.cssText = `width:${(i + 1) / V.length * 100}%;transition:width ${tot}s linear`;
      const vorbeste = () => {
        const t0 = performance.now(); let k = 0; const bate = () => {
          const s = (performance.now() - t0) / 1000; while (k < M.length && s >= M[k][0] - .06) { pune(M[k][1]); if (M[k++][1][1] === '5') SFX.buf(); }
          const j = cl.findLastIndex(x => s >= x); gura(c ? c.g[Math.floor(s * 12)] === '1' : j >= 0 && s < d - .2 && s - cl[j] < W0[j].length * .075 && Math.floor(s * 7) % 2);
          W.forEach((w, n) => { w.className = n < j ? 'zis' : n === j ? 'ac' : ''; }); if (s < d && cd.isConnected) pas = requestAnimationFrame(bate); else { gura(0); W.forEach(w => { w.className = 'zis'; }); }
        }; bate();
      };
      peste(INAINTE[i], () => c ? rosteste(cheie(i), vorbeste, c.s) : vorbeste());
      /* la sfârșit doarme cu nasul pe birou, iar Archer stinge lampa */
      if (i === V.length - 1) { peste(tot + .1, SFX.sforait); peste(tot + .5, () => $('#lb').classList.add('on')); peste(tot + 1.7, () => { SFX.clic(); cd.classList.add('stins'); }); }
      peste(tot + (i === V.length - 1 ? 2.8 : .1), () => { i++; joaca(); });
    };
    const urm = () => { if (i >= V.length) gataTot(); else { i++; SFX.clic(); joaca(); } };
    oprireVideo = () => { stop(); oprireVideo = () => {}; };
    V.forEach((_, j) => { const c = clip(j); if (c) desface(cheie(j), c.s).catch(() => { delete CLIPURI[cheie(j)]; }); });
    $('#ec').onclick = urm; $('#m').onclick = () => S.cio ? gataTot() : urm(); $('#iar').onclick = () => { stop(); ecran('video'); };
    joaca();
  },
  /* ziarul e o ciornă: aici află David ce are de făcut */
  ciorna(L) {
    const T = G.ciorna, et = { lucru: `<i class="et">${G.deTerminat}</i>.`, bun: `<i class="et bun">${G.bun}</i>.` };
    L.innerHTML = `<div class="ecran cior-e"><h1>${T.titlu}</h1><div class="cior">${img('ciorna.jpg', 'Redacția. Paginile ziarului stau la uscat pe o sfoară. Tenneșșee arată spre ele, Archer stă cu aparatul la gât, iar David 2 se uită cu lupa.')}${T.nume.map((n, i) => `<b class="tu tu-${i}">${n}</b>`).join('')}</div>
      <div class="ciotx">${T.text.map(t => `<p>${t.replace(/\{(\w+)\}/g, (_, k) => et[k])}</p>`).join('')}</div><div class="row ciob"><p class="mic">${T.legenda}</p><button class="btn pulse2" id="m">${T.buton}</button></div></div>`;
    SFX.pagina(); $('#m').onclick = e => { e.currentTarget.disabled = true; S.cio = 1; salveaza(); SFX.bravo(); zboaraZiarul(L, () => ecran('ziar', 1)); };
  },
  /* finalul: se stinge lumina */
  final(L) {
    const T = G.final;
    L.innerHTML = `<div class="ecran"><div class="subnoapte" id="ft"><h1>${T.titlu}</h1><p class="povf">${T.text}</p><p class="et-i">${T.snur}</p></div><div class="noapte" id="no">${img('final-lumina.jpg', 'Redacția, seara. Tenneșșee doarme cu capul pe perna primită de la Moș Crăciun.')}<button class="snur" id="sn" aria-label="${T.snur}"><i></i></button></div></div>`;
    ['final-gol.jpg', 'final-geam.webp', 'final-sst.webp', 'final-palarie.webp', 'final-fuge.webp'].forEach(f => { new Image().src = 'imagini/' + f; });
    const N = $('#no'), sn = $('#sn'), F = $('#ft'); let y0 = null, vazut = 0, gataS = false, t0;
    const zice = t => { F.innerHTML = '<p class="et-i"></p>'; schimba(F.firstChild, t); };
    /* pe întuneric: camera goală, apoi ratonul, decupat pe forma geamului (final-geam.webp), ca să stea în spatele lui; deasupra, bezna cu lumina lanternei */
    const stinge = () => {
      if (gataS) return; gataS = true; SFX.clic(); sn.remove();
      N.innerHTML = `${img('final-gol.jpg', 'Aceeași cameră, pe întuneric')}<div class="geamul" id="ge" data-r="sst">${img('final-sst.webp', 'Mișșișșippi la geam, îmbrăcat în Moș, cu ceasul furat', 'r-sst')}${img('final-palarie.webp', '', 'r-palarie')}${img('final-fuge.webp', '', 'r-fuge')}${Array.from({ length: 14 }, (_, i) => `<i style="left:${45 + (i * 37 % 29)}%;animation-delay:${-(i * 53 % 40) / 10}s;animation-duration:${3 + i % 4 * .7}s"></i>`).join('')}</div><div class="bez" id="bz"></div>`;
      zice(T.lanterna); N.style.setProperty('--x', '50%'); N.style.setProperty('--y', '78%'); t0 = setTimeout(() => { if (!vazut) { SFX.tictac(8); zice(T.aude); } }, 9000);
      const misca = e => { const b = N.getBoundingClientRect(), x = (e.clientX - b.x) / b.width, y = (e.clientY - b.y) / b.height; N.style.setProperty('--x', x * 100 + '%'); N.style.setProperty('--y', y * 100 + '%'); if (!vazut && Math.hypot((x - .593) * 1.6, y - .3) < .16) prins(); };
      N.onpointerdown = N.onpointermove = misca;
    };
    /* prins în lumină: „Șșșș!”, își scoate căciula, se lasă sub pervaz, fuge prin fața geamului, apoi rămâne numai ninsoarea */
    const prins = () => {
      vazut = 1; clearTimeout(t0); N.onpointermove = N.onpointerdown = null; const R = $('#ge'), dupa = (s, f) => setTimeout(() => { if (R.isConnected) f(); }, s * 1000);
      $('#bz').classList.add('prins'); SFX.sst(); SFX.tictac(5); N.insertAdjacentHTML('beforeend', `<div class="sst">${T.sst}</div>`); F.innerHTML = '';
      dupa(2.4, () => { $('.sst').remove(); R.dataset.r = 'palarie'; SFX.clinc(); });
      dupa(4.1, () => { R.dataset.r = 'jos'; SFX.puf(); });
      dupa(4.9, () => { R.dataset.r = 'fuge'; SFX.fuga(); });
      dupa(6.9, () => { R.dataset.r = ''; SFX.clopot(); });
      dupa(8.6, () => { $('#bz').className = 'bez tot'; N.insertAdjacentHTML('beforeend', `<div class="gen"><b>${T.gata}</b><p>${T.numar2}</p><div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="zi">${T.inapoi}</button></div></div>`); SFX.gong(); $('#zi').onclick = () => ecran('ziar', 1); });
    };
    sn.onpointerdown = e => { y0 = e.clientY; try { sn.setPointerCapture(e.pointerId); } catch (x) {} }; sn.onpointermove = e => { if (y0 != null && e.clientY - y0 > 22) stinge(); }; sn.onpointerup = () => { y0 = null; }; sn.onclick = stinge;
  },
};
