/* =====================================================================
   GAZETA DE CRĂCIUN: TOT TEXTUL, ÎNTR-UN SINGUR LOC
   Aici se schimbă orice cuvânt. Pagina se ocupă doar de mecanisme.
   Notele pentru părinte și descrierile pozelor sunt în note.js.
   ===================================================================== */
const DEMO = false;
const FORMULAR = { url: 'https://docs.google.com/forms/d/e/1FAIpQLScHE5naq8VrJNj9kd_9qcRifVEOAyjW0zkeuMLl4ujBVEdUGA/formResponse', t: 'entry.1246449732' };    // răspunsurile despre T ajung aici, numai din varianta lui David, nu din machetă

const G = {
  /* ziarul e o ciornă: fiecare puzzle poartă prima etichetă, apoi pe a doua */
  deTerminat: 'De terminat', bun: 'Bun de tipar', tiparit: 'Tipărit', urm: 'La pagina {n}', indiciu: 'Indiciu, gratis de Crăciun',

  /* ---------- PE HÂRTIE: ce scrii de mână. În joc apar numai în machetă. ---------- */
  hartii: {
    titlu: 'Întâi vine hârtia, apoi iPad-ul',
    scrisoare: ['Stimate domnule David,',
      'Sunt Tenneșșee, pârșul. Acum am un ziar! Numai că ziarul nu e gata și caut un detectiv care să mă ajute să-l termin.',
      'Ce ai de făcut scrie pe pagina 2. Din păcate, azi-noapte pagina 2 a dispărut de pe biroul meu. Eu stăteam chiar lângă ea și nu dormeam deloc!',
      'Din fericire, motanul Archer pusese o cameră lângă bradul tău. Uite ce a filmat:',
      '(QR-ul)', 'Tenneșșee, redactor-șef (treaz)', 'Pagina 1 din 2'],
    cheia: 'Păstrează cheia, îți trebuie!',
    fata: ['Pagina 2 din 2', 'Domnule detectiv, mergi repede la închisoare! Cineva a tăiat gratiile de la celula lui Mișșișșippi, dar paznicul jură că ratonul e tot înăuntru.', 'Paznicul te lasă să intri numai dacă știi parola:', 'Am încurcat literele, ca să n-o citească hoții. Le descurci cu roata de pe iPad. Cheia e pe pagina 1.'],
    spate: ['OPERAȚIUNEA T', ['Tort ✓', 'Haine de Moș ✓', 'Ceas ✓', 'Parolă nouă la tiparniță ✓'], 'Ascund foaia aici. În brad n-o caută nimeni!', 'M.'],
  },

  /* ---------- ROATA CIFRULUI: aceeași la poarta închisorii și la tiparniță ---------- */
  roata: {
    pas2: 'Caută pe <b class="maro">cercul maro</b> prima literă din parola de pe foaie și atinge-o. Litera adevărată e lipită de ea, pe <b class="alb">cercul alb</b>. Sare singură în căsuță.',
    pas3: 'Vrei să schimbi o literă? Atinge căsuța ei, apoi alta de pe cercul maro. Când sunt pline toate, apasă butonul.',
    plin: 'Căsuțele sunt pline. Atinge-o pe cea pe care vrei s-o schimbi.', schimb: 'Alege altă literă pentru căsuța galbenă.',
    cheieRea: 'Hm. Nu se poate citi nimic. Uită-te la mijlocul roții: e cheia cea bună?', litereRele: 'Cheia e bună! Dar o literă s-a încurcat. Compară literele mici cu cele de pe foaie.', alb: 'Literele de pe foaie sunt pe cercul maro. Caută-le acolo.', goale: 'Mai sunt căsuțe goale. Le umpli atingând litere pe cercul maro.', sterge: 'Șterge tot', stanga: 'O literă la stânga', dreapta: 'O literă la dreapta' },

  /* ---------- PRIMUL ECRAN: paznicul cere parola ---------- */
  poarta: { titlu: 'Închisoarea din pădure', parola: 'NU DORM', cheie: 23,
    somn: 'Zzz... Stai! Parola? Zzz...',
    pas1: 'Pe pagina 1 e desenată o cheie. Învârte roata până când la mijloc apare <b>numărul de pe cheie</b>.',
    buton: 'Spune-i parola', nu: ['Zzz... Nu asta... Zzz...', 'Zzz... Mai încearcă... Zzz...'],
    indicii: ['Cheia e jos, pe pagina 1 a scrisorii. Ce număr scrie pe ea?', 'La mijlocul roții trebuie să scrie 23.', 'Prima literă din parolă e G. Lipită de ea, pe cercul alb, e N.'],
    sare: 'NICI EU! Nici eu nu dorm!', treci: 'Parola e bună. Poftiți, domnule detectiv! Vă duc la celulă.', intra: 'Intră în închisoare' },

  celula: {
    alt: 'Celula lui Mișșișșippi: un geam cu gratii tăiate, un pat, un calendar, un afiș, un tort pe masă și un paznic care doarme lângă ușă.',
    intro: 'Eu sunt la ziar, dar te aud. Atinge în celulă tot ce ți se pare ciudat. Fiecare indiciu deschide un rând din raport.',
    intrare: [['sus', 'Detective! Sunt acuzat pe nedrept!'], ['jos', 'Pe nedrept!'], ['sus', 'N-am evadat. Uite-mă!'], ['jos', 'Uite-mă!']],
    intrebari: [
      ['Cine ești?', [['sus', 'Mișșișșippi. Singurul!'], ['jos', 'Singurul!']]],
      ['De ce se aude de două ori?', [['sus', 'E ecou. Celula e foarte mare.'], ['jos', 'Foarte mare!'], ['sus', 'Vezi?'], ['jos', 'Nu văd nimic. E întuneric aici.']]],
      ['Cine a tăiat gratiile?', [['sus', 'Care gratii?'], ['jos', 'Gratii?'], ['sus', 'E un geam modern.'], ['jos', 'Foarte modern!']]],
      ['Te-am văzut la bradul meu!', [['sus', 'Pe mine? Eu am fost aici toată noaptea!'], ['jos', 'Toată noaptea!'], ['sus', 'Întreabă paznicul. Ne-a numărat.'], ['jos', 'Ne-a numărat!'], ['sus', 'Adică... m-a numărat.']]],
      ['Vrei tort?', [['sus', 'Nu, mulțumesc.'], ['jos', 'Da, mulțumesc!'], ['sus', 'Șșșt!'], ['jos', 'Cu frișcă!']]],
      ['Spune ceva fără ecou.', [['sus', 'Ceva.'], ['tace', ''], ['sus', 'Vezi? Fără ecou!'], ['jos', 'Fără ecou!']]],
    ],
    gadila: ['Gâdilă paltonul', [['jos', 'Hihihi!'], ['sus', 'Eu n-am râs.'], ['jos', 'Nici eu!']], 'Paltonul a râs. Paltoanele nu râd.'],
    glume: { usa: 'Ușa era deschisă tot timpul. Nu s-a uitat nimeni la ea.', ciorap: 'Un ciorap gol. Moșul încă se gândește dacă Mișșișșippi merită un cadou.', ghirlanda: 'Frumoasă, dar nu e un indiciu. E doar Crăciunul.', pat: 'Pat bun. Din punct de vedere profesional, îl recomand.' },
    /* de departe, ✓ e desenat chiar pe indicii, iar ? apare numai dacă apasă „Întreabă-l pe Tenneșșee”; de aproape, întrebarea stă sus */
    stadiu: 'Ai găsit {n} din 6 indicii. Unde vezi <i class="sb">✓</i> ai terminat. Dacă te blochezi, întreabă-mă!', unde: 'Unde vezi <i class="sq">?</i> mai caută.', stadiuTot: 'Ai găsit toate cele 6 indicii! Acum scrie raportul.',
    intrebare: 'Ce indiciu găsim aici?', gasitSus: '<i class="sb">✓</i> Indiciu găsit!', semnGasit: '<i class="sb">✓</i> Ai găsit un semn!',
    gasit: 'S-a deschis un rând din raport.', inapoi: 'Înapoi în celulă', raport: 'Raportul', ziar: 'Înapoi la ziar', sef: 'Întreabă-l pe Tenneșșee',
    /* „Întreabă-l pe Tenneșșee”: câte un sfat pentru fiecare indiciu negăsit */
    sfaturi: { geam: 'Uită-te la geam. E foarte aerisit.', urme: 'Mai uită-te o dată pe geam, la urme. Zăpada ține minte tot. Eu nu.', tort: 'Uită-te la tort. Mi-e foame.', scris: 'Eu îmi țin secretele sub pernă. Și biscuiții.', afis: 'Compară-l cu afișul. Eu i-am numărat cozile de două ori.', paznic: 'Trezește paznicul. Cu blândețe. Știu cum e.', gadila: 'Mi se pare mie sau paltonul respiră? Gâdilă-l.', toate: 'Ai tot ce trebuie. Scrie raportul. Eu pun virgulele.' },

    /* geamul: pervazul și urmele se văd împreună, de la început */
    geam: { cum: 'Atinge ce ți se pare ciudat: pe pervaz și în zăpadă.', gratie1: 'O gratie tăiată. Drept și cu răbdare.', gratie2: 'Încă una tăiată.', praf: 'Praf de fier. E pe partea noastră a geamului.', bucata: 'O bucată de gratie, uitată pe pervaz. Cineva s-a grăbit.',
      gata: 'Gratiile au fost tăiate din celulă: praful de fier e înăuntru.', maiUrme: 'Acum urmele din zăpadă. Atinge-le pe toate, una câte una. Merge și cu degetul tras peste ele.', maiPervaz: 'Mai e ceva pe pervaz. Atinge gratiile și praful.', tot: 'Știm pe unde a ieșit și cine a venit. Bravo, detective!' },
    urme: { cum: 'Urme! Atinge-le pe toate, una câte una. Merge și cu degetul tras peste ele.', numar: 'Urme atinse: {n} din {tot}', intreb: 'Urmele astea vin sau pleacă? Uită-te la degete.', vin: 'Vin spre geam', pleaca: 'Pleacă în pădure', gresit: 'Degetele arată încotro a mers. Mai uită-te o dată.', bine: ['Labe mici. Cineva mic a venit.', 'Tot labe mici. A mai venit unul.', 'Labe mari! Cineva a plecat, și încă în fugă.'], mai: 'Mai sunt urme. Atinge-le și pe celelalte, tot una câte una.',
      socoteala: 'Era unul. Au intrat doi. A ieșit unul. Câți sunt acum în celulă?', nu1: 'Așa a numărat și paznicul. Mai socotește: 1 și cu 2, fără 1.', nu3: 'Unul a plecat. Urmele mari.', gata: 'Doi! Dar eu văd numai unul.' },
    tort: { cum: 'Tortul are înăuntru o gaură lungă. Ce a stat acolo? Trage un lucru în tort.', nu: { lingura: 'Lingura nu intră. Săraca, a ajuns până la tort și n-a gustat nimic.', periuta: 'O periuță de dinți în tort? Practic: mănânci și te speli deodată. Dar nu e ea.', morcov: 'Cu morcov ar fi tort de morcovi. Iepurii ar fi scris deja la ziar.', pieptan: 'Tortul nu are păr. Am verificat. Cu limba. De două ori.' }, nume: { lingura: 'lingura', periuta: 'periuța', morcov: 'morcovul', pieptan: 'pieptănul', pila: 'pila' }, gata: 'O pilă! Cine pune o pilă în tort? Un bucătar foarte prost. Sau unul foarte deștept.' },
    scris: { titlu: 'Rețetă de tort', randuri: [['3 ouă', 'Ouă!'], ['2 căni de făină', 'Făină!'], ['1 pilă', 'Pilă!'], ['NU mesteca pila!', 'Nu mesteca!'], ['Venim la miezul nopții.', 'Miezul nopții!'], ['Semnat: nu spunem cine', 'Nu spunem!']], cum: 'O scrisoare, sub pernă. Un lucru din ea nu se pune niciodată într-un tort. Atinge cele două rânduri despre el.', una: 'O pilă?! În tort? Mai e un rând despre ea.', nu: ['Ouăle sunt la locul lor.', 'Făina e bună.', '', '', 'Asta nu se mănâncă. Dar ține minte ora.', 'Nu spun cine. Dar au scris cu două culori.'], gata: 'O pilă! Și uite cum e scrisă: unul spune, celălalt repetă. Știi pe cineva care vorbește așa?' },
    afis: { titlu: 'CĂUTAT', nume: 'MIȘȘIȘȘIPPI', fapte: [['palarie', 'Pălărie: cu pană verde'], ['cozi', 'Cozi: una'], ['nas', 'Nasuri: unul'], ['sosete', 'Șosete: niciodată']], cum: 'Citește afișul. Apoi atinge pe cel din celulă tot ce nu se potrivește.',
      spun: { palarie: [['sus', 'Vezi? E pălăria mea!'], ['jos', 'Pălăria mea!']], cozi: [['sus', 'Una e de rezervă.'], ['jos', 'Ba e a mea!']], nas: [['sus', 'E un nasture.'], ['jos', 'Un nasture! Cu mustăți!']], sosete: [['sus', 'Mi-e frig la un picior.'], ['jos', 'Mie la celălalt!']] }, palarie: 'Pălăria se potrivește.', gogoasa: 'Are o gogoașă la spate. Crede că nu se vede.', gata: 'Trei greșeli. Ăsta nu e Mișșișșippi! Atunci unde e Mișșișșippi?' },
    paznic: { cum: 'Paznicul doarme. Atinge-l încet.', trezire: ['Hm?', 'Încă o clipă...', 'Ce? Cine? NU DORMEAM!'], intrebari: [['Cine e în celulă?', 'Am numărat prizonierii: unu. Exact câți trebuie.'], ['Cine a adus tortul?', 'Nepoții prizonierului. Doi, foarte mici și foarte politicoși. Unul vorbea, celălalt repeta.'], ['Ai controlat tortul?', 'Sigur! Am mâncat o felie. Era tort.']], treaz: 'Paznicul dormea! Asta intră în raport. Acum întreabă-l tot ce vrei.', gata: 'Zice că nu dormea. Îl cred. Și eu spun la fel.' },
    calendar: { tort: 'TORT!', pa: 'PA!', cum: 'A tăiat fiecare zi. Pe 24 scrie TORT. Pe 25, PA! Ce prizonier organizat. Mai vezi ceva desenat?', semn: 'Un semn mic, desenat în colț. Nu știu ce e. Ține-l minte, detective.' },
  },

  /* raportul: {cheia} = un spațiu; [indiciul care îl deschide, variantele, care e bună, ce spune șeful dacă e încă închis] */
  raport: {
    titlu: 'Raport către ziar',
    text: ['Stimate domnule Tenneșșee,', 'Cel din celulă zice că e Mișșișșippi. Nu e. Sunt de fapt {cati} ratoni, {cum}. Îi cheamă {cine}.', 'Adevăratul Mișșișșippi {ce} pe {unde}. A tăiat gratiile cu {cu}. Cei doi i-au trimis-o într-{tort}.', 'În timpul ăsta, paznicul {paznic}. Deci la bradul meu, la ora 03:07, a fost adevăratul Mișșișșippi!'],
    semnat: 'Detectiv: David',
    goluri: {
      cati: ['urme', ['zece', 'doi', 'zero'], 1, 'Câți sunt? Uită-te la urmele de la geam.'],
      cum: ['gadila', ['unul lângă altul', 'supărați', 'unul peste altul'], 2, 'Cum stau? Întreabă paltonul. Sau gâdilă-l.'],
      cine: ['scris', ['Mișși și Șșippi', 'bunica și bunicul', 'Tenneșșee și motanul'], 0, 'Cine sunt? Caută ceva scris de ei.'],
      ce: ['afis', ['doarme sub pat', 'a evadat', 'a plecat la schi'], 1, 'Întâi compară-l cu afișul.'],
      unde: ['geam', ['horn', 'ușă', 'geam'], 2, 'Pe unde? Uită-te bine la geam.'],
      cu: ['tort', ['o lingură', 'o periuță', 'o pilă'], 2, 'Cu ce? Răspunsul e în tort.'],
      tort: ['tort', ['un tort', 'un ciorap', 'o pernă'], 0, 'Răspunsul e în tort. Adică... uită-te la tort.'],
      paznic: ['paznic', ['cânta', 'număra stelele', 'dormea'], 2, 'Întreabă-l pe paznic.'],
    },
    cum: 'Atinge un spațiu galben și alege cuvintele potrivite.', plin: 'Raportul e gata. Trimite-l!', trimite: 'Trimite raportul',
    /* dacă trimite raportul greșit, tiparnița scoate o pagină după ce a scris el. Pentru fiecare variantă greșită, un titlu. */
    titluri: { zece: 'ZECE RATONI ÎNTR-UN SINGUR PALTON!', zero: 'PALTONUL ERA GOL. VORBEA SINGUR!', 'unul lângă altul': 'CEL MAI LAT PALTON DIN LUME!', supărați: 'DOI RATONI SUPĂRAȚI. NU VOR SĂ SPUNĂ DE CE.',
      'bunica și bunicul': 'BUNICII S-AU ASCUNS ÎNTR-UN PALTON!', 'Tenneșșee și motanul': 'TENNEȘȘEE, LA ÎNCHISOARE?!', 'doarme sub pat': 'EVADATUL DOARME SUB PAT. NU-L TREZIȚI!', 'a plecat la schi': 'RATON EVADAT, VĂZUT PE SCHIURI!',
      horn: 'A FUGIT PE HORN! ÎNCHISOAREA NU ARE HORN.', ușă: 'A IEȘIT PE UȘĂ ȘI A SALUTAT FRUMOS!', 'o lingură': 'A TĂIAT FIERUL CU LINGURA. MAI TAIE ȘI ACUM.', 'o periuță': 'GRATII FOARTE CURATE. TOT ÎNTREGI.',
      'un ciorap': 'PILĂ ASCUNSĂ ÎN CIORAP. CIORAPUL S-A RUPT.', 'o pernă': 'PILA ERA ÎN PERNĂ. NIMENI N-A DORMIT BINE.', cânta: 'PAZNICUL CÂNTA. PRIZONIERUL A FUGIT DE MUZICĂ.', 'număra stelele': 'PAZNICUL A NUMĂRAT STELELE. PRIZONIERII, NU.' },
    proba: 'PROBĂ DE TIPAR', gresit: 'Stați! Așa ar ieși ziarul?! {n}. {s} Mai uită-te la indicii.', subliniat: ['L-am subliniat cu roșu.', 'Le-am subliniat cu roșu.'], unul: 'Ceva nu se leagă', multe: ['', '', 'Două', 'Trei', 'Patru', 'Cinci', 'Șase', 'Șapte', 'Opt'], leaga: 'lucruri nu se leagă',
    inapoi: 'Repar raportul', repara: 'Atinge un rând subliniat cu roșu. Îți spun unde să te uiți.',
  },

  dezvaluire: {
    inceput: 'Șșșt! S-a auzit un nasture.',
    replici: [['sus', 'Ne-ai prins!'], ['jos', 'Prins!'], ['paznic', 'Unu... DOI?!'], ['sus', 'Unchiul e deja departe.'], ['jos', 'Foarte departe!'], ['sus', 'Și n-are palton!'], ['jos', 'Îi e frig!']],
    sef: 'Doi ratoni într-un palton! Asta e știre de pagina întâi!', buton: 'Vezi știrile',
  },

  /* ---------- ȘTIRILE: vin după raport. Tenneșșee mulțumește și cere ajutor pentru ziar. ---------- */
  stiri: { direct: 'ÎN DIRECT', semn: 'SE CAUTĂ<br>DETECTIV', banda: ['O felie de tort a dispărut și a fost găsită în paznic.', 'Melcul care a plecat ieri la poștă a ajuns la colț.', 'S-a găsit o șosetă stângă. Cine o recunoaște e rugat să vină cu piciorul.', 'Bufnițele roagă toată pădurea să facă liniște ziua.'],
    /* ce poate apărea pe ecranul de pe perete */
    ecran: { gazeta: 'GAZETA<br>MIȘȘIȘȘIPPI', afis: 'CĂUTAT', geam: '', palton: '', ratoni: '', paznic: '', camera: '<b>CAMERA 2</b><i>03:07</i>', jefuit: '<small>GAZETA</small>JEFUIT<br>ÎN SOMN!', ciorna: 'GAZETA<i class="et">De terminat</i><i class="et">De terminat</i>' } },
  /* replica e exact ce se aude; dacă o schimbi, se înregistrează din nou (atelier/voce).
     scena: [cuvântul la care se schimbă, poza lui Tenneșșee, ce apare pe ecranul de pe perete, titlul de jos]. Pozele: 1 buimac, 2 arată cu degetul, 3 bănuitor, 4 cu semnul, 5a obosit, 5 adormit. */
  video: [
    { sec: 11.4, replica: 'Nu dormeam! Ascultam biroul, cu urechea lipită de el, ca să aud mai bine! Ce e hârtia asta? Aha! Raportul domnului detectiv!',
      scena: [['Nu', '1', 'gazeta', 'TENNEȘȘEE · redactor-șef · treaz'], ['Aha!', '2']] },
    { sec: 11.8, replica: 'Bună seara! Sunt Tenneșșee și sunt foarte, foarte treaz. Întrerupem somnul pentru o știre: Mișșișșippi a evadat! Pe geam!',
      scena: [['Bună', '5a'], ['Întrerupem', '2', '', 'ULTIMĂ ORĂ'], ['Mișșișșippi', '2', 'afis'], ['Pe', '2', 'geam']] },
    { sec: 9.8, replica: 'Și în celulă cine era? Doi ratoni mici, unul peste altul, în paltonul lui! Domnul detectiv i-a numărat bine. Paznicul, nu.',
      scena: [['Și', '3', 'palton', 'MISTER ÎN CELULĂ'], ['Doi', '3', 'ratoni'], ['Paznicul,', '3', 'paznic']] },
    { sec: 11.0, replica: 'Dar unde a fugit? Azi-noapte a fost filmat chiar lângă bradul domnului detectiv! Și tot azi-noapte, un hoț a intrat la noi, la ziar. Să fie tot el?',
      scena: [['Dar', '3', 'geam'], ['Azi-noapte', '2', 'camera', 'VĂZUT LÂNGĂ BRAD'], ['Și', '2', 'jefuit', 'JEFUIT ÎN SOMN'], ['Să', '3']] },
    { sec: 13.6, replica: 'Trebuie să scriu despre asta, dar ziarul nu e gata! Am lucrat la el toată noaptea, cu ochii închiși. Domnule detectiv, mă ajuți să-l termin? Să-l ter... zzz...',
      scena: [['Trebuie', '2', 'ciorna', 'ZIARUL NU E GATA'], ['Am', '5a', '', 'TENNEȘȘEE · redactor-șef · treaz'], ['Domnule', '4', 'gazeta', 'SE CAUTĂ DETECTIV'], ['Să-l', '5a', '', 'TENNEȘȘEE · redactor-șef · treaz'], ['zzz...', '5', '', 'TENNEȘȘEE · redactor-șef · <s>treaz</s>']] },
  ],

  /* ---------- CIORNA: aici află David ce are de făcut ---------- */
  ciorna: { titlu: 'Ziarul nu e gata!',
    text: ['Paginile stau pe sfoară, la uscat. Dar unele sunt numai ciorne: au găuri, poze amestecate sau întrebări fără răspuns. Pe ele scrie {lucru}',
      'Când rezolvi o pagină, ea primește ștampila {bun} Când sunt toate gata, pornim tiparnița!'],
    nume: ['Tenneșșee', 'Archer', 'David'], legenda: 'În poză e David 2, cu lupa. David 1 ține iPad-ul.', buton: 'Te ajut!' },

  /* ---------- PAGINILE ----------
     {pag:cheia} se transformă în numărul paginii. */
  prima: { titlu: 'MIȘȘIȘȘIPPI A EVADAT!', sub: 'În celulă erau doi ratoni mici și un palton mare.', ciorna: 'Ciornă',
    stire: ['„Nu lipsește nimeni”, a declarat azi-dimineață paznicul, o bufniță. „Am numărat prizonierii: unu. Exact câți trebuie.”',
      'Detectivul David a numărat mai bine.',
      'Adevăratul Mișșișșippi a fugit pe geam, fără palton. La ora 03:07 a fost filmat lângă bradul detectivului.'],
    toata: 'Toată povestea, la pagina {pag:evadare}',
    jaf: 'JEFUIT ÎN SOMN!', gauri: 'Azi-noapte, un hoț a intrat în redacție. A luat {ce} Hoțul e {cine} A venit {cand} A făcut asta {dece} Parola tiparniței a ascuns-o {unde}',
    nu: 'Știrea asta nu e gata: are cinci găuri. Le umpli cu paginile de mai jos.',
    anunt: 'Cazul 2', cerinte: 'Îl rezolvă tot detectivul David. Altul n-avem.', incepe: 'Ancheta începe la pagina {n}.', continua: 'Ancheta continuă la pagina {n}.',
    aproape: 'Mai e o gaură!', aproape2: 'Toate paginile sunt bune de tipar. Mergi la tiparniță, la pagina {pag:tiparnita}.',
    cuprins: [['ce', 'CE a furat hoțul? Și CINE e?'], ['anunturi', 'Mica publicitate, amestecată'], ['cand', 'Moș Crăciun, suspect?'], ['comic', 'Comic: Tenneșșee în Țara Șomnului'], ['concurs', 'Concurs: ce înseamnă T?']],
    video: ['Jurnalul video', 'Citește Tenneșșee. Dacă nu adoarme.'],
    vremea: 'Ninge. În scorbură, sforăit slab.', pretul: '1 ghindă. Mare, nu mică.' },

  evadare: { titlu: 'Evadarea, pas cu pas', sub: 'Pagina asta e deja bună de tipar, fiindcă ai anchetat tu. Tenneșșee a adăugat doar virgulele.',
    pasi: [['tort', 'Ajunul, după-amiaza', 'Nepoții lui Mișșișșippi aduc un tort. „Poftim!”, spune unul. „Poftim!”, spune și celălalt.'],
      ['paznic', 'Puțin mai târziu', 'Paznicul controlează tortul. Mănâncă o felie. „E tort”, declară el.'],
      ['pila', 'Seara', 'Mișșișșippi mănâncă până dă de pilă. Apoi pilește gratiile. Ca să nu se audă, cântă colinde.'],
      ['urme', 'Miezul nopții', 'Nepoții intră pe geam. Mișșișșippi iese și le lasă paltonul și pălăria.'],
      ['doarme', 'Puțin după miezul nopții', 'Paznicul vede gratiile și dă alarma. Apoi numără prizonierii: unu. Se culcă la loc.']],
    pedeapsa: '<b>Pedeapsa.</b> Mișși și Șșippi trebuie să spele tava de la tort. Șșippi a spălat-o cu limba.',
    nestiute: '<b>Ce nu știm încă.</b> De ce a fugit chiar de Crăciun? Și ce e semnul mic desenat pe calendarul lui?',
    archer: '<b>Foto: Archer, motanul redacției.</b> Nu dă interviuri. Dacă ai acasă un motan care seamănă leit cu el, nu e o coincidență. Are două slujbe. Nu-l trezi, vine din tura de noapte.', rejoaca: 'Rejoacă episodul' },

  ce: { titlu: 'CE a furat hoțul?', mis: 'Lupa arată cum era camera <b>aseară</b>. Plimb-o peste poză. Când vezi prin ea un lucru care azi nu mai e, atinge-l. Lipsesc șapte.',
    gluma: 'Tenneșșee a căutat singur două minute. A găsit fotoliul.', nimic: 'Ăsta e tot acolo. Caută ceva ce vede numai lupa.',
    luat: { patura: 'Pătura mea roșie!', caciula: 'Căciula mea roșie!', vata: 'Vata de urechi! De aia aud tot.', curea: 'Cureaua! De aia îmi cad pantalonii. N-am pantaloni.', sac: 'Sacul cu ghinde! Ghindele mele! Noroc că am primit altele noi sub brad, de la Moș Crăciun.', clopotel: 'Clopoțelul de la ușă. De aia n-am auzit hoțul.', ceas: 'Ceasul! Ăla era stricat. Cine fură un ceas stricat?' },
    toate: 'Le-ai găsit pe toate șapte! Dar la ce i-au folosit hoțului?', gata: 'Îmbracă hoțul',
    titlu2: 'La ce i-au folosit hoțului?', mis2: 'Atinge lucrurile, unul câte unul, ca să îmbraci hoțul cu ele. Ce costum iese?',
    lucruri: [['patura', 'pătura roșie', 'Pătura se face haină.'], ['caciula', 'căciula roșie', 'Căciula merge pe cap.'], ['vata', 'vata de urechi', 'Vata se face barbă!'], ['curea', 'cureaua', 'Cureaua strânge haina.'], ['sac', 'sacul de ghinde', 'Sacul merge în spate.'], ['clopotel', 'clopoțelul de la ușă', 'Clinc! Clopoțelul, în mână.'], ['ceas', 'ceasul', 'Ceasul? Nu se potrivește nicăieri. Moșul n-are ceas.']],
    gata2: 'E îmbrăcat ca Moș Crăciun! Dar oare cine e?', buton2: 'Ghicește cine e',
    titlu3: 'CINE e în costum?', mis3: 'Ai o dovadă la tine! Pe spatele foii din brad, hoțul a semnat cu o literă. Uită-te la ea, apoi atinge hoțul.',
    suspecti: [['copii', 'Mișși și Șșippi', 'Și Mișși începe cu M! Dar ei erau la închisoare, unul peste altul. I-ai prins chiar tu!'], ['tenn', 'Tenneșșee', '„Eu?! Să-mi fur singur ghindele? Și eu semnez cu T, nu cu M!”'], ['el', 'Mișșișșippi', ''], ['mos', 'Moș Crăciun', 'Și el începe cu M! Dar Moșul are hainele lui. N-are nevoie de pătura nimănui.']],
    final: '„MIȘȘIȘȘIPPI!”, strigă Tenneșșee. „Și e îmbrăcat în pătura MEA!”', dovada: 'Dovada o aveai deja: pe spatele paginii 2, ratonul a bifat singur „Haine de Moș” și „Ceas”. Apoi a și semnat: „M.”',
    ceas: '<b>La ce îi trebuie un ceas stricat?</b> Nu știe nimeni. Dar pe spatele lui era lipită parola tiparniței! Fără ea nu putem tipări ziarul.', inapoi: 'Înapoi la lupă',
    indicii: ['Uită-te pe raft, sub raft și deasupra ușii.', 'De pe fotoliu lipsește ceva roșu și cald. De pe jos, ceva plin cu ghinde.'] },

  operatiunea: { titlu: 'Ce este Operațiunea T?', sub: 'O anchetă de Tenneșșee, redactor-șef', bilet: 'Important: nu pierd biletul ăsta!', legenda: 'Biletul de pe nasul lui Tenneșșee',
    /* {semn} = [n-a găsit semnul de pe calendarul din celulă, l-a găsit] */
    text: ['Azi-dimineață m-am trezit cu un bilet lipit pe nas. Adică nu m-am trezit, fiindcă nu dormeam. Pe el scria <b>Operațiunea T</b>. Am vrut să mă gândesc la asta ronțăind o ghindă, dar sacul meu cu ghinde nu mai era!',
      'Sub litere era desenată o ghindă care stă în picioare. {semn} Iar detectivul David a găsit o foaie cu Operațiunea T chiar în bradul lui. Toate duc la același raton.',
      'Așa că am înțeles tot. Mișșișșippi pregătește Operațiunea T de mult, încă din închisoare. Un sac cu ghinde mi-a luat deja. Acum le vrea pe toate! Iar T vine, desigur, de la Tenneșșee. Operațiunea e despre mine.',
      'Archer zice că mai sunt și alte cuvinte cu T. I-am cerut un exemplu. A zis „miau”.',
      'Până aflăm mai multe, am ascuns ghindele cele noi. Sunt în papucul stâng. Să nu spuneți nimănui.'],
    semn: ['Aceeași ghindă e desenată și în celula lui Mișșișșippi, pe calendar.', 'Detectivul a văzut aceeași ghindă în celula lui Mișșișșippi, pe calendar.'],
    citire: '<b>Un cititor întreabă cum se citește.</b> Am înregistrat. Ține apăsat ca să auzi:', tine: 'Ține apăsat pe T', scris: ['Operațiunea', 'TÎ'],
    /* [a ridicat degetul prea repede, a ținut destul] */
    dupa: ['<b>Mai mult!</b> Nu lua degetul de pe T.', '<b>Tenneșșee a adormit cu degetul pe T.</b> Încă o dată?'] },

  /* mica publicitate: patru perechi care se caută una pe alta și un anunț rămas singur. Fiecare anunț are altă voce și altă formă.
     [cheia, perechea, felul cartonașului, textul]; coloanele: întâi trei pe stânga, apoi trei la mijloc, apoi trei pe dreapta */
  anunturi: { titlu: 'Mica publicitate', mis: 'Unele anunțuri se caută unele pe altele, dar s-au amestecat. Atinge două care se potrivesc.', numar: '{n} din 4 perechi',
    lista: [
      ['trombi', 1, 'copil', 'Bună ziua, eu sunt Ina și am cinci ani și l-am pierdut pe Trombi, care e elefant și e gri, dar nu gri ca ploaia, gri ca Trombi, și are un petic galben pe burtă de când a căzut în supă, și dacă îl găsiți vă rog să-i spuneți că nu mai sunt supărată pentru supă'],
      ['iglu', 2, 'gheata', '<b>De închiriat: iglu</b>1 cameră, parter, vedere la ghețar. Fără încălzire (vă rugăm nu insistați). Din martie devine piscină, inclusă în preț.'],
      ['zapada', 4, 'iarna', 'Un om de zăpadă,<br>cam ud la picioare,<br>vrea la Polul Nord,<br>unde nu e soare.<br>E bun orice lucru<br>ce zboară puțin.<br>Plătește cu nasul:<br>un morcov, dar fin.'],
      ['iepure', 3, 'telegrama', '<b>TELEGRAMĂ</b><s>SUNT IEPURE FOARTE RAPID</s><i>STOP</i> <s>AM PIERDUT O CURSĂ</s><i>STOP</i> <s>CAUT URGENT PROFESOR</s><i>STOP</i> <s>ALERG ȘI ACUM</s><i>STOP</i> <s>CUM FAC SĂ MĂ</s><i>STOP</i>'],
      ['haina', 0, 'secret', '<s>Cumpăr</s> <s>HAINE</s> <s>de</s> <s>MOȘ</s> <s>cu loc</s> <s>pentru</s> <s>COADĂ</s> <s>plătesc</s> <s>în</s> <s>GOGOȘI</s>'],
      ['broasca', 2, 'balta', '<b>Stimată redacție,</b>Sunt o broască serioasă și caut o casă cu piscină, în care să mă mut în martie, când mă trezesc. Vin cu trei valize și cu o voce deosebită, pe care vecinii o vor putea asculta gratuit, în fiecare seară, până dimineața.<i>Cu stimă, Oac</i>'],
      ['spalatorie', 1, 'bon', '<b>Spălătoria „Bule”</b><u>Găsite în mașini luna asta:</u><s>șosete stângi<em>14</em></s><s>șosete drepte<em>0</em></s><s>nasturi<em>9</em></s><s>elefanți gri, cu petic<em>1</em></s>'],
      ['matura', 4, 'vorba', '<s>Bună! Mătura zburătoare mai e de vânzare?</s><i>Da!</i><s>Și chiar zboară?</s><i>Zboară.</i><s>Înainte?</s><i>Înapoi zboară foarte frumos.</i>'],
      ['testoasa', 3, 'diploma', '<b>LECȚII DE ALERGARE</b>Predă o țestoasă de 102 ani, care n-a căzut niciodată în nicio cursă. Prima lecție: nu te grăbi.']],
    /* ce s-a întâmplat după: apare ca o tăietură de ziar peste anunțuri; fiecare poveste în alt fel */
    dupa: 'Ce s-a întâmplat după', inchide: 'Mai departe', gata: 'Toate perechile s-au găsit. Atinge un anunț ca să citești ce s-a întâmplat după.',
    impreuna: {
      1: 'Dragă ziarule, Trombi e acasă și miroase a flori și zice că a fost pe Lună, unde totul se învârte și plouă de jos în sus, și eu îl cred. Ina',
      2: '<b>Contract semnat.</b> Broasca s-a mutat în iglu cu toate cele trei valize. În prima are umbrele, în a doua ochelari de înot, iar pe a treia nu vrea s-o deschidă până în martie. Pinguinul e foarte curios.',
      3: '<b>Suntem în direct de la prima lecție!</b> E a treia zi, stimați ascultători, și iată-i, ajung la gard! Iepurele plânge de fericire! Țestoasa îi spune că până la gard a fost doar încălzirea!',
      4: 'A plecat pe mătură, cu spatele-nainte, și-a salutat doi brazi, ca un om cuminte.<br>E la Pol acum, la ger, și-i este bine, iar o vrăjitoare ronțăie ce i se cuvine.' },
    nu: ['Ăștia doi nu s-ar înțelege.', 'Hm. Ar ieși o poveste foarte scurtă.', 'Nu se caută unul pe altul. Mai citește o dată.'],
    ramasTitlu: 'Un anunț a rămas singur!', ramas: 'Cineva caută haine de Moș, cu loc pentru coadă, și plătește în gogoși. Nu i-a răspuns nimeni. Poate de aceea le-a furat. Bănuiești cine l-a dat?' },

  jurnal: { titlu: 'Jurnalul din noaptea de Ajun', mis: 'Tenneșșee a stat de pază și a scris tot ce s-a întâmplat. Citește cu atenție, îți folosește la pagina {pag:cand}.', secret: 'STRICT SECRET. NU CITIȚI. (Dacă citiți, măcar nu spuneți.)',
    randuri: ['<b>24 decembrie, seara.</b> Toți pârșii dorm iarna. Germanii ne spun chiar Siebenschläfer, adică „cel care doarme șapte”. Șapte luni! Savanții zic că sunt opt sau nouă. Eu, în noaptea asta: zero.',
      'Vreau să-l văd pe Moș Crăciun cu ochii mei!',
      'Am aprins o lumânare nouă. Cât arde ea, nu dorm nici eu.',
      'Beau ceai, ca să nu adorm. Ceștile goale le pun la geam, la rând.',
      'Archer, motanul redacției, face poze. Trebuie să avem dovezi.',
      'A ieșit luna, în stânga geamului. Merge pe cer și mai încet decât mine.',
      'Ceva a foșnit lângă brad. N-am timp de foșnete. Îl pândesc pe Moș la geam.',
      'Alarmă la închisoare! I-am scris pe loc detectivului David, două pagini întregi.',
      'A șaptea ceașcă. Nu mi-e somn. Nici măcar un pic nu mi-e sommmmmzzz',
      '<b>25 decembrie, dimineața.</b> N-am dormit, am clipit mai lung. Parcă am auzit un clopoțel. Mi-e frig. Unde e pătura? Și unde e pagina 2 din scrisoarea pentru detectiv?'],
    legenda: 'Tenneșșee scrie în jurnal ce n-a văzut. Foto: Archer' },

  cand: { titlu: 'CÂND a venit hoțul?', text: 'Paznicul jură că azi-noapte l-a văzut pe Moș Crăciun ieșind din redacție de două ori. A doua oară avea în spate sacul cu ghinde! Acum toată pădurea crede că Moșul e hoț.',
    mis: 'Archer a dărâmat cele cinci poze de pe masă și s-au amestecat. Trage-le în ordine, de seara până dimineața. Atinge una ca s-o vezi mare.', gata: 'Verifică ordinea',
    /* dacă ordinea e greșită: prima dată spune numai unde, apoi și de ce */
    gresit0: 'Poza {n} nu poate veni după poza {m}. Compară-le bine. Ce s-a schimbat în cameră?', gresit1: 'Poza {n} nu poate veni după poza {m}. {de}', de: { lum: 'Lumânarea nu crește la loc.', cesti: 'Ceștile nu dispar singure de la geam.', luna: 'Luna nu merge înapoi.' },
    bine: 'Asta e toată noaptea, de seara până dimineața!',
    mis2: 'Moșul adevărat <b>aduce</b> ceva. Atinge prima poză în care se vede ce a adus.', nu2: ['Aici nu e încă niciun cadou. Uită-te sub brad.', 'Cadoul e aici, dar a apărut mai devreme.'], da2: 'Da, cadoul de sub brad! Deci Moșul a venit la miezul nopții.',
    mis3: 'Hoțul <b>ia</b> ceva. Atinge prima poză din care au dispărut lucruri.', nu3: 'Aici e tot la locul lui. Uită-te pe raft și pe fotoliu.', stampile: ['MOȘUL', 'HOȚUL'],
    final: 'MOȘUL E NEVINOVAT!', final2: 'De data asta, paznicul a numărat bine: au fost doi. Întâi a venit Moșul adevărat și a lăsat un cadou. Mai târziu a venit hoțul și a plecat îmbrăcat ca el.', final3: 'Aici, Moșul tocmai a trecut prin spatele lui Tenneșșee, care se uita pe geam ca să-l vadă. Tenneșșee cere ca poza asta să nu apară niciodată în ziar.', legenda: 'Ora 00:07. Foto: Archer, motanul redacției', inapoi: 'Înapoi la poze', concluzia: 'Vezi concluzia',
    indicii: ['Citește jurnalul, la pagina {pag:jurnal}. Ce se schimbă cu fiecare oră?', 'La început, lumânarea e întreagă și e o singură ceașcă la geam.', 'La sfârșit, lumânarea abia mai arde și luna e în dreapta.'] },

  /* banda desenată: povestea o spun imaginile. r = replicile din baloane (| = rând nou), hartie = ce scrie pe scrisoare, sunet = literele mari, hot = aici se vede hoțul, d = descrierea desenului */
  comic: { titlu: 'Tenneșșee în Țara Șomnului', sub: 'Episodul 1: Invitația', mis: 'Hoțul s-a strecurat și în visul lui Tenneșșee! Atinge fiecare cadru în care îl vezi.', numar: '{n} din {tot} cadre', hotNu: 'Aici nu e. Sau se ascunde foarte bine.', hotDa: 'Uite-l!', hotTot: 'L-ai găsit în toate cele cinci cadre. Tenneșșee, în niciunul.',
    cadre: [
      { r: ['Nu dorm.'], sunet: '', d: 'Noapte, în redacție. Tenneșșee moțăie în fotoliu, sub pătura roșie. Archer doarme lângă fotoliu. Pe raft e ceasul. Pe geam se vede luna, iar spre casă zboară o stea căzătoare.' },
      { r: ['Poșta Șomnului!'], sunet: '', d: 'Steaua căzătoare a ajuns: e un poștaș cu șapcă albastră, încă fumegă puțin. Salută și îi dă lui Tenneșșee un plic cu o ghindă pe el. Archer deschide ochii.' },
      { r: [], hartie: ['OPERAȚIUNEA T', 'Regele Șomn îl cheamă', 'pe Tenneșșee la palatul', 'de lângă lună, până nu', 'rășare șoarele.'], sunet: '', d: 'Scrisoarea, văzută peste umărul lui Tenneșșee. Sus are o coroană, jos o ghindă. Steaua se uită peste marginea hârtiei.' },
      { r: ['T de la Tenneșșee!|E deșpre mine!'], sunet: '', hot: 1, d: 'Cadru lat. Fotoliului i-au crescut picioare de cal și galopează pe un drum de lumină, printre nori, spre palatul alb de lângă lună. Steaua luminează drumul cu un felinar. Archer vine după ei. Din spatele unui nor, Mișșișșippi se uită prin ochean.' },
      { r: [], sunet: 'POC! POC!', hot: 1, d: 'Mișșișșippi a ajuns primul la răscruce. Bate cu ciocanul și schimbă săgețile între ele: cea cu luna și coroana arată acum spre răsărit, cea cu soarele arată spre palat.' },
      { r: ['Șăgeata|știe drumul!'], sunet: '', hot: 1, d: 'Tenneșșee o ia vesel pe drumul greșit, spre răsărit. Steaua își întoarce harta pe toate părțile. După stâlp chicotește Mișșișșippi.' },
      { r: ['Flori de la rege!'], sunet: 'ȚRRRR!', d: 'Pe drumul greșit începe dimineața. Pe margini cresc flori cu ceasuri care sună. Tenneșșee crede că sunt flori de la rege și și-a făcut un buchet. Steaua își acoperă urechile.' },
      { r: ['Fanfara regelui!'], sunet: 'CUCURIGU!', d: 'O fanfară de cocoși, pe un gard. Tenneșșee crede că e primirea de la palat. Și-a pus pătura pe umeri, ca pe o mantie de rege, și face cu laba. În spatele lui, cerul se luminează tot mai tare.' },
      { r: ['Așta nu e luna!'], sunet: '', d: 'La capătul drumului nu e luna, e soarele. Drumul de lumină se topește. Fotoliul frânează la margine, steaua trage de el, iar Tenneșșee zboară înainte.' },
      { r: [], sunet: 'TORRRR', hot: 1, d: 'Archer sare după el și îl prinde în aer. E așa de mulțumit, încât toarce. Departe, pe drumul spre palat, pleacă Mișșișșippi, cu ciocanul pe umăr.' },
      { r: ['N-am dormit.'], sunet: 'TORRRR', hot: 1, d: 'Dimineața, în redacție. Archer toarce cocoțat pe Tenneșșee, care are un bilet lipit pe nas. Raftul e gol, pătura a dispărut, iar plicul cu ghindă e pe podea. Pe geam se vede, departe, un „Moș” cu coadă în dungi care fuge cu sacul în spate.' },
    ] },

  /* marele concurs: singurul răspuns pe care nu-l știe nimeni */
  concurs: { titlu: 'Concurs: ce înseamnă T?', text: '<b>DE CE</b> a furat hoțul haine de Moș și un ceas stricat? Pentru Operațiunea T. Dar ce înseamnă T? Până acum am primit aceste răspunsuri:', raspunsuri: ['Tort! (Mișși) Tort cu frișcă! (Șșippi)', 'Tunel. (Cârtița de la parter)', 'Trompetă. (Veverița Zoe, care are deja una)', 'Tenneșșee. Evident. (Tenneșșee)'], mis: 'Scrie ce crezi tu că înseamnă T, apoi aruncă biletul în cutie, ca într-o pușculiță. Poate încerca toată familia.', camp: 'Operațiunea T înseamnă', buton: 'Aruncă în cutie',
    sub: 'Răspunsul adevărat vine cândva, în viitor. Cele mai bune ghiciri apar în numărul 2.',
    inchis: 'Biletul e în cutie', inchis2: 'Cutia se deschide', cand: 'CÂNDVA', inchis3: 'în viitor. Tenneșșee a întrebat când exact. Cutia n-a răspuns.', alta: 'Mai am o idee', gata: 'Mulțumesc! Dacă mai ai o idee, o poți arunca și pe ea.' },

  /* ---------- ULTIMA PAGINĂ: parola, titlul, tiparul, ziarul gata, legitimația ---------- */
  tiparnita: { parola: 'GOGOAȘĂ', cheie: 8,
    titlu: 'Tiparnița', ceE: 'Asta e mașina care tipărește ziarul. Pornește numai când toate paginile sunt bune de tipar.', raman: ['Mai e o pagină de terminat:', 'Mai sunt {n} pagini de terminat:'],
    titlu2: 'Toate paginile sunt bune de tipar!', text: 'Putem tipări ziarul! Numai că tiparnița cere o parolă. Parola era lipită pe spatele ceasului, iar ceasul l-a furat Mișșișșippi. Și mai rău: ratonul a schimbat-o!',
    mis: 'Mișșișșippi uită tot, așa că își scrie parolele pe hârtii. <b>UNDE</b> a ascuns-o pe cea nouă? Tu l-ai văzut!', unde: [['Sub pernă', 'Sub pernă țin eu biscuiții. Am verificat. Nu mai sunt nici biscuiții.'], ['În bradul meu', ''], ['Într-un tort', 'În tort era pila. O pilă și o parolă nu încap împreună.']],
    ai: 'Da! Și o ai deja!', ai2: 'E pe foaia găsită în brad. Întoarce pagina 2 pe spate. Ce scrie sub lista ratonului?', aiButon: 'Am foaia',
    titluR: 'Parola tiparniței', pas1: 'Sub parolă e desenată altă cheie. Învârte roata până când la mijloc apare <b>numărul de pe cheia nouă</b>.', buton: 'Încearcă parola', nu: 'Tiparnița a tușit. Nu asta e parola.',
    indicii: ['Parola e pe spatele paginii 2, sub lista ratonului.', 'Pe cheia ratonului scrie 8. La mijlocul roții trebuie să scrie tot 8.', 'Prima literă e N. Lipită de ea, pe cercul alb, e G.'],
    gogoasa: 'CLANC! S-a descuiat!', gogoasa2: '„GOGOAȘĂ?!”, strigă Tenneșșee și sare în papuci. „Cine își pune o gogoașă la parolă? Parola mea era mult mai bună. Era PAROLĂ.”', gogoasa3: 'Știrea despre hoț nu mai are nicio gaură. Mai lipsește doar titlul cel mare.', departe: 'Alege titlul',
    alege: 'Alege titlul cel mare', alege2: 'Tenneșșee a propus „TENNEȘȘEE N-A DORMIT”. Archer a închis ochii. Mai bine alegi tu.', titluri: ['MOȘ CRĂCIUN E NEVINOVAT!', 'HOȚUL AVEA COADĂ CU DUNGI!', 'DETECTIVUL DAVID ȘTIE TOT!'],
    gataTipar: 'Totul e gata!', gataTipar2: 'Zece pagini, un titlu și un motan adormit pe tiparniță. Mai trebuie doar să apeși.', tipar: 'Pornește tiparnița!', porneste: 'Tiparnița pornește...' },

  editie: { data: ['Ziar terminat', '25 decembrie 2026', 'Prețul: gratis, de bucurie'], sub: 'Pădurea are un detectiv.', stampila: 'CAZ REZOLVAT', legenda: 'Detectivul, fotografiat de Archer. În poză e David 2. David 1 era ocupat cu ancheta.', legenda2: 'Detectivul, cu pălăria cea nouă. Archer a trebuit să facă poza încă o dată. În poză e tot David 2.',
    gauri: 'Hoțul a luat {ce} Se numește {cine} A venit {cand} A făcut asta {dece} Parola tiparniței a ascuns-o {unde}',
    plans: 'Cazul a fost rezolvat de detectivul David. Martorii spun că Tenneșșee a plâns. „E de la ceapă”, a declarat el. În redacție nu există ceapă.',
    cititor: '<b>De la cititori.</b> Un cititor cu coada în dungi ne roagă să scriem că evadarea a fost elegantă. Nu scriem.',
    pozaZilei: '<b>Poza zilei. Ora 00:08.</b> Moș Crăciun trece prin fața lunii. Tenneșșee se uita în partea cealaltă. Foto: Archer.',
    voce: '<b>Ziarul e gata!</b> Redacția recomandă să fie citit cu voce tare, în picioare, în fața familiei. Aplauzele sunt obligatorii.', departe: 'Primește legitimația', medalia: 'Vezi legitimația', evadarea: 'Mișșișșippi a evadat! Pagina {pag:evadare}' },

  medalia: { titlu: 'Detectiv oficial al redacției',
    /* premiul: în tot ziarul David 2 poartă pălăria de absolvent; aici o primește pe cea de detectiv și o păstrează */
    premiu: { cutia: 'Ești angajat! Un detectiv oficial primește și un premiu. Atinge cutia!', palaria: 'O pălărie de detectiv! Trage-o pe capul lui David 2.', aproape: 'Încă puțin. Pălăria merge pe capul lui David 2, în poză.', gata: 'Îți stă perfect! Nu clipi, Archer face poza pentru legitimație. Acum orice hoț vede de departe că vine detectivul. Hmm. Oare asta e bine?' },
    text: 'Tenneșșee s-a urcat pe șase cărți, ca să-ți pună la gât legitimația. Ghinda de pe ea nu se mănâncă. A verificat.', t: '„Dacă Operațiunea T a venit la tine în brad, atunci începi și tu cu T! Te cheamă Tavid. Sau Tavit? Tîîîîîîîîîîîîî!”',
    legitimatie: ['GAZETA MIȘȘIȘȘIPPI', 'LEGITIMAȚIE Nr. 001', ['Tavid', 'Tavit', 'David'], 'detectiv oficial al redacției', 'o ghindă pe caz (mare)', 'până se află ce e Operațiunea\u00a0T'], stinge: 'Stinge lumina în redacție', inapoi: 'Înapoi la ziarul tipărit' },

  /* fiecare gaură din știre: [întrebarea, răspunsul, pagina la care se află] */
  gauri: { ce: ['CE?', 'haine de Moș și un ceas stricat', 'ce'], cine: ['CINE?', 'MIȘȘIȘȘIPPI', 'ce'], cand: ['CÂND?', 'după Moș Crăciun', 'cand'], dece: ['DE CE?', 'pentru Operațiunea T', 'concurs'], unde: ['UNDE?', 'în bradul detectivului', 'tiparnita'] },

  /* apare numai după cinci secunde cu degetul pe „Prețul” */
  parinti: { titlu: 'Pentru părinți', raspunsuri: 'Ce s-a scris până acum la „Operațiunea T înseamnă”:', niciunul: 'Încă nimic.', text: '„Termină paginile” umple tot ce a rămas nerezolvat, dacă David se blochează. „De la capăt” șterge tot de pe acest iPad, și răspunsurile de mai sus.', termina: 'Termină paginile', da: 'De la capăt', nu: 'Înapoi la ziar' },

  /* ---------- FINALUL ---------- */
  final: { titlu: 'Noapte bună, redacție!', text: 'Tenneșșee și-a deschis și al doilea cadou de la Moș Crăciun. E o pernă. „La anul stau treaz sigur”, a declarat el. „O încerc doar un minut.”', snur: 'Trage de șnurul roșu și stinge lumina.',
    lanterna: 'Degetul tău e lanterna. Plimb-o prin cameră.', aude: 'Se aude ceva la geam.', sst: 'Șșșș!', gata: 'Sfârșitul numărului 1', numar2: 'Numărul 2 va apărea și el, dacă nu adoarme Tenneșșee.', inapoi: 'Răsfoiește ziarul' },
};
