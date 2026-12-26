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

/* lacătul tiparniței: un capac de lemn peste toată roata și, pe el, un lacăt roșu cu două cifre. Amândouă în aceeași ramă cu roata, de 610 x 610. */
const CAPAC = `<svg class="cap-l" viewBox="-305 -305 610 610" aria-hidden="true"><defs><clipPath id="cpc"><circle r="286"/></clipPath><radialGradient id="cpl" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0d04" stop-opacity=".5"/></radialGradient></defs>
  <circle r="304.500" fill="#8b6a2c"/><circle r="299" fill="#c9a24c"/><circle r="288" fill="#5a3a1c"/><g clip-path="url(#cpc)">${['#8a5a2e', '#7d4f27', '#94633a', '#845529', '#8f5e33', '#7a4c25', '#8a5a2e', '#7d4f27'].map((c, i) => `<rect x="${i * 80 - 320}" y="-290" width="78" height="580" fill="${c}"/><path d="M${i * 80 - 300} -290q9 150 -3 290t5 290M${i * 80 - 268} -290q-10 170 4 300t-6 280" fill="none" stroke="#5a3718" stroke-opacity=".45" stroke-width="2.500"/>`).join('')}
  ${[-165, 125].map(y => `<rect x="-300" y="${y}" width="600" height="40" fill="#4c4f52"/><rect x="-300" y="${y}" width="600" height="7" fill="#75797c"/>${[-205, -70, 70, 205].map(x => `<circle cx="${x}" cy="${y + 20}" r="8" fill="#a5a9ab"/>`).join('')}`).join('')}</g><circle r="287" fill="url(#cpl)"/></svg>`;
const LACATUL = `<svg viewBox="-305 -305 610 610" aria-hidden="true"><g class="toarta"><path d="M-66 -40V-92A66 66 0 0 1 66 -92V-40" fill="none" stroke="#2b2118" stroke-width="42"/><path d="M-66 -30V-92A66 66 0 0 1 66 -92V-30" fill="none" stroke="#8f9599" stroke-width="29"/><path d="M-73 -40V-92A73 73 0 0 1 -20 -160" fill="none" stroke="#d5dadd" stroke-width="7" stroke-linecap="round"/></g>
  <rect x="-124" y="-48" width="248" height="212" rx="40" fill="#c5332a" stroke="#2b2118" stroke-width="7"/><path d="M-104 -10Q-100 -32 -70 -34H70" fill="none" stroke="#ee8177" stroke-width="9" stroke-linecap="round"/><path d="M-104 126Q-94 148 -66 149H66Q96 148 104 126" fill="none" stroke="#8e1d17" stroke-width="9" stroke-linecap="round"/>
  ${[-48, 48].map((x, i) => `<g transform="translate(${x} 58)"><clipPath id="cif${i}"><rect x="-37" y="-43" width="74" height="86" rx="9"/></clipPath><rect x="-40" y="-46" width="80" height="92" rx="12" fill="#fffaf0" stroke="#2b2118" stroke-width="6"/><path d="M-37 -30H37M-37 30H37" stroke="#d9cdb0" stroke-width="3"/><g clip-path="url(#cif${i})"><text class="cifra" data-n="${i}" y="27" text-anchor="middle" font-size="76" fill="#2b2118"></text></g><path class="sg" d="M-19 -58L0 -80L19 -58ZM-19 58L0 80L19 58Z" fill="#ffd34d" stroke="#2b2118" stroke-width="5" stroke-linejoin="round"/></g>`).join('')}</svg>`;

/* o: { s: starea, parola, cheie, titlu, poza, sfat, buton, indicii, reusit, gresit }
   o.lacat: { titlu, sfat, buton, indicii, nu, ... }: roata stă întâi sub un capac încuiat. Lacătul se deschide cu aceeași cheie; dedesubt, roata e deja pe ea și nu se mai învârte. o.deschis: ce se mai schimbă atunci.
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
    <div class="cf-sc"><div class="cf-fund">${o.poza}</div><div class="cf-dr"><button class="sag st" aria-label="${T.stanga}">←</button>${roataSvg()}<button class="sag dr" aria-label="${T.dreapta}">→</button>${incuiat() ? `<div class="lacat-t" id="lct">${CAPAC}<div class="lac">${LACATUL}${[0, 1].flatMap(i => [1, -1].map(d => `<button data-l="${i}" data-d="${d}" aria-label="${i ? o.lacat.unitati : o.lacat.zeci}, ${d > 0 ? o.lacat.sus : o.lacat.josc}"></button>`)).join('')}</div><button class="btn" id="lcd">${o.lacat.buton}</button></div>` : ''}</div>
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
    const C = $('#lct'); cifrele(); if (o.deschis) new Image().src = 'imagini/tiparnita-libera.jpg';
    $$('#lct [data-l]').forEach(b => { b.onclick = () => { const i = +b.dataset.l, d = +b.dataset.d; s.cifre[i] = (s.cifre[i] + d + 10) % 10; salveaza(); SFX.clic(); linisteste(); cifrele(i, d); }; });
    $('#lcd').onclick = () => {
      if (s.cifre[0] * 10 + s.cifre[1] !== o.cheie) { const l = C.querySelector('.lac'); l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake'); SFX.gresit(); s.gres++; o.gresit?.(s.gres); spune(o.lacat.nu[(s.gres - 1) % o.lacat.nu.length]); salveaza(); return; }
      /* toarta sare, lacătul cade, capacul alunecă; dedesubt, roata stă deja pe cheie */
      s.cheieOk = 1; s.gres = s.tip = 0; s.cod = []; salveaza(); SFX.clanc(); C.classList.add('deschis'); setTimeout(SFX.buf, 900); setTimeout(SFX.clinc, 1150);
      setTimeout(() => { if (!C.isConnected) return; o.deschis?.(); $('.cifru').classList.replace('incuiat', 'descuiat'); $('#cft').textContent = o.titlu; umpleCasute(); spune(o.sfat, true); }, 700); setTimeout(() => C.remove(), 1900);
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
