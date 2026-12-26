/* Miezul ziarului: starea, sunetele, răsfoitul și ecranele dinainte și de după ziar. Textele sunt în continut.js. */
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const img = (n, alt = '', c = '') => `<img src="imagini/${n}" alt="${alt}"${c ? ` class="${c}"` : ''} draggable="false">`;
/* paginile, în ordinea din ziar: [cheia, numele, 1 = de terminat, 2 = de citit]. O pagină nouă se adaugă aici, iar trimiterile „pagina X” se refac singure. */
const LISTA = [
  ['prima', 'Prima pagină', 0], ['evadare', 'Evadarea, pas cu pas', 2], ['ce', 'CE a furat hoțul?', 1], ['operatiunea', 'Ce este Operațiunea T?', 2],
  ['anunturi', 'Mica publicitate', 1], ['jurnal', 'Jurnalul din Ajun', 2], ['cand', 'CÂND a venit hoțul?', 1], ['comic', 'Comic: Țara Șomnului', 1],
  ['concurs', 'Concurs: ce înseamnă T?', 1], ['tiparnita', 'Tiparnița', 0]];
const ORDINE = ['', ...LISTA.map(l => l[0])], NUME = ['', ...LISTA.map(l => l[1])], ULTIMA = LISTA.length;
const PAG = Object.fromEntries(ORDINE.map((k, i) => [k, i]));

/* ---------- starea: tot ce a făcut David, ținută minte pe iPad ---------- */
const CHEIE = 'gazeta-nr1-d';
const nou = () => ({ ecran: DEMO ? 'acasa' : 'poarta', p: 1, g: {}, semnT: 0, cio: 0, stampile: [], citite: [], terminat: 0, din: '', iglu: 0,
  poarta: { rot: 0, cod: [], gres: 0, tip: 0, deschis: 0 }, cel: { ind: {}, rap: {}, tip: '', scris: 0, iar: 0, intrat: 0, intr: [], pazn: [], gad: [] },
  ce: { pas: 1, gasite: [], puse: [], nu: [], tip: 0, luna: 0, x: 53.5, y: 24 }, anunturi: [], cand: { ord: [3, 4, 0, 1, 2], pas: 1, tip: 0, rau: 0 }, hot: [],
  tiparnita: { pas: 'cere', cheieOk: 0, cifre: [5, 5], rot: 0, cod: [], gres: 0, tip: 0, titlu: -1 }, palarie: 0, cap: '', ghiciri: [], note: false });
let S = nou();
const salveaza = () => { try { localStorage.setItem(CHEIE, JSON.stringify(S)); } catch (e) {} };
const reia = () => { try { return JSON.parse(localStorage.getItem(CHEIE)); } catch (e) { return null; } };
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const putinaMiscare = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- ciorna: ce pagini mai sunt de terminat ---------- */
const DE_FACUT = LISTA.filter(l => l[2]).map(l => l[0]);   // toate paginile care primesc ștampilă, în ordine
const cadreCuHot = G.comic.cadre.filter(c => c.hot).length;
const tiparit = () => ['editie', 'medalie'].includes(S.tiparnita.pas);
const GATA = { ce: () => S.g.ce && S.g.cine, anunturi: () => S.anunturi.length === 4, cand: () => S.g.cand, comic: () => S.hot.length === cadreCuHot, concurs: () => S.g.dece,
  prima: () => tiparit(), tiparnita: () => tiparit() };
const deCitit = k => LISTA[PAG[k] - 1][2] === 2;
/* o pagină ștampilată rămâne gata și când e jucată din nou */
const gata = k => S.stampile.includes(k) || (deCitit(k) ? S.citite.includes(k) : !GATA[k] || !!GATA[k]());
const ramase = () => DE_FACUT.filter(k => !gata(k));
const felul = k => gata(k) ? 'bun' : deCitit(k) ? 'alb' : '';   // culoarea etichetei: verde, albastru sau roșu
const eticheta = k => tiparit() ? G.tiparit : gata(k) ? G.bun : deCitit(k) ? G.deCitit : G.deTerminat;
/* paginile se deschid pe rând: a n-a, abia când toate cele dinainte sunt bune de tipar */
const deschisa = n => n < 2 || tiparit() || DE_FACUT.every(k => PAG[k] >= n || gata(k));
function eIncuiata(n) {
  const m = PAG[ramase()[0]], T = G.incuiata, aici = S.ecran === 'ziar' && S.p === m; if (!aici) mergi(m); else { SFX.gresit(); const b = $('#mis'); if (b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } }
  anunta((aici ? T[deCitit(ORDINE[m]) ? 'citit' : 'terminat'] : T.departe).replace('{n}', n).replace('{m}', m));
}
/* un bilet scurt, jos, deasupra numerelor de pagini; pleacă singur sau la o atingere */
let ceasBilet;
function anunta(t) {
  clearTimeout(ceasBilet); $('.biletel')?.remove(); document.body.insertAdjacentHTML('beforeend', `<button class="biletel" role="status">${img('tennessee-cap.webp')}<span>${t}</span></button>`);
  const B = $('.biletel'), gata = () => B.remove(), p = $('#pune')?.getBoundingClientRect(), r = B.getBoundingClientRect(); B.onclick = gata; ceasBilet = setTimeout(gata, 2500 + 75 * t.length);
  if (p && p.top < innerHeight - 60 && p.bottom > r.top - 8 && p.left < r.right && p.right > r.left) B.style.bottom = Math.round(innerHeight - p.top + 14) + 'px';   // nu stă peste ștampilă
}
/* jos, pe paginile de citit: întâi ștampila, apoi drumul spre pagina următoare */
const aproba = (k = ORDINE[S.p]) => `<div class="aproba">${gata(k) ? `<button class="btn mica" data-go="${PAG[k] + 1}">${G.urm.replace('{n}', PAG[k] + 1)}</button>` : `<button class="btn pune" id="pune"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4a7 7 0 0 1 7 7c0 4-3 5-3 10h7a4 4 0 0 1 4 4v5H5v-5a4 4 0 0 1 4-4h7c0-5-3-6-3-10a7 7 0 0 1 7-7Z"/><path d="M6 34h28" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg>${G.pune}</button>`}</div>`;
const lasaStampila = () => { const k = ORDINE[S.p], b = $('#pune'); if (b) b.onclick = () => { S.citite.push(k); salveaza(); PAGINI[k](); stampileaza(); }; };
/* misiunea unei pagini stă mereu sus, deasupra locului în care se lucrează: capul lui Tenneșșee, eticheta și instrucțiunea */
const misiune = (t, k = ORDINE[S.p], c = '') => {
  const b = gata(k), n = Math.min(ULTIMA, PAG[k] + 1); queueMicrotask(() => tineLoc(SPUSE[k]?.() || []));
  return `<div class="mis ${b ? 'bun' : ''} ${c}" id="mis">${img('tennessee-cap.webp', 'Tenneșșee')}<div><b class="et ${felul(k)}">${eticheta(k)}</b><p id="mist" aria-live="polite">${cuPagini(t)}</p></div>${b && n !== S.p ? `<button class="btn mica" data-go="${n}">${G.urm.replace('{n}', n)}</button>` : ''}</div>`;
};
/* un text care se schimbă clipește o dată și rămâne scris cu cerneală proaspătă; dacă îl spune Tenneșșee, sare toată căsuța lui */
const schimba = (el, t) => { if (!el) return; el.innerHTML = t; el.classList.remove('nou-t'); void el.offsetWidth; if (t) { el.classList.add('nou-t'); const c = el.closest('.mis,.sef'); if (c) atrage(c); } };

/* ---------- căsuța lui Tenneșșee: .mis în ziar și la roată, .sef în celulă ---------- */
/* când spune altceva: un mic salt, o clipă de galben aprins și un foșnet încet */
function atrage(c, mut) { c.classList.remove('salt'); void c.offsetWidth; c.classList.add('salt'); if (!mut) SFX.fosnet(); }
/* are de la început înălțimea celei mai lungi replici din locul acela, ca nimic de sub ea să nu se miște când se schimbă vorba.
   Mărimile vin din stil, nu din getBoundingClientRect, care le vede strâmbe cât se întoarce pagina.
   replici: { t: textul, h1: titlul de lângă ea, intr: întrebarea de deasupra, btn: 1 dacă are butonul spre pagina următoare } */
let replici = [];
function tineLoc(r) {
  if (r) replici = r; const b = $('.mis,.sef'), p = b?.querySelector('[aria-live]'); if (!p) return;
  const tot = b.closest('.cap-p') || b, c = tot.cloneNode(true), B = c.matches('.mis,.sef') ? c : c.querySelector('.mis'), P = B.querySelector('[aria-live]'), H = c.querySelector('h1'), I = B.querySelector('.intr'), h1 = H?.innerHTML, btn = B.querySelector('[data-go]');
  const mas = (e, k) => parseFloat(getComputedStyle(e)[k]), inalt = e => Math.ceil(mas(e, 'height')); b.style.minHeight = B.style.minHeight = tot.style.minHeight = c.style.minHeight = ''; B.classList.remove('salt'); c.style.cssText = `position:absolute;visibility:hidden;margin:0;width:${mas(tot, 'width')}px`; c.setAttribute('aria-hidden', 'true'); tot.after(c);
  let h = inalt(B), H0 = inalt(c); if (btn) btn.remove(); const alt = btn || Object.assign(document.createElement('button'), { className: 'btn mica', textContent: G.urm.replace('{n}', ULTIMA) });
  for (const x of replici) { if (H) H.innerHTML = x.h1 || h1; if (I && x.intr) I.innerHTML = x.intr; P.innerHTML = x.t; if (x.btn) B.append(alt); else alt.remove(); h = Math.max(h, inalt(B)); H0 = Math.max(H0, inalt(c)); }
  c.remove(); b.style.minHeight = h + 'px'; if (tot !== b) tot.style.minHeight = H0 + 'px';
}
addEventListener('resize', () => tineLoc()); document.fonts?.ready.then(() => tineLoc()); document.fonts?.addEventListener?.('loadingdone', () => tineLoc());
/* ștampila cade o singură dată, când pagina a devenit bună de tipar */
function stampileaza() {
  const k = ORDINE[S.p]; if (S.ecran !== 'ziar') return; capul();
  if (!DE_FACUT.includes(k) || !gata(k) || S.stampile.includes(k)) return;
  S.stampile.push(k); salveaza(); $('.biletel')?.remove();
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
/* un sunet înregistrat (SUNETE din voce.js), de fiecare dată puțin altfel; dacă nu se poate desface, „altfel” face unul pe loc */
function sunet(k, vol, altfel) {
  const a = ac(); if (!a) return;
  desface(k, typeof SUNETE !== 'undefined' ? SUNETE[k] : '').then(b => { const z = a.createBufferSource(), g = a.createGain(); g.gain.value = vol; z.playbackRate.value = .93 + Math.random() * .16; z.buffer = b; z.connect(g).connect(a.destination); z.start(); })
    .catch(() => { delete CLIPURI[k]; altfel(); });
}
const SFX = {
  clic: () => noise(.03, .25, 4000),
  clanc: () => { noise(.12, .6, 1800); tone(180, .35, 'square', .12); tone(1240, .5, 'triangle', .12, .03); },
  litera: () => { noise(.04, .4, 5000); tone(1700, .05, 'square', .04, .05); },
  gresit: () => tone(220, .22, 'sawtooth', .1, 0, 140),
  stampila: () => { noise(.25, .55, 600); tone(90, .2, 'sine', .4); },
  bravo: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'triangle', .18, i * .11)),
  /* o foaie de ziar adevărată (SUNETE din voce.js), de fiecare dată puțin altfel; dacă nu se poate desface, un foșnet făcut pe loc */
  pagina: () => sunet('foaie', .55, () => noise(.32, .13, 2600)),
  /* Tenneșșee spune altceva: aceeași foaie, abia auzită */
  fosnet: () => sunet('foaie', .17, () => noise(.2, .05, 2600)),
  /* la geam, pe întuneric: gheruțe pe sticlă, apoi un chicot. Amândouă încet, ca să nu sperie. */
  gheare: () => sunet('gheare', .8, () => [0, .3, .6].forEach(d => noise(.16, .05, 3000, d, 1))), chicot: v => sunet('chicot', v || .3, () => [0, .14, .28, .42].forEach(d => tone(700 - d * 300, .1, 'triangle', .04, d))),
  sforait: () => { noise(.8, .3, 420, 0, 1); tone(74, .8, 'sawtooth', .07); noise(.5, .1, 2400, 1); },
  tic: () => tone(2300, .035, 'square', .06), tac: () => tone(1500, .035, 'square', .06),
  tictac: (n, v = .06) => { for (let i = 0; i < (n || 6); i++) tone(i % 2 ? 1500 : 2300, .035, 'square', v, i * .42); },
  gong: () => { tone(392, 1.1, 'sine', .2); tone(784, .8, 'sine', .08); }, puf: () => noise(.2, .4, 900),
  clinc: () => { tone(2093, .5, 'sine', .14); tone(3136, .35, 'sine', .06, .03); },
  declic: () => { noise(.03, .5, 3200); noise(.05, .4, 1500, .07); tone(2600, .5, 'sine', .03, .1, 4200); },
  tuse: () => { noise(.12, .5, 700); noise(.16, .5, 500, .22); },
  buf: () => { noise(.3, .7, 260); tone(64, .3, 'sine', .5); },
  tipar: () => { for (let i = 0; i < 9; i++) { noise(.09, .4, 900, i * .42); tone(130, .12, 'square', .08, i * .42 + .1); noise(.14, .14, 3600, i * .42 + .2); } },
  /* o foaie: apasă tiparnița, foaia iese, apoi cade pe teanc */
  apasa: d => { noise(.09, .45, 900, d); tone(128, .13, 'square', .08, d + .08); tone(84, .16, 'sine', .22, d + .02); noise(.18, .15, 3600, d + .16); }, cade: d => { noise(.07, .3, 1500, d); noise(.12, .22, 420, d + .02); },
  sst: () => noise(1.2, .05, 5200, .1, 1),
  /* „îîî”-ul de la pagina 4: un bâzâit care coboară încet. Întoarce vocea, ca pagina s-o oprească. */
  iii: a => {
    const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(190, a.currentTime); o.frequency.linearRampToValueAtTime(70, a.currentTime + 9);
    f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = .12; o.connect(f).connect(g).connect(a.destination); o.start(); return o;
  },
  /* biletul care intră prin fantă și cade pe fundul cutiei */
  fanta: () => { noise(.26, .2, 3400, 0, 1); noise(.09, .5, 520, .34); tone(150, .16, 'sine', .4, .34, 95); },
  fuga: () => { for (let i = 0; i < 11; i++) { noise(.05, .12, 1100, i * .13); tone(i % 2 ? 170 : 140, .05, 'triangle', .08, i * .13); } },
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
  if (!S.g[id]) return `<span class="nb"><button class="gap${id === 'ce' && deschisa(n) && !Object.keys(S.g).length ? ' pulse' : ''}" data-go="${n}" aria-label="${q} Pagina ${n}">${q}</button></span>`;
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
const IC = { citit: '<path d="M8 4.500C6.500 3.300 4.500 3 2 3v9c2.500 0 4.500.300 6 1.500 1.500-1.200 3.500-1.500 6-1.500V3c-2.500 0-4.500.300-6 1.500zM8 4.500v9"/>', lucru: '<path d="M3 13l1-3.500L11 2.500l2.500 2.500-7 7z"/>', bun: '<path d="M3 8.500l3.500 3.500L13 4.500"/>', lacat: '<path d="M3 7h10v7H3zM5 7V5a3 3 0 0 1 6 0v2"/>' };
const semnul = k => gata(k) ? 'bun' : !deschisa(PAG[k]) ? 'lacat' : deCitit(k) ? 'citit' : 'lucru';
const starea = k => ({ bun: G.bun, lacat: G.incuiata.eticheta }[semnul(k)] || eticheta(k));
const iconul = k => { const s = semnul(k); return `<svg class="s-${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[s]}</svg>`; };
const FOAIE = `<main class="paper" id="foaie"><div class="mast" id="mast"><b>GAZETA MIȘȘIȘȘIPPI</b><span><i class="et" id="stare"></i><span id="pag"></span></span></div><div id="scene"></div></main>`;
/* capul foii și butoanele de jos: se refac și când pagina se schimbă doar pe jumătate */
function capul() {
  if (S.ecran !== 'ziar' || !$('#foaie')) return;
  const k = ORDINE[S.p]; $('#pag').textContent = 'Nr. 1 · pagina ' + S.p; $('#mast').hidden = S.p === 1;
  $('#stare').textContent = eticheta(k); $('#stare').className = 'et ' + felul(k);
  $('#nav').innerHTML = `${butonMeniu()}<button class="arr" data-n="${S.p - 1}" ${S.p === 1 ? 'disabled' : ''} aria-label="Pagina dinainte">←</button>${LISTA.map(([q, t], i) => `<button data-n="${i + 1}" class="${semnul(q)}" ${S.p === i + 1 ? 'aria-current="page"' : ''} aria-label="Pagina ${i + 1}: ${t}. ${starea(q)}">${i + 1}${iconul(q)}</button>`).join('')}<button class="arr" data-n="${S.p + 1}" ${S.p === ULTIMA ? 'disabled' : ''} aria-label="Pagina următoare">→</button>`;
  $$('#nav [data-n]').forEach(x => { x.onclick = () => mergi(+x.dataset.n); }); $('#nav .meniul').onclick = laMeniu; legaturi();
}
function deseneaza(dir) {
  salveaza(); oprireVideo(); taceVocea(); $('.biletel')?.remove(); $('.meniul.fix')?.remove();
  const L = $('#loc'), z = S.ecran === 'ziar'; $('#nav').hidden = !z;
  if (!z) { L.innerHTML = ''; $('#nav').innerHTML = ''; ECRANE[S.ecran](L); if (!['acasa', 'meniu'].includes(S.ecran) && (S.poarta.deschis || S.cel.intrat || S.cio)) { document.body.insertAdjacentHTML('beforeend', butonMeniu('fix')); $('.meniul.fix').onclick = laMeniu; } }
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
function mergi(n) { if (n < 1 || n > ULTIMA || (n === S.p && S.ecran === 'ziar')) return; if (!deschisa(n)) { eIncuiata(n); return; } $('.taietura')?.remove(); const d = S.ecran === 'ziar' ? n - S.p : 1; S.p = n; S.ecran = 'ziar'; deseneaza(d); }
const ecran = (e, p) => { S.ecran = e; if (p) S.p = p; deseneaza(e === 'ziar' ? 1 : 0); scrollTo(0, 0); };
function deget() {
  let x0, y0; const F = $('#foaie');
  F.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = e.touches.length > 1 || e.target.closest('.turn,.hold,.cam,.pz6,input') ? null : t.clientX; y0 = t.clientY; }, { passive: true });
  F.addEventListener('touchend', e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(t.clientY - y0)) mergi(S.p + (dx < 0 ? 1 : -1)); }, { passive: true });
}
addEventListener('keydown', e => { if (S.ecran !== 'ziar' || e.target.closest?.('input,.wheel') || $('.taietura')) return; if (e.key === 'ArrowRight') mergi(S.p + 1); if (e.key === 'ArrowLeft') mergi(S.p - 1); });

/* legături directe: #inceput, #celula, #stiri, #ciorna, #pagina-4, #final */
const ADRESE = { acasa: 'acasa', poarta: 'inceput', celula: 'celula', raport: 'raport', dezvaluire: 'dezvaluire', video: 'stiri', ciorna: 'ciorna', final: 'final', meniu: 'meniu' };
let taceAdresa = false;
function adresa() { const h = ADRESE[S.ecran] || 'pagina-' + S.p; try { if (location.hash !== '#' + h) { taceAdresa = true; history.replaceState(null, '', '#' + h); setTimeout(() => { taceAdresa = false; }, 50); } } catch (e) {} }
function dinAdresa() {
  const h = location.hash.slice(1), m = h.match(/^pagina-(\d+)$/);
  if (m && +m[1] >= 1 && +m[1] <= ULTIMA && (DEMO || (S.cio && deschisa(+m[1])))) { S.ecran = 'ziar'; S.p = +m[1]; return true; }
  const e = DEMO && Object.keys(ADRESE).find(k => ADRESE[k] === h); if (!e) return false;
  if (e === 'final' || e === 'meniu') { caDupaFinal(); S.terminat = +(e === 'meniu'); } S.ecran = e; return true;
}
addEventListener('hashchange', () => { if (!taceAdresa && dinAdresa()) deseneaza(1); });

/* ---------- pentru părinți: cinci secunde pe caseta „Prețul” de pe prima pagină, și în varianta lui David ---------- */
function totRezolvat() {
  S.poarta.deschis = 1; S.cel.scris = 1; S.cio = 1; Object.assign(S.g, { ce: 1, cine: 1, cand: 1, dece: S.g.dece || 'timp' });
  S.ce = { ...S.ce, pas: 4, gasite: Object.keys(LUCRURI), puse: Object.keys(LUCRURI) }; S.anunturi = [1, 2, 3, 4]; S.cand = { ...S.cand, ord: [0, 1, 2, 3, 4], pas: 4 };
  S.hot = G.comic.cadre.map((c, i) => c.hot ? i : -1).filter(i => i >= 0); S.stampile = [...DE_FACUT]; S.citite = DE_FACUT.filter(deCitit);
}
/* tot jocul, ca după SFÂRȘIT; așa se intră la cuprins și cu codul PUFU, spus bufniței */
function caDupaFinal() { totRezolvat(); S.g.unde = 1; S.iglu = 1; Object.assign(S.tiparnita, { pas: 'medalie', cheieOk: 1, titlu: Math.max(0, S.tiparnita.titlu) }); S.palarie = 2; S.terminat = 1; S.din = ''; }
const deLaCapat = () => { const n = S.note; S = nou(); S.note = n; ecran(S.ecran); };
/* din meniu, David ia jocul de la început; ce a scris despre T rămâne */
const iarDeLaInceput = () => { const { note, ghiciri } = S; S = { ...nou(), note, ghiciri }; ecran('poarta'); };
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
  ['Celula', ['celula', 'raport', 'dezvaluire'], () => { S.poarta.deschis = 1; S.cel = nou().cel; ecran('celula'); }],
  ['Știrile', ['video', 'ciorna'], () => { S.poarta.deschis = 1; S.cio = 0; ecran('video'); }],
  ['Ziarul', ['ziar'], () => { S.cio = 1; ecran('ziar', 1); }],
  ['Sfârșitul', ['final', 'meniu'], () => { totRezolvat(); S.g.unde = 0; S.tiparnita = nou().tiparnita; ecran('ziar', PAG.tiparnita); }]];
function bara() {
  const B = $('#bara'); if (!DEMO) { B.hidden = true; $('#note').hidden = true; return; }
  B.innerHTML = `<b>Machetă</b>${BARA.map(([t, e], i) => `<button data-b="${i}" aria-pressed="${e.includes(S.ecran)}">${t}</button>`).join('')}<button class="dr" data-b="z">De la capăt</button><button data-b="n" aria-pressed="${S.note}">${S.note ? 'Ascunde notele' : 'Note'}</button>`;
  $$('#bara [data-b]').forEach(b => { b.onclick = () => {
    const k = b.dataset.b; SFX.clic();
    if (k === 'n') { S.note = !S.note; salveaza(); bara(); if (S.note) $('#note').scrollIntoView({ block: 'nearest' }); return; }
    if (k === 'z') deLaCapat(); else BARA[+k][2]();
  }; });
  document.body.style.setProperty('--sus', B.offsetHeight + 'px');   // butonul de meniu stă sub bară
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

/* biletul ratonului: întreg în machetă, cu literele șterse în joc (parola și cheia sunt numai pe foaia adevărată). În semnătură, R-urile au virgulițele rămase de la Ș */
const biletul = (B, sters) => {
  const cod = (t, k) => sters ? [...t].map(() => '?').join(' ') : [...t].map((c, i) => { const n = incurca(c, k); return c === 'Ș' && n === 'R' ? '<span class="virg">R</span>' : n; }).join('');
  return `<div class="hart f3 bil-r ${sters ? 'intors' : ''}"><p class="tt3">${B.titlu}</p><p>${B.catre}</p><p class="${sters ? 'sters' : ''}">${B.lista.map(t => `<span class="nb">${sters ? '~ ~ ~ ~' : t}</span>`).join(' &nbsp; ')}</p><p>${B.parola}</p><p class="cod">${cod(G.tiparnita.parola, G.tiparnita.cheie)}</p><p>${B.cheie}</p><p class="cod">${cod(B.numar, B.mutat)}</p>${sters ? '' : `<p>${B.jos}</p>`}<p class="semn-r">${cod(B.semnat, B.mutat)}</p></div>`;
};

/* ---------- meniul: de oriunde, înapoi la orice a trecut deja ---------- */
const butonMeniu = (c = '') => S.terminat ? `<button class="meniul la-cuprins ${c}">← ${G.meniu.cuprins}</button>` : `<button class="meniul ${c}" aria-label="${G.meniu.buton}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>`;
const laMeniu = () => { SFX.pagina(); if (S.ecran !== 'meniu') S.din = S.ecran; ecran('meniu'); };
/* înainte de ziar, celula jucată din nou duce tot la știri; cât lucrează la ziar, înapoi la ziar. După SFÂRȘIT, orice parte rejucată duce înapoi la cuprins. */
const celulaDinNou = () => { S.cel = { ...nou().cel, iar: S.cio ? 1 : 0, scris: S.cel.scris }; ecran('celula'); };
const inCelula = () => S.terminat ? ecran('meniu') : S.cio ? celulaDinNou() : ecran('celula');
/* filmul din brad stă pe altă pagină, încuiat cu cheia din codul QR; pagina lui ține minte cheia pe iPad-ul pe care a fost văzut */
const FILM = '../camera2-7kq4x/', cheiaFilmului = () => { try { return localStorage.getItem('camera2-cheie'); } catch (e) { return null; } };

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
      <div><span class="unde">Aceeași foaie, pe spate</span>${biletul(H.spate)}</div></div>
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
    const INAINTE = [1.75, .8, .3, .35, .35], gataTot = () => ecran(S.terminat ? 'meniu' : S.cio ? 'ziar' : 'ciorna'), aprinde = () => $('#cd').classList.remove('stins');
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
    const T = G.ciorna, et = { lucru: `<i class="et">${G.deTerminat}</i>.`, citit: `<i class="et alb">${G.deCitit}</i>.`, bun: `<i class="et bun">${G.bun}</i>` };
    L.innerHTML = `<div class="ecran cior-e"><h1>${T.titlu}</h1><div class="cior">${img('ciorna.jpg', 'Redacția. Paginile ziarului stau la uscat pe o sfoară. Tenneșșee arată spre ele, Archer stă cu aparatul la gât, iar David 2 se uită cu lupa.')}${T.nume.map((n, i) => `<b class="tu tu-${i}">${n}</b>`).join('')}</div>
      <div class="ciotx">${T.text.map(t => `<p>${t.replace(/\{(\w+)\}/g, (_, k) => et[k])}</p>`).join('')}</div><div class="row ciob"><p class="mic">${T.legenda}</p><button class="btn pulse2" id="m">${T.buton}</button></div></div>`;
    SFX.pagina(); $('#m').onclick = e => { e.currentTarget.disabled = true; S.cio = 1; salveaza(); SFX.bravo(); zboaraZiarul(L, () => ecran('ziar', 1)); };
  },
  /* meniul, în ordinea jocului; după final e și ultimul ecran, cuprinsul */
  meniu(L) {
    const T = G.meniu, F = S.terminat;
    const C = [
      ['film', 1, img('st-camera.jpg') + '<i class="rec">03:07</i>', () => { const k = cheiaFilmului(); if (k && !DEMO) location.href = FILM + '?ziar#' + k; else anunta(DEMO ? T.filmDemo : T.filmNu); }],
      ['poarta', 1, img('poarta.jpg') + img('cel-b-doarme.webp', '', 'peste b'), () => { S.poarta = nou().poarta; ecran('poarta'); }],
      ['celula', S.poarta.deschis || S.cio, img('cel-celula.jpg') + img('cel-nevinovat.webp', '', 'peste r'), celulaDinNou],
      ['stiri', S.cel.scris || S.cio || F, img('st-fond.jpg') + img('st-2.webp', '', 'peste'), () => ecran('video')],
      ['ziar', S.cio, img('poza-zilei.jpg'), () => ecran('ziar', 1)],
      ['final', F, img('final-lumina.jpg'), () => ecran('final')],
    ].filter(c => c[1]);
    L.innerHTML = `<div class="ecran men-e"><h1>${F ? T.titluFinal : T.titlu}</h1><p class="povf">${F ? T.subFinal : T.sub}</p><div class="carti">${C.map(([k, , p], i) => `<button data-c="${i}"><span>${p}</span><b>${T[k][0]}</b><small>${T[k][1]}</small></button>`).join('')}</div>
      <div class="row jos-m">${F ? `<div class="psst"><p>${T.bilet[0]}</p><i>${T.bilet[1]}</i></div>` : ''}${S.din ? `<button class="btn blue mica" id="ina">${T.inapoi}</button>` : ''}<button class="btn mica" id="cap0">${T.capat}</button></div></div>`;
    $$('.carti [data-c]').forEach(b => { b.onclick = () => { SFX.clic(); C[+b.dataset.c][3](); }; });
    if ($('#ina')) $('#ina').onclick = () => { SFX.clic(); ecran(ECRANE[S.din] || S.din === 'ziar' ? S.din : 'poarta'); };
    $('#cap0').onclick = () => {
      SFX.clic(); document.body.insertAdjacentHTML('beforeend', `<div class="parinti sigur" role="dialog" aria-modal="true" aria-labelledby="sgt"><div><h2 id="sgt">${T.sigur}</h2><p>${T.sigur2}</p><div class="row"><button class="btn blue" id="snu">${T.nu}</button><button class="btn" id="sda">${T.da}</button></div></div></div>`);
      const D = $('.sigur'), gata = () => D.remove(); $('#snu').focus(); $('#snu').onclick = () => { SFX.clic(); gata(); }; $('#sda').onclick = () => { gata(); SFX.clanc(); iarDeLaInceput(); }; D.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') gata(); };
    };
  },
  /* finalul: se stinge lumina */
  final(L) {
    const T = G.final;
    L.innerHTML = `<div class="ecran"><div class="subnoapte" id="ft"><h1>${T.titlu}</h1><p class="povf">${T.text}</p><p class="et-i">${T.snur}</p></div><div class="noapte" id="no">${img('final-lumina.jpg', 'Redacția, seara. Tenneșșee doarme cu capul pe perna primită de la Moș Crăciun.')}<button class="snur" id="sn" aria-label="${T.snur}"></button></div></div>`;
    ['final-gol.jpg', 'final-geam.webp', 'final-sst.webp', 'final-palarie.webp', 'final-fuge.webp'].forEach(f => { new Image().src = 'imagini/' + f; });
    ['gheare', 'chicot'].forEach(k => { if (typeof SUNETE !== 'undefined') desface(k, SUNETE[k]).catch(() => { delete CLIPURI[k]; }); });
    const N = $('#no'), sn = $('#sn'), F = $('#ft'); let y0 = null, vazut = 0, gataS = false, t0;
    /* luminițele din brad, în % din poză; culorile vin pe rând */
    const LUMINITE = [[87, 37.8], [85.7, 42.3], [88.1, 43], [84.2, 47.2], [86.7, 48], [89.7, 48.8], [82.7, 53.6], [85.5, 54.3], [88.6, 53.6], [91.4, 55.8], [81, 60], [84.2, 60.7], [87.4, 60.2], [90.6, 61.4], [93.2, 63.2], [79.7, 67], [83, 67.8], [86.6, 67.1], [90.1, 68.2], [94, 68.2]];
    const zice = t => { F.innerHTML = '<p class="et-i"></p>'; schimba(F.firstChild, t); };
    /* pe întuneric: camera goală, apoi ratonul, decupat pe forma geamului (final-geam.webp), ca să stea în spatele lui; deasupra, bezna cu lumina lanternei */
    const stinge = () => {
      if (gataS) return; gataS = true; SFX.clic(); sn.remove();
      N.innerHTML = `${img('final-gol.jpg', 'Aceeași cameră, pe întuneric')}<div class="geamul" id="ge" data-r="sst">${img('final-sst.webp', 'Mișșișșippi la fereastră, îmbrăcat în Moș, cu ceasul furat', 'r-sst')}${img('final-palarie.webp', '', 'r-palarie')}${img('final-fuge.webp', '', 'r-fuge')}${Array.from({ length: 14 }, (_, i) => `<i style="left:${45 + (i * 37 % 29)}%;animation-delay:${-(i * 53 % 40) / 10}s;animation-duration:${3 + i % 4 * .7}s"></i>`).join('')}</div><div class="bez stinsa" id="bz"></div><div class="lumb" aria-hidden="true">${LUMINITE.map(([x, y], i) => `<i class="c${i % 4}" style="left:${x}%;top:${y}%;animation-delay:${-(i * 37 % 50) / 10}s"></i>`).join('')}</div>`;
      /* întâi numai întuneric și luminițele din brad; se aud gheruțe, apoi un chicot; abia după aceea se aprinde lanterna, îndreptată spre Archer */
      F.innerHTML = ''; const cat = (s, f) => setTimeout(() => { if (N.isConnected && $('#bz') && !vazut) f(); }, s * 1000);
      N.style.setProperty('--x', '52.4%'); N.style.setProperty('--y', '66%'); cat(1.6, () => { SFX.gheare(); zice(T.aude); }); cat(5.8, () => SFX.chicot(.3)); cat(8.2, aprinde);
    };
    /* lanterna; dacă nu-l găsește, ratonul mai zgârie o dată */
    const aprinde = () => {
      SFX.declic(); $('#bz').classList.remove('stinsa'); zice(T.lanterna); const iar = () => { t0 = setTimeout(() => { if (vazut || !N.isConnected) return; SFX.gheare(); setTimeout(() => { if (!vazut && N.isConnected) SFX.chicot(.3); }, 3600); iar(); }, 12000); }; iar();
      const misca = e => { const b = N.getBoundingClientRect(), x = (e.clientX - b.x) / b.width, y = (e.clientY - b.y) / b.height; N.style.setProperty('--x', x * 100 + '%'); N.style.setProperty('--y', y * 100 + '%'); if (!vazut && Math.hypot((x - .593) * 1.6, y - .3) < .16) prins();  else if (e.type === 'pointerdown' && !vazut && Math.abs(x - .524) < .075 && y > .5 && y < .86) { SFX.clic(); zice(T.archer); } };
      N.onpointerdown = N.onpointermove = misca;
    };
    /* prins în lumină: „Șșșș!”, își scoate căciula, se lasă sub pervaz, fuge prin fața geamului, apoi rămâne numai ninsoarea */
    const prins = () => {
      vazut = 1; clearTimeout(t0); N.onpointermove = N.onpointerdown = null; const R = $('#ge'), dupa = (s, f) => setTimeout(() => { if (R.isConnected) f(); }, s * 1000);
      $('#bz').classList.add('prins'); SFX.sst(); SFX.tictac(5, .025); N.insertAdjacentHTML('beforeend', `<div class="sst">${T.sst}</div>`); F.innerHTML = '';
      dupa(2.4, () => { $('.sst').remove(); R.dataset.r = 'palarie'; SFX.chicot(.22); });
      dupa(4.1, () => { R.dataset.r = 'jos'; noise(.2, .14, 900); });
      dupa(4.9, () => { R.dataset.r = 'fuge'; SFX.fuga(); });
      dupa(6.9, () => { R.dataset.r = ''; SFX.clopot(); });
      dupa(8.6, () => { $('#bz').className = 'bez tot'; N.insertAdjacentHTML('beforeend', `<div class="gen"><b>${T.gata}</b><p>${T.numar2}<small>${T.numar2b}</small></p><div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="zi">${T.inapoi}</button></div></div>`); SFX.gong(); S.terminat = 1; S.din = ''; salveaza(); $('#zi').onclick = () => { SFX.clic(); ecran('meniu'); }; });
    };
    sn.onpointerdown = e => { y0 = e.clientY; try { sn.setPointerCapture(e.pointerId); } catch (x) {} }; sn.onpointermove = e => { if (y0 != null && e.clientY - y0 > 22) stinge(); }; sn.onpointerup = () => { y0 = null; }; sn.onclick = stinge;
  },
};
