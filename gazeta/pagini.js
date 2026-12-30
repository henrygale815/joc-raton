/* Cele zece pagini. Textele sunt în continut.js, aici sunt numai mecanismele.
   Pe fiecare pagină de terminat, sus stă misiunea (misiune() din ziar.js), iar dedesubt locul în care se lucrează. */
/* semnul T: o ghindă lungă, cu pălărie lată. Pălăria e bara literei, ghinda e piciorul. O singură culoare, ca să se poată desena cu pixul. */
const SEMNT = '<svg class="semnt" viewBox="0 0 120 132" role="img" aria-label="Semnul T"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 38C8 13 112 13 115 38Q60 50 5 38Z"/><path d="M60 19Q60 10 68 6"/><path d="M22 29L35 41.5M38 22L56 44M60 20L79 43M82 22L98 39.5M98 29L85 41.5M82 22L64 44M60 20L41 43M38 22L22 39.5" stroke-width="2"/><path d="M48 44C46 66 46 92 54 109C55 112 54 114 50 117Q42 121 40 126.5H80Q78 121 70 117C66 114 65 112 66 109C74 92 74 66 72 44"/><path d="M55 56Q53 76 56 94" stroke-width="2.6"/></g></svg>';
/* poza de pe prima pagină: clipa în care se deschide paltonul */
const POZA = img('cel-celula.jpg', '', 'f') + img('cel-gata.webp', 'Doi ratoni mici cad dintr-un palton mare', 'r');
/* pagina CE: unde sunt cele șapte lucruri în poza de seara (% din poză: x, y, raza) */
const LUCRURI = { ceas: [89.5, 30.3, 3.2], vata: [93.2, 30.0, 3.2], caciula: [27.5, 36.1, 4.0], curea: [26.3, 48.2, 4.4], clopotel: [14.7, 17.7, 4.0], sac: [34.9, 78.4, 5.4], patura: [44.1, 70.8, 5.4] };
/* luna, în aceeași poză; dimineața nu mai e, dar n-a furat-o nimeni */
const LUNA = [60.2, 29.5, 4.4];
/* capul paginii: titlul în stânga, misiunea în dreapta */
const cap = (titlu, t, c = '') => `<div class="cap-p"><h1>${titlu}</h1>${misiune(t, ORDINE[S.p], c)}</div>`;
const misiuneaNoua = t => schimba($('#mist'), cuPagini(t));
/* tot ce poate spune Tenneșșee pe câte o pagină cât se lucrează la ea: din ele își ia căsuța lui înălțimea (tineLoc din ziar.js). Paginile de joc terminate se desenează din nou, cu totul, deci nu intră aici. */
const deLaPagina = (P, ...t) => t.map(x => ({ h1: P.titlu, t: cuPagini(x) })), deCitire = k => () => [...deLaPagina(G[k], G[k].mis), { h1: G[k].titlu, t: cuPagini(G[k].gata), btn: 1 }];
const SPUSE = {
  evadare: deCitire('evadare'), operatiunea: deCitire('operatiunea'), jurnal: deCitire('jurnal'), concurs: deCitire('concurs'),
  ce: () => { const P = G.ce; return [...deLaPagina(P, P.mis, P.toate), { h1: P.titlu2, t: P.mis2 }, { h1: P.titlu2, t: P.gata2 }, { h1: P.titlu3, t: P.mis3 }]; },
  anunturi: () => { const P = G.anunturi, n = ` <b class="nr-m">${P.numar.replace('{n}', 3)}</b>`; return deLaPagina(P, P.mis + n, ...P.nu.map(t => t + n)); },
  cand: () => { const P = G.cand; return deLaPagina(P, P.mis, P.mis2, P.mis3); },
  comic: () => { const P = G.comic, n = ` <b class="nr-m">${P.numar.replace('{n}', 4).replace('{tot}', cadreCuHot)}</b>`; return [P.mis + n, P.hotNu + n, `${P.hotDa} ${P.mis}${n}`, P.hotTot].map(t => ({ h1: P.titlu, t, btn: +(t === P.hotTot) })); },
  tiparnita: () => {
    const P = G.tiparnita, R = G.medalia.premiu, pas = S.tiparnita.pas;
    if (pas === 'medalie') return [R.cutia, R.palaria, R.aproape, R.gata].map(t => ({ t }));
    if (pas === 'gata' || pas === 'tipar') return [{ h1: P.gataTipar, t: P.gataTipar2 }, { h1: P.porneste, t: P.porneste2 }];
    return pas === 'cere' && !ramase().length ? [P.text, ...P.unde.map(u => u[1]).filter(Boolean)].map(t => ({ h1: P.titlu2, t })) : [];
  },
};
/* un indiciu pe rând, în același loc */
const indiciu = (lista, s, id = 'tip') => { const b = $('#' + id); if (b) b.onclick = () => { SFX.clic(); schimba($('#ms'), cuPagini(lista[s.tip % lista.length])); $('#ms').className = 'msg good nou-t'; s.tip++; salveaza(); }; };
/* o pagină terminată se poate juca din nou; ștampila și găurile umplute rămân */
const DIN_NOU = { ce: () => { S.ce = nou().ce; }, anunturi: () => { S.anunturi = []; }, cand: () => { S.cand = nou().cand; }, comic: () => { S.hot = []; }, tiparnita: () => { S.tiparnita = { ...nou().tiparnita, titlu: S.tiparnita.titlu }; } };
const joacaDinNou = k => { DIN_NOU[k](); SFX.pagina(); ecran('ziar', PAG[k]); };
/* butonul de rejucat arată la fel peste tot și altfel decât legăturile: albastru, cu săgeată rotundă */
const iarasi = (t = G.iarasi, id = 'iarp') => `<button class="iarasi" id="${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 13a7.6 7.6 0 1 1-2.3-6.4L20 9.2M20 3.6v5.6h-5.6"/></svg>${t}</button>`, dinNou = () => { $('#iarp').onclick = () => joacaDinNou(ORDINE[S.p]); };
const scutura = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };

const PAGINI = {
  /* ===== 1. Prima pagină: știrea cu găuri și lista paginilor de terminat ===== */
  prima() {
    if (tiparit()) { editia(); return; }
    const P = G.prima, R = ramase(), n = R.length;
    const jos = n ? `<div class="caseta caz">${img('tennessee.jpg', 'Tenneșșee')}<div><h2>${P.anunt}</h2><p>${P.cerinte}</p><button class="btn mica pulse2" data-go="${PAG[R[0]]}">${(n < DE_FACUT.length ? P.continua : P.incepe).replace('{n}', PAG[R[0]])}</button></div></div>`
      : `<div class="caseta caz ap">${img('tennessee.jpg', 'Tenneșșee')}<div><h2>${P.aproape}</h2><p>${cuPagini(P.aproape2)}</p><button class="btn mica pulse2" data-go="${PAG.tiparnita}">${G.urm.replace('{n}', PAG.tiparnita)}</button></div></div>`;
    $('#scene').innerHTML = `<div class="fp">
      <div class="cap1"><div class="ear"><b>Vremea</b>${P.vremea}</div><b class="t">GAZETA MIȘȘIȘȘIPPI</b><div class="ear hold" id="pret"><b>Prețul</b>${P.pretul}</div></div>
      <div class="data"><span>Nr. 1 · Crăciun 2026</span><span>Ziarul secret al pădurii</span><span>Redactor-șef: Tenneșșee</span></div>
      <h1>${P.titlu}</h1><div class="subr"><b class="ciorna-m">${P.ciorna}</b><p class="sub">${P.sub}</p></div>
      <div class="trei"><div><button class="poza" id="poza" aria-label="Atinge poza">${POZA}</button><p class="legenda">Atinge poza. Foto: Archer</p><button class="video" id="video"><svg viewBox="0 0 52 44" aria-hidden="true"><path d="M16 2l10 9L36 2" fill="none" stroke="#2b2118" stroke-width="3"/><rect x="2" y="11" width="48" height="31" rx="6" fill="#2b2118"/><rect x="7" y="16" width="38" height="21" rx="4" fill="#8ec5e8"/><path d="M22 20l11 6.5L22 33Z" fill="#2b2118"/></svg><span>${P.video[0]}<small>${P.video[1]}</small></span></button></div>
        <div>${P.stire.map(t => `<p>${t}</p>`).join('')}<button class="vezi" data-go="${PAG.evadare}">→ ${cuPagini(P.toata)}</button></div>
        <div class="jaf"><div><h2 class="unrand">${P.jaf}</h2><p>${cuGauri(P.gauri)}</p>${n ? `<p class="et-n">${P.nu}</p>` : ''}</div><div>${jos}</div></div></div>
      <div class="cup">${P.cuprins.map(([k, t]) => `<button data-go="${PAG[k]}" class="${semnul(k)}" aria-label="Pagina ${PAG[k]}: ${t}. ${starea(k)}"><i>${PAG[k]}</i><b>${t}</b>${iconul(k)}</button>`).join('')}</div></div>`;
    $('#poza').onclick = e => { const v = e.currentTarget.classList.toggle('viu'); SFX.clic(); if (v) { const [a, b] = G.dezvaluire.replici; voce(a[1], 'sus'); setTimeout(() => voce(b[1], 'jos'), 620); } };
    $('#video').onclick = () => ecran('video');
    pentruParinti($('#pret'));
  },

  /* ===== 2. Evadarea, pas cu pas, și rejoacă episodul ===== */
  evadare() {
    const P = G.evadare, F = { tort: '', paznic: img('cel-b-saluta.webp', 'Paznicul salută'), pila: img('cel-u-pila.webp', 'Pila'), urme: `<div class="mic2">${img('cel-zapada.jpg', 'Urme în zăpadă')}</div>`, doarme: img('cel-b-doarme.webp', 'Paznicul doarme') };
    $('#scene').innerHTML = `${cap(P.titlu, gata('evadare') ? P.gata : P.mis)}
      <div class="pasi">${P.pasi.map(([k, cand, t], i) => `<figure><div class="proba p-${k}">${F[k]}</div><figcaption><b><i>${i + 1}</i>${cand}</b>${t}</figcaption></figure>`).join('')}</div><div class="fotograf">${img('archer.png', 'Archer, motanul tigrat al redacției, cu aparatul foto la gât')}<p>${P.archer}</p></div>
      <div class="josev"><p>${P.pedeapsa}</p><p>${P.nestiute}</p><div class="apr2">${aproba()}${gata('evadare') ? iarasi(P.rejoaca, 'rej') : ''}</div></div>`;
    legaturi(); lasaStampila(); if ($('#rej')) $('#rej').onclick = () => { SFX.pagina(); celulaDinNou(); };
  },

  /* ===== 3. CE? și CINE? Lupa vede seara trecută, umbra se îmbracă, apoi David ghicește cine e ===== */
  ce() { [0, lupa, imbraca, ghiceste, cine][S.ce.pas](); },

  /* ===== 4. Ce este Operațiunea T? ===== */
  operatiunea() {
    const P = G.operatiunea;
    $('#scene').innerHTML = `${cap(P.titlu, gata('operatiunea') ? P.gata : P.mis)}<div class="op"><div><div class="tnote"><button class="tt" aria-label="Biletul cu semnul T"><b>OPERAȚIUNEA T</b>${SEMNT}</button><i>${P.bilet}</i></div><p class="legenda" style="text-align:center">${P.legenda}</p>
      <p class="cit">${P.citire}</p><button class="btn asc hold" id="asc"><b class="tasta" aria-hidden="true">T</b><span>${P.tine}</span></button><div class="tii">${P.scris[0]}<b id="tii">${P.scris[1]}</b></div></div>
      <div class="opt">${P.text.map(t => `<p>${t.replace('{semn}', P.semn[S.semnT ? 1 : 0])}</p>`).join('')}${aproba()}</div></div>`; legaturi(); lasaStampila();
    $('.tt').onclick = () => SFX.tictac(3);
    /* Î-ul se aude și se lungește pe foaie cât ține David degetul pe buton. Când îl ridică, Tenneșșee sforăie. Merge și cu tasta T. */
    const b = $('#asc'), t = $('#tii'); let iv = 0, o = null, n = 0;
    const sus = () => { if (!iv) return; clearInterval(iv); iv = 0; b.classList.remove('merge'); if (o) { try { o.stop(); } catch (e) {} o = null; }
      t.textContent = P.scris[1] + 'Î'.repeat(n) + '... zzz'; schimba($('.cit'), P.dupa[n > 25 ? 1 : 0]); n > 25 ? SFX.sforait() : SFX.clic(); };
    const jos = e => {
      if (iv) return; e.preventDefault(); n = 0; t.textContent = P.scris[1]; b.classList.add('merge'); const a = ac();
      if (a) o = SFX.iii(a);
      iv = setInterval(() => { n++; if (!t.isConnected) { sus(); return; } t.textContent += 'Î'; if (n >= 110) sus(); }, 65);
    };
    b.onpointerdown = jos; b.onpointerup = b.onpointercancel = b.onpointerleave = sus; b.oncontextmenu = e => e.preventDefault();
    b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) jos(e); }; b.onkeyup = b.onblur = sus;
    const tasta = e => { if (!b.isConnected) { removeEventListener('keydown', tasta); removeEventListener('keyup', tasta); } else if (e.key === 't' || e.key === 'T') { if (e.type === 'keyup') sus(); else if (!e.repeat && !e.metaKey && !e.ctrlKey) jos(e); } };
    addEventListener('keydown', tasta); addEventListener('keyup', tasta);
  },

  /* ===== 5. Mica publicitate: anunțuri care se caută unul pe altul; ce s-a întâmplat după apare ca o tăietură de ziar ===== */
  anunturi() {
    const P = G.anunturi, A = P.lista, gasite = S.anunturi, tot = gasite.length === 4; let ales = -1, gresite = 0;
    const numar = () => P.numar.replace('{n}', gasite.length);
    $('#scene').innerHTML = `${cap(P.titlu, tot ? P.gata : `${P.mis} <b class="nr-m">${numar()}</b>`)}<div class="anunturi">${[0, 3, 6].map(c => `<div>${A.slice(c, c + 3).map(([k, n, fel, t], j) => `<button class="an ${fel} ${gasite.includes(n) ? 'gata' : ''} ${tot && !n ? 'singur' : ''}" data-i="${c + j}" data-n="${gasite.indexOf(n) + 1}">${img(`p4-${k}.png`)}<span>${t}</span></button>`).join('')}</div>`).join('')}</div>${tot ? iarasi() : ''}`; if (tot) dinNou();
    const C = $$('.an'), poze = n => A.filter(a => a[1] === n).map(a => img(`p4-${a[0]}.png`)).join('');
    /* tăietura: o foaie mare peste anunțuri, cu povestea de după */
    const taietura = (n, dupa) => {
      $('.taietura')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div class="taietura t${n}" role="dialog" aria-modal="true"><div><i class="et ${n ? 'bun' : ''}">${n ? P.dupa : P.ramasTitlu}</i><div class="tp">${poze(n)}</div><p>${n ? P.impreuna[n].replace('{iglu}', '<span class="cor" id="cor"></span>').replace('{variante}', '</p><div class="cor-v" id="corv"></div><p>') : P.ramas}</p><button class="btn" id="tin">${P.inchide}</button></div></div>`);
      const D = $('.taietura'), inchide = () => { D.remove(); SFX.pagina(); dupa?.(); }; $('#tin').onclick = inchide; D.tabIndex = -1; D.focus(); D.onclick = e => { if (e.target === D) inchide(); }; D.onkeydown = e => { if (e.key === 'Escape') inchide(); };
      /* „iglul” e tăiat în text, iar redacția a scris de mână patru variante; cele greșite se taie și ele, cea bună intră în text */
      const I = P.iglu, maz = '<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path class="maz" vector-effect="non-scaling-stroke" d="M1 18L22 8L17 23L42 7L37 24L62 6L58 24L82 7L79 21L99 11"/></svg>';
      const corecteaza = () => {
        const C = $('#cor'), V = $('#corv'); if (!C) return;
        C.innerHTML = `<button class="taiat" id="tai" aria-label="${I.gresit}, tăiat">${I.gresit}${maz}</button>${S.iglu ? `<b class="bun-c">${I.bun}</b>` : ''}`;
        V.innerHTML = (S.iglu ? '' : I.variante.map(([t], i) => `<button data-u="${i}">${t}${t.length > 8 ? '??' : '?'}</button>`).join('')) + `<i id="igm" aria-live="polite">${S.iglu ? I.da : ''}</i>`;
        $('#tai').onclick = () => { if (S.iglu) return; SFX.clic(); schimba($('#igm'), I.scurt); };
        $$('[data-u]', V).forEach(b => { b.onclick = () => {
          if (b.classList.contains('nu')) return; const [t, z] = I.variante[+b.dataset.u];
          if (t === I.bun) { S.iglu = 1; salveaza(); SFX.bravo(); corecteaza(); return; }
          SFX.gresit(); b.classList.add('nu'); b.insertAdjacentHTML('beforeend', maz); scutura(b); schimba($('#igm'), z);
        }; });
      };
      corecteaza();
    };
    const singur = () => { if (S.p !== PAG.anunturi || S.ecran !== 'ziar') return; SFX.stampila(); $('.an.singur')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); setTimeout(() => { if (S.p === PAG.anunturi && S.ecran === 'ziar') taietura(0, stampileaza); }, 1500); };
    C.forEach((b, i) => { b.onclick = () => {
      const n = A[i][1]; if (tot || gasite.includes(n)) { SFX.pagina(); taietura(n); return; }
      if (ales < 0) { ales = i; b.classList.add('ales'); SFX.clic(); return; }
      const a = C[ales], m = A[ales][1]; a.classList.remove('ales'); if (ales === i) { ales = -1; SFX.clic(); return; }
      ales = -1;
      if (n && n === m) { gasite.push(n); salveaza(); SFX.bravo(); PAGINI.anunturi(); schimba($('.nr-m'), numar()); taietura(n, gasite.length === 4 ? singur : null); return; }
      SFX.gresit(); [a, b].forEach(scutura); misiuneaNoua(P.nu[gresite++ % P.nu.length] + ` <b class="nr-m">${numar()}</b>`);
    }; });
    legaturi();
  },

  /* ===== 6. Jurnalul din Ajun: numai de citit; din el se află cum trec orele la pagina CÂND ===== */
  jurnal() {
    const P = G.jurnal, inc = [0, 0, .2, -.1, .1, 0, .3, .2, 0, 0];
    /* aici adoarme cu stiloul pe foaie: z-urile se leagănă, cresc și ies de pe pagină */
    const somn = (a, n) => Array.from({ length: n }, (_, k) => { const i = a + k; return `<i style="transform:translateY(${(Math.sin(i * .55) * Math.min(.2, i * .02)).toFixed(3)}em) rotate(${(Math.sin(i * .9) * Math.min(12, i)).toFixed(1)}deg) scale(${(1 + Math.min(.5, i * .012) * (1 + Math.sin(i * .37)) / 2).toFixed(2)})">z</i>`; }).join('');
    $('#scene').innerHTML = `${cap(P.titlu, gata('jurnal') ? P.gata : P.mis)}<div class="doi jurn"><div class="jur"><h2>${P.secret}</h2>${P.randuri.map((t, i) => /zzz/.test(t) ? `<p class="zz">${t.replace(/\S+$/, w => `<span class="nb">${w}${somn(0, 4)}</span>`)}<span class="zt">${somn(4, 90)}</span></p>` : `<p style="transform:rotate(${inc[i]}deg)">${t}</p>`).join('')}</div>
      <div><figure class="poz">${img('p5-jurnal.jpg', 'Tenneșșee scrie în carnet, cu ochii închiși')}</figure><p class="legenda">${P.legenda}</p>${aproba()}</div></div>`;
    $('.zz').onclick = SFX.sforait; legaturi(); lasaStampila();
  },

  /* ===== 7. CÂND? Cinci poze de pus în ordine, apoi două întrebări despre ele ===== */
  cand() {
    const P = G.cand, s = S.cand;
    if (s.pas === 4) {
      $('#scene').innerHTML = `${cap(P.final, P.final2)}<div class="lat fin"><figure class="poz">${img('p6-3.jpg', 'Poza în care cadoul e deja sub brad, iar Tenneșșee se uită pe fereastră')}</figure><div><p>${P.final3}</p><p class="legenda">${P.legenda}</p><div class="row"><button class="hint" id="iar">${P.inapoi}</button>${iarasi()}</div></div></div>`;
      legaturi(); dinNou(); $('#iar').onclick = () => { s.pas = 5; deseneaza(); }; return;
    }
    const mis = { 1: P.mis, 2: P.mis2, 3: P.mis3, 5: P.bine }[s.pas], st = k => k === 2 && s.pas !== 2 && s.pas !== 1 ? P.stampile[0] : k === 4 && s.pas === 5 ? P.stampile[1] : '';
    $('#scene').innerHTML = `${cap(P.titlu, mis)}<div class="poze">${s.ord.map((k, i) => `<button class="pz6 ${s.pas > 1 ? 'bine' : ''}" data-i="${i}" aria-label="Poza de pe locul ${i + 1}">${img(`p6-${k + 1}.jpg`)}${st(k) ? `<em class="stampila">${st(k)}</em>` : ''}<span><b style="animation-delay:${i * .12}s">${i + 1}</b></span></button>`).join('')}
      <div class="gol6">${s.pas === 1 ? `<div class="martor">${img('cel-b-saluta.webp', 'Paznicul închisorii, o bufniță cu șapcă')}<p><b>${P.martor}</b>${P.text}</p></div>` : s.pas === 2 ? `<p class="bun-t">${P.bine}</p>` : s.pas === 3 ? `<p class="bun-t">${P.da2}</p>` : `<p>${P.final2}</p>`}<div class="msg" id="ms" aria-live="polite"></div><div class="row">${s.pas === 1 ? `<button class="btn mica" id="ok">${P.gata}</button><button class="hint" id="tip">${G.indiciu}</button>` : s.pas === 5 ? `<button class="btn mica" id="ina">${P.concluzia}</button>` : ''}</div></div></div>`;
    legaturi(); if (s.pas === 1) indiciu(P.indicii, s); if (s.pas === 5) $('#ina').onclick = () => { s.pas = 4; deseneaza(); };
    const zice = (t, rau) => { schimba($('#ms'), t); $('#ms').className = 'msg nou-t ' + (rau ? 'bad' : 'good'); };
    if (s.pas === 1) $('#ok').onclick = () => {
      const i = s.ord.findIndex((k, j) => j && k < s.ord[j - 1]);   // primul loc în care timpul merge înapoi
      if (i < 0) { s.pas = 2; s.tip = 0; SFX.bravo(); deseneaza(); misiuneaNoua(P.mis2); return; }
      SFX.gresit(); $$('.pz6').forEach((b, j) => b.classList.toggle('rau', j === i || j === i - 1));
      const [a, c] = [s.ord[i - 1], s.ord[i]], V = CE_SE_VEDE, bune = [V[a].lum <= V[c].lum && 'lum', V[a].cesti > V[c].cesti && 'cesti', V[a].luna > V[c].luna && V[c].luna && 'luna'].filter(Boolean);
      zice((s.rau ? P.gresit1 : P.gresit0).replace('{n}', i + 1).replace('{m}', i).replace('{de}', P.de[bune[s.rau % bune.length]] || P.de.lum), 1); s.rau++; salveaza();
    };
    const T = $$('.pz6');
    T.forEach(b => {
      const poza = () => s.ord[+b.dataset.i];
      if (s.pas === 5) { b.onclick = () => mareste(poza()); return; }
      if (s.pas > 1) { b.style.cursor = 'pointer'; b.onclick = () => {
        const k = poza(), bun = s.pas === 2 ? 2 : 4; if (k !== bun) { SFX.gresit(); scutura(b); zice(s.pas === 2 ? P.nu2[k > 2 ? 1 : 0] : P.nu3, 1); return; }
        b.insertAdjacentHTML('beforeend', `<em class="stampila">${P.stampile[s.pas - 2]}</em>`); SFX.stampila(); s.pas++; salveaza();
        if (s.pas === 3) setTimeout(() => { if (S.p === PAG.cand) { deseneaza(); misiuneaNoua(P.mis3); } }, 900);
        else { s.pas = 4; umple('cand'); setTimeout(() => { if (S.p === PAG.cand && S.ecran === 'ziar') deseneaza(); }, 1100); }
      }; return; }
      let x0, y0, m = 0;
      b.onpointerdown = e => { x0 = e.clientX; y0 = e.clientY; m = 1; b.setPointerCapture(e.pointerId); b.classList.add('trag'); SFX.clic(); };
      b.onpointermove = e => { if (m) b.style.transform = `translate(${e.clientX - x0}px,${e.clientY - y0}px) rotate(2deg)`; };
      b.onpointerup = b.onpointercancel = e => {
        if (!m) return; m = 0; if (e.type === 'pointerup' && Math.hypot(e.clientX - x0, e.clientY - y0) < 9) { b.classList.remove('trag'); b.style.transform = ''; mareste(poza()); return; } const r = b.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2; b.classList.remove('trag'); b.style.transform = '';
        const i = +b.dataset.i; let best = i, d = 1e9; T.forEach((o, j) => { const q = o.getBoundingClientRect(), h = Math.hypot(q.x + q.width / 2 - cx, q.y + q.height / 2 - cy); if (h < d) { d = h; best = j; } });
        if (best !== i) { [s.ord[i], s.ord[best]] = [s.ord[best], s.ord[i]]; SFX.pagina(); salveaza(); PAGINI.cand(); }
      };
      b.onkeydown = e => { const i = +b.dataset.i, j = i + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (j === i || j < 0 || j > 4) return; e.stopPropagation(); [s.ord[i], s.ord[j]] = [s.ord[j], s.ord[i]]; salveaza(); PAGINI.cand(); $$('.pz6')[j].focus(); };
    });
  },

  /* ===== 8. Banda desenată: povestea o spun imaginile (cadrele le face atelier/banda.js); hoțul se ascunde în cinci cadre ===== */
  comic() {
    const P = G.comic, tot = () => S.hot.length === cadreCuHot, numar = () => `<b class="nr-m">${P.numar.replace('{n}', S.hot.length).replace('{tot}', cadreCuHot)}</b>`;
    $('#scene').innerHTML = `<div class="cap-p sus-c"><div><h1>${P.titlu}</h1><p class="gluma" style="margin:0">${P.sub}</p></div>${misiune(tot() ? P.hotTot : `${P.mis} ${numar()}`)}</div><div class="banda">${P.cadre.map((c, i) => `<button data-i="${i}" class="k${i + 1} ${S.hot.includes(i) ? 'hot' : ''}">${img(`p7-${i + 1}.jpg`, [...c.r, ...(c.hartie || []), c.sunet].join(' ').replace(/\|/g, ' ').trim() + ' ' + c.d)}</button>`).join('')}</div>${tot() ? iarasi() : ''}`;
    legaturi(); if (tot()) dinNou();
    const rand = (n, pas, f) => { for (let i = 0; i < n; i++) f(i, i * pas); };
    const galop = () => rand(4, .42, (i, t) => [0, .09, .18].forEach(d => tone(190 - d * 300, .06, 'triangle', .3, t + d)));
    const torc = () => rand(3, .62, (i, t) => rand(11, .045, (k, u) => tone(k % 2 ? 105 : 88, .04, 'sawtooth', .13, t + u)));
    const zbarnaie = () => rand(14, .055, (i, t) => tone(i % 2 ? 1900 : 1700, .05, 'square', .08, t));
    const cucurigu = () => [523, 523, 659, 1047, 784].forEach((f, i) => tone(f, i === 3 ? .5 : .14, 'sawtooth', .07, [0, .16, .32, .48, 1][i]));
    /* ce se aude când atingi cadrul, pe rând */
    const SUN = [SFX.sforait, SFX.clinc, SFX.pagina, galop, () => { SFX.buf(); setTimeout(SFX.buf, 340); }, galop, zbarnaie, cucurigu, () => tone(900, 1.1, 'sine', .14, 0, 120), torc, torc];
    $$('.banda button').forEach(b => { b.onclick = () => {
      const i = +b.dataset.i; SUN[i](); if (tot() || S.hot.includes(i)) return;
      if (!P.cadre[i].hot) { misiuneaNoua(`${P.hotNu} ${numar()}`); return; }
      S.hot.push(i); salveaza(); b.classList.add('hot');
      if (tot()) { setTimeout(SFX.bravo, 700); PAGINI.comic(); misiuneaNoua(P.hotTot); stampileaza(); } else misiuneaNoua(`${P.hotDa} ${P.mis} ${numar()}`);
    }; });
  },

  /* ===== 9. Concursul: ce înseamnă T? ===== */
  concurs() { cutia(!!S.g.dece); },

  /* ===== 10. Tiparnița, ultima pagină ===== */
  tiparnita() { TIPAR[S.tiparnita.pas](); },
};
/* ce se vede în cele cinci poze, în ordinea adevărată; luna: 0 = după nori */
const CE_SE_VEDE = [{ lum: 5, cesti: 1, luna: 0 }, { lum: 4, cesti: 2, luna: 1 }, { lum: 3, cesti: 4, luna: 2 }, { lum: 2, cesti: 7, luna: 0 }, { lum: 1, cesti: 7, luna: 3 }];
/* poza pe tot ecranul, ca să se vadă lumânarea și luna */
const mareste = k => { SFX.clic(); document.body.insertAdjacentHTML('beforeend', `<button class="mareata" aria-label="Închide poza">${img(`p6-${k + 1}.jpg`)}</button>`); const M = $('.mareata'), t = Date.now(); M.focus(); M.onclick = () => { if (Date.now() - t < 400) return; M.remove(); SFX.clic(); }; };   // atingerea care o deschide nu are voie s-o și închidă
let roF = () => {}; const ro = new ResizeObserver(() => roF());

/* ---------- pagina CE și CINE ---------- */
/* 1. lupa arată camera de aseară */
function lupa() {
  const P = G.ce, s = S.ce, tot = () => s.gasite.length === 7;
  $('#scene').innerHTML = `${cap(P.titlu, tot() ? P.toate : P.mis)}<div class="lat"><div class="cam-w"><div class="cam" id="cam">${img('p2-dimineata.jpg', 'Redacția, dimineața')}<div class="lupa" id="lu"><div class="st">${img('p2-seara.jpg')}</div></div></div><div class="in-img" id="gat"></div></div>
    <div><div class="tavita" id="tav"></div><div class="msg good" id="ms" aria-live="polite" style="min-height:4.2em">${s.gasite.length ? '' : `<span class="gluma">${P.gluma}</span>`}</div><div id="jos1"></div></div></div>`;
  const C = $('#cam'), L = $('#lu'), I = $('.lupa .st img');
  const pune = () => { const w = C.clientWidth, h = C.clientHeight, d = L.clientWidth, b = 7; L.style.left = s.x + '%'; L.style.top = s.y + '%'; I.style.width = w + 'px'; I.style.height = h + 'px'; I.style.left = -(s.x / 100 * w - d / 2 + b) + 'px'; I.style.top = -(s.y / 100 * h - d / 2 + b) + 'px'; };
  const poz = C.querySelector('img'); poz.complete ? pune() : poz.onload = pune; ro.disconnect(); ro.observe(C); roF = pune;
  const tava = k => {
    $('#tav').innerHTML = Array.from({ length: 7 }, (_, i) => `<i class="${s.gasite[i] ? 'on' : ''} ${s.gasite[i] === k ? 'nou' : ''}">${s.gasite[i] ? img(`lucru-${s.gasite[i]}.png`) : i + 1}</i>`).join('');
    $$('.cam .gasit').forEach(e => e.remove()); s.gasite.forEach(q => L.insertAdjacentHTML('beforebegin', `<b class="gasit" style="left:${LUCRURI[q][0]}%;top:${LUCRURI[q][1]}%">✓</b>`));
    $('#jos1').innerHTML = tot() ? '' : `<button class="hint" id="tip">${G.indiciu}</button>`; $('#gat').innerHTML = tot() ? `<button class="btn pulse2" id="ok">${P.gata}</button>` : ''; indiciu(P.indicii, s);
    if (tot()) $('#ok').onclick = () => { s.pas = 2; s.tip = 0; SFX.pagina(); deseneaza(); };
  };
  /* atingere fără tras: ia lucrul pe care îl vede lupa în locul acela */
  const ia = e => {
    const b = C.getBoundingClientRect(), x = (e.clientX - b.x) / b.width * 100, y = (e.clientY - b.y) / b.height * 100, r = b.height / b.width;
    const k = Object.keys(LUCRURI).map(q => [q, Math.hypot(x - LUCRURI[q][0], (y - LUCRURI[q][1]) * r) - LUCRURI[q][2]]).sort((a, c) => a[1] - c[1])[0];
    if (k[1] > 1.2 && Math.hypot(x - LUNA[0], (y - LUNA[1]) * r) < LUNA[2]) { SFX.gong(); schimba($('#ms'), P.luna[Math.min(s.luna++, P.luna.length - 1)]); salveaza(); return; }
    if (k[1] > 1.2) { SFX.clic(); schimba($('#ms'), P.nimic); return; } if (s.gasite.includes(k[0])) return;
    s.gasite.push(k[0]); schimba($('#ms'), P.luat[k[0]]); k[0] === 'clopotel' ? SFX.clinc() : k[0] === 'ceas' ? SFX.tictac(4) : SFX.puf(); salveaza(); tava(k[0]); if (tot()) setTimeout(() => { if ($('#ok')) { SFX.bravo(); misiuneaNoua(P.toate); } }, 900);
  };
  tava();
  let g = null;
  C.onpointerdown = e => { const b = C.getBoundingClientRect(), x = (e.clientX - b.x) / b.width * 100, y = (e.clientY - b.y) / b.height * 100, r = L.clientWidth / b.width * 62; try { C.setPointerCapture(e.pointerId); } catch (_) {}
    const inLupa = Math.hypot(x - s.x, (y - s.y) * b.height / b.width) <= r;
    if (!inLupa) { s.x = x; s.y = y - (e.pointerType === 'touch' ? L.clientWidth / b.height * 55 : 0); } g = { dx: s.x - x, dy: s.y - y, x0: e.clientX, y0: e.clientY, inLupa }; if (!inLupa) SFX.clic(); C.onpointermove(e); };
  C.onpointermove = e => { if (!g) return; const b = C.getBoundingClientRect(); s.x = Math.max(0, Math.min(100, (e.clientX - b.x) / b.width * 100 + g.dx)); s.y = Math.max(0, Math.min(100, (e.clientY - b.y) / b.height * 100 + g.dy)); pune(); };
  C.onpointerup = e => { if (g && g.inLupa && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 10) ia(e); g = null; salveaza(); };
  C.onpointercancel = () => { g = null; salveaza(); };
}
const STRATURI = ['patura', 'curea', 'vata', 'caciula', 'clopotel'];
const umbra = (puse, el = '') => `<div class="umbra ${el ? 'stie' : ''}" id="um">${puse.includes('sac') ? img('umbra-sac.png') : ''}${img('umbra-0.png', el ? '' : 'O umbră', 'intun')}${el ? img('umbra-el.webp', el, 'lumi') : ''}${STRATURI.filter(k => puse.includes(k)).map(k => img(`umbra-${k}.png`)).join('')}${el ? '' : '<b class="cine-i">?</b>'}</div>`;
/* 2. lucrurile furate se fac un costum */
function imbraca() {
  const P = G.ce, s = S.ce, tot = s.puse.length === 7;
  $('#scene').innerHTML = `${cap(P.titlu2, tot ? P.gata2 : P.mis2)}<div class="play um"><div class="um-w">${umbra(s.puse)}<div class="in-img" id="jos2">${tot ? `<button class="btn pulse2" id="ok">${P.buton2}</button>` : ''}</div></div><div><div class="msg good" id="ms" aria-live="polite" style="min-height:2.9em">${tot ? P.lucruri.find(l => l[0] === 'ceas')[2] : ''}</div><div class="lucruri">${P.lucruri.map(([k, t]) => `<button data-k="${k}" class="${k === 'ceas' && s.puse.includes(k) ? 'nu' : ''}" ${s.puse.includes(k) ? 'disabled' : ''}>${img(`lucru-${k}.png`)}${t}</button>`).join('')}</div></div></div>`;
  const maiDeparte = () => { $('#ok').onclick = () => { s.pas = 3; SFX.pagina(); deseneaza(); }; }; if (tot) maiDeparte();
  $$('.lucruri button').forEach(b => { b.onclick = () => {
    const k = b.dataset.k; s.puse.push(k); b.disabled = true; schimba($('#ms'), P.lucruri.find(x => x[0] === k)[2]);
    if (k === 'ceas') { SFX.gresit(); SFX.tictac(4); b.classList.add('nu', 'shake'); }
    else {
      k === 'clopotel' ? SFX.clinc() : SFX.puf(); const i = document.createElement('img'); i.src = `imagini/umbra-${k}.png`; i.className = 'nou'; i.alt = ''; k === 'sac' ? $('#um').prepend(i) : $('#um').append(i);
      STRATURI.forEach(o => { const e = $(`#um img[src$="umbra-${o}.png"]`); if (e) $('#um').append(e); });
    }
    if (s.puse.length === 7) { umple('ce'); setTimeout(() => { if (!$('#jos2') || s.pas !== 2) return; SFX.bravo(); misiuneaNoua(P.gata2); $('#jos2').innerHTML = `<button class="btn pulse2" id="ok">${P.buton2}</button>`; maiDeparte(); capul(); }, 1300); }
    salveaza();
  }; });
}
/* 3. cine e în costum? */
function ghiceste() {
  const P = G.ce, s = S.ce, F = { copii: 'cel-gata.webp', tenn: 'tennessee.jpg', el: 'cel-afis.jpg', mos: 'mos.webp' };
  $('#scene').innerHTML = `${cap(P.titlu3, P.mis3)}<div class="play um">${umbra(s.puse)}<div><div class="msg bad" id="ms" aria-live="polite" style="min-height:3em"></div><div class="suspecti">${P.suspecti.map(([k, n]) => `<button data-k="${k}" class="${s.nu.includes(k) ? 'nu' : ''}">${img(F[k])}<b>${n}</b></button>`).join('')}</div></div></div>`;
  $$('.suspecti button').forEach(b => { b.onclick = () => {
    const k = b.dataset.k; if (k === 'el') { $$('.suspecti button').forEach(x => { x.disabled = true; }); b.classList.add('da'); SFX.stampila(); s.pas = 4; umple('cine'); setTimeout(() => { if (S.p === PAG.ce && S.ecran === 'ziar') deseneaza(); }, 800); return; }
    SFX.gresit(); scutura(b); if (!s.nu.includes(k)) s.nu.push(k); b.classList.add('nu'); salveaza(); schimba($('#ms'), P.suspecti.find(x => x[0] === k)[2]);
  }; });
}
/* 4. el e! */
function cine() {
  const P = G.ce;
  $('#scene').innerHTML = `${cap(P.titlu3, P.final)}<div class="play um">${umbra(S.ce.puse, 'Mișșișșippi, îmbrăcat în Moș Crăciun')}<div class="cine-r"><p>${P.dovada}</p><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${img('lucru-ceas.png', 'Ceasul', 'medalie')}<p>${P.ceas}</p></div>${iarasi()}</div></div>`;
  legaturi(); dinNou();
}

/* ---------- ultima pagină: tiparnița ---------- */
/* poza lată umple toată scena. Peste ea, în .masina (rama veche a tiparniței, de 1400 x 1111), stau bucățile care se schimbă: lacătul mic, sertarul deschis, roata dințată, foile */
const masina = ({ c = '', lacat, deschis, foaie = '' }) => `<div class="tip-l ${c}"><div class="tip-p">${img('tiparnita-lata.jpg', 'Tiparnița. Archer doarme deasupra.')}<div class="masina ${c}">${deschis ? img('tiparnita-sertar.webp', '', 'ser') : ''}${img('tiparnita-roata.png', '', 'rt')}${lacat ? img('lacat-mic.webp', 'Un lacăt roșu, pe sertar', 'lmic') : ''}${foaie}</div></div></div>`;
/* scena cu un bilețel de hârtie lângă tiparniță */
const scenaT = (poza, bilet = '') => `<div class="tip-sc">${poza}${bilet ? `<div class="tip-b">${bilet}</div>` : ''}</div>`;
const pasulT = p => { S.tiparnita.pas = p; deseneaza(); scrollTo(0, 0); };
const TIPAR = {
  /* întâi trebuie terminate toate paginile; apoi David își amintește unde a văzut foaia */
  cere() {
    const P = G.tiparnita, R = ramase();
    if (R.length) {
      $('#scene').innerHTML = `${cap(P.titlu, P.ceE)}${scenaT(masina({ lacat: 1 }), `<p class="et-i2">${R.length === 1 ? P.raman[0] : P.raman[1].replace('{n}', R.length)}</p><div class="rlist">${R.map(k => `<button data-go="${PAG[k]}"><i class="et ${felul(k)}">${eticheta(k)}</i><b>${NUME[PAG[k]]}</b><span>→ pagina ${PAG[k]}</span></button>`).join('')}</div>`)}`; return;
    }
    $('#scene').innerHTML = `${cap(P.titlu2, P.text)}${scenaT(masina({ lacat: 1 }), `<p class="et-i2">${P.mis}</p><div class="rlist">${P.unde.map(([t], i) => `<button data-u="${i}"><b>${t}</b></button>`).join('')}</div>`)}`;
    $$('[data-u]').forEach(b => { b.onclick = () => { const r = P.unde[+b.dataset.u][1]; if (r) { SFX.gresit(); scutura(b); misiuneaNoua(r); return; } b.classList.add('da'); SFX.bravo(); umple('unde'); setTimeout(() => { if (S.p === PAG.tiparnita) pasulT('roata'); }, 600); }; });
  },
  /* parola și cheia sunt numai pe hârtie, pe pagina 4 a scrisorii; aici nu se arată niciun bilet, fiindcă n-ar semăna cu cel scris de mână */
  roata() {
    const P = G.tiparnita;
    cifru($('#scene'), { s: S.tiparnita, parola: P.parola, cheie: P.cheie, titlu: P.titluR, poza: masina({ lacat: !S.tiparnita.cheieOk }), sfat: P.sfat, buton: P.buton, indicii: P.indicii, lacat: P.lacat, gresit: () => { SFX.tuse(); scutura($('.cifru .tip-p')); }, reusit: () => { setTimeout(() => { if (S.p === PAG.tiparnita && S.ecran === 'ziar') pasulT('deschis'); }, 700); } });
  },
  deschis() {
    const P = G.tiparnita; SFX.bravo();
    $('#scene').innerHTML = `<div class="play"><figure class="poz">${img('p9-adevar.jpg', 'Tenneșșee arată cu laba, cu ochii cât cepele. Archer se uită la tine.')}</figure><div><p class="et-i2">${P.gogoasa}</p><h1 class="gog">${P.parola}</h1><p>${P.gogoasa2}</p><p>${P.gogoasa3}</p><button class="btn pulse2" id="m">${P.departe}</button></div></div>`;
    $('#m').onclick = () => { SFX.pagina(); pasulT('titlu'); };
  },
  titlu() {
    const P = G.tiparnita;
    $('#scene').innerHTML = `${cap(P.alege, P.alege2)}<div class="titluri">${P.titluri.map((t, i) => `<button data-t="${i}"><small>GAZETA MIȘȘIȘȘIPPI</small><b>${t}</b></button>`).join('')}</div>`;
    $$('[data-t]').forEach(b => { b.onclick = () => { S.tiparnita.titlu = +b.dataset.t; b.classList.add('da'); SFX.stampila(); setTimeout(() => { if (S.p === PAG.tiparnita && S.ecran === 'ziar') pasulT('gata'); }, 650); }; });
  },
  gata() {
    const P = G.tiparnita;
    $('#scene').innerHTML = `${cap(P.gataTipar, P.gataTipar2)}${scenaT(masina({ deschis: 1 }), `<p class="ales-t">„${P.titluri[Math.max(0, S.tiparnita.titlu)]}”</p><button class="btn mare pulse2" id="m">${P.tipar}</button>`)}`;
    $('#m').onclick = () => { SFX.clanc(); pasulT('tipar'); };
  },
  /* foile ies printate de sub sul și zboară pe cele două teancuri; a patra îl învelește pe Archer, care doarme; ultima vine spre noi, învârtindu-se, și devine prima pagină */
  tipar() {
    const P = G.tiparnita, titlu = P.titluri[Math.max(0, S.tiparnita.titlu)], LOC = [[86, 87, -6], [14, 87, 5], [87, 86, 5], 'archer', [13, 86, -5], [86, 85, -2], [14.5, 85, 7], [87.5, 84, 7]], RITM = .56, INCEPE = .7;
    const zf = (c, s) => `<div class="zf ${c}" style="${s}"><b>GAZETA MIȘȘIȘȘIPPI</b><i>${titlu}</i><div>${img('david2-portret.jpg')}<span></span>${img('poza-zilei.jpg')}</div></div>`;
    const foi = LOC.map((l, i) => l === 'archer' ? zf('pe-archer', `--d:${INCEPE + i * RITM}s;z-index:9`) : zf('', `--d:${INCEPE + i * RITM}s;--x:${l[0]}cqw;--y:${l[1] * .7936}cqw;--r:${l[2]}deg;z-index:${i + 1}`)).join('');
    $('#scene').innerHTML = `${cap(P.porneste, P.porneste2)}${scenaT(masina({ c: 'merge', deschis: 1, foaie: `${img('tiparnita-placa.webp', '', 'placa')}<div class="foi">${foi}${zf('spre-noi', `--d:${INCEPE + LOC.length * RITM}s;z-index:20`)}</div>` }))}`;
    if (!putinaMiscare) for (let i = 0; i <= LOC.length; i++) { SFX.apasa(INCEPE + i * RITM); if (i < LOC.length) SFX.cade(INCEPE + i * RITM + 1.34); }
    setTimeout(() => {
      if (S.tiparnita.pas !== 'tipar') return; S.tiparnita.pas = 'editie'; salveaza(); if (S.p !== PAG.tiparnita || S.ecran !== 'ziar') return;
      S.p = 1; deseneaza(); scrollTo(0, 0); const F = $('#foaie'); F.classList.add('soseste'); SFX.pagina(); setTimeout(SFX.pagina, 260); setTimeout(() => { SFX.bravo(); F.classList.remove('soseste'); }, 1150);
    }, putinaMiscare ? 1200 : (INCEPE + LOC.length * RITM + 1.15) * 1000);
  },
  editie() { TIPAR.medalie(); },
  /* răsplata: legitimația și pălăria de detectiv. S.palarie: 0 = cutia e închisă, 1 = pălăria a ieșit din cutie, 2 = e pe capul lui David 2 */
  medalie() {
    const M = G.medalia, R = M.premiu, L = M.legitimatie, n = L[2], gata = () => S.palarie === 2;
    $('#scene').innerHTML = `${cap(M.titlu, gata() ? R.gata : S.palarie ? R.palaria : R.cutia)}<div class="play med"><figure class="poz pal ${gata() ? 'pusa' : ''}" id="cap2">${img('legitimatia.jpg', 'Tenneșșee, urcat pe cărți, îi pune lui David 2 legitimația la gât. Archer face poza.')}${img('legitimatia-detectiv.jpg', '', 'noua')}</figure><div id="prem"></div></div>`;
    const P = $('#prem');
    /* legitimația apare abia când pălăria e pe cap: Archer face poza pentru ea */
    const sfarsit = acum => {
      P.innerHTML = `<p>${M.t}</p><div class="leg ${acum ? 'apare' : ''}">${img('david2-detectiv.jpg', 'David 2, cu pălăria de detectiv')}<div><b class="n">${L[0]}<br>${L[1]}</b>Nume: <s>${n[0]}</s> <s>${n[1]}</s> <u>${n[2]}</u><br>Angajat ca: ${L[3]}<br>Plata: ${L[4]}<br>Valabilă ${L[5]}</div></div><div class="row"><button class="btn pulse2" id="fin">${M.stinge}</button><button class="hint" id="ie">${M.inapoi}</button>${S.terminat ? iarasi() : ''}</div>`; if (S.terminat) dinNou();
      $('#fin').onclick = () => ecran('final'); $('#ie').onclick = () => mergi(1);
    };
    const blit = () => { const f = $('#cap2'); f.classList.remove('blit'); void f.offsetWidth; f.classList.add('blit'); SFX.declic(); };
    /* pălăria zboară pe cap, apoi poza se schimbă sub ea */
    const pune = b => {
      const f = $('#cap2').getBoundingClientRect(), r = b.getBoundingClientRect(), k = f.width * .16 / r.width;
      const dx = f.x + f.width * .4935 - r.x - r.width / 2 + b._x, dy = f.y + f.height * .354 - r.y - r.height / 2 + b._y;
      b.disabled = true; b.onpointerdown = b.onclick = null; b.classList.remove('iese'); b.classList.add('zbor'); b.style.transform = `translate(${dx}px,${dy}px) scale(${k}) rotate(4deg)`; SFX.pagina();
      setTimeout(() => {
        if (!b.isConnected) return;
        S.palarie = 2; salveaza(); SFX.bravo(); $('#cap2').classList.add('pusa'); b.classList.add('dusa'); misiuneaNoua(R.gata);
        setTimeout(() => { if (P.isConnected) { blit(); sfarsit(true); } }, putinaMiscare ? 500 : 1500);
      }, putinaMiscare ? 60 : 640);
    };
    /* scoasă din cutie, pălăria se trage cu degetul pe cap; merge și cu o atingere */
    const afara = iese => {
      P.innerHTML = `<p>${M.text}</p><div class="cutie2 desc">${img('cutie-deschisa.webp', 'Cutia deschisă')}<button class="palr ${iese ? 'iese' : ''}" id="palr" aria-label="Pălăria de detectiv">${img('palarie-detectiv.webp')}</button></div>`;
      const b = $('#palr'), deLa = performance.now(); let x0 = null, y0 = 0, m = 0; b._x = b._y = 0;
      b.onpointerdown = e => {
        if (performance.now() - deLa < 400) return;
        e.preventDefault(); x0 = e.clientX; y0 = e.clientY; m = 0; try { b.setPointerCapture(e.pointerId); } catch (x) {} b.classList.remove('iese'); b.classList.add('trag'); SFX.clic();
      };
      b.onpointermove = e => { if (x0 === null) return; b._x = e.clientX - x0; b._y = e.clientY - y0; m = Math.max(m, Math.hypot(b._x, b._y)); b.style.transform = `translate(${b._x}px,${b._y}px)`; };
      b.onpointerup = b.onpointercancel = () => {
        if (x0 === null) return;
        x0 = null; b.classList.remove('trag');
        const f = $('#cap2').getBoundingClientRect(), r = b.getBoundingClientRect(), cx = (r.x + r.width / 2 - f.x) / f.width, cy = (r.y + r.height / 2 - f.y) / f.height;
        if (m < 9 || (cx > .28 && cx < .7 && cy > -.1 && cy < .68)) { pune(b); return; }
        b._x = b._y = 0; b.classList.add('zbor'); b.style.transform = ''; setTimeout(() => b.classList.remove('zbor'), 660); SFX.gresit(); misiuneaNoua(R.aproape);
      };
      b.onclick = e => { if (e.detail === 0) pune(b); };   // de la tastatură
    };
    if (gata()) sfarsit(); else if (S.palarie) afara(false); else {
      P.innerHTML = `<p>${M.text}</p><div class="cutie2"><button class="cut pulse2" id="cut" aria-label="Cutia cu premiul">${img('cutie-inchisa.webp', 'O cutie rotundă, legată cu panglică verde')}</button></div>`;
      $('#cut').onclick = () => { S.palarie = 1; salveaza(); SFX.clinc(); SFX.pagina(); afara(true); misiuneaNoua(R.palaria); };
    }
  },
};

/* ziarul terminat: din clipa în care e tipărit, el e prima pagină */
function editia() {
  const E = G.editie, t = G.tiparnita.titluri[Math.max(0, S.tiparnita.titlu)];
  $('#scene').innerHTML = `<div class="ed"><div class="cap1"><b class="t">GAZETA MIȘȘIȘȘIPPI</b></div><div class="data">${E.data.map((x, i) => `<span${i === 2 ? ' id="pret" class="hold"' : ''}>${x}</span>`).join('')}</div><h1>${t}</h1><p class="sub">${E.sub}</p>
    <div class="trei"><div><div class="portret">${img(S.palarie === 2 ? 'david2-detectiv.jpg' : 'david2-portret.jpg', 'David 2, detectivul Gazetei, cu lupa')}<span class="stampila">${E.stampila}</span></div><p class="legenda">${S.palarie === 2 ? E.legenda2 : E.legenda}</p></div><div><p>${cuGauri(E.gauri)}</p><p>${E.plans}</p><p>${E.cititor}</p></div><div><figure class="poz">${img('poza-zilei.jpg', 'Sania lui Moș Crăciun trece prin fața lunii. Tenneșșee se uită cu binoclul în partea cealaltă.')}</figure><p class="legenda">${E.pozaZilei}</p><button class="vezi" data-go="${PAG.evadare}">→ ${cuPagini(E.evadarea)}</button></div></div>
    <div class="jos"><p>${E.voce}</p><button class="btn ${S.palarie < 2 ? 'pulse2' : ''}" id="m">${S.palarie < 2 ? E.departe : E.medalia}</button></div></div>`;
  /* titlul lung se micșorează cât să încapă pe un rând; măsurăm din nou după ce se încarcă literele */
  const h = $('.ed h1'), incape = () => { if (!h.isConnected) return; h.style.removeProperty('--k'); const k = h.parentElement.offsetWidth / (h.scrollWidth + 1); if (k < 1) h.style.setProperty('--k', k); };
  incape(); document.fonts?.ready.then(incape);
  $('#m').onclick = () => { SFX.bravo(); S.tiparnita.pas = 'medalie'; mergi(PAG.tiparnita); }; pentruParinti($('#pret'));
}

/* ---------- concursul și cutia. Ziarul nu spune când se deschide. ---------- */
/* răspunsurile despre T pleacă în formularul Google al părinților, numai din varianta lui David; fără internet, așteaptă */
let sePleaca = false;   // un singur drum o dată, ca un răspuns să nu ajungă de două ori
async function trimite() {
  if (DEMO || !FORMULAR || sePleaca) return; sePleaca = true;
  for (const r of S.ghiciri) if (!r.trimis) { try { await fetch(FORMULAR.url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [FORMULAR.t]: r.t }) }); r.trimis = true; salveaza(); } catch (e) { break; } }
  sePleaca = false;
}
addEventListener('online', trimite);
/* cutia are o fantă, ca o pușculiță, și arată mereu la fel. Ce scrie David apare pe biletul de deasupra ei; la buton, biletul cade prin fantă. */
function cutia(inchisa, acum) {
  const P = G.concurs, t0 = acum ? S.ghiciri[S.ghiciri.length - 1]?.t || '' : S.cap, mare = t => t.length < 14 ? '' : t.length < 45 ? 'mediu' : 'lung';
  const C = `<div class="cutie ${acum ? 'acum' : ''}">${img('p9-cutia.webp', 'O cutie de lemn cu semnul T. Are deasupra o fantă, ca o pușculiță.')}${inchisa && !acum ? '' : `<span class="fanta"><span class="bilet-c ${mare(t0)}"><small>${P.camp}</small><b id="bc">${esc(t0)}</b></span></span>`}</div>`;
  $('#scene').innerHTML = inchisa ? `${cap(P.titlu, P.gata)}<div class="play con ${acum ? 'abia' : ''}"><div><h1>${P.inchis}</h1><p>${P.inchis2}</p><div class="zile">${P.cand}</div><p>${P.inchis3}</p><button class="btn blue" id="alt">${P.alta}</button></div>${C}</div>`
    : `${cap(P.titlu, P.mis)}<div class="play con"><div><p>${P.text}</p><ul class="rasp">${P.raspunsuri.map(t => `<li>${t}</li>`).join('')}</ul><form class="cap" id="cap"><label>${P.camp}<input id="t" autocomplete="off" maxlength="120" required></label><button class="btn">${P.buton}</button></form><p class="mic" style="margin-top:12px">${P.sub}</p></div>${C}</div>`;
  legaturi();
  if (inchisa) {
    if (acum) {
      const c = $('.cutie'), r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight - 70) c.scrollIntoView({ block: 'center', behavior: putinaMiscare ? 'auto' : 'smooth' });
      SFX.pagina(); setTimeout(SFX.fanta, 1750); setTimeout(() => $('.cutie.acum .fanta')?.remove(), 2350);
    }
    $('#alt').onclick = () => { SFX.clic(); cutia(false); }; return;
  }
  const c = $('#t'); c.value = S.cap; c.oninput = () => { S.cap = c.value; $('#bc').textContent = c.value; $('.bilet-c').className = 'bilet-c ' + mare(c.value); salveaza(); };
  $('#cap').onsubmit = e => { e.preventDefault(); const t = S.cap.trim(); if (!t) return; c.blur(); S.ghiciri.push({ t, cand: new Date().toISOString() }); umple('dece', t); S.cap = ''; salveaza(); trimite(); cutia(true, true); setTimeout(stampileaza, 2900); };
}

/* ---------- pornirea ---------- */
function start(d) {
  const v = (d && d.S) || reia(), b = nou(); if (v && v.poarta) S = { ...b, ...v, poarta: { ...b.poarta, ...v.poarta }, ce: { ...b.ce, ...v.ce }, cand: { ...b.cand, ...v.cand }, tiparnita: { ...b.tiparnita, ...v.tiparnita }, cel: { ...b.cel, ...v.cel } };
  if (S.ce.x === 67 && S.ce.y === 37 && !S.ce.gasite.length) Object.assign(S.ce, { x: b.ce.x, y: b.ce.y });   // o lupă neatinsă, dintr-o salvare veche, pornește din locul nou
  if (!ECRANE[S.ecran] && S.ecran !== 'ziar') S.ecran = b.ecran;
  /* un joc salvat înainte ca paginile de citit să primească ștampilă: cele prin care a trecut deja sunt bune de tipar */
  if (v && v.poarta && !v.citite) {
    const pana = tiparit() ? ULTIMA : Math.max(S.ecran === 'ziar' ? S.p - 1 : 0, ...DE_FACUT.filter(k => !deCitit(k) && gata(k)).map(k => PAG[k]));
    S.citite = DE_FACUT.filter(k => deCitit(k) && PAG[k] <= pana); S.stampile = [...new Set([...S.stampile, ...S.citite])]; if (S.palarie === 2) S.terminat = 1;
    if (!S.ce.gasite.length) Object.assign(S.ce, { x: b.ce.x, y: b.ce.y });
  }
  if (S.tiparnita.pas === 'foaia') S.tiparnita.pas = 'roata'; if (S.tiparnita.pas === 'tipar') S.tiparnita.pas = 'editie'; dinAdresa(); deseneaza(); trimite();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
hot?.ready ? hot.ready(start) : start(hot?.data);
