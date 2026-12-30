/* Roata cifrului, aceeași la poarta închisorii și la tiparniță, și ecranul porții. Textele sunt în continut.js (G.roata, G.poarta).
   Cercul maro stă pe loc și are literele de pe foaie. Cercul alb se învârte și are literele adevărate. La mijloc se vede cheia: cu câte litere s-a învârtit. */
const AL = [...'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'], NL = AL.length, PASUL = 360 / NL;
const rest = n => ((n % NL) + NL) % NL;
const incurca = (t, k) => [...t].map(c => AL.includes(c) ? AL[rest(AL.indexOf(c) + k)] : c).join('');
const pol = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
function felie(r0, r1, a) {
  const h = PASUL / 2, [x1, y1] = pol(r1, a - h), [x2, y2] = pol(r1, a + h), [x3, y3] = pol(r0, a + h), [x4, y4] = pol(r0, a - h);
  return `M${x1} ${y1}A${r1} ${r1} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r0} ${r0} 0 0 0 ${x4} ${y4}Z`;
}
function roataSvg() {
  const litere = (r, size, fill) => AL.map((c, i) => { const a = i * PASUL, [x, y] = pol(r, a); return `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${size}" fill="${fill}" transform="rotate(${a.toFixed(3)} ${x.toFixed(2)} ${y.toFixed(2)})" dy=".36em">${c}</text>`; }).join('');
  const linii = (r0, r1, col) => AL.map((c, i) => { const [x1, y1] = pol(r0, (i + .5) * PASUL), [x2, y2] = pol(r1, (i + .5) * PASUL); return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${col}" stroke-width="1.400"/>`; }).join('');
  const poza = (n, r) => `<image href="imagini/${n}" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}"/>`;
  return `<svg class="wheel turn" id="w" viewBox="-305 -305 610 610" role="group" aria-label="Roata cifrului" tabindex="0"><defs><radialGradient id="umbraN"><stop offset=".6" stop-color="#2b1808" stop-opacity=".5"/><stop offset="1" stop-color="#2b1808" stop-opacity="0"/></radialGradient></defs>
    ${poza('roata-maro.webp', 303.2)}${linii(230, 285, 'rgba(255,240,205,.28)')}<path id="hot" fill="#ffd34d"/><g class="lmaro">${litere(257, 34, '#fff4d6')}</g>
    <g id="mic">${poza('roata-alb.webp', 226.9)}${linii(161, 210, '#d3c096')}</g><path id="cald" fill="#ffd34d"/><g id="mic2">${litere(186, 34, '#2b2118')}</g>
    <circle r="96" cy="5" fill="url(#umbraN)"/>${poza('roata-nod.webp', 78.1)}<g class="nod"><text y="31" font-size="82" id="nr">0</text></g></svg>`;
}

/* lacătul tiparniței, văzut de aproape: un cerc cât roata, în rama ei de 610 x 610. Pe sertar rămâne veriga; toarta și corpul sunt bucăți separate, ca să se poată deschide și cădea. Cifrele stau în cele două ferestre pictate goale. */
const LACATUL = (() => {
  const poza = (n, x, y, w, h) => `<image href="imagini/${n}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
  const cifra = (x, i) => `<g transform="translate(${x} 45)"><clipPath id="cif${i}"><rect x="-32" y="-62" width="64" height="124" rx="10"/></clipPath><g clip-path="url(#cif${i})"><text class="cifra" data-n="${i}" y="31" text-anchor="middle" font-size="88" fill="#2b2118"></text></g><path class="sg" d="M-23 -80L0 -106L23 -80ZM-23 82L0 108L23 82Z" fill="#ffd34d" stroke="#2b2118" stroke-width="6" stroke-linejoin="round"/></g>`;
  return `<svg viewBox="-305 -305 610 610" aria-hidden="true"><clipPath id="lup"><circle r="288"/></clipPath><g clip-path="url(#lup)">${poza('lacat-fond.jpg', -305, -305, 610, 610)}
    <g class="lac"><g class="toarta">${poza('lacat-toarta.webp', -95.97, -241.56, 181.78, 148.84)}</g>${poza('lacat-corp.webp', -154.13, -122.81, 302.56, 334.28)}${cifra(-50, 0)}${cifra(40.3, 1)}</g>${poza('lacat-veriga.webp', -30.09, -292.39, 45.14, 124.44)}</g>
    <circle r="296" fill="none" stroke="#8b6a2c" stroke-width="18"/><circle r="296.5" fill="none" stroke="#d9b45c" stroke-width="11"/><circle r="288" fill="none" stroke="#2b2118" stroke-width="4"/></svg>`;
})();
/* razele de lupă: de la lacătul mic, din poză, la cercul mare. Locurile se iau din stil, fiindcă pagina se poate întoarce chiar atunci */
function razele() {
  const R = $('.cf-sc'), m = $('.lmic'), L = $('#lct'), v = $('#raz'); if (!R || !m || !L || !v) return;
  const loc = e => { const w = e.offsetWidth, h = e.offsetHeight; let x = w / 2, y = h / 2; for (; e && e !== R; e = e.offsetParent) { const t = new DOMMatrix(getComputedStyle(e).transform); x += e.offsetLeft + t.m41 + e.clientLeft; y += e.offsetTop + t.m42 + e.clientTop; } return [x, y, w, h]; };
  const [x1, y1, w, h] = loc(m), [x2, y2, D] = loc(L), r1 = Math.max(w, h) * .68, r2 = D / 2 * .985, d = Math.hypot(x2 - x1, y2 - y1); if (d <= r2 - r1) return;
  const a = Math.atan2(y2 - y1, x2 - x1), f = Math.acos((r1 - r2) / d), p = (x, y, r, u) => `${(x + r * Math.cos(u)).toFixed(1)} ${(y + r * Math.sin(u)).toFixed(1)}`;
  v.setAttribute('viewBox', `0 0 ${R.clientWidth} ${R.clientHeight}`);
  v.innerHTML = `<clipPath id="afara"><path clip-rule="evenodd" d="M0 0H${R.clientWidth}V${R.clientHeight}H0ZM${x1 - r1} ${y1}a${r1} ${r1} 0 1 0 ${2 * r1} 0a${r1} ${r1} 0 1 0 ${-2 * r1} 0Z"/></clipPath><path clip-path="url(#afara)" d="M${p(x1, y1, r1, a + f)}L${p(x2, y2, r2, a + f)}L${p(x2, y2, r2, a - f)}L${p(x1, y1, r1, a - f)}Z" fill="#fff6dc" fill-opacity=".42"/><path d="M${p(x1, y1, r1, a + f)}L${p(x2, y2, r2, a + f)}M${p(x1, y1, r1, a - f)}L${p(x2, y2, r2, a - f)}" fill="none" stroke="#2b2118" stroke-width="2.5"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${r1.toFixed(1)}" fill="none" stroke="#2b2118" stroke-width="7"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${r1.toFixed(1)}" fill="none" stroke="#d9b45c" stroke-width="4"/>`;
}

/* o: { s: starea, parola, cheie, titlu, poza, sfat, buton, indicii, reusit, gresit }
   o.lacat: { titlu, sfat, buton, indicii, nu, ... }: în locul roții se vede întâi, de aproape, lacătul din poză. Se deschide cu aceeași cheie; apoi apare roata, deja pe ea, și nu se mai învârte.
   o.scurt: [cuvântul, ce face]: un cod care sare peste tot */
function cifru(L, o) {
  const T = G.roata, s = o.s, P = [...o.parola], loc = P.map((c, i) => AL.includes(c) ? i : -1).filter(i => i >= 0), N = loc.length;
  const incuiat = () => !!o.lacat && !s.cheieOk, acum = () => incuiat() ? o.lacat : o, fixa = () => !!o.lacat;
  const adev = c => AL[rest(AL.indexOf(c) - Math.round(s.rot))]; let ales = null, rele = [];
  if (incuiat()) s.cod = []; if (fixa()) s.rot = o.cheie;
  const casute = () => { let k = 0; return o.parola.split(' ').map(w => `<span>${[...w].map(() => { const i = k++, c = s.cod[i]; return `<button data-c="${i}" class="${c ? 'pus' : ''} ${i === tinta() ? 'acum' : ''} ${rele.includes(i) ? 'rea' : ''}" aria-label="Căsuța ${i + 1}${c ? ': ' + c + ', adică ' + adev(c) : ''}"><small>${c || ''}</small><b>${c ? adev(c) : ''}</b></button>`; }).join('')}</span>`).join(''); };
  const plin = () => Array.from({ length: N }, (_, i) => s.cod[i]).every(Boolean);
  /* codul scurt merge scris oricum: cu literele de pe cercul maro sau cu cele de pe cercul alb */
  const eScurt = () => { const c = s.cod.filter(Boolean); return !!o.scurt && [c, c.map(adev)].some(l => l.join('') === o.scurt[0]); };
  const tinta = () => { if (ales != null) return ales; const i = Array.from({ length: N }, (_, j) => s.cod[j]).findIndex(c => !c); return i < 0 ? null : i; };
  L.innerHTML = `<div class="cifru ${incuiat() ? 'incuiat' : ''}" style="--n:${N}"><div class="cap-p"><h1 id="cft">${acum().titlu}</h1><div class="mis rm" id="mis">${img('tennessee-cap.webp', 'Tenneșșee')}<div><p id="mist" aria-live="polite">${acum().sfat}</p></div><button class="hint" id="cti">${G.indiciu}</button></div></div>
    <div class="cf-sc"><div class="cf-fund">${o.poza}</div>${incuiat() ? '<svg class="raz" id="raz" aria-hidden="true"></svg>' : ''}<div class="cf-dr"><button class="sag st" aria-label="${T.stanga}">←</button>${roataSvg()}<button class="sag dr" aria-label="${T.dreapta}">→</button>${incuiat() ? `<div class="lacat-t" id="lct">${LACATUL}${[0, 1].flatMap(i => [1, -1].map(d => `<button data-l="${i}" data-d="${d}" aria-label="${i ? o.lacat.unitati : o.lacat.zeci}, ${d > 0 ? o.lacat.sus : o.lacat.josc}"></button>`)).join('')}<button class="btn" id="lcd">${o.lacat.buton}</button></div>` : ''}</div>
    <div class="cf-jos"><div class="casute" id="cs"></div><div class="row"><button class="${L.closest('.paper') ? 'btn' : 'b-ina'}" id="cok">${o.buton}</button><button class="sterge" id="cst" aria-label="${T.sterge}"><svg viewBox="0 0 46 32" aria-hidden="true"><path d="M15 2H41Q44 2 44 5V27Q44 30 41 30H15L2 16Z" fill="#fffaf0" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M22 10L34 22M34 10L22 22" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg></button></div></div>${DEMO ? '<button class="btn demo mica" id="cde"></button>' : ''}</div></div>`;
  const w = $('#w');
  /* sus vorbește Tenneșșee. De obicei spune unde e cheia; o observație sau un indiciu îi ia locul numai până la următoarea mișcare */
  let trece = false;
  const spune = (t, ramane) => { trece = !ramane; schimba($('#mist'), t); };
  const linisteste = () => { if (!trece) return; trece = false; const m = $('#mist'); m.classList.remove('nou-t'); m.innerHTML = acum().sfat; };
  const umpleCasute = () => {
    $('#cs').innerHTML = casute(); $('#cok').classList.toggle('pulse2', plin() || eScurt()); $('#cst').hidden = !s.cod.some(Boolean); $$('.sag').forEach(b => { b.hidden = fixa(); }); w.classList.toggle('fixa', fixa());
    if (DEMO) $('#cde').textContent = incuiat() ? `Machetă: pune ${o.cheie} pe lacăt` : `Machetă: scrie ${incurca(o.parola, o.cheie)}${o.lacat ? '' : ', cheia ' + o.cheie}`;
    $$('#cs button').forEach(b => { b.onclick = () => { const i = +b.dataset.c; SFX.clic(); ales = ales === i ? null : i; umpleCasute(); if (ales != null && s.cod[i]) spune(T.schimb); else linisteste(); }; });
  };
  const intoarce = () => { const g = `rotate(${s.rot * PASUL})`; $('#mic').setAttribute('transform', g); $('#mic2').setAttribute('transform', g); $('#nr').textContent = rest(Math.round(s.rot)); };
  const literele = () => $$('#cs button').forEach(b => { const c = s.cod[+b.dataset.c]; if (c) b.querySelector('b').textContent = adev(c); });
  const lumina = i => { $('#hot').setAttribute('d', i == null ? '' : felie(229, 286, i * PASUL)); $('#cald').setAttribute('d', i == null ? '' : felie(160, 211, i * PASUL)); };
  const pune = i => {
    if (incuiat()) return;
    const k = tinta(); lumina(i); if (k == null) { SFX.clic(); spune(T.plin); return; }
    s.cod[k] = AL[i]; ales = null; rele = []; salveaza(); SFX.litera(); linisteste(); umpleCasute(); const b = $(`#cs [data-c="${k}"]`); b.classList.add('sare'); if (plin()) setTimeout(SFX.clinc, 200);
  };
  const unghi = e => { const b = w.getBoundingClientRect(), x = e.clientX - b.x - b.width / 2, y = e.clientY - b.y - b.height / 2; return { a: Math.atan2(x, -y) * 180 / Math.PI, r: Math.hypot(x, y) / b.width * 610 }; };
  let trag = null;
  w.onpointerdown = e => { const u = unghi(e); if (u.r > 305 || incuiat()) return; e.preventDefault(); trag = { a: u.a, a0: u.a, r: u.r, k: Math.round(s.rot), x: e.clientX, y: e.clientY, mers: 0 }; try { w.setPointerCapture(e.pointerId); } catch (x) {} ac(); };
  w.onpointermove = e => {
    if (!trag || fixa()) return; if (!trag.mers && Math.hypot(e.clientX - trag.x, e.clientY - trag.y) < 9) return;
    if (!trag.mers) { trag.mers = 1; trag.a = unghi(e).a; lumina(null); w.classList.add('prins'); }
    const a = unghi(e).a, d = ((a - trag.a + 540) % 360) - 180; trag.a = a; s.rot += d / PASUL; intoarce(); const k = Math.round(s.rot); if (k !== trag.k) { trag.k = k; SFX.clic(); literele(); linisteste(); }
  };
  w.onpointerup = w.onpointercancel = e => {
    if (!trag) return; const t = trag; trag = null; w.classList.remove('prins');
    if (t.mers) { s.rot = Math.round(s.rot); rele = []; intoarce(); literele(); salveaza(); umpleCasute(); return; }
    if (e.type === 'pointercancel' || t.r < 80) return; if (t.r < 222) { SFX.clic(); spune(T.alb); return; } pune(rest(Math.round(t.a0 / PASUL)));
  };
  const pas = n => { s.rot = Math.round(s.rot) + n; rele = []; lumina(null); SFX.clic(); intoarce(); literele(); salveaza(); linisteste(); umpleCasute(); };
  /* o atingere = o literă; săgeata ținută apăsat învârte mai departe */
  [['.sag.st', -1], ['.sag.dr', 1]].forEach(([q, n]) => {
    const b = $(q); let iv = 0, t = 0, lung = false; const stop = () => { clearTimeout(t); clearInterval(iv); };
    b.onpointerdown = () => { stop(); lung = false; t = setTimeout(() => { lung = true; iv = setInterval(() => b.isConnected ? pas(n) : stop(), 130); }, 420); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = stop; b.oncontextmenu = e => e.preventDefault(); b.onclick = () => { if (!lung) pas(n); lung = false; };
  });
  w.onkeydown = e => { const l = e.key.toUpperCase(); if (e.key === 'ArrowLeft' && !fixa()) pas(-1); else if (e.key === 'ArrowRight' && !fixa()) pas(1); else if (e.key.length === 1 && AL.includes(l)) pune(AL.indexOf(l)); else return; e.preventDefault(); };
  /* ca pe tastatură: golește căsuța aleasă sau, dacă nu e aleasă niciuna, ultima umplută */
  $('#cst').onclick = () => { let i = ales; if (i == null) for (i = N - 1; i > 0 && !s.cod[i]; i--); s.cod[i] = ''; ales = null; rele = []; lumina(null); SFX.clic(); salveaza(); linisteste(); umpleCasute(); };
  $('#cti').onclick = () => { const I = acum().indicii; SFX.clic(); spune(I[Math.min(s.tip, I.length - 1)], true); s.tip = s.tip + 1 >= I.length ? 0 : s.tip + 1; salveaza(); };
  if (DEMO) $('#cde').onclick = () => { SFX.clanc(); if (incuiat()) { s.cifre = [Math.floor(o.cheie / 10), o.cheie % 10]; salveaza(); cifrele(); return; } s.rot = o.cheie; s.cod = [...incurca(o.parola, o.cheie)].filter(c => AL.includes(c)); ales = null; rele = []; intoarce(); salveaza(); linisteste(); umpleCasute(); };
  const cheieBuna = () => rest(Math.round(s.rot)) === o.cheie, greseste = t => { s.gres++; const c = $('#cs'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); o.gresit?.(s.gres); spune(t); salveaza(); };
  /* lacătul: fiecare cifră urcă sau coboară cu una; se deschide numai din buton, ca să nu-l nimerească din greșeală */
  const cifrele = (i, d) => $$('#lct .cifra').forEach((e, k) => { e.textContent = s.cifre[k]; if (k === i) { e.classList.remove('urca', 'coboara'); void e.getBoundingClientRect(); e.classList.add(d > 0 ? 'urca' : 'coboara'); } });
  if (incuiat()) {
    const C = $('#lct'); cifrele(); razele(); $('.cf-sc img').addEventListener('load', razele); const ob = new ResizeObserver(() => C.isConnected ? razele() : ob.disconnect()); ob.observe($('.cf-sc')); new Image().src = 'imagini/tiparnita-sertar.webp';
    $$('#lct [data-l]').forEach(b => { b.onclick = () => { const i = +b.dataset.l, d = +b.dataset.d; s.cifre[i] = (s.cifre[i] + d + 10) % 10; salveaza(); SFX.clic(); linisteste(); cifrele(i, d); }; });
    $('#lcd').onclick = () => {
      if (s.cifre[0] * 10 + s.cifre[1] !== o.cheie) { const l = C.querySelector('.lac'); l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake'); SFX.gresit(); s.gres++; o.gresit?.(s.gres); spune(o.lacat.nu[(s.gres - 1) % o.lacat.nu.length]); salveaza(); return; }
      /* toarta sare, lacătul cade (și cel mic, din poză), apoi în cercul lui apare roata, care stă deja pe cheie */
      s.cheieOk = 1; s.gres = s.tip = 0; s.cod = []; salveaza(); SFX.clanc(); C.classList.add('deschis'); $('.cf-sc').classList.add('fara-lacat'); setTimeout(SFX.buf, 1050); setTimeout(SFX.clinc, 1500);
      setTimeout(() => { if (!C.isConnected) return; $('.cifru').classList.replace('incuiat', 'descuiat'); $('#cft').textContent = o.titlu; umpleCasute(); spune(o.sfat, true); }, 1500); setTimeout(() => { C.remove(); $('#raz')?.remove(); }, 2300);
    };
  }
  $('#cok').onclick = () => {
    if (eScurt()) { o.scurt[1](); return; }
    if (!plin()) { SFX.gresit(); spune(T.goale); return; }
    const bine = loc.map((i, j) => adev(s.cod[j]) === P[i]);
    if (bine.every(Boolean)) { s.gres = 0; salveaza(); SFX.clanc(); o.reusit(); return; }
    rele = cheieBuna() && s.gres > 0 ? bine.map((b, j) => b ? -1 : j).filter(j => j >= 0) : []; umpleCasute(); greseste(cheieBuna() ? T.litereRele : T.cheieRea);
  };
  intoarce(); umpleCasute();
  tineLoc([...[o.sfat, ...o.indicii, T.goale, T.litereRele, T.plin, T.schimb, T.alb, ...(o.lacat ? [] : [T.cheieRea])].map(t => ({ h1: o.titlu, t })), ...(o.lacat ? [o.lacat.sfat, ...o.lacat.indicii, ...o.lacat.nu].map(t => ({ h1: o.lacat.titlu, t })) : [])]);
}

/* ---------- primul ecran al lui David: poarta închisorii ---------- */
Object.assign(ECRANE, {
  poarta(L) {
    const T = G.poarta, s = S.poarta, scena = c => `<div class="poarta ${c}" id="pt">${img('poarta.jpg', 'Poarta închisorii din pădure, iarna, cu un lacăt mare', 'inchisa')}${img('poarta-deschisa.jpg', '', 'deschisa')}<span class="paz">${img('cel-b-doarme.webp', 'Paznicul, o bufniță cu șapcă, doarme pe un scaun', 'd')}${img('cel-b-lesina.webp', '', 'l')}${img('cel-b-saluta.webp', '', 's')}</span><div class="zice" id="zc"></div></div>`;
    const zice = (t, c = '') => { const e = $('#zc'); if (!e) return; e.className = 'zice ' + c; e.innerHTML = t; void e.offsetWidth; e.classList.add('on'); voce(t, 'paznic'); };
    ['poarta-deschisa.jpg', 'cel-b-lesina.webp', 'cel-b-saluta.webp'].forEach(f => { new Image().src = 'imagini/' + f; });
    if (s.deschis) {
      L.innerHTML = `<div class="ecran poarta-e"><h1>${T.titlu}</h1>${scena('mare saluta deschis')}</div>`; $('#pt').insertAdjacentHTML('beforeend', `<div class="pb"><button class="b-ina pulse2" id="m">${T.intra}</button></div>`); $('#zc').innerHTML = T.treci; $('#zc').classList.add('on');
      $('#m').onclick = () => { SFX.clanc(); inCelula(); }; if (S.terminat) { $('#m').textContent = T.laCuprins; $('#zc').innerHTML = T.treciIar; } return;
    }
    L.innerHTML = '<div class="ecran cf-e"><div id="cf"></div></div>'; let n = 0;
    cifru($('#cf'), { s, parola: T.parola, cheie: T.cheie, titlu: T.titlu, poza: scena(''), sfat: T.sfat, buton: T.buton, indicii: T.indicii, gresit: () => { SFX.sforait(); zice(T.nu[n++ % T.nu.length]); },
      /* bufnița îl lasă să treacă fără să se trezească, iar jocul e ca după SFÂRȘIT */
      scurt: [T.scurt, () => {
        S.poarta = nou().poarta; caDupaFinal(); salveaza(); SFX.clanc(); setTimeout(SFX.sforait, 500); L.innerHTML = `<div class="ecran poarta-e"><h1>${T.titlu}</h1>${scena('mare')}</div>`; $('#pt').insertAdjacentHTML('beforeend', `<div class="pb"><button class="b-ina pulse2" id="m">${T.laCuprins}</button></div>`); zice(T.pufu); $('#m').onclick = () => ecran('meniu');
      }],
      reusit: () => {
        s.deschis = 1; salveaza(); L.innerHTML = `<div class="ecran poarta-e"><h1>${T.titlu}</h1>${scena('mare')}</div>`;
        const p = $('#pt'), dupa = (ms, f) => setTimeout(() => { if (p.isConnected) f(); }, ms); p.insertAdjacentHTML('beforeend', `<b class="parola-t">${T.parola}!</b><div class="pb" id="pb"></div>`);
        /* bufnița nu trece singură la replica următoare: așteaptă o atingere, pe buton sau pe poză */
        const buton = (t, f) => { $('#pb').innerHTML = `<button class="b-ina pulse2" id="m">${t}</button>`; p.onclick = () => { p.onclick = null; f(); }; };
        const deschide = () => {
          SFX.clic(); $('#pb').innerHTML = ''; p.classList.remove('sare'); p.classList.add('saluta'); zice(S.terminat ? T.treciIar : T.treci);
          dupa(1500, () => { p.classList.add('deschis'); SFX.clanc(); noise(.9, .16, 500, .1, 1); tone(140, .9, 'sawtooth', .05, .1, 320); buton(S.terminat ? T.laCuprins : T.intra, () => { SFX.clanc(); inCelula(); }); });
        };
        dupa(1300, () => { p.classList.add('sare'); SFX.buf(); zice(T.sare, 'tare'); dupa(900, () => buton(T.maiDeparte, deschide)); });
      } });
    $('#zc').innerHTML = T.somn; $('#zc').classList.add('on'); setTimeout(() => { if ($('#cf')) SFX.sforait(); }, 600);
  },
});
