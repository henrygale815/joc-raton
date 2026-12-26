/* Episodul 1: celula, raportul și dezvăluirea. Textele sunt în continut.js (G.celula, G.raport, G.dezvaluire), aici sunt numai mecanismele. */

/* ---------- vocile: deocamdată o bâiguială. Sus e subțire, jos e groasă și înfundată, ca dintr-un palton. ---------- */
function voce(t, cine) {
  const n = Math.min(15, Math.ceil(t.replace(/[^\p{L}]/gu, '').length / 2.3));
  const [f, l, ton, vol] = { sus: [330, 130, 'triangle', .17], jos: [150, 45, 'sine', .3], paznic: [235, 60, 'sawtooth', .05] }[cine] || [0];
  if (f) for (let i = 0; i < n; i++) { const a = f + Math.random() * l; tone(a, .085, ton, vol, i * .092, a * (.82 + Math.random() * .36)); }
}
const deschis = k => !!S.cel.ind[G.raport.goluri[k][0]];
const cateDeschise = () => Object.keys(G.raport.goluri).filter(deschis).length;

/* ---------- replicile: una câte una. Fiecare așteaptă o atingere, pe raton, pe balon sau oriunde în scenă; săgeata de pe balon arată că mai urmează ceva. ---------- */
let vorba = 0, ceasGura, urmatoarea = null, pornitDe = null;   // pornitDe: butonul (sau locul) de la care a început dialogul, cât timp mai are ceva de spus
const opreste = () => { vorba++; clearTimeout(ceasGura); urmatoarea = pornitDe = null; };
const faraBaloane = () => $$('#sc .bal').forEach(b => b.classList.remove('on', 'urm'));
const taci = () => { opreste(); faraBaloane(); poza('nevinovat'); };
const poza = p => { const s = $('#sc'); if (s) s.dataset.poza = p; };
function balon(cine, t, urmeaza) {
  const b = $(`#sc .bal.b-${cine}`); if (!b) return; const e = b.firstElementChild; e.textContent = t; b.classList.remove('on'); b.style.width = '';
  // balonul se strânge pe text, nu rămâne lat cât maximul
  const r = document.createRange(); r.selectNodeContents(e); const lat = Math.max(...[...r.getClientRects()].map(x => x.width)), c = getComputedStyle(b);
  if (lat > 0) b.style.width = Math.ceil(lat + 2 + parseFloat(c.paddingLeft) * 2 + parseFloat(c.borderLeftWidth) * 2) + 'px';
  void b.offsetWidth; b.classList.add('on'); b.classList.toggle('urm', urmeaza);
}
/* gata: ce se întâmplă la atingerea de după ultima replică; dacă nu e nimic, ultimul balon nu mai are săgeată */
function vorbeste(linii, gata, fel, de) {
  taci(); pornitDe = de || null; const n = vorba, sc = $('#sc'); let i = 0;
  const pas = () => {
    if (n !== vorba || !sc.isConnected) return;
    if (i === linii.length) { taci(); gata?.(); return; }
    const mut = linii[i][0] === 'tace', cine = mut ? 'jos' : linii[i][0], t = mut ? '...' : linii[i][1], ecou = cine === 'jos' && linii[i - 1]?.[0] === 'sus'; i++;
    clearTimeout(ceasGura); $$('#sc .urm').forEach(b => b.classList.remove('urm')); if (!ecou) faraBaloane();   // ecoul se așază lângă vorba de sus; orice altceva începe pe loc curat
    const urmeaza = i < linii.length || !!gata; if (!urmeaza) pornitDe = null;
    balon(cine, t, urmeaza); poza('nevinovat'); if (mut || cine === 'paznic') { voce(mut ? '' : t, cine); return; }
    voce(t, cine); poza(fel || 'vorbeste'); ceasGura = setTimeout(() => { if (n === vorba) poza('nevinovat'); }, 500 + 60 * Math.min(30, t.length));   // gura se oprește, vorba rămâne
  };
  urmatoarea = pas; pas();
}
/* butonul care a pornit un dialog, apăsat din nou, duce la replica următoare, nu o ia de la început */
const continua = de => { if (!urmatoarea || !pornitDe || pornitDe !== de) return false; urmatoarea(); return true; };
const sefulZice = t => schimba($('#zs'), t);

/* locurile în care se ascunde câte un indiciu. La fereastră sunt două: gratiile și urmele. */
const LOCURI = ['geam', 'tort', 'scris', 'afis', 'paznic', 'gadila'];
const facut = k => !!(k === 'geam' ? S.cel.ind.geam && S.cel.ind.urme : S.cel.ind[k]);
let acum = null;   // indiciul văzut de aproape
let ajutor = false;   // semnele ? apar numai după „Întreabă-l pe Tenneșșee” și dispar la următorul indiciu găsit
/* de aproape, sus stă mereu o întrebare; când indiciul e găsit, în locul ei apare bifa */
const bifat = t => { const e = $('#intr'); if (e && !e.classList.contains('bun')) { e.innerHTML = t; e.classList.add('bun'); } };
/* un indiciu e gata: se deschid rândurile lui din raport */
function gasit(k) {
  if (S.cel.ind[k]) return; S.cel.ind[k] = 1; ajutor = false; salveaza(); SFX.bravo(); punctele(); if (acum && facut(acum)) bifat(G.celula.gasitSus); if (!acum) semne();
  const b = $('#rap'); if (b) { b.classList.remove('sare'); void b.offsetWidth; b.classList.add('sare'); }
}
const punctele = () => { const p = $('#pct'); if (p) p.innerHTML = Object.keys(G.raport.goluri).map(k => `<i class="${deschis(k) ? 'on' : ''}"></i>`).join(''); };

/* ---------- celula ---------- */
const ZONE = [['geam', 5, 6, 23.5, 57, 'Fereastra'], ['calendar', 34, 21, 9, 24, 'Calendarul'], ['afis', 58.4, 14, 13, 35.5, 'Afișul'], ['tort', 58.5, 50, 14, 14, 'Tortul'], ['scris', 28.5, 55, 12, 12.5, 'Perna'], ['paznic', 85.5, 42, 9.5, 37, 'Paznicul'],
  ['usa', 73.5, 14, 10.5, 34, 'Ușa'], ['ciorap', 77, 48, 5, 21, 'Ciorapul'], ['ghirlanda', 41, 4, 22, 11, 'Ghirlanda'], ['pat', 8, 70, 27, 27, 'Patul']];
const GLUME = ['usa', 'ciorap', 'ghirlanda', 'pat'];
const inCadru = (x, y, w, h) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
const CODITE = '<svg class="v" viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M3 0L18 39L37 0"/></svg><svg class="o" viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M40 4L1 20L40 36"/></svg>';
const baloane = () => ['sus', 'jos', 'paznic'].map(c => `<div class="bal b-${c}" aria-live="polite"><span></span>${CODITE}</div>`).join('');
const suspectul = () => ['nevinovat', 'vorbeste', 'gadilat'].map(p => img(`cel-${p}.webp`, '', p)).join('');
/* sus: Tenneșșee, cu ce are de spus (și, la nevoie, un buton lângă el); „alegeri” sunt butoanele. De aproape, ele stau chiar în imagine (inPoza).
   spuse: tot ce mai poate spune aici, ca să-și păstreze căsuța înălțimea */
const jos = (text, butoane, langa = '', spuse = []) => {
  queueMicrotask(() => { const c = $('.sef'); if (!c) return; tineLoc(spuse.filter(Boolean).flatMap(t => c.querySelector('.intr') ? [{ t, intr: G.celula.intrebare }, { t, intr: G.celula.gasitSus }] : [{ t }])); atrage(c, true); });
  return `<div class="jos-cel"><div class="sef">${img('tennessee-cap.webp', 'Tenneșșee')}<div><p id="zs" aria-live="polite">${text}</p></div>${langa}</div><div class="alegeri" id="al">${butoane}</div></div>`;
};

const POZE_CEL = ['cel-zapada.jpg', 'cel-tort.jpg', 'cel-afis.jpg', 'cel-b-doarme.webp', 'cel-b-saluta.webp', 'cel-b-lesina.webp', 'cel-gata.webp', 'cel-gol.jpg', 'cel-u-pila.webp', 'cel-u-lingura.webp', 'cel-u-periuta.webp', 'cel-u-morcov.webp', 'cel-u-pieptan.webp'];
Object.assign(ECRANE, {
  celula(L) {
    POZE_CEL.forEach(f => { new Image().src = 'imagini/' + f; });
    L.innerHTML = `<div class="ecran cel"><div class="scena" id="sc"></div><div id="sj"></div></div>`;
    $('#sc').addEventListener('click', e => { if (urmatoarea && !e.target.closest('button')) { SFX.clic(); urmatoarea(); } });
    camera();
    if (!S.cel.intrat) { S.cel.intrat = 1; salveaza(); setTimeout(() => { if ($('#ins')) vorbeste(G.celula.intrare); }, 700); }
  },
  raport(L) { raportul(L); },
  dezvaluire(L) { dezvaluie(L); },
});

const inPoza = () => { const a = $('#al'); a.classList.add('in-poza'); $('#sc').append(a); };

/* de departe: ✓ unde a găsit tot; ? unde mai e ceva de găsit, numai dacă a cerut ajutor */
function semne() {
  const n = LOCURI.filter(facut).length, pune = (e, k) => { if (!e) return; e.classList.toggle('gata', facut(k)); e.classList.toggle('cauta', ajutor && LOCURI.includes(k) && !facut(k)); };
  $$('#sc>.zona').forEach(e => pune(e, e.dataset.z)); $('#ins')?.classList.toggle('gata', facut('gadila')); $('#gad')?.classList.toggle('cauta', ajutor && !facut('gadila')); $('#gad')?.classList.toggle('pus', facut('gadila'));   // gâdilatul e pe butonul lui, nu pe raton $('#rap')?.classList.toggle('pulse2', n === LOCURI.length);
  return n;
}
function camera() {
  const T = G.celula, sc = $('#sc'), n = LOCURI.filter(facut).length; opreste(); acum = null;
  sc.className = 'scena'; sc.dataset.poza = 'nevinovat';
  sc.innerHTML = `${img('cel-celula.jpg', T.alt, 'fundal')}<span class="semn-mic">${SEMNT}</span>
    ${ZONE.map(([k, x, y, w, h, n]) => `<button class="zona" data-z="${k}" style="${inCadru(x, y, w, h)}" aria-label="${n}"></button>`).join('')}
    <span class="umbra-s"></span><button class="ins" id="ins" aria-label="Cel din celulă">${suspectul()}</button>${baloane()}${S.cel.iar && !S.terminat ? `<button class="b-ina" id="zi">← ${T.ziar}</button>` : ''}<button class="b-ina dr" id="rap">${T.raport}<span class="pct" id="pct"></span></button>`;
  $('#sj').innerHTML = jos(!n ? T.intro : n < LOCURI.length ? T.stadiu.replace('{n}', n) : T.stadiuTot,
    `<b class="et-al">${T.intreaba}</b>${T.intrebari.map(([q], i) => `<button class="chip ${S.cel.intr.includes(i) ? 'pus' : ''}" data-q="${i}">${q}</button>`).join('')}<button class="chip" id="gad">${T.gadila[0]}</button>`, `<button class="hint" id="sef">${T.sef}</button>`,
    [T.intro, T.stadiu, T.stadiuTot, ...Object.values(T.glume), ...Object.entries(T.sfaturi).map(([k, t]) => k === 'toate' ? t : `${t} ${T.unde}`), ...T.gadila[1].map(v => v[1])]);
  punctele(); semne();
  /* de fiecare dată râde altfel: întâi varianta care e indiciu, apoi toate celelalte, pe sărite, și abia după aceea se repetă */
  const gad = $('#gad'), gadila = () => {
    if (continua(gad)) return; const V = T.gadila[1], C = S.cel; let ramase = V.map((_, k) => k).filter(k => k && !C.gad.includes(k)); if (!ramase.length) { C.gad = C.gad.slice(-1); ramase = V.map((_, k) => k).filter(k => k && !C.gad.includes(k)); }
    const k = C.ind.gadila ? ramase[Math.floor(Math.random() * ramase.length)] : 0; if (k) C.gad.push(k); salveaza();
    gad.classList.remove('arata'); SFX.puf(); vorbeste(V[k][0], () => sefulZice(V[k][1]), 'gadilat', gad); gasit('gadila'); gad.classList.add('pus');
  };
  gad.onclick = gadila;
  /* ratonul atins duce vorba mai departe; când nu vorbește nimeni, se aprind o clipă întrebările de jos */
  $('#ins').onclick = () => { SFX.clic(); if (urmatoarea) { urmatoarea(); return; } const a = $('#al'); a.classList.remove('hai'); void a.offsetWidth; a.classList.add('hai'); };
  const apasat = b => { const i = +b.dataset.q; b.classList.add('pus'); if (!S.cel.intr.includes(i)) S.cel.intr.push(i); salveaza(); };
  $$('#al [data-q]').forEach(b => b.onclick = () => { if (continua(b)) return; apasat(b); vorbeste(T.intrebari[+b.dataset.q][1], null, '', b); });
  $$('.zona').forEach(b => b.onclick = () => {
    const k = b.dataset.z; b.classList.remove('arata');
    if (GLUME.includes(k)) { SFX.clic(); taci(); sefulZice(T.glume[k]); return; }
    SFX.pagina(); aproape(k);
  });
  $('#rap').onclick = () => { SFX.pagina(); ecran('raport'); };
  if ($('#zi')) $('#zi').onclick = () => ecran('ziar');
  $('#sef').onclick = () => {
    SFX.clic(); const k = ['geam', 'urme', 'tort', 'scris', 'afis', 'paznic', 'gadila'].find(x => !S.cel.ind[x]) || 'toate';
    ajutor = k !== 'toate'; semne(); sefulZice(T.sfaturi[k] + (ajutor ? ' ' + T.unde : '')); $$('.arata').forEach(e => e.classList.remove('arata'));
    const z = k === 'gadila' ? $('#gad') : k === 'toate' ? $('#rap') : $(`.zona[data-z="${k === 'urme' ? 'geam' : k}"]`); void z.offsetWidth; z.classList.add('arata');
  };
}

/* ---------- de aproape: fiecare indiciu umple scena ---------- */
function aproape(k) {
  opreste();
  const sc = $('#sc'), gataDeja = facut(k); sc.className = 'scena aproape ' + k; sc.dataset.poza = 'nevinovat'; acum = k;
  APROAPE[k](sc, $('#sj'), G.celula[k]); $('#zs').insertAdjacentHTML('beforebegin', `<b class="intr" id="intr">${G.celula.intrebare}</b>`); if (gataDeja) bifat(k === 'calendar' ? G.celula.semnGasit : G.celula.gasitSus);
  inPoza(); sc.insertAdjacentHTML('beforeend', `<button class="b-ina" id="ina">← ${G.celula.inapoi}</button>`); $('#ina').onclick = () => { SFX.clic(); camera(); }; if (gataDeja && k !== 'calendar') drumInapoi();
}
/* un singur buton de întoarcere, sus în stânga: când indiciul e rezolvat, se aprinde */
const drumInapoi = () => $('#ina')?.classList.add('gata');
/* după ce indiciul e rezolvat, șeful trage concluzia și se aprinde drumul înapoi */
const incheie = (k, text) => { sefulZice(text); gasit(k); $('#al').innerHTML = ''; drumInapoi(); };

/* urmele sunt pictate în poză (cel-zapada.jpg). Peste ele se adaugă numai locul de atins, o lumină colorată pe fiecare urmă atinsă și bifa.
   p = [x, y, mărimea] pentru fiecare urmă, măsurate pe poză la 1500 x 844; b = locul bifei; c = cercul din jurul rândului [centrul, raza lată, raza lungă, înclinarea] */
const DRUM = [
  { vine: 1, cul: '#2f6fc4', b: [528, 344], c: [478, 480, 108, 212, -6], p: [[455, 335, .84], [438, 435, 1.14], [522, 518, 1.42], [476, 611, 1.69]] },
  { vine: 1, cul: '#d0402f', b: [776, 330], c: [733, 474, 108, 218, -5], p: [[706, 321, .81], [697, 432, 1.13], [779, 518, 1.42], [721, 614, 1.7]] },
  { vine: 0, cul: '#c27a12', b: [984, 300], c: [1012, 452, 138, 232, 8], p: [[964, 585, 2.77], [1055, 497, 2.28], [974, 401, 1.78], [1055, 306, 1.26]] }];
const urmeSvg = () => `<svg class="urme-s" id="us" viewBox="0 0 1500 844" role="img" aria-label="Trei rânduri de urme în zăpadă"><defs>${DRUM.map((d, r) => `<radialGradient id="lum${r}"><stop offset="0" stop-color="${d.cul}" stop-opacity=".62"/><stop offset=".55" stop-color="${d.cul}" stop-opacity=".34"/><stop offset="1" stop-color="${d.cul}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
  ${DRUM.map((d, r) => `<g class="rand" data-r="${r}">${d.p.map(([x, y, s]) => `<ellipse cx="${x}" cy="${y}" rx="${(31 * s).toFixed(1)}" ry="${(25 * s).toFixed(1)}" fill="url(#lum${r})"/>`).join('')}<g class="inel-r" transform="translate(${d.c[0]} ${d.c[1]}) rotate(${d.c[4]})"><ellipse rx="${d.c[2]}" ry="${d.c[3]}"/><ellipse rx="${d.c[2]}" ry="${d.c[3]}"/></g><g class="bifa" transform="translate(${d.b})"><circle r="25"/><path d="M-11 1L-3 10L12 -9"/></g></g>`).join('')}</svg>`;

const APROAPE = {
  /* fereastra: aceeași ca în celulă, cu patru gratii, două tăiate. Pervazul și zăpada se văd împreună, iar David poate începe cu oricare.
     Gratiile tăiate se pot atinge și jos, și sus; bifa stă pe bucata de jos. */
  geam(sc, sj, T) {
    const U = G.celula.urme, I = S.cel.ind, a = new Set(I.geam ? ['gratie1', 'gratie2', 'praf'] : []), prima = k => $(`#sc .zona[data-z="${k}"]`);
    sc.innerHTML = `${img('cel-zapada.jpg', 'Fereastra: patru gratii, două tăiate la mijloc, o bucată de gratie pe pervaz, praf de fier și, afară, trei rânduri de urme în zăpadă.', 'fundal')}${urmeSvg()}
      ${[['bucata', 47, 79, 19, 19, 'O bucată de gratie'], ['gratie1', 38.6, 60, 6.6, 28, 'Gratia tăiată din stânga'], ['gratie1', 37, 0, 6.6, 26, 'Partea ei de sus'], ['gratie2', 55.3, 57, 6.4, 24, 'Gratia tăiată din dreapta'], ['gratie2', 56.3, 0, 6.6, 34, 'Partea ei de sus'], ['praf', 30, 80, 9, 12, 'Praful de fier'], ['praf', 61.4, 82, 8, 9, 'Praful de fier']].map(([k, x, y, w, h, n]) => `<button class="zona" data-z="${k}" style="${inCadru(x, y, w, h)}" aria-label="${n}"></button>`).join('')}`;
    a.forEach(k => prima(k).classList.add('gata'));
    sj.innerHTML = jos(T.cum, '', '', [T.cum, T.gratie1, T.gratie2, T.praf, T.bucata, T.gata, T.maiUrme, T.maiPervaz, T.tot, U.cum, U.altul, U.intreb, U.gresit, ...U.bine, U.mai, U.socoteala, U.nu1, U.nu3, U.gata]); const svg = $('#us'), rand = r => svg.querySelector(`[data-r="${r}"]`), urma = (r, i) => rand(r).children[i];
    let gata = I.urme ? 3 : 0, inceput = -1, asteapta = -1, socoteala = false, cit = null;   // rândul început, rândul despre care e întrebarea, socoteala de la sfârșit, ce urmează după „Mai departe”
    if (I.urme) DRUM.forEach((d, r) => rand(r).classList.add('stiut'));
    const nuE = b => { SFX.gresit(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }, liber = () => asteapta < 0 && !socoteala;
    /* un răspuns nu se schimbă singur: rămâne pe ecran până când David apasă „Mai departe” */
    /* butoanele despre un rând de urme stau lângă cercul lui (langa0, langa1, langa2); celelalte, jos, la mijloc */
    const pune = (h, loc = '') => { const al = $('#al'); al.className = 'alegeri in-poza ' + loc; al.innerHTML = h; };
    const citeste = (t, f, loc) => { sefulZice(t); cit = f; pune(`<button class="b-ina pulse2" id="cit">${U.maiDeparte}</button>`, loc); $('#cit').onclick = () => { SFX.clic(); cit = null; pune(''); f(); }; };
    /* ce mai e de făcut aici: întâi se citește concluzia, apoi vine îndemnul */
    const indemn = () => sefulZice(I.geam ? T.maiUrme : T.maiPervaz);
    const maiDeparte = concluzie => { if (I.geam && I.urme) incheie('urme', concluzie || T.tot); else if (concluzie) citeste(concluzie, indemn); else indemn(); };
    if (I.geam && I.urme) maiDeparte(); else if (I.geam) sefulZice(T.maiUrme);

    $$('#sc .zona').forEach(b => b.onclick = () => {
      const k = b.dataset.z; k === 'praf' ? SFX.puf() : (tone(1480, .9, 'triangle', .16), tone(2210, .7, 'sine', .08, .02));
      if (k === 'bucata') { if (liber()) sefulZice(T.bucata); return; }
      const noua = !a.has(k); a.add(k); prima(k).classList.add('gata');
      if (noua && a.size === 3) { gasit('geam'); if (liber()) citeste(T[k], () => maiDeparte(T.gata)); } else if (liber()) sefulZice(T[k]);
    });

    /* urmele: câte un rând odată. Se ating una câte una sau cu degetul tras peste ele; când rândul e întreg, e încercuit și vine întrebarea despre el. */
    const numara = r => pune(`<span class="bilet-r">${U.numar.replace('{n}', rand(r).querySelectorAll('.atins').length).replace('{tot}', DRUM[r].p.length)}</span>`, 'colt');
    const atinge = (e, apasat) => {
      if (gata === 3 || asteapta >= 0) return; const b = svg.getBoundingClientRect(), x = (e.clientX - b.x) / b.width * 1500, y = (e.clientY - b.y) / b.height * 844; let r = -1, i = -1, d0 = 1;
      DRUM.forEach((d, q) => d.p.forEach(([px, py, s], j) => { const h = Math.hypot((px - x) / (27 * s + 20), (py - y) / (23 * s + 20)); if (h < d0) { d0 = h; r = q; i = j; } }));
      if (r < 0 || rand(r).classList.contains('stiut') || urma(r, i).classList.contains('atins')) return;
      if (inceput >= 0 && r !== inceput) { if (apasat) { SFX.clic(); sefulZice(U.altul); const g = rand(inceput); g.classList.remove('unde'); void g.getBoundingClientRect(); g.classList.add('unde'); } return; }
      if (inceput < 0) { inceput = r; cit = null; $$('.rand.cerc').forEach(g => g.classList.remove('cerc')); sefulZice(U.cum); }
      urma(r, i).classList.add('atins'); rand(r).classList.remove('unde'); noise(.07, .34, 1500 + Math.random() * 900); numara(r);
      if (DRUM[r].p.every((_, j) => urma(r, j).classList.contains('atins'))) { SFX.clinc(); inceput = -1; intreaba(r); }
    };
    let tras = false;
    svg.onpointerdown = e => { e.preventDefault(); tras = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} atinge(e, true); };
    svg.onpointermove = e => { if (tras) atinge(e); }; svg.onpointerup = svg.onpointercancel = () => { tras = false; };
    const intreaba = r => {
      asteapta = r; tras = false; rand(r).classList.add('acum', 'cerc'); sefulZice(U.intreb);
      pune(`<button class="b-ina" data-v="1">${U.vin}</button><button class="b-ina" data-v="0">${U.pleaca}</button>`, 'langa' + r);
      $$('#al [data-v]').forEach(b => b.onclick = () => {
        if (+b.dataset.v !== DRUM[r].vine) { nuE(b); sefulZice(U.gresit); return; }
        rand(r).classList.remove('acum'); rand(r).classList.add('stiut'); asteapta = -1; gata++; SFX.stampila(); socoteala = gata === 3;
        const raspuns = DRUM[r].vine ? U.bine[$$('.rand.stiut').filter(x => +x.dataset.r < 2).length - 1] : U.bine[2];
        citeste(raspuns, () => { rand(r).classList.remove('cerc'); if (gata === 3) socoteste(); else sefulZice(U.mai); }, 'langa' + r);
      });
    };
    const socoteste = () => {
      sefulZice(U.socoteala);
      pune([1, 2, 3].map(n => `<button class="b-ina nr" data-n="${n}">${n}</button>`).join(''));
      $$('#al [data-n]').forEach(b => b.onclick = () => { const n = +b.dataset.n; if (n !== 2) { nuE(b); sefulZice(U['nu' + n]); return; } socoteala = false; gasit('urme'); maiDeparte(U.gata); });
    };
  },

  /* tortul: gaura are forma pilei; uneltele se trag în ea sau doar se ating */
  tort(sc, sj, T) {
    const rez = S.cel.ind.tort;
    sc.innerHTML = `${img('cel-tort.jpg', 'Un tort tăiat, cu o gaură lungă în mijloc', 'fundal')}<span class="gaura" id="ga"></span>${rez ? img('cel-u-pila.webp', 'pila', 'infipt bun') : ''}`;
    sj.innerHTML = jos(rez ? T.gata : T.cum, ['lingura', 'morcov', 'pila', 'pieptan', 'periuta'].map(k => `<button class="unealta" data-u="${k}" aria-label="${T.nume[k]}">${img(`cel-u-${k}.webp`)}</button>`).join(''), '', [T.cum, T.gata, ...Object.values(T.nu)]);
    if (rez) { incheie('tort', T.gata); return; }
    let ocupat = false;
    const incearca = k => {
      if (ocupat) return; ocupat = true; $('#sc').insertAdjacentHTML('beforeend', img(`cel-u-${k}.webp`, '', 'infipt ' + (k === 'pila' ? 'bun' : 'nu'))); const p = $$('#sc .infipt').pop();
      if (k === 'pila') { SFX.clanc(); setTimeout(() => { if (p.isConnected) incheie('tort', T.gata); }, 900); return; }
      SFX.gresit(); sefulZice(T.nu[k]); setTimeout(() => { p.remove(); ocupat = false; }, 1100);
    };
    $$('.unealta').forEach(b => {
      let c = null, x0, y0;
      b.onpointerdown = e => { if (ocupat || c) return; e.preventDefault(); x0 = e.clientX; y0 = e.clientY; try { b.setPointerCapture(e.pointerId); } catch (x) {} SFX.clic();
        c = b.querySelector('img').cloneNode(); c.className = 'luat'; c.style.width = sc.clientWidth * .44 + 'px'; document.body.append(c); b.classList.add('luata'); b.onpointermove(e); };
      b.onpointermove = e => { if (c) { c.style.left = e.clientX + 'px'; c.style.top = e.clientY - (e.pointerType === 'touch' ? 34 : 0) + 'px'; } };
      b.onpointerup = b.onpointercancel = e => {
        if (!c) return; c.remove(); c = null; b.classList.remove('luata'); const r = sc.getBoundingClientRect(), g = $('#ga').getBoundingClientRect(), atins = Math.hypot(e.clientX - x0, e.clientY - y0) < 12;
        const y = e.clientY - (e.pointerType === 'touch' ? 34 : 0); if (atins || (Math.abs(e.clientX - g.x - g.width / 2) < r.width * .3 && Math.abs(y - g.y - g.height / 2) < r.height * .24)) incearca(b.dataset.u);
      };
      b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); incearca(b.dataset.u); } };
    });
  },

  scris(sc, sj, T) {
    sc.innerHTML = `<div class="zoom-pat"></div><div class="reteta"><h2>${T.titlu}</h2>${T.randuri.map(([a, b], i) => `<button data-i="${i}"><i></i><span class="m">${a}</span> <span class="s">${b}</span></button>`).join('')}</div>`;
    sj.innerHTML = jos(T.cum, '', '', [T.cum, T.gata, ...T.nu.filter(Boolean)]); const B = $$('.reteta button'); if (S.cel.ind.scris) { B[2].classList.add('da'); incheie('scris', T.gata); }
    B.forEach((b, i) => b.onclick = () => {
      if (i === 2 || i === 3) { b.classList.add('da'); if (S.cel.ind.scris) SFX.clic(); else { SFX.clanc(); incheie('scris', T.gata); } return; }
      SFX.clic(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake', 'citit'); if (!S.cel.ind.scris) sefulZice(T.nu[i]); });
  },

  afis(sc, sj, T) {
    const v = new Set();
    sc.innerHTML = `<div class="perete"></div><div class="wanted"><h2>${T.titlu}</h2>${img('cel-afis.jpg', 'Adevăratul Mișșișșippi, cu pălărie cu pană')}<h3>${T.nume}</h3>${T.fapte.map(([k, t]) => `<p data-f="${k}">${t}</p>`).join('')}</div>
      <div class="ins mare">${suspectul()}${[['palarie', 10, 0, 73, 28, 'Pălăria'], ['nas', 44, 52, 23, 16, 'Nasul dintre nasturi'], ['cozi', -2, 82, 28, 16, 'Coada cenușie'], ['cozi', 76, 75, 26, 19, 'Coada maro'], ['sosete', 27, 90, 48, 11, 'Șosetele']].map(([k, x, y, w, h, n]) => `<button class="zona" data-z="${k}" style="${inCadru(x, y, w, h)}" aria-label="${n}"></button>`).join('')}</div>${baloane()}`;
    sj.innerHTML = jos(T.cum, '', '', [T.cum, T.palarie, T.gogoasa, T.gata]); if (S.cel.ind.afis) { T.fapte.forEach(([k]) => { $(`[data-f="${k}"]`).classList.add(k === 'palarie' ? 'ok' : 'nu'); v.add(k); }); $$('.ins.mare .zona').forEach(z => z.classList.add('gata')); incheie('afis', T.gata); }
    /* ascuns: gogoașa de la spate, pe afiș */
    $('.wanted').onclick = e => { const r = $('.wanted img').getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; if (x > .58 && x < .84 && y > .54 && y < .75) { SFX.clic(); sefulZice(T.gogoasa); } };
    $$('.ins.mare .zona').forEach(b => b.onclick = () => {
      const k = b.dataset.z, f = $(`[data-f="${k}"]`); if (continua(k)) return; f.classList.add(k === 'palarie' ? 'ok' : 'nu'); k === 'palarie' ? SFX.clic() : SFX.stampila(); if (k !== 'palarie') v.add(k); const plin = v.size >= 3;
      $$(`.ins.mare [data-z="${k}"]`).forEach(z => z.classList.add('gata'));
      vorbeste(T.spun[k], null, '', k); if (plin && !$('#ina.gata')) incheie('afis', T.gata); if (k === 'palarie') sefulZice(T.palarie);
    });
  },

  paznic(sc, sj, T) {
    let n = S.cel.ind.paznic ? 3 : 0; const a = S.cel.pazn;
    sc.innerHTML = `<div class="perete usa"></div><button class="bufnita" id="bu" aria-label="Paznicul">${img('cel-b-doarme.webp', 'O bufniță cu șapcă și chei, adormită pe un scaun', 'd')}${img('cel-b-saluta.webp', 'Bufnița salută, cu un ochi închis', 't')}</button><b class="zzz">Zzz</b>${baloane()}`;
    sj.innerHTML = jos(n === 3 ? T.treaz : T.cum, '', '', [T.cum, T.treaz, T.gata]);
    const treaz = () => { sc.classList.add('treaz'); $('#al').innerHTML = T.intrebari.map(([q], i) => `<button class="chip ${a.includes(i) ? 'pus' : ''}" data-q="${i}">${q}</button>`).join('');
      gasit('paznic'); drumInapoi();   // îl știe din clipa în care îl trezește, oricât de repede pleacă
      $$('#al [data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q; b.classList.add('pus'); if (!a.includes(i)) a.push(i); salveaza(); vorbeste([['paznic', T.intrebari[i][1]]], a.length === T.intrebari.length ? () => sefulZice(T.gata) : null); }); };
    if (n === 3) treaz(); else SFX.sforait();
    $('#bu').onclick = () => { const b = $('#bu'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); if (n >= 3) { SFX.puf(); if (urmatoarea) urmatoarea(); return; } vorbeste([['paznic', T.trezire[n]]], n < 2 ? () => $('#bu')?.click() : null); n++; if (n === 3) { SFX.puf(); treaz(); sefulZice(T.treaz); } };
  },

  calendar(sc, sj, T) {
    const zi = i => i < 1 || i > 31 ? '<i></i>' : i === 24 ? `<i class="mare24">${T.tort}</i>` : i === 25 ? `<i class="pa">${T.pa}</i>` : `<i class="${i < 24 ? 'taiat' : ''}">${i}</i>`;   // 1 decembrie 2026 e marți
    sc.innerHTML = `<div class="perete"></div><div class="calend"><i class="inel"></i><i class="inel"></i><div class="luna">DECEMBRIE</div><div class="zilele">${Array.from({ length: 35 }, (_, i) => zi(i)).join('')}</div><button class="semn-c" id="sm" aria-label="Un semn mic, în colț">${SEMNT}</button></div>`;
    sj.innerHTML = jos(T.cum, '', '', [T.cum, T.semn]); const C = $('.calend');
    /* atins, semnul vine la mijlocul imaginii, de cinci ori mai mare; încă o atingere îl pune la loc */
    $('#sm').onclick = () => {
      if (C.classList.contains('marit')) { SFX.clic(); C.classList.remove('marit'); return; }
      const r = sc.getBoundingClientRect(), b = $('#sm').getBoundingClientRect(); C.style.setProperty('--dx', r.x + r.width / 2 - b.x - b.width / 2 + 'px'); C.style.setProperty('--dy', r.y + r.height / 2 - b.y - b.height / 2 + 'px');
      C.classList.add('marit'); SFX.tictac(5); sefulZice(T.semn); S.cel.ind.calendar = S.semnT = 1; salveaza(); bifat(G.celula.semnGasit);
    };
  },
};

/* ---------- raportul: David alege cuvintele, foaia se scrie singură ---------- */
let golAcum = null;
function raportul(L) {
  const R = G.raport, r = S.cel.rap, chei = Object.keys(R.goluri), plin = () => chei.every(k => r[k] != null);
  const cateRele = n => R.gresit.replace('{n}', n === 1 ? R.unul : `${R.multe[n]} ${R.leaga}`).replace('{s}', R.subliniat[n === 1 ? 0 : 1]);
  golAcum = null;   // cuvintele apar numai când David atinge un spațiu
  L.innerHTML = `<div class="ecran cel"><div class="foaie-r"><button class="b-ina" id="ic">← ${G.celula.inapoi}</button><h1>${R.titlu}</h1><div id="ft"></div><div class="jos-r"><button class="btn mica trimite" id="tr">${R.trimite}</button><p class="semnat">${R.semnat}</p></div></div><div id="sj">${jos((S.cel.gres || []).length ? R.repara : plin() ? R.plin : cateDeschise() ? R.cum : R.goluri.cati[3], '', '', [R.cum, R.plin, R.repara, ...chei.map(k => R.goluri[k][3]), ...[1, 2].map(cateRele)])}</div></div>`;
  const LACAT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 7h10v7H3zM5 7V5a3 3 0 0 1 6 0v2"/></svg>';
  const gol = k => {
    const d = deschis(k), v = r[k] != null ? R.goluri[k][1][r[k]] : '', c = [v && 'plin', !d && 'inchis', golAcum === k && 'acum', (S.cel.gres || []).includes(k) && 'gres'].filter(Boolean).join(' ');
    return `<button class="gol ${c}" data-k="${k}" aria-label="${v || (d ? 'Alege' : 'Încă nu se poate completa')}">${v || (d ? 'alege' : LACAT)}</button>`;
  };
  const scrie = () => {
    $('#ft').innerHTML = R.text.map(t => `<p>${t.replace(/\{(\w+)\}/g, (_, k) => gol(k))}</p>`).join('');
    $('#tr').classList.toggle('pulse2', plin()); $('#tr').disabled = !plin();
    $$('.gol').forEach(b => b.onclick = () => { const k = b.dataset.k; if (!deschis(k)) { SFX.gresit(); sefulZice(R.goluri[k][3]); return; } SFX.clic(); if (golAcum === k) { golAcum = null; scrie(); return; } golAcum = k; sefulZice((S.cel.gres || []).includes(k) ? R.goluri[k][3] : R.cum); scrie(); });
    optiuni(); const nascut = performance.now(); $$('.optiuni [data-o]').forEach(b => b.onclick = () => {
      if (performance.now() - nascut < 280) return;   // o atingere dublă nu alege și la spațiul următor
      const k = golAcum; r[k] = +b.dataset.o; S.cel.gres = (S.cel.gres || []).filter(x => x !== k); SFX.litera(); setTimeout(SFX.litera, 90);
      golAcum = null; salveaza(); if (!S.cel.gres.length && plin()) sefulZice(R.plin); scrie(); $(`.gol[data-k="${k}"]`).classList.add('scris');
    });
  };
  $('#ic').onclick = () => { SFX.pagina(); ecran('celula'); };
  $('.foaie-r').onclick = e => { if (golAcum && !e.target.closest('button,.optiuni')) { golAcum = null; scrie(); } };
  /* cuvintele din care alege apar într-un balon, chiar deasupra spațiului; dacă sus nu e loc, dedesubt */
  const optiuni = () => {
    $('.optiuni')?.remove(); if (!golAcum) return; const F = $('.foaie-r');
    F.insertAdjacentHTML('beforeend', `<div class="optiuni" role="group" aria-label="Alege">${R.goluri[golAcum][1].map((t, i) => `<button class="btn mica" data-o="${i}">${t}</button>`).join('')}<i></i></div>`); asaza();
  };
  const asaza = () => {
    const O = $('.optiuni'), F = $('.foaie-r'), g = golAcum && $(`.gol[data-k="${golAcum}"]`); if (!O || !g) return;
    const x = g.offsetLeft + g.offsetWidth / 2, w = O.offsetWidth, s = Math.max(6, Math.min(F.clientWidth - w - 6, x - w / 2)), sus = g.offsetTop - O.offsetHeight - 13;
    const incape = F.getBoundingClientRect().top + sus > 4; O.classList.toggle('sub', !incape); O.style.left = s + 'px'; O.style.top = (incape ? sus : g.offsetTop + g.offsetHeight + 13) + 'px'; O.lastElementChild.style.left = x - s + 'px';
  };
  const R0 = new ResizeObserver(() => { if ($('.foaie-r')) asaza(); else R0.disconnect(); }); R0.observe($('.foaie-r')); document.fonts?.ready.then(asaza);
  const trimiteRaportul = () => {
    const rele = chei.filter(k => r[k] !== R.goluri[k][2]), n = rele.length;
    if (!n) { SFX.stampila(); S.cel.scris = 1; S.cel.gres = []; golAcum = null; ecran('dezvaluire'); return; }
    S.cel.gres = rele; golAcum = null; salveaza(); proba(rele);
  };
  $('#tr').onclick = trimiteRaportul;
  /* raport greșit: tiparnița scoate o probă, cu titlurile care ar ieși. Apoi rândurile greșite rămân subliniate. */
  const proba = rele => {
    const n = rele.length, F = $('.foaie-r'), titluri = rele.map(k => R.titluri[R.goluri[k][1][r[k]]]).slice(0, 4);
    F.outerHTML = `<div class="proba-t"><b class="pm">GAZETA MIȘȘIȘȘIPPI</b><h1>${titluri[0]}</h1>${titluri.length > 1 ? `<div class="pt">${titluri.slice(1).map(t => `<h2>${t}</h2>`).join('')}</div>` : ''}<span class="stampila">${R.proba}</span><button class="btn mica pulse2" id="rp">${R.inapoi}</button></div>`;
    SFX.tipar(); setTimeout(SFX.tuse, 900); sefulZice(cateRele(n));
    $('#rp').onclick = () => { SFX.pagina(); raportul(L); };
  };
  scrie();
}

/* ---------- dezvăluirea: sar nasturii, paltonul se deschide, paznicul leșină; apoi vin știrile ---------- */
function dezvaluie(L) {
  const T = G.dezvaluire, R = T.replici;
  L.innerHTML = `<div class="ecran cel"><div class="scena" id="sc" data-poza="nevinovat">${img('cel-celula.jpg', '', 'fundal')}${img('cel-gol.jpg', '', 'fundal gol2')}<span class="semn-mic">${SEMNT}</span><span class="umbra-s"></span><div class="ins" id="ins">${suspectul()}</div>
    ${img('cel-gata.webp', 'Paltonul se deschide: Mișși cade deasupra, Șșippi dedesubt', 'gata-r')}<span class="lesin">${img('cel-b-lesina.webp', 'Paznicul leșină')}</span>${baloane()}</div><div id="sj">${jos(T.inceput, '', '', [T.inceput, T.sef])}</div></div>`;
  inPoza(); const sc = $('#sc'), viu = () => sc.isConnected, dupa = (ms, f) => setTimeout(() => { if (viu()) f(); }, ms);
  sc.addEventListener('click', e => { if (urmatoarea && !e.target.closest('button')) { SFX.clic(); urmatoarea(); } });
  sc.classList.add('tremura');
  [0, 1, 2].forEach(i => dupa(700 + i * 520, () => { noise(.05, .5, 5000); tone(900 + i * 260, .09, 'square', .09); sc.insertAdjacentHTML('beforeend', `<i class="nasture n${i}"></i>`); }));
  const buton = () => {
    sefulZice(T.sef); SFX.bravo(); $('#al').innerHTML = `<button class="b-ina gata" id="tp">${S.terminat ? G.meniu.cuprins : S.cel.iar ? G.celula.ziar : T.buton}</button>`; $('#tp').onclick = () => { opreste(); ecran(S.terminat ? 'meniu' : S.cel.iar ? 'ziar' : 'video'); };
  };
  dupa(2500, () => { sc.classList.remove('tremura'); sc.classList.add('desfacut'); SFX.puf(); SFX.buf(); });
  dupa(3400, () => vorbeste(R.slice(0, 2), () => {
    sc.classList.add('lesinat'); dupa(500, SFX.buf);
    vorbeste(R.slice(2, 3), () => vorbeste(R.slice(3), buton));
  }));
}
