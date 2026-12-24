/* Episodul 1: celula, raportul și dezvăluirea. Textele sunt în continut.js (G.celula, G.raport, G.dezvaluire), aici sunt numai mecanismele. */

/* ---------- vocile: deocamdată o bâiguială. Sus e subțire, jos e groasă și înfundată, ca dintr-un palton. ---------- */
function voce(t, cine) {
  const n = Math.min(15, Math.ceil(t.replace(/[^\p{L}]/gu, '').length / 2.3));
  const [f, l, ton, vol] = { sus: [330, 130, 'triangle', .17], jos: [150, 45, 'sine', .3], paznic: [235, 60, 'sawtooth', .05] }[cine] || [0];
  if (f) for (let i = 0; i < n; i++) { const a = f + Math.random() * l; tone(a, .085, ton, vol, i * .092, a * (.82 + Math.random() * .36)); }
}
const deschis = k => !!S.cel.ind[G.raport.goluri[k][0]];
const cateDeschise = () => Object.keys(G.raport.goluri).filter(deschis).length;

/* ---------- replicile: una după alta; o atingere le grăbește ---------- */
let vorba = 0, ceasVorba, urmatoarea = null;
const taci = () => { vorba++; clearTimeout(ceasVorba); urmatoarea = null; $$('#sc .bal').forEach(b => b.classList.remove('on')); poza('nevinovat'); };
const poza = p => { const s = $('#sc'); if (s) s.dataset.poza = p; };
function balon(cine, t) {
  const b = $(`#sc .bal.b-${cine}`); if (!b) return; const e = b.firstElementChild; e.textContent = t; b.classList.remove('on'); b.style.width = '';
  // balonul se strânge pe text, nu rămâne lat cât maximul
  const r = document.createRange(); r.selectNodeContents(e); const lat = Math.max(...[...r.getClientRects()].map(x => x.width)), c = getComputedStyle(b);
  if (lat > 0) b.style.width = Math.ceil(lat + 2 + parseFloat(c.paddingLeft) * 2 + parseFloat(c.borderLeftWidth) * 2) + 'px';
  void b.offsetWidth; b.classList.add('on');
}
function vorbeste(linii, gata, fel) {
  taci(); const n = vorba, sc = $('#sc'); let i = 0;
  const pas = () => {
    if (n !== vorba || !sc.isConnected) return; clearTimeout(ceasVorba);
    const l = linii[i++];
    if (!l) { urmatoarea = null; poza('nevinovat'); ceasVorba = setTimeout(() => { if (n === vorba) taci(); }, 5000); gata?.(); return; }
    const [cine, t] = l, urm = linii[i];
    if (cine === 'tace') { $$('#sc .bal').forEach(b => b.classList.remove('on')); poza('nevinovat'); ceasVorba = setTimeout(pas, 1800); return; }
    if (cine === 'sus' || (cine === 'jos' && linii[i - 2]?.[0] === 'jos')) $$('#sc .b-sus,#sc .b-jos').forEach(b => b.classList.remove('on'));
    balon(cine, t); voce(t, cine); if (cine !== 'paznic') poza(fel || 'vorbeste');
    const citit = 1000 + 62 * t.length;
    // ecoul vine imediat după vorba de sus, apoi rămân amândouă cât să fie citite
    ceasVorba = setTimeout(pas, cine === 'sus' && urm?.[0] === 'jos' ? 420 + 34 * t.length : cine === 'jos' ? citit + 700 : citit + 350);
  };
  urmatoarea = pas; pas();
}
const sefulZice = t => { const e = $('#zs'); if (e) { e.textContent = t; e.classList.remove('nou'); void e.offsetWidth; e.classList.add('nou'); } };

/* un indiciu e gata: se deschid rândurile lui din raport */
function gasit(k) {
  if (S.cel.ind[k]) return; S.cel.ind[k] = 1; salveaza(); SFX.bravo(); punctele();
  const b = $('#rap'); if (b) { b.classList.remove('sare'); void b.offsetWidth; b.classList.add('sare'); }
}
const punctele = () => { const p = $('#pct'); if (p) p.innerHTML = Object.keys(G.raport.goluri).map(k => `<i class="${deschis(k) ? 'on' : ''}"></i>`).join(''); };

/* ---------- celula ---------- */
const ZONE = [['geam', 5, 6, 23.5, 57, 'Geamul'], ['calendar', 34, 21, 9, 24, 'Calendarul'], ['afis', 58, 18, 13.5, 29, 'Afișul'], ['tort', 58.5, 50, 14, 14, 'Tortul'], ['scris', 28.5, 55, 12, 12.5, 'Perna'], ['paznic', 85.5, 42, 9.5, 37, 'Paznicul'],
  ['usa', 73.5, 14, 10.5, 34, 'Ușa'], ['ciorap', 77, 48, 5, 21, 'Ciorapul'], ['ghirlanda', 41, 4, 22, 11, 'Ghirlanda'], ['pat', 8, 70, 27, 27, 'Patul']];
const GLUME = ['usa', 'ciorap', 'ghirlanda', 'pat'];
const inCadru = (x, y, w, h) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
const CODITE = '<svg class="v" viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M3 0L18 39L37 0"/></svg><svg class="o" viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M40 4L1 20L40 36"/></svg>';
const baloane = () => ['sus', 'jos', 'paznic'].map(c => `<div class="bal b-${c}" aria-live="polite"><span></span>${CODITE}</div>`).join('');
const suspectul = () => ['nevinovat', 'vorbeste', 'gadilat'].map(p => img(`cel-${p}.webp`, '', p)).join('');
const jos = (text, butoane) => `<div class="jos-cel"><div class="sef">${img('tennessee.jpg', 'Tenneșșee')}<p id="zs" aria-live="polite">${text}</p></div><div class="alegeri" id="al">${butoane}</div></div>`;

const POZE_CEL = ['cel-zapada.jpg', 'cel-tort.jpg', 'cel-afis.jpg', 'cel-b-doarme.webp', 'cel-b-saluta.webp', 'cel-b-lesina.webp', 'cel-gata.webp', 'cel-gol.jpg', 'cel-u-pila.webp', 'cel-u-lingura.webp', 'cel-u-periuta.webp', 'cel-u-morcov.webp', 'cel-u-pieptan.webp'];
Object.assign(ECRANE, {
  celula(L) {
    POZE_CEL.forEach(f => { new Image().src = 'imagini/' + f; });
    L.innerHTML = `<div class="ecran cel"><div class="scena" id="sc"></div><div id="sj"></div></div>`;
    $('#sc').addEventListener('click', e => { if (urmatoarea && !e.target.closest('button')) urmatoarea(); });
    camera();
    if (!S.cel.intrat) { S.cel.intrat = 1; salveaza(); setTimeout(() => { if ($('#ins')) vorbeste(G.celula.intrare); }, 700); }
  },
  raport(L) { raportul(L); },
  dezvaluire(L) { dezvaluie(L); },
});

function camera(text) {
  const T = G.celula, sc = $('#sc'); vorba++; clearTimeout(ceasVorba); urmatoarea = null;
  sc.className = 'scena'; sc.dataset.poza = 'nevinovat';
  const facut = k => k === 'geam' ? S.cel.ind.geam && S.cel.ind.urme : S.cel.ind[k];
  sc.innerHTML = `${img('cel-celula.jpg', T.alt, 'fundal')}<b class="cautat">${T.afis.titlu}</b><span class="semn-mic">${SEMNT}</span>
    ${ZONE.map(([k, x, y, w, h, n]) => `<button class="zona${facut(k) ? ' gata' : ''}" data-z="${k}" style="${inCadru(x, y, w, h)}" aria-label="${n}"></button>`).join('')}
    <span class="umbra-s"></span><button class="ins" id="ins" aria-label="Cel din celulă">${suspectul()}</button>${baloane()}`;
  $('#sj').innerHTML = jos(text || T.intro, `${T.intrebari.map(([q], i) => `<button class="chip" data-q="${i}">${q}</button>`).join('')}<button class="chip gad" id="gad">${T.gadila[0]}</button>
    <span class="capat"><button class="hint" id="sef">${T.sef}</button>${S.cel.iar ? `<button class="btn blue mica" id="zi">${T.ziar}</button>` : ''}<button class="btn mica" id="rap">${T.raport}<span class="pct" id="pct"></span></button></span>`);
  punctele();
  const gadila = () => { SFX.puf(); vorbeste(T.gadila[1], () => sefulZice(T.gadila[2]), 'gadilat'); gasit('gadila'); };
  $('#ins').onclick = gadila; $('#gad').onclick = gadila;
  $$('#al [data-q]').forEach(b => b.onclick = () => { b.classList.add('pus'); vorbeste(T.intrebari[+b.dataset.q][1]); });
  $$('.zona').forEach(b => b.onclick = () => {
    const k = b.dataset.z; b.classList.remove('arata');
    if (GLUME.includes(k)) { SFX.clic(); taci(); sefulZice(T.glume[k]); return; }
    SFX.pagina(); aproape(k);
  });
  $('#rap').onclick = () => { SFX.pagina(); ecran('raport'); };
  if ($('#zi')) $('#zi').onclick = () => ecran('ziar', PAG.evadare);
  $('#sef').onclick = () => {
    SFX.clic(); const k = ['geam', 'urme', 'tort', 'scris', 'afis', 'paznic', 'gadila'].find(x => !S.cel.ind[x]) || 'toate';
    sefulZice(T.sfaturi[k]); $$('.arata').forEach(e => e.classList.remove('arata'));
    const z = k === 'gadila' ? $('#gad') : k === 'toate' ? $('#rap') : $(`.zona[data-z="${k === 'urme' ? 'geam' : k}"]`); void z.offsetWidth; z.classList.add('arata');
  };
}

/* ---------- de aproape: fiecare indiciu umple scena ---------- */
function aproape(k) {
  vorba++; clearTimeout(ceasVorba); urmatoarea = null;
  const sc = $('#sc'); sc.className = 'scena aproape ' + k; sc.dataset.poza = 'nevinovat';
  APROAPE[k](sc, $('#sj'), G.celula[k]);
  sc.insertAdjacentHTML('beforeend', `<button class="b-ina" id="ina">← ${G.celula.inapoi}</button>`); $('#ina').onclick = () => { SFX.clic(); camera(); };
}
/* după ce indiciul e rezolvat, șeful trage concluzia și apare drumul înapoi */
const incheie = (k, text, buton = '') => { sefulZice(text); gasit(k); const a = $('#al'); a.innerHTML = `${buton}<span class="capat"><span class="bilet-r">${G.celula.gasit}</span><button class="btn mica" id="gt">${G.celula.inapoi}</button></span>`; $('#gt').onclick = () => { SFX.clic(); camera(); }; };

/* urmele: puține și mari. O laba are talpă și cinci degete, îndreptate încotro a mers. */
const DRUM = [
  { mare: 1, vine: 1, cul: '#3f74b5', p: [[352, 318], [428, 392], [404, 486], [512, 592]] },
  { mare: 1, vine: 1, cul: '#c0392b', p: [[640, 306], [706, 382], [668, 476], [742, 590]] },
  { mare: 1.45, vine: 0, cul: '#7a4a1c', p: [[912, 588], [1010, 466], [936, 362], [1034, 286]] }];
const LABA = '<path d="M-10 6C-13 -4 -6 -7 0 -7C6 -7 13 -4 10 6C8 14 -8 14 -10 6Z"/><path d="M-10.500 -5L-16.500 -13M-5 -9.500L-8 -19M0 -10V-21M5 -9.500L8 -19M10.500 -5L16.500 -13" fill="none"/>';
/* o urmă în zăpadă: marginea luminoasă de jos, conturul de cerneală, adâncitura și umbra ei */
const urma = `<g class="lz" transform="translate(1.200 2.600)">${LABA}</g><g class="lc">${LABA}</g><g class="la">${LABA}</g><path class="lu" d="M-8 3C-9 -3 -4 -5 0 -5C4 -5 9 -3 8 3Q0 -1 -8 3Z"/>`;
function urmeSvg() {
  return `<svg class="urme-s" id="us" viewBox="0 0 1500 844" role="img" aria-label="Trei rânduri de urme în zăpadă">${DRUM.map((d, r) => `<g class="rand" data-r="${r}" style="--c:${d.cul}">${d.p.map(([x, y], i) => {
    const a = d.p[Math.max(0, i - 1)], b = d.p[Math.min(d.p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], u = Math.atan(dx / Math.abs(dy)) * 30 * (d.vine ? -1 : 1) + (d.vine ? 180 : 0) + (i % 2 ? 7 : -7), s = (1.250 + (y - 280) / 320 * 1.050) * d.mare;
    return `<g class="lab" data-i="${i}" transform="translate(${x} ${y}) scale(${s.toFixed(3)} ${(s * .84).toFixed(3)}) rotate(${u.toFixed(1)})">${urma}</g>`;
  }).join('')}</g>`).join('')}</svg>`;
}

const APROAPE = {
  /* geamul: pervazul și zăpada se văd împreună, iar David poate începe cu oricare */
  geam(sc, sj, T) {
    const U = G.celula.urme, I = S.cel.ind, a = new Set(I.geam ? ['gratie1', 'gratie2', 'praf'] : []);
    sc.innerHTML = `${img('cel-zapada.jpg', 'Geamul: două gratii tăiate, o grămăjoară de praf de fier și, afară, trei rânduri de urme în zăpadă.', 'fundal')}${urmeSvg()}
      ${[['gratie1', 23.5, 65, 6.5, 24, 'Gratia din stânga'], ['gratie2', 71, 62, 6.5, 27, 'Gratia din dreapta'], ['praf', 31, 80, 12, 12, 'Grămăjoara de praf']].map(([k, x, y, w, h, n]) => `<button class="zona ${a.has(k) ? 'gata' : ''}" data-z="${k}" style="${inCadru(x, y, w, h)}" aria-label="${n}"></button>`).join('')}`;
    sj.innerHTML = jos(T.cum, ''); const svg = $('#us'), rand = r => svg.querySelector(`[data-r="${r}"]`); let gata = I.urme ? 3 : 0, asteapta = -1, socoteala = false;
    if (I.urme) DRUM.forEach((d, r) => rand(r).classList.add('stiut'));
    const nuE = b => { SFX.gresit(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
    /* ce mai e de făcut aici: întâi se citește concluzia, apoi vine îndemnul */
    const maiDeparte = concluzie => {
      if (I.geam && I.urme) { incheie('urme', concluzie || T.tot); return; }
      sefulZice(concluzie); $('#al').innerHTML = '';
      setTimeout(() => { if (svg.isConnected && asteapta < 0 && !socoteala) sefulZice(I.geam ? T.maiUrme : T.maiPervaz); }, 3200);
    };
    if (I.geam && I.urme) maiDeparte(); else if (I.geam) sefulZice(T.maiUrme);

    $$('#sc .zona').forEach(b => b.onclick = () => {
      const k = b.dataset.z; b.classList.add('gata'); k === 'praf' ? SFX.puf() : (tone(1480, .9, 'triangle', .16), tone(2210, .7, 'sine', .08, .02));
      if (asteapta >= 0 || socoteala) { a.add(k); if (a.size === 3) gasit('geam'); return; }
      sefulZice(T[k]); if (a.has(k)) return; a.add(k); if (a.size < 3) return;
      gasit('geam'); setTimeout(() => { if (b.isConnected && asteapta < 0 && !socoteala) maiDeparte(T.gata); }, 1900);
    });

    /* o singură atingere, oriunde pe rând, alege tot rândul */
    svg.onclick = e => {
      if (asteapta >= 0 || gata === 3) return; const b = svg.getBoundingClientRect(), x = (e.clientX - b.x) / b.width * 1500, y = (e.clientY - b.y) / b.height * 844; let ales = -1, d0 = 95;
      DRUM.forEach((d, r) => { if (!rand(r).classList.contains('stiut')) d.p.forEach(([px, py], i) => { const q = d.p[i + 1] || [px, py]; for (const [mx, my] of [[px, py], [(px + q[0]) / 2, (py + q[1]) / 2]]) { const h = Math.hypot(mx - x, my - y); if (h < d0) { d0 = h; ales = r; } } }); });
      if (ales >= 0) intreaba(ales);
    };
    const intreaba = r => {
      asteapta = r; rand(r).classList.add('acum'); sefulZice(U.intreb); DRUM[r].p.forEach((_, i) => noise(.07, .3, 1500 + Math.random() * 900, i * .11));
      $('#al').innerHTML = `<button class="btn mica" data-v="1">${U.vin}</button><button class="btn mica" data-v="0">${U.pleaca}</button>`;
      $$('#al [data-v]').forEach(b => b.onclick = () => {
        if (+b.dataset.v !== DRUM[r].vine) { nuE(b); sefulZice(U.gresit); return; }
        rand(r).classList.remove('acum'); rand(r).classList.add('stiut'); asteapta = -1; gata++; SFX.stampila(); $('#al').innerHTML = '';
        sefulZice(DRUM[r].vine ? U.bine[$$('.rand.stiut').filter(x => +x.dataset.r < 2).length - 1] : U.bine[2]);
        if (gata === 3) { socoteala = true; setTimeout(socoteste, 1900); }
      });
    };
    const socoteste = () => {
      if (!svg.isConnected) return; sefulZice(U.socoteala);
      $('#al').innerHTML = [1, 2, 3].map(n => `<button class="btn mica nr" data-n="${n}">${n}</button>`).join('');
      $$('#al [data-n]').forEach(b => b.onclick = () => { const n = +b.dataset.n; if (n !== 2) { nuE(b); sefulZice(U['nu' + n]); return; } socoteala = false; gasit('urme'); maiDeparte(U.gata); });
    };
  },

  /* tortul: gaura are forma pilei; uneltele se trag în ea sau doar se ating */
  tort(sc, sj, T) {
    const rez = S.cel.ind.tort;
    sc.innerHTML = `${img('cel-tort.jpg', 'Un tort tăiat, cu o gaură lungă în mijloc', 'fundal')}<span class="gaura" id="ga"></span>${rez ? img('cel-u-pila.webp', 'pila', 'infipt bun') : ''}`;
    sj.innerHTML = jos(rez ? T.gata : T.cum, ['lingura', 'morcov', 'pila', 'pieptan', 'periuta'].map(k => `<button class="unealta" data-u="${k}" aria-label="${T.nume[k]}">${img(`cel-u-${k}.webp`)}</button>`).join(''));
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
    sc.innerHTML = `<div class="zoom-pat"></div><div class="reteta"><h2>${T.titlu}</h2>${T.randuri.map(([a, b], i) => `<button data-i="${i}"><span class="m">${a}</span> <span class="s">${b}</span></button>`).join('')}</div>`;
    sj.innerHTML = jos(S.cel.ind.scris ? T.gata : T.cum, '');
    $$('.reteta button').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i === 2 || i === 3) { $$('.reteta button')[2].classList.add('da'); $$('.reteta button')[3].classList.add('da'); incheie('scris', T.gata); return; } SFX.clic(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); if (!S.cel.ind.scris) sefulZice(T.nu[i]); });
  },

  afis(sc, sj, T) {
    const v = new Set();
    sc.innerHTML = `<div class="perete"></div><div class="wanted"><h2>${T.titlu}</h2>${img('cel-afis.jpg', 'Adevăratul Mișșișșippi, cu pălărie cu pană')}<h3>${T.nume}</h3>${T.fapte.map(([k, t]) => `<p data-f="${k}">${t}</p>`).join('')}</div>
      <div class="ins mare">${suspectul()}${[['palarie', 10, 0, 73, 28, 'Pălăria'], ['nas', 44, 52, 23, 16, 'Nasul dintre nasturi'], ['cozi', -2, 82, 28, 16, 'Coada cenușie'], ['cozi', 76, 75, 26, 19, 'Coada maro'], ['sosete', 27, 90, 48, 11, 'Șosetele']].map(([k, x, y, w, h, n]) => `<button class="zona" data-z="${k}" style="${inCadru(x, y, w, h)}" aria-label="${n}"></button>`).join('')}</div>${baloane()}`;
    sj.innerHTML = jos(T.cum, '');
    /* ascuns: gogoașa de la spate, pe afiș */
    $('.wanted').onclick = e => { const r = $('.wanted img').getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; if (x > .58 && x < .84 && y > .54 && y < .75) { SFX.clic(); sefulZice(T.gogoasa); } };
    $$('.ins.mare .zona').forEach(b => b.onclick = () => {
      const k = b.dataset.z, f = $(`[data-f="${k}"]`); f.classList.add(k === 'palarie' ? 'ok' : 'nu'); k === 'palarie' ? SFX.clic() : SFX.stampila(); if (k !== 'palarie') v.add(k); const plin = v.size === 3;
      $$(`.ins.mare [data-z="${k}"]`).forEach(z => z.classList.add('gata'));
      vorbeste(T.spun[k]); if (plin && !$('#gt')) incheie('afis', T.gata); if (k === 'palarie') sefulZice(T.palarie);
    });
  },

  paznic(sc, sj, T) {
    let n = S.cel.ind.paznic ? 3 : 0; const a = new Set();
    sc.innerHTML = `<div class="perete usa"></div><button class="bufnita" id="bu" aria-label="Paznicul">${img('cel-b-doarme.webp', 'O bufniță cu șapcă și chei, adormită pe un scaun', 'd')}${img('cel-b-saluta.webp', 'Bufnița salută, cu un ochi închis', 't')}</button><b class="zzz">Zzz</b>${baloane()}`;
    sj.innerHTML = jos(n === 3 ? T.treaz : T.cum, '');
    const treaz = () => { sc.classList.add('treaz'); $('#al').innerHTML = T.intrebari.map(([q], i) => `<button class="chip" data-q="${i}">${q}</button>`).join('') + `<span class="capat"><span class="bilet-r">${G.celula.gasit}</span><button class="btn mica" id="gt">${G.celula.inapoi}</button></span>`;
      $('#gt').onclick = () => { SFX.clic(); camera(); }; gasit('paznic');   // îl știe din clipa în care îl trezește, oricât de repede pleacă
      $$('#al [data-q]').forEach(b => b.onclick = () => { b.classList.add('pus'); a.add(b.dataset.q); vorbeste([['paznic', T.intrebari[+b.dataset.q][1]]], () => { if (a.size === 3) sefulZice(T.gata); }); }); };
    if (n === 3) treaz(); else SFX.sforait();
    $('#bu').onclick = () => { const b = $('#bu'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); if (n >= 3) { SFX.puf(); return; } vorbeste([['paznic', T.trezire[n]]]); n++; if (n === 3) { SFX.puf(); treaz(); sefulZice(T.treaz); } };
  },

  calendar(sc, sj, T) {
    const zi = i => i < 1 || i > 31 ? '<i></i>' : i === 24 ? `<i class="mare24">${T.tort}</i>` : i === 25 ? `<i class="pa">${T.pa}</i>` : `<i class="${i < 24 ? 'taiat' : ''}">${i}</i>`;   // 1 decembrie 2026 e marți
    sc.innerHTML = `<div class="perete"></div><div class="calend"><i class="inel"></i><i class="inel"></i><div class="luna">DECEMBRIE</div><div class="zilele">${Array.from({ length: 35 }, (_, i) => zi(i)).join('')}</div><button class="semn-c" id="sm" aria-label="Un semn mic, în colț">${SEMNT}</button></div>`;
    sj.innerHTML = jos(T.cum, ''); $('#sm').onclick = () => { SFX.tictac(5); $('#sm').classList.add('vazut'); sefulZice(T.semn); S.cel.ind.calendar = S.semnT = 1; salveaza(); };
  },
};

/* ---------- raportul: David alege cuvintele, foaia se scrie singură ---------- */
let golAcum = null;
function raportul(L) {
  const R = G.raport, r = S.cel.rap, chei = Object.keys(R.goluri), plin = () => chei.every(k => r[k] != null);
  const urmator = () => chei.find(k => deschis(k) && r[k] == null) || null;
  if (!golAcum || !deschis(golAcum) || r[golAcum] != null) golAcum = urmator();
  L.innerHTML = `<div class="ecran cel"><div class="foaie-r"><h1>${R.titlu}</h1><div id="ft"></div><p class="semnat">${R.semnat}</p></div><div id="sj">${jos((S.cel.gres || []).length ? R.repara : plin() ? R.plin : cateDeschise() ? R.cum : R.goluri.cati[3], '')}</div></div>`;
  const LACAT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 7h10v7H3zM5 7V5a3 3 0 0 1 6 0v2"/></svg>';
  const gol = k => {
    const d = deschis(k), v = r[k] != null ? R.goluri[k][1][r[k]] : '', c = [v && 'plin', !d && 'inchis', golAcum === k && 'acum', (S.cel.gres || []).includes(k) && 'gres'].filter(Boolean).join(' ');
    return `<button class="gol ${c}" data-k="${k}" aria-label="${v || (d ? 'Alege' : 'Încă nu se poate completa')}">${v || (d ? 'alege' : LACAT)}</button>`;
  };
  const scrie = () => {
    $('#ft').innerHTML = R.text.map(t => `<p>${t.replace(/\{(\w+)\}/g, (_, k) => gol(k))}</p>`).join('');
    const variante = golAcum ? R.goluri[golAcum][1].map((t, i) => `<button class="btn mica" data-o="${i}">${t}</button>`).join('') : '';
    $('#al').innerHTML = `${variante}<span class="capat"><button class="btn blue mica" id="ic">${G.celula.inapoi}</button><button class="btn mica trimite ${plin() ? 'pulse2' : ''}" id="tr" ${plin() ? '' : 'disabled'}>${R.trimite}</button></span>`;
    $$('.gol').forEach(b => b.onclick = () => { const k = b.dataset.k; if (!deschis(k)) { SFX.gresit(); sefulZice(R.goluri[k][3]); return; } SFX.clic(); golAcum = k; sefulZice((S.cel.gres || []).includes(k) ? R.goluri[k][3] : R.cum); scrie(); });
    $$('#al [data-o]').forEach(b => b.onclick = () => {
      const k = golAcum; r[k] = +b.dataset.o; S.cel.gres = (S.cel.gres || []).filter(x => x !== k); SFX.litera(); setTimeout(SFX.litera, 90);
      golAcum = urmator(); salveaza(); if (!S.cel.gres.length && plin()) sefulZice(R.plin); scrie(); $(`.gol[data-k="${k}"]`).classList.add('scris');
    });
    $('#ic').onclick = () => { SFX.pagina(); ecran('celula'); };
    $('#tr').onclick = trimiteRaportul;
  };
  const trimiteRaportul = () => {
    const rele = chei.filter(k => r[k] !== R.goluri[k][2]), n = rele.length;
    if (!n) { SFX.stampila(); S.cel.scris = 1; S.cel.gres = []; golAcum = null; ecran('dezvaluire'); return; }
    S.cel.gres = rele; golAcum = null; salveaza(); proba(rele);
  };
  /* raport greșit: tiparnița scoate o probă, cu titlurile care ar ieși. Apoi rândurile greșite rămân subliniate. */
  const proba = rele => {
    const n = rele.length, F = $('.foaie-r'), titluri = rele.map(k => R.titluri[R.goluri[k][1][r[k]]]).slice(0, 4);
    F.outerHTML = `<div class="proba-t"><b class="pm">GAZETA MIȘȘIȘȘIPPI</b><h1>${titluri[0]}</h1>${titluri.length > 1 ? `<div class="pt">${titluri.slice(1).map(t => `<h2>${t}</h2>`).join('')}</div>` : ''}<span class="stampila">${R.proba}</span></div>`;
    SFX.tipar(); setTimeout(SFX.tuse, 900); sefulZice(R.gresit.replace('{n}', n === 1 ? R.unul : `${R.multe[n]} ${R.leaga}`).replace('{s}', R.subliniat[n === 1 ? 0 : 1]));
    $('#al').innerHTML = `<span class="capat"><button class="btn mica pulse2" id="rp">${R.inapoi}</button></span>`; $('#rp').onclick = () => { SFX.pagina(); raportul(L); };
  };
  scrie();
}

/* ---------- dezvăluirea: sar nasturii, paltonul se deschide, paznicul leșină; apoi vin știrile ---------- */
function dezvaluie(L) {
  const T = G.dezvaluire, R = T.replici;
  L.innerHTML = `<div class="ecran cel"><div class="scena" id="sc" data-poza="nevinovat">${img('cel-celula.jpg', '', 'fundal')}${img('cel-gol.jpg', '', 'fundal gol2')}<b class="cautat">${G.celula.afis.titlu}</b><span class="semn-mic">${SEMNT}</span><span class="umbra-s"></span><div class="ins" id="ins">${suspectul()}</div>
    ${img('cel-gata.webp', 'Paltonul se deschide: Mișși cade deasupra, Șșippi dedesubt', 'gata-r')}<span class="lesin">${img('cel-b-lesina.webp', 'Paznicul leșină')}</span>${baloane()}</div><div id="sj">${jos(T.inceput, '')}</div></div>`;
  const sc = $('#sc'), viu = () => sc.isConnected, dupa = (ms, f) => setTimeout(() => { if (viu()) f(); }, ms);
  sc.addEventListener('click', () => { if (urmatoarea) urmatoarea(); });
  sc.classList.add('tremura');
  [0, 1, 2].forEach(i => dupa(700 + i * 520, () => { noise(.05, .5, 5000); tone(900 + i * 260, .09, 'square', .09); sc.insertAdjacentHTML('beforeend', `<i class="nasture n${i}"></i>`); }));
  const buton = () => {
    sefulZice(T.sef); SFX.bravo(); $('#al').innerHTML = `<span class="capat"><button class="btn pulse2" id="tp">${S.cel.iar ? G.celula.ziar : T.buton}</button></span>`; $('#tp').onclick = () => { vorba++; clearTimeout(ceasVorba); urmatoarea = null; S.cel.iar ? ecran('ziar', PAG.evadare) : ecran('video'); };
  };
  dupa(2500, () => { sc.classList.remove('tremura'); sc.classList.add('desfacut'); SFX.puf(); SFX.buf(); });
  dupa(3400, () => vorbeste(R.slice(0, 2), () => {
    sc.classList.add('lesinat'); dupa(500, SFX.buf);
    vorbeste(R.slice(2, 3), () => vorbeste(R.slice(3), buton));
  }));
}
