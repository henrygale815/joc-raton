/* =====================================================================
   GAZETA DE CRĂCIUN: TOT TEXTUL, ÎNTR-UN SINGUR LOC
   Aici se schimbă orice cuvânt. Pagina se ocupă doar de mecanisme.
   Notele pentru părinte și descrierile pozelor sunt în note.js.
   ===================================================================== */
const DEMO = false;
const FORMULAR = { url: 'https://docs.google.com/forms/d/e/1FAIpQLScHE5naq8VrJNj9kd_9qcRifVEOAyjW0zkeuMLl4ujBVEdUGA/formResponse', t: 'entry.1246449732' };    // răspunsurile despre T ajung aici, numai din varianta lui David, nu din machetă

const G = {
  /* ziarul e o ciornă: fiecare puzzle poartă prima etichetă, apoi pe a doua */
  deTerminat: 'De terminat', deCitit: 'De citit', bun: 'Bun de tipar', tiparit: 'Tipărit', urm: 'La pagina {n}', indiciu: 'Indiciu, gratis de Crăciun', pune: 'Pune ștampila', iarasi: 'Joacă pagina din nou',
  /* paginile se deschid pe rând, după ce toate cele dinainte sunt bune de tipar. {n} = pagina atinsă, {m} = pagina la care a rămas */
  incuiata: { departe: 'Pagina {n} e încă încuiată. Paginile se deschid pe rând. Acum e rândul paginii {m}.', citit: 'Întâi citește pagina asta, apoi pune-i ștampila. Atunci se deschide pagina {n}.', terminat: 'Întâi termină pagina asta. Atunci se deschide pagina {n}.', eticheta: 'Încuiată' },

  /* ---------- PE HÂRTIE: ce scrii de mână. În joc apar numai în machetă. ---------- */
  hartii: {
    titlu: 'Întâi vine hârtia, apoi iPad-ul',
    /* exact ce scrie pe foile lui Henry (30 decembrie). Numerele paginilor și 1, 2, 3 din bilet apar și în replicile din joc: dacă se schimbă pe hârtie, se schimbă și acolo.
       {…} = codurile: semnătura și numărul lacătului sunt mutate cu două litere înapoi (mutat), parola e încurcată cu cheia (G.tiparnita) */
    unde: ['1. Cutia poștală', 'Aceeași foaie, pe spate', '2. Foaia din brad', 'Aceeași foaie, pe spate'],
    pagini: [
      ['Dragă detectiv <s>ucenic</s> junior DAVID,', 'Sunt eu, pârșul Tenneșșee! Mă mai ții minte? Mi-ai dat ghinde și ne-am bătut cu robotul! De atunci nu mai lucrez pentru Mișșișșippi! Acum pornesc un ziar!', 'O să te ajut să îl prinzi pe Mișșișșippi! Ca să mă ajuți să iau înapoi ghindele pe care mi le-a furat!!!', 'Numai că ziarul nu e gata și am nevoie să mă ajuți să îl termin! Nu mai am loc aici, continuă pe spate'],
      ['În noaptea de Crăciun am fost jefuit de ghinde! Tot atunci zzzzzzzz... Scuze!!! Am adormit!', 'Tot atunci a dispărut de pe biroul meu și pagina cu primul tău caz și parola de care ai nevoie și eu am uitat-o!!', 'Nu știu cum s-a întâmplat, eram foarte treaz!! Prietenul nostru Archer a făcut poze, dar nu a prins hoțul. Spune că hoțul a venit și la tine și că l-a filmat!! Vezi aici filmarea și verifică dacă a lăsat vreun indiciu!', '{qr}'],
      ['Primul tău caz: Mișșișșippi a evadat?!', 'Cineva a tăiat gratiile de la celula lui Mișșișșippi! Dar paznicul jură că ratonul e tot înăuntru!? WHAT!?!', 'Mergi repede cu iPad-ul și raportează tot ce afli! (La închisoarea lui Mișșișșippi, am uitat să scriu!) Paznicul te lasă să intri doar dacă îi zici parola:', '{poarta}', 'Am încurcat literele, ca să n-o citească altcineva! Le descurci cu roata de pe iPad, după ce pui cheia corectă de pe pagina 2, lângă filmarea lui Archer.', 'Semnat: Tenneșșee, redactor-șef!'],
      ['Mișși și Șșippi! Ascultați aici! Adică citiți, nu ascultați! Am furat ghindele lui Tenneșșee plus această foaie! Scrie ceva pe spate, dar nu pare important!', 'Planul meu a mers perfect: Tort ✓ Haine de Moș ✓ Ceasul ✓', 'Am schimbat parola tiparniței! Acum Tenneșșee nu mai poate face ziarul și scap definitiv! Noua parolă este:', '{parola}', 'Mișși, să o ții minte, că eu uit! Șșippi, tu ține minte cheia de la cufărul cu ghinde, unde am pus-o!? Și cifrul de la lacătul pe care l-am pus la tiparniță:', '{lacat}', 'L-am scris în codul nostru secret! Îl descifrați cu cheia pe care o știți deja. Merg să văd ce ghinde or fi... în bradul lui David! Semnat:', '{semnat}']],
    cheia: 'Păstrează cheia! Îți trebuie!', nume: { parola: '3. Roata tiparniței!', lacat: '2. Lacătul!', semnat: '1. EU!' }, numar: 'DOUĂZECI', semnat: 'MIȘȘIȘȘIPPI', mutat: -2,
  },

  /* ---------- ROATA CIFRULUI: aceeași la poarta închisorii și la tiparniță ---------- */
  roata: {
    /* Tenneșșee spune tot timpul unde e cheia („sfat”, la poartă și la tiparniță). Observațiile astea apar numai când face David ceva, și pleacă la următoarea mișcare */
    plin: 'Căsuțele sunt pline. Dacă ai greșit o literă, atinge-o întâi pe ea.', schimb: 'Ce literă vine în locul ei?',
    cheieRea: 'Hm. Nu se poate citi nimic. Oare asta e cheia?', litereRele: 'Cheia e bună! Dar o literă s-a încurcat. Compară literele mici cu cele de pe foaie.', alb: 'Acelea sunt literele adevărate. Cele încurcate, de pe foaie, sunt pe marginea roții.', goale: 'Parola nu e întreagă! Literele ei sunt pe marginea roții.', sterge: 'Șterge o literă', stanga: 'O literă la stânga', dreapta: 'O literă la dreapta' },

  /* ---------- PRIMUL ECRAN: paznicul cere parola ---------- */
  poarta: { titlu: 'Închisoarea din pădure', parola: 'NU DORM', cheie: 23,
    somn: 'Zzz... Stai! Parola? Zzz...',
    sfat: 'Am încurcat literele <b class="c-maro">parolei</b>, ca să n-o citească hoții. Roata le descurcă, dar numai cu o <b class="c-maro">cheie</b>. E pe <b>pagina 2 a scrisorii</b>, lângă filmarea lui Archer.',
    buton: 'Spune-i parola', nu: ['Zzz... Nu asta... Zzz...', 'Zzz... Mai încearcă... Zzz...'],
    indicii: ['Pe <b class="c-maro">cheia</b> de pe pagina 2 a scrisorii scrie un număr. Unde mai vezi un număr aici?', 'La mijlocul roții trebuie să scrie 23.', 'Prima literă din parolă e G. Lipită de ea, pe cercul alb, trebuie să fie N.'],
    sare: 'NICI EU! Nici eu nu dorm!', treci: 'Parola e bună. Poftiți, domnule detectiv! Vă duc la celulă.', treciIar: 'Parola e bună. Poftiți oricând, domnule detectiv!', maiDeparte: 'Mai departe', intra: 'Intră în închisoare',
    /* codul din bilețelul de la cuprins: cine îl scrie aici ajunge direct la cuprinsul de la sfârșit, cu totul descuiat */
    scurt: 'RACON', pufu: 'Zzz... RACON? Treci, treci... Zzz...', laCuprins: 'Mergi la cuprins' },

  celula: {
    alt: 'Celula lui Mișșișșippi: o fereastră cu gratii tăiate, un pat, un calendar, un afiș, un tort pe masă și un paznic care doarme lângă ușă.',
    intro: 'Eu sunt la ziar, dar te aud. Atinge în celulă tot ce ți se pare ciudat. Fiecare indiciu deschide un rând din raport.',
    intrare: [['sus', 'Detective! Sunt acuzat pe nedrept!'], ['jos', 'Pe nedrept!'], ['sus', 'N-am evadat. Uite-mă!'], ['jos', 'Uite-mă!']],
    intrebari: [
      ['Cine ești?', [['sus', 'Mișșișșippi. Singurul!'], ['jos', 'Singurul!']]],
      ['De ce se aude de două ori?', [['sus', 'E ecou. Celula e foarte mare.'], ['jos', 'Foarte mare!'], ['sus', 'Vezi?'], ['jos', 'Nu văd nimic. E întuneric aici.']]],
      ['Cine a tăiat gratiile?', [['sus', 'Care gratii?'], ['jos', 'Gratii?'], ['sus', 'E o fereastră modernă.'], ['jos', 'Foarte modernă!']]],
      ['Te-am văzut la bradul meu!', [['sus', 'Pe mine? Eu am fost aici toată noaptea!'], ['jos', 'Toată noaptea!'], ['sus', 'Întreabă paznicul. Ne-a numărat.'], ['jos', 'Ne-a numărat!'], ['sus', 'Adică... m-a numărat.']]],
      ['Vrei tort?', [['sus', 'Nu, mulțumesc.'], ['jos', 'Da, mulțumesc!'], ['sus', 'ȘȘȘȘȘ!'], ['jos', 'Cu frișcă!']]],
      ['Spune ceva fără ecou.', [['sus', 'Ceva.'], ['tace', ''], ['sus', 'Vezi? Fără ecou!'], ['jos', 'Fără ecou!']]],
    ],
    /* gâdilatul: de fiecare dată altceva. Primul e mereu același, fiindcă e un indiciu; [ce zic ratonii, ce zice Tenneșșee] */
    gadila: ['Gâdilă paltonul', [
      [[['jos', 'Hihihi!'], ['sus', 'Eu n-am râs.'], ['jos', 'Nici eu!']], 'Paltonul a râs. Paltoanele nu râd.'],
      [[['jos', 'Hahaha! Nu acolo!'], ['sus', 'E... mătasea. Mătasea e foarte veselă.']], 'Am un palton de mătase. N-a spus niciodată nimic.'],
      [[['jos', 'Hihi! Încă o dată!'], ['sus', 'Nu! Destul!'], ['jos', 'Încă o dată!']], 'Jumătate din el vrea, jumătate nu vrea. Interesant.'],
      [[['sus', 'Hihi! Asta am fost eu.'], ['jos', 'Ba am fost eu!']], 'Se ceartă singur. Și mie mi se întâmplă, dimineața.'],
      [[['jos', 'Hîc!'], ['sus', 'Ai speriat ecoul. Acum sughite.'], ['jos', 'Hîc!']], 'Un ecou cu sughiț. Îl trec la rubrica de știință.'],
      [[['jos', 'Stai, că scap piciorul!'], ['sus', 'Ce picior?'], ['jos', 'Al tău!']], 'Cineva ține piciorul cuiva. Notează, detective.'],
      [[['sus', 'Sunt prea serios ca să mă gâdil.'], ['jos', 'Hihihihi!'], ['sus', 'Aproape prea serios.']], 'Pe mine mă gâdilă numai puloverele.'],
      [[['jos', 'Au! Aia era burta mea!'], ['sus', 'Buzunarul! Vrea să zică buzunarul.']], 'Un buzunar care zice „au”. Al meu numai foșnește.'],
      [[['jos', 'Hohoho!'], ['sus', 'Așa râde Moșul, nu noi!'], ['jos', 'Noi?'], ['sus', 'Eu!']], 'A zis „noi”? Eu am auzit „noi”.'],
      [[['tace', ''], ['jos', 'Pffff...'], ['sus', 'Vezi? M-am abținut.'], ['jos', 'M-am abținut!']], 'Aproape a reușit. Mai încearcă o dată.'],
      [[['jos', 'Hihi! Mă gâdilă nasturele!'], ['sus', 'Nasturii nu vorbesc!'], ['jos', 'Nu vorbesc!']], 'Atunci cine a zis?'],
      [[['sus', 'Miau! Sunt o pisică.'], ['jos', 'Ham! Sunt un câine.'], ['sus', 'Pisică, am zis!']], 'Archer ascultă și e foarte dezamăgit.'],
      [[['jos', 'Dacă mai gâdili, ne dărâmăm!'], ['sus', 'Ne?!'], ['jos', 'Se dărâmă! El! Singur!']], 'Un singur prizonier care se dărâmă la mijloc. Notează.'],
      [[['jos', 'Hihihi! A căzut ceva din mânecă!'], ['sus', 'O firimitură. De la tort.'], ['jos', 'O păstram pentru mai târziu!']], 'Tort în mânecă. Practic. Eu am biscuiți sub pernă.'],
      [[['sus', 'Știi ceva? Gâdilă paznicul!'], ['jos', 'Paznicul!']], 'Paznicul doarme prea bine. Știu ce zic.'],
      [[['jos', 'Ha! Ha! He! Hi!'], ['sus', 'Exersează vocalele.'], ['jos', 'Ho! Hu!']], 'A uitat pe „hă” și pe „hî”. Eu nu uit nimic. Ce ziceam?']]],
    glume: { usa: 'Ușa era deschisă tot timpul. Nu s-a uitat nimeni la ea.', ciorap: 'Un ciorap gol. Moșul încă se gândește dacă Mișșișșippi merită un cadou.', ghirlanda: 'Frumoasă, dar nu e un indiciu. E doar Crăciunul.', pat: 'Pat bun. Din punct de vedere profesional, îl recomand.' },
    /* de departe, ✓ e desenat chiar pe indicii, iar ? apare numai dacă apasă „Întreabă-l pe Tenneșșee”; de aproape, întrebarea stă sus */
    stadiu: 'Ai găsit {n} din 6 indicii. Unde vezi <i class="sb">✓</i> ai terminat. Dacă te blochezi, întreabă-mă!', unde: 'Unde vezi <i class="sq">?</i> mai caută.', stadiuTot: 'Ai găsit toate cele 6 indicii! Acum scrie raportul.',
    intrebare: 'Ce indiciu găsim aici?', gasitSus: '<i class="sb">✓</i> Indiciu găsit! <small>S-a deschis un rând din raport.</small>', semnGasit: '<i class="sb">✓</i> Ai găsit un semn!',
    inapoi: 'Înapoi în celulă', raport: 'Raportul', ziar: 'Înapoi la ziar', sef: 'Întreabă-l pe Tenneșșee', intreaba: 'Întreabă prizonierul:',
    /* „Întreabă-l pe Tenneșșee”: câte un sfat pentru fiecare indiciu negăsit */
    sfaturi: { geam: 'Uită-te la fereastră. E foarte aerisită.', urme: 'Mai uită-te o dată pe fereastră, la urme. Zăpada ține minte tot. Eu nu.', tort: 'Uită-te la tort. Mi-e foame.', scris: 'Eu îmi țin secretele sub pernă. Și biscuiții.', afis: 'Compară-l cu afișul. Eu i-am numărat cozile de două ori.', paznic: 'Trezește paznicul. Cu blândețe. Știu cum e.', gadila: 'Mi se pare mie sau paltonul respiră? Gâdilă-l.', toate: 'Ai tot ce trebuie. Scrie raportul. Eu pun virgulele.' },

    /* fereastra: pervazul și urmele se văd împreună, de la început */
    geam: { cum: 'Atinge ce ți se pare ciudat: pe pervaz și în zăpadă.', gratie1: 'O gratie tăiată. Drept și cu răbdare.', gratie2: 'Încă una tăiată.', praf: 'Praf de fier. E pe partea noastră a ferestrei.', bucata: 'O bucată de gratie, uitată pe pervaz. Cineva s-a grăbit.',
      gata: 'Gratiile au fost tăiate din celulă: praful de fier e înăuntru.', maiUrme: 'Acum urmele din zăpadă. Alege un rând și atinge-i toate urmele. Merge și cu degetul tras peste ele.', maiPervaz: 'Mai e ceva pe pervaz. Atinge gratiile și praful.', tot: 'Știm pe unde a ieșit și cine a venit. Bravo, detective!' },
    urme: { cum: 'Urme! Atinge-le pe toate din rândul ăsta. Merge și cu degetul tras peste ele.', altul: 'Întâi rândul pe care l-ai început. Unde e capătul lui?', numar: 'Urme atinse în rândul ăsta: {n} din {tot}', intreb: 'Urmele din cerc vin sau pleacă? Uită-te la degete.', vin: 'Vin spre fereastră', pleaca: 'Pleacă în pădure', gresit: 'Degetele arată încotro a mers. Mai uită-te o dată.', bine: ['Labe mici. Cineva mic a venit.', 'Tot labe mici. A mai venit unul.', 'Labe mari! Cineva a plecat, și încă în fugă.'], mai: 'Mai sunt urme. Alege alt rând și atinge-l tot.', maiDeparte: 'Mai departe',
      socoteala: 'Era unul. Au intrat doi. A ieșit unul. Câți sunt acum în celulă?', nu1: 'Așa a numărat și paznicul. Mai socotește: 1 și cu 2, fără 1.', nu3: 'Unul a plecat. Urmele mari.', gata: 'Doi! Dar eu văd numai unul.' },
    tort: { cum: 'Tortul are înăuntru o gaură lungă. Ce a stat acolo? Trage un lucru în tort.', nu: { lingura: 'Lingura nu intră. Săraca, a ajuns până la tort și n-a gustat nimic.', periuta: 'O periuță de dinți în tort? Practic: mănânci și te speli deodată. Dar nu e ea.', morcov: 'Cu morcov ar fi tort de morcovi. Iepurii ar fi scris deja la ziar.', pieptan: 'Tortul nu are păr. Am verificat. Cu limba. De două ori.' }, nume: { lingura: 'lingura', periuta: 'periuța', morcov: 'morcovul', pieptan: 'pieptănul', pila: 'pila' }, gata: 'O pilă! Cine pune o pilă în tort? Un bucătar foarte prost. Sau unul foarte deștept.' },
    scris: { titlu: 'Rețetă de tort', randuri: [['3 ouă', 'Ouă!'], ['2 căni de făină', 'Făină!'], ['1 pilă', 'Pilă!'], ['NU mușca din pilă!', 'Nu mușca!'], ['Venim la miezul nopții.', 'Miezul nopții!'], ['Semnat: nu spunem cine', 'Nu spunem!']], cum: 'O rețetă, ascunsă sub pernă! Un lucru de pe ea nu se pune niciodată într-un tort. Atinge-l.', nu: ['Ouăle sunt la locul lor.', 'Făina e bună.', '', '', 'Asta nu se mănâncă. Dar ține minte ora.', 'Nu spun cine. Dar au scris cu două culori.'], gata: 'O pilă în tort! Și uite cum e scrisă rețeta: unul spune, celălalt repetă. Știi pe cineva care vorbește așa?' },
    afis: { titlu: 'CĂUTAT', nume: 'MIȘȘIȘȘIPPI', fapte: [['palarie', 'Pălărie: cu pană verde'], ['cozi', 'Cozi: una'], ['nas', 'Nasuri: unul'], ['sosete', 'Șosete: niciodată']], cum: 'Citește afișul. Apoi atinge pe cel din celulă tot ce nu se potrivește.',
      spun: { palarie: [['sus', 'Vezi? E pălăria mea!'], ['jos', 'Pălăria mea!']], cozi: [['sus', 'Una e de rezervă.'], ['jos', 'Ba e a mea!']], nas: [['sus', 'E un nasture.'], ['jos', 'Un nasture! Cu mustăți!']], sosete: [['sus', 'Mi-e frig la un picior.'], ['jos', 'Mie la celălalt!']] }, palarie: 'Pălăria se potrivește.', gogoasa: 'Are o gogoașă la spate. Crede că nu se vede.', gata: 'Trei greșeli. Ăsta nu e Mișșișșippi! Atunci unde e Mișșișșippi?' },
    paznic: { cum: 'Paznicul doarme. Atinge-l încet.', trezire: ['Hm?', 'Încă o clipă...', 'Ce? Cine? NU DORMEAM!'], intrebari: [['Cine e în celulă?', 'Am numărat prizonierii: unu. Exact câți trebuie.'], ['Cine a adus tortul?', 'Nepoții prizonierului. Doi, foarte mici și foarte politicoși. Unul vorbea, celălalt repeta.'], ['Ai controlat tortul?', 'Sigur! Am mâncat o felie. Era tort.'], ['Bufnițele nu dorm ziua?', 'Ba da! Dar ieri, prizonierul a cântat colinde toată ziua. Tare și fals. Așa că noaptea am închis ochii o clipă. Lungă.']], treaz: 'Paznicul dormea! Asta intră în raport. Acum întreabă-l tot ce vrei.', gata: 'Zice că nu dormea. Îl cred. Și eu spun la fel.' },
    calendar: { tort: 'TORT!', pa: 'PA!', cum: 'A tăiat fiecare zi. Pe 24 scrie TORT. Pe 25, PA! Ce prizonier organizat. Mai vezi ceva desenat?', semn: 'Ce ciudat! O ghindă care stă în picioare. Oare ce înseamnă? Ține minte semnul, detective.' },
  },

  /* raportul: {cheia} = un spațiu; [indiciul care îl deschide, variantele, care e bună, ce spune șeful dacă e încă închis] */
  raport: {
    titlu: 'Raport către ziar',
    text: ['Stimate domnule Tenneșșee,', 'Cel din celulă zice că e Credibilul Raton Mișșișșippi. Nu e. Sunt de fapt {cati} ratoni, {cum}. Îi cheamă {cine}.', 'Adevăratul Mișșișșippi {ce} pe {unde}. A tăiat gratiile cu {cu}. Cei doi i-au trimis-o într-{tort}.', 'În timpul ăsta, paznicul {paznic}. Deci la bradul meu, la ora 03:07, a fost adevăratul Mișșișșippi!'],
    semnat: 'Detectiv: David',
    goluri: {
      cati: ['urme', ['zece', 'doi', 'zero'], 1, 'Câți sunt? Uită-te la urmele de la fereastră.'],
      cum: ['gadila', ['unul lângă altul', 'supărați', 'unul peste altul'], 2, 'Cum stau? Întreabă paltonul. Sau gâdilă-l.'],
      cine: ['scris', ['Mișși și Șșippi', 'Mecha-Mișșișșippi 3000', 'Tenneșșee și Archer'], 0, 'Cine sunt? Caută ceva scris de ei.'],
      ce: ['afis', ['doarme sub pat', 'a evadat', 'a plecat la schi'], 1, 'Întâi compară-l cu afișul.'],
      unde: ['geam', ['horn', 'ușă', 'fereastră'], 2, 'Pe unde? Uită-te bine la fereastră.'],
      cu: ['tort', ['o lingură', 'o periuță', 'o pilă'], 2, 'Cu ce? Răspunsul e în tort.'],
      tort: ['tort', ['un tort', 'un ciorap', 'o pernă'], 0, 'Răspunsul e în tort. Adică... uită-te la tort.'],
      paznic: ['paznic', ['cânta', 'număra stelele', 'dormea'], 2, 'Întreabă-l pe paznic.'],
    },
    cum: 'Atinge un spațiu galben. Cuvintele apar chiar deasupra lui.', plin: 'Raportul e gata. Trimite-l!', trimite: 'Trimite raportul',
    /* dacă trimite raportul greșit, tiparnița scoate o pagină după ce a scris el. Pentru fiecare variantă greșită, un titlu. */
    titluri: { zece: 'Zece ratoni într-un singur palton!', zero: 'Paltonul era gol. Vorbea singur!', 'unul lângă altul': 'Cel mai lat palton din lume!', supărați: 'Doi ratoni supărați. Nu vor să spună de ce.',
      'Mecha-Mișșișșippi 3000': 'Robotul s-a întors, în două bucăți! Dar l-ai distrus chiar tu, detective.', 'Tenneșșee și Archer': 'Tenneșșee și Archer, la închisoare?! Și cine mai scrie ziarul?', 'doarme sub pat': 'Evadatul doarme sub pat. Nu-l treziți!', 'a plecat la schi': 'Raton evadat, văzut pe schiuri!',
      horn: 'A fugit pe horn! Închisoarea nu are horn.', ușă: 'A ieșit pe ușă și a salutat frumos!', 'o lingură': 'A tăiat fierul cu lingura. Mai taie și acum.', 'o periuță': 'Gratii foarte curate. Tot întregi.',
      'un ciorap': 'Pilă ascunsă în ciorap. Ciorapul s-a rupt.', 'o pernă': 'Pila era în pernă. Nimeni n-a dormit bine.', cânta: 'Paznicul cânta. Prizonierul a fugit de muzică.', 'număra stelele': 'Paznicul a numărat stelele. Prizonierii, nu.' },
    proba: 'PROBĂ DE TIPAR', gresit: 'Stai! Așa ar ieși ziarul?! {n}. {s} Mai uită-te la indicii.', subliniat: ['L-am subliniat cu roșu.', 'Le-am subliniat cu roșu.'], unul: 'Ceva nu se leagă', multe: ['', '', 'Două', 'Trei', 'Patru', 'Cinci', 'Șase', 'Șapte', 'Opt'], leaga: 'lucruri nu se leagă',
    inapoi: 'Repar raportul', repara: 'Atinge un rând subliniat cu roșu. Îți spun unde să te uiți.',
  },

  dezvaluire: {
    inceput: 'ȘȘȘȘȘ! S-a auzit un nasture.',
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
    { sec: 11.6, replica: 'Bună seara! Sunt Tenneșșee și sunt foarte, foarte treaz. Întrerupem somnul pentru o știre: Mișșișșippi a evadat! Pe fereastră!',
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
    text: ['Paginile stau pe sfoară, la uscat. Unele trebuie doar citite. Pe ele scrie {citit} Altele au găuri, poze amestecate sau întrebări fără răspuns. Pe ele scrie {lucru}',
      'Le luăm pe rând. Când o pagină e gata, primește ștampila {bun} și se deschide următoarea. După ultima, pornim tiparnița!'],
    nume: ['Tenneșșee', 'Archer', 'David'], legenda: 'În poză e David 2, cu lupa. David 1 ține iPad-ul.', buton: 'Te ajut!' },

  /* ---------- PAGINILE ----------
     {pag:cheia} se transformă în numărul paginii. */
  prima: { titlu: 'MIȘȘIȘȘIPPI A EVADAT!', sub: 'În celulă erau doi ratoni mici și un palton mare.', ciorna: 'Ciornă',
    stire: ['„Nu lipsește nimeni”, a declarat azi-dimineață paznicul, o bufniță. „Am numărat prizonierii: unu. Exact câți trebuie.”',
      'Detectivul David a numărat mai bine.',
      'Credibilul Raton Mișșișșippi, cel adevărat, a fugit pe fereastră, fără palton. La ora 03:07 a fost filmat lângă bradul detectivului.'],
    toata: 'Toată povestea, la pagina\u00a0{pag:evadare}',
    jaf: 'JEFUIT ÎN SOMN!', gauri: 'Azi-noapte, un hoț a intrat în redacție. A luat {ce} Hoțul e {cine} A venit {cand} A făcut asta {dece} A pus altă parolă la tiparniță și a ascuns-o {unde}',
    nu: 'Știrea asta nu e gata: are cinci găuri. Răspunsurile sunt în paginile de mai jos. Se deschid pe rând.',
    anunt: 'Cazul 2', cerinte: 'Îl rezolvă tot detectivul David. Altul n-avem.', incepe: 'Începe: pagina {n}', continua: 'Continuă: pagina {n}',
    aproape: 'Mai e o gaură!', aproape2: 'Toate paginile sunt bune de tipar. Mergi la tiparniță, la pagina {pag:tiparnita}.',
    cuprins: [['evadare', 'Evadarea, pas cu pas'], ['ce', 'CE\u00a0a\u00a0furat\u00a0hoțul? CINE\u00a0e?'], ['operatiunea', 'Ce este Operațiunea\u00a0T?'], ['anunturi', 'Mica publicitate'], ['jurnal', 'Jurnalul din Ajun'], ['cand', 'CÂND a venit hoțul?'], ['comic', 'Tenneșșee\u00a0în Țara\u00a0Șomnului'], ['concurs', 'Concurs: ce\u00a0înseamnă\u00a0T?']],
    video: ['Jurnalul video', 'Citește Tenneșșee. Dacă nu adoarme.'],
    vremea: 'Ninge. În scorbură, sforăit slab.', pretul: '1 ghindă. Mare, nu mică.' },

  evadare: { titlu: 'Evadarea, pas\u00a0cu\u00a0pas', mis: 'Pagina asta e scrisă din raportul tău. Tenneșșee a adăugat doar virgulele. Citește-o până la capăt, apoi pune-i ștampila.', gata: 'Bună de tipar! Tenneșșee a mai numărat o dată virgulele. Sunt toate.',
    pasi: [['tort', 'Ajunul, dimineața', 'Nepoții Credibilului Raton Mișșișșippi aduc un tort. „Poftim!”, spune unul. „Poftim!”, spune și celălalt.'],
      ['paznic', 'Puțin mai târziu', 'Paznicul controlează tortul. Mănâncă o felie. „E tort”, declară el.'],
      ['pila', 'Toată ziua', 'Mișșișșippi mănâncă până dă de pilă. Apoi pilește gratiile și, ca să nu se audă, cântă colinde. Bufnița, care ziua doarme, nu închide un ochi.'],
      ['urme', 'Miezul nopții', 'Bufnița, obosită de atâtea colinde, adoarme. Nepoții intră pe fereastră. Mișșișșippi iese și le lasă paltonul și pălăria.'],
      ['doarme', 'Puțin după miezul nopții', 'Paznicul se trezește, vede gratiile și dă alarma. Apoi numără prizonierii: unu! Stă de pază până dimineața, apoi se culcă.']],
    pedeapsa: '<b>Pedeapsa.</b> Mișși și Șșippi trebuie să spele tava de la tort. Șșippi a spălat-o cu limba.',
    nestiute: '<b>Ce nu știm încă.</b> De ce a fugit chiar de Crăciun? Și ce e semnul mic desenat pe calendarul lui?',
    archer: '<b>Foto: Archer, motanul redacției.</b> Nu dă interviuri. Dacă ai acasă un motan care seamănă leit cu el, nu e o coincidență. Are două slujbe. Nu-l trezi, vine din tura de noapte.', rejoaca: 'Rejoacă episodul' },

  ce: { titlu: 'CE\u00a0a\u00a0furat hoțul?', mis: 'Lupa arată cum era camera <b>aseară</b>. Plimb-o peste poză. Când vezi prin ea un lucru care azi nu mai e, atinge-l. Lipsesc șapte.',
    gluma: 'Tenneșșee a căutat singur două minute. A găsit fotoliul.',
    luna: ['„Mi-a furat și LUNA?!”, strigă Tenneșșee. Apoi se gândește. „A, nu. Luna pleacă singură, dimineața.”', 'Tot luna? N-ar fi încăput în sac. Tenneșșee a măsurat-o cu laba.', 'Luna e nevinovată. A stat toată noaptea la vedere.'], nimic: 'Ăsta e tot acolo. Caută ceva ce vede numai lupa.',
    luat: { patura: 'Pătura mea roșie!', caciula: 'Căciula mea roșie!', vata: 'Vata de urechi! De aia aud tot.', curea: 'Cureaua! De aia îmi cad pantalonii. N-am pantaloni.', sac: 'Sacul cu ghinde! Ghindele mele! Noroc că am primit altele noi sub brad, de la Moș Crăciun.', clopotel: 'Clopoțelul de la ușă. De aia n-am auzit hoțul.', ceas: 'Ceasul! Ăla era stricat. Cine fură un ceas stricat?' },
    toate: 'Le-ai găsit pe toate șapte! Dar la ce i-au folosit hoțului?', gata: 'Îmbracă hoțul',
    titlu2: 'La\u00a0ce\u00a0i-au folosit hoțului?', mis2: 'Atinge lucrurile, unul câte unul, ca să îmbraci hoțul cu ele. Ce costum iese?',
    lucruri: [['patura', 'pătura roșie', 'Pătura se face haină.'], ['caciula', 'căciula roșie', 'Căciula merge pe cap.'], ['vata', 'vata de urechi', 'Vata se face barbă!'], ['curea', 'cureaua', 'Cureaua strânge haina.'], ['sac', 'sacul de ghinde', 'Sacul merge în spate.'], ['clopotel', 'clopoțelul de la ușă', 'Clinc! Clopoțelul, în mână.'], ['ceas', 'ceasul', 'Ceasul? Nu se potrivește nicăieri. Moșul n-are ceas.']],
    gata2: 'E îmbrăcat ca Moș Crăciun! Dar oare cine e?', buton2: 'Ghicește cine e',
    titlu3: 'CINE\u00a0e în\u00a0costum?', mis3: 'Bănuiesc eu cine e, dar ne trebuie dovada! Pe <b>pagina 4 a scrisorii</b> e biletul hoțului, cu <b class="c-cod">semnătura</b> încurcată. <b>Al cui nume are tot atâtea litere?</b>',
    suspecti: [['copii', 'Mișși și Șșippi', 'Biletul e scris pentru ei, nu de ei. Și erau la închisoare, unul peste altul. I-ai prins chiar tu!'], ['tenn', 'Tenneșșee', '„Eu?! Să-mi fur singur ghindele? Și numele meu are numai nouă litere! Le-am numărat de două ori.”'], ['el', 'Mișșișșippi', ''], ['mos', 'Moș Crăciun', 'Moș Crăciun semnează cu două cuvinte, iar în bilet e unul singur. Și are hainele lui, n-are nevoie de pătura nimănui.']],
    final: '„MIȘȘIȘȘIPPI!”, strigă Tenneșșee. „Și e îmbrăcat în pătura MEA!”', dovada: 'Dovada o aveai deja: semnătura de pe bilet are unsprezece litere, exact ca MIȘȘIȘȘIPPI. Și tot acolo, ratonul a bifat singur „Haine de Moș” și „Ceasul”.',
    ceas: '<b>La ce îi trebuie un ceas stricat?</b> Nu știe nimeni. Dar pe spatele lui era lipită parola mea de la tiparniță! Acum o știe și hoțul.', 
    indicii: ['Uită-te pe raft, sub raft și deasupra ușii.', 'De pe fotoliu lipsește ceva roșu și cald. De pe jos, ceva plin cu ghinde.'] },

  operatiunea: { titlu: 'Ce este Operațiunea\u00a0T?', mis: 'O anchetă de Tenneșșee, redactor-șef. Citește ce a descoperit, apoi pune-i ștampila.', gata: 'Bună de tipar! Dar ce înseamnă T nu știm nici acum.', bilet: 'Important: nu pierd biletul ăsta!', legenda: 'Biletul de pe nasul lui Tenneșșee',
    /* {semn} = [n-a găsit semnul de pe calendarul din celulă, l-a găsit] */
    text: ['Azi-dimineață m-am trezit cu un bilet lipit pe nas. Adică nu m-am trezit, fiindcă nu dormeam. Pe el scria <b>Operațiunea T</b>. Am vrut să mă gândesc la asta ronțăind o ghindă, dar sacul meu cu ghinde nu mai era!',
      'Sub litere era desenată o ghindă care stă în picioare. {semn} Iar în bradul detectivului David era pagina 4 a scrisorii, unde Mișșișșippi se laudă: „Planul meu a mers perfect!” Toate duc la același raton.',
      'Așa că am înțeles tot. Mișșișșippi pregătește Operațiunea T de mult, încă din închisoare. Un sac cu ghinde mi-a luat deja și are pregătit un cufăr întreg. Le vrea pe toate! Iar T vine, desigur, de la Tenneșșee. Operațiunea e despre mine.',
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
      2: '<b>Contract semnat.</b> Broasca se mută în martie, exact când {iglu} devine piscină.{variante}Până atunci doarme, dar și-a trimis înainte cele trei valize. În prima sunt umbrele, în a doua ochelari de înot, iar a treia orăcăie. Pinguinul doarme cu perna pe cap.',
      3: '<b>Suntem în direct de la prima lecție!</b> E a treia zi, stimați ascultători, și iată-i, ajung la gard! Iepurele plânge de fericire! Țestoasa îi spune că până la gard a fost doar încălzirea!',
      4: 'A plecat pe mătură, cu spatele-nainte, și-a salutat doi brazi, ca un om cuminte.<br>E la Pol acum, la ger, și-i este bine, iar o vrăjitoare ronțăie ce i se cuvine.' },
    /* corectura din povestea broaștei: cuvântul tăiat, ce se spune când e atins, variantele scrise de mână [varianta, ce zice Tenneșșee], cea bună și ce zice atunci */
    iglu: { gresit: 'iglul', scurt: 'Prea scurt! Aici nu încape nici broasca, darmite valizele.', bun: 'igluul', da: 'Da! Cu doi de u: unul pentru pinguin, unul pentru broască.',
      variante: [['igloul', 'Cu o? O, nu!'], ['iglooul', 'Ăsta e igluul unui englez. Broasca noastră nu știe engleză.'], ['igluul', ''], ['igluuuuul', 'Prea lung! Ăsta e un bloc de igluuri. Are și lift.']] },
    nu: ['Ăștia doi nu s-ar înțelege.', 'Hm. Ar ieși o poveste foarte scurtă.', 'Nu se caută unul pe altul. Mai citește o dată.'],
    ramasTitlu: 'Un anunț a rămas singur!', ramas: 'Cineva caută haine de Moș, cu loc pentru coadă, și plătește în gogoși. Nu i-a răspuns nimeni. Poate de aceea le-a furat. Bănuiești cine l-a dat?' },

  jurnal: { titlu: 'Jurnalul din noaptea\u00a0de\u00a0Ajun', mis: 'Tenneșșee a stat de pază și a scris tot. Citește cu atenție, îți folosește la pagina {pag:cand}. Apoi pune ștampila.', gata: 'Bună de tipar, cu tot cu zzz. Ține minte lumânarea, ceștile și luna!', secret: 'STRICT SECRET. NU CITIȚI. (Dacă citiți, măcar nu spuneți.)',
    randuri: ['<b>24 decembrie, seara.</b> Toți pârșii dorm iarna. Germanii ne spun chiar Siebenschläfer, adică „cel care doarme șapte”. Șapte luni! Savanții zic că sunt opt sau nouă. Eu, în noaptea asta: zero.',
      'Vreau să-l văd pe Moș Crăciun cu ochii mei!',
      'Am aprins o lumânare nouă. Cât arde ea, nu dorm nici eu.',
      'Beau ceai, ca să nu adorm. Ceștile goale le pun la fereastră, la rând.',
      'Archer, motanul redacției, face poze. Trebuie să avem dovezi.',
      'A ieșit luna, în stânga ferestrei. Merge pe cer și mai încet decât mine.',
      'Ceva a foșnit lângă brad. N-am timp de foșnete. Îl pândesc pe Moș la fereastră.',
      'Alarmă la închisoare! I-am scris pe loc detectivului David primul lui caz, o pagină întreagă.',
      'A șaptea ceașcă. Nu mi-e somn. Nici măcar un pic nu mi-e sommmmmzzz',
      '<b>25 decembrie, dimineața.</b> N-am dormit, am clipit mai lung. Parcă am auzit un clopoțel. Mi-e frig. Unde e pătura? Unde sunt ghindele? Și unde e pagina cu primul caz al detectivului?'],
    legenda: 'Tenneșșee scrie în jurnal ce n-a văzut. Foto: Archer' },

  cand: { titlu: 'CÂND\u00a0a\u00a0venit hoțul?', text: 'Paznicul închisorii jură că azi-noapte l-a văzut pe Moș Crăciun ieșind din redacție de două ori. A doua oară avea în spate sacul cu ghinde! Acum toată pădurea crede că Moșul e hoț.', martor: 'Martor: paznicul',
    mis: 'Archer a dărâmat cele cinci poze de pe masă și s-au amestecat. Trage-le în ordine, de seara până dimineața. Atinge una ca s-o vezi mare.', gata: 'Verifică ordinea',
    /* dacă ordinea e greșită: prima dată spune numai unde, apoi și de ce */
    gresit0: 'Poza {n} nu poate veni după poza {m}. Compară-le bine. Ce s-a schimbat în cameră?', gresit1: 'Poza {n} nu poate veni după poza {m}. {de}', de: { lum: 'Lumânarea nu crește la loc.', cesti: 'Ceștile nu dispar singure de la fereastră.', luna: 'Luna nu merge înapoi.' },
    bine: 'Asta e toată noaptea, de seara până dimineața!',
    mis2: 'Moșul adevărat <b>aduce</b> ceva. Atinge prima poză în care se vede ce a adus.', nu2: ['Aici nu e încă niciun cadou. Uită-te sub brad.', 'Cadoul e aici, dar a apărut mai devreme.'], da2: 'Da, cadoul de sub brad! Deci Moșul a venit la miezul nopții.',
    mis3: 'Hoțul <b>ia</b> ceva. Atinge prima poză din care au dispărut lucruri.', nu3: 'Aici e tot la locul lui. Uită-te pe raft și pe fotoliu.', stampile: ['MOȘUL', 'HOȚUL'],
    final: 'MOȘUL E NEVINOVAT!', final2: 'Paznicul jura că l-a văzut pe Moș Crăciun ieșind de două ori. Acum știm de ce: au fost doi! Întâi Moșul adevărat, care a lăsat un cadou. Mai târziu, hoțul, îmbrăcat ca el.', final3: 'Aici, Moșul tocmai trece prin spatele lui Tenneșșee, care se uită pe fereastră, ca să-l vadă. Uite-i umbra pe perete! Tenneșșee cere ca poza asta să nu apară niciodată în ziar.', legenda: 'Ora 00:07. Foto: Archer, motanul redacției, care l-a văzut pe Moș Crăciun și nu a zis nimic.', inapoi: 'Înapoi la poze', concluzia: 'Vezi concluzia',
    indicii: ['Citește jurnalul, la pagina {pag:jurnal}. Ce se schimbă cu fiecare oră?', 'La început, lumânarea e întreagă și e o singură ceașcă la fereastră.', 'La sfârșit, lumânarea abia mai arde și luna e în dreapta.'] },

  /* banda desenată: povestea o spun imaginile. r = replicile din baloane (| = rând nou), hartie = ce scrie pe scrisoare, sunet = literele mari, hot = aici se vede hoțul, d = descrierea desenului */
  comic: { titlu: 'Tenneșșee\u00a0în Țara\u00a0Șomnului', sub: 'Episodul 1: Invitația', mis: 'Hoțul s-a strecurat și în visul lui Tenneșșee! Atinge fiecare cadru în care îl vezi.', numar: '{n} din {tot} cadre', hotNu: 'Aici nu e. Sau se ascunde foarte bine.', hotDa: 'Uite-l!', hotTot: 'L-ai găsit în toate cele cinci cadre. Tenneșșee, în niciunul.',
    cadre: [
      { r: ['Nu dorm.'], sunet: '', d: 'Noapte, în redacție. Tenneșșee moțăie în fotoliu, sub pătura roșie. Archer doarme lângă fotoliu. Pe raft e ceasul. Pe fereastră se vede luna, iar spre casă zboară o stea căzătoare.' },
      { r: ['Poșta Șomnului!'], sunet: '', d: 'Steaua căzătoare a ajuns: e un poștaș cu șapcă albastră, încă fumegă puțin. Salută și îi dă lui Tenneșșee un plic cu o ghindă pe el. Archer deschide ochii.' },
      { r: [], hartie: ['OPERAȚIUNEA T', 'Regele Șomn îl cheamă', 'pe Tenneșșee la palatul', 'de lângă lună, până nu', 'rășare șoarele.'], sunet: '', d: 'Scrisoarea, văzută peste umărul lui Tenneșșee. Sus are o coroană, jos o ghindă. Steaua se uită peste marginea hârtiei.' },
      { r: ['T de la Tenneșșee!|E deșpre mine!'], sunet: '', hot: 1, d: 'Cadru lat. Fotoliului i-au crescut picioare de cal și galopează pe un drum de lumină, printre nori, spre palatul alb de lângă lună. Steaua luminează drumul cu un felinar. Archer vine după ei. Din spatele unui nor, Mișșișșippi se uită prin ochean.' },
      { r: [], sunet: 'POC! POC!', hot: 1, d: 'Mișșișșippi a ajuns primul la răscruce. Bate cu ciocanul și schimbă săgețile între ele: cea cu luna și coroana arată acum spre răsărit, cea cu soarele arată spre palat.' },
      { r: ['Șăgeata|știe drumul!'], sunet: '', hot: 1, d: 'Tenneșșee o ia vesel pe drumul greșit, spre răsărit. Steaua își întoarce harta pe toate părțile. După stâlp chicotește Mișșișșippi.' },
      { r: ['Flori de la rege!'], sunet: 'ȚRRRR!', d: 'Pe drumul greșit începe dimineața. Pe margini cresc flori cu ceasuri care sună. Tenneșșee crede că sunt flori de la rege și și-a făcut un buchet. Steaua își acoperă urechile.' },
      { r: ['Fanfara regelui!'], sunet: 'CUCURIGU!', d: 'O fanfară de cocoși, pe un gard. Tenneșșee crede că e primirea de la palat. Și-a pus pătura pe umeri, ca pe o mantie de rege, și face cu laba. În spatele lui, cerul se luminează tot mai tare.' },
      { r: ['Așta nu e luna!'], sunet: '', d: 'La capătul drumului nu e luna, e soarele. Drumul de lumină se topește. Fotoliul frânează la margine, steaua trage de el, iar Tenneșșee zboară înainte.' },
      { r: [], sunet: 'TORRRR', hot: 1, d: 'Archer sare după el și îl prinde în aer. E așa de mulțumit, încât toarce. Departe, pe drumul spre palat, pleacă Mișșișșippi, cu ciocanul pe umăr.' },
      { r: ['N-am dormit.'], sunet: 'TORRRR', hot: 1, d: 'Dimineața, în redacție. Archer toarce cocoțat pe Tenneșșee, care are un bilet lipit pe nas. Raftul e gol, pătura a dispărut, iar plicul cu ghindă e pe podea. Pe fereastră se vede, departe, un „Moș” cu coadă în dungi care fuge cu sacul în spate.' },
    ] },

  /* marele concurs: singurul răspuns pe care nu-l știe nimeni */
  concurs: { titlu: 'Concurs: ce\u00a0înseamnă\u00a0T?', text: '<b>DE CE</b> a furat hoțul haine de Moș și un ceas stricat? Pentru Operațiunea T. Dar ce înseamnă T? Până acum am primit aceste răspunsuri:', raspunsuri: ['Tort! (Mișși) Tort cu frișcă! (Șșippi)', 'Tunel. (Cârtița de la parter)', 'Trompetă. (Veverița Zoe, care are deja una)', 'Tenneșșee. Evident. (Tenneșșee)'], mis: 'Scrie ce crezi tu că înseamnă T, apoi aruncă biletul în cutie, ca într-o pușculiță. Poate încerca toată familia.', camp: 'Operațiunea T înseamnă', buton: 'Aruncă în cutie',
    sub: 'Răspunsul adevărat vine cândva, în viitor. Cele mai bune ghiciri apar în numărul 2.',
    inchis: 'Biletul e în cutie', inchis2: 'Cutia se deschide', cand: 'CÂNDVA', inchis3: 'în viitor. Tenneșșee a întrebat când exact. Cutia n-a răspuns.', alta: 'Mai am o idee', gata: 'Mulțumesc! Dacă mai ai o idee, o poți arunca și pe ea.' },

  /* ---------- ULTIMA PAGINĂ: parola, titlul, tiparul, ziarul gata, legitimația ---------- */
  tiparnita: { parola: 'GOGOAȘĂ', cheie: 20,
    titlu: 'Tiparnița', ceE: 'Asta e mașina care tipărește ziarul. Pornește numai când toate paginile sunt bune de tipar.', raman: ['Mai e o pagină de terminat:', 'Mai sunt {n} pagini de terminat:'],
    titlu2: 'Toate paginile sunt bune\u00a0de\u00a0tipar!', text: 'Putem tipări ziarul! Numai că tiparnița nu mai primește parola mea. Era lipită pe spatele ceasului furat! Mișșișșippi a citit-o și a pus alta, ca să nu tipărim știrea despre el.',
    mis: 'Parola lui n-o știu! Dar ratonul uită tot, așa că sigur a scris-o pe o hârtie. Tu l-ai văzut în film ascunzând una. <b>UNDE?</b>', unde: [['În sacul cu ghinde', 'Alea sunt ghindele mele! Dar hârtia nu e acolo. Gândește-te la film.'], ['În bradul meu', ''], ['Într-un tort', 'În tort era pila. O pilă și o parolă nu încap împreună.']],
    titluR: 'Parola ratonului', sfat: 'S-a deschis! Roata stă pe <b>20</b>, ca lacătul. Acum descurcă <b class="c-par">parola lui</b>, de la numărul <b class="c-nr">3</b> de pe <b>pagina 4 a scrisorii</b>.', buton: 'Încearcă!',
    indicii: ['Parola are șapte litere. Pe pagina 4 a scrisorii e scrisă <b class="c-par">cu roșu</b>.', 'Prima literă e X. Lipită de ea, pe cercul alb, e G.'],
    /* întâi lacătul de pe sertarul tiparniței: se deschide cu cheia, un număr scris cu litere, mutate la fel ca semnătura */
    lacat: { titlu: 'Lacătul ratonului', sfat: 'Deci pe <b>pagina 4 a scrisorii</b>! <b class="c-cod">Semnătura</b>, numărul <b class="c-nr">1</b>, îți arată codul lor secret. Cu el descurci <b class="c-cod">cifrul lacătului</b>, numărul <b class="c-nr">2</b> de pe aceeași pagină.', buton: 'Deschide',
      zeci: 'Prima cifră', unitati: 'A doua cifră', sus: 'în sus', josc: 'în jos', nu: ['Tiparnița a tușit. Nu ăsta e numărul.', 'Tiparnița a strănutat. Nici ăsta nu e.', 'Tiparnița s-a uitat urât. Mai încearcă.'],
      indicii: ['Uită-te bine la <b class="c-cod">semnătura</b> de pe pagina 4 a scrisorii. Cine își pune virgulițe la litere când se semnează?', 'Scrie numele lui sub semnătură, literă sub literă. Cu câte locuri s-a mutat fiecare?', 'Cu două! K e de fapt M, iar G e I. Pe marginea roții, literele stau la rând. Numără acolo.', 'Numărul începe cu D, O, U. Care poate fi?'] },
    gogoasa: 'CLANC! S-a descuiat!', gogoasa2: '„GOGOAȘĂ?!”, strigă Tenneșșee și sare în papuci. „Cine își pune o gogoașă la parolă? Parola mea era mult mai bună. Era PAROLĂ.”', gogoasa3: 'Știrea despre hoț nu mai are nicio gaură. Mai lipsește doar titlul cel mare.', departe: 'Alege titlul',
    alege: 'Alege titlul cel mare', alege2: 'Tenneșșee a propus „TENNEȘȘEE N-A DORMIT”. Archer a închis ochii. Mai bine alegi tu.', titluri: ['MOȘ CRĂCIUN E NEVINOVAT!', 'HOȚUL AVEA COADĂ CU DUNGI!', 'DETECTIVUL DAVID ȘTIE TOT!'],
    gataTipar: 'Totul e gata!', gataTipar2: 'Zece pagini, un titlu și un motan adormit pe tiparniță. Mai trebuie doar să apeși.', tipar: 'Pornește tiparnița!', porneste: 'Tiparnița pornește...', porneste2: 'Ține-te bine! Archer, tu poți să dormi.' },

  editie: { data: ['Ziar terminat', '25 decembrie 2026', 'Prețul: gratis, de bucurie'], sub: 'Pădurea are un detectiv.', stampila: 'CAZ REZOLVAT', legenda: 'Detectivul, fotografiat de Archer. În poză e David 2. David 1 era ocupat cu ancheta.', legenda2: 'Detectivul, cu pălăria cea nouă. Archer a trebuit să facă poza încă o dată. În poză e tot David 2.',
    gauri: 'Hoțul a luat {ce} Se numește Credibilul Raton {cine} A venit {cand} A făcut asta {dece} A pus altă parolă la tiparniță și a ascuns-o {unde}',
    plans: 'Cazul a fost rezolvat de detectivul David. Martorii spun că Tenneșșee a plâns. „E de la ceapă”, a declarat el. În redacție nu există ceapă.',
    cititor: '<b>De la cititori.</b> Un cititor cu coada în dungi ne roagă să scriem că evadarea a fost elegantă. Nu scriem.',
    pozaZilei: '<b>Poza zilei. Ora 00:08.</b> Moș Crăciun trece prin fața lunii. Tenneșșee se uita în partea cealaltă. Foto: Archer.',
    voce: '<b>Ziarul e gata!</b> Redacția recomandă să fie citit cu voce tare, în picioare, în fața familiei. Aplauzele sunt obligatorii.', departe: 'Primește legitimația', medalia: 'Vezi legitimația', evadarea: 'Mișșișșippi a evadat! Pagina {pag:evadare}' },

  medalia: { titlu: 'Detectiv\u00a0oficial al\u00a0redacției',
    /* premiul: în tot ziarul David 2 poartă pălăria de absolvent; aici o primește pe cea de detectiv și o păstrează */
    premiu: { cutia: 'Ești angajat! Nu mai ești detectiv junior, ești detectiv oficial. Primești și un premiu. Atinge cutia!', palaria: 'O pălărie de detectiv! Trage-o pe capul lui David 2.', aproape: 'Încă puțin. Pălăria merge pe capul lui David 2, în poză.', gata: 'Îți stă perfect! Nu clipi, Archer face poza pentru legitimație. Acum orice hoț vede de departe că vine detectivul. Hmm. Oare asta e bine?' },
    text: 'Tenneșșee s-a urcat pe șase cărți, ca să-ți pună la gât legitimația. Ghinda de pe ea nu se mănâncă. A verificat.', t: '„Dacă Operațiunea T a venit la tine în brad, atunci începi și tu cu T! Te cheamă Tavid. Sau Tavit? Tîîîîîîîîîîîîî!”',
    legitimatie: ['GAZETA MIȘȘIȘȘIPPI', 'LEGITIMAȚIE Nr. 001', ['Tavid', 'Tavit', 'David'], 'detectiv oficial al redacției', 'o ghindă pe caz (mare)', 'până se află ce e Operațiunea\u00a0T'], stinge: 'Stinge lumina în redacție', inapoi: 'Înapoi la ziarul tipărit' },

  /* fiecare gaură din știre: [întrebarea, răspunsul, pagina la care se află] */
  gauri: { ce: ['CE?', 'haine de Moș și un ceas stricat', 'ce'], cine: ['CINE?', 'MIȘȘIȘȘIPPI', 'ce'], cand: ['CÂND?', 'după Moș Crăciun', 'cand'], dece: ['DE CE?', 'pentru Operațiunea T', 'concurs'], unde: ['UNDE?', 'în bradul detectivului', 'tiparnita'] },

  /* apare numai după cinci secunde cu degetul pe „Prețul” */
  parinti: { titlu: 'Pentru părinți', raspunsuri: 'Ce s-a scris până acum la „Operațiunea T înseamnă”:', niciunul: 'Încă nimic.', text: '„Termină paginile” umple tot ce a rămas nerezolvat, dacă David se blochează. „De la capăt” șterge tot de pe acest iPad, și răspunsurile de mai sus.', termina: 'Termină paginile', da: 'De la capăt', nu: 'Înapoi la ziar' },

  /* ---------- FINALUL ---------- */
  final: { titlu: 'Noapte bună, redacție!', text: 'Tenneșșee și-a deschis și al doilea cadou de la Moș Crăciun. E o pernă. „La anul stau treaz sigur”, a declarat el. „O încerc doar un minut.”', snur: 'Trage de șnurul roșu și stinge lumina.',
    aude: 'Ssst! Se aude ceva...', archer: 'Nu, nu Archer zgârie. Archer este un motan foarte cuminte.', lanterna: 'Degetul tău e lanterna. Plimb-o prin cameră. Cine zgârie?', sst: 'ȘȘȘȘȘ!', gata: 'SFÂRȘIT', numar2: 'Ne vedem în numărul următor!', numar2b: 'Dacă nu adoarme Tenneșșee.', inapoi: 'Aprinde lumina la loc' },

  /* ---------- MENIUL: de aici se recitește, se revede și se joacă din nou orice. După final, el e ultimul ecran. ---------- */
  meniu: { buton: 'Meniu', cuprins: 'Înapoi la cuprins', titlu: 'Unde mergem?', sub: 'Poți să te întorci oriunde ai mai fost.', titluFinal: 'Numărul 1 s-a terminat!', subFinal: 'Ne vedem în numărul următor. Până atunci, redacția rămâne deschisă: intră oriunde vrei.', inapoi: 'Înapoi unde eram',
    ziar: ['Ziarul', 'Citește-l din nou, din scoarță în scoarță.'], film: ['Filmul din brad', 'Ce a filmat camera 2, la ora 03:07.'], stiri: ['Știrile', 'Citește Tenneșșee. Până adoarme.'], poarta: ['Poarta închisorii', 'Trezește bufnița încă o dată.'], celula: ['Celula', 'Anchetează din nou, de la primul indiciu.'], final: ['Lumina din redacție', 'Stinge-o din nou. Cine e la fereastră?'],
    filmNu: 'Scanează o dată codul QR de pe pagina 2 a scrisorii. De atunci, filmul pornește și de aici.', filmDemo: 'În machetă, filmul nu pornește. Pe tabletă, da.',
    bilet: ['Psst! Vrei să te întorci altă dată? Scrie cheat code-ul <b>RACON</b> la bufniță și te lasă direct aici.', 'Credibilul Raton Mișșișșippi'],
    capat: 'Ia-o de la început', sigur: 'O luăm de la început?', sigur2: 'Tot jocul pornește iar de la poarta închisorii. Ștampilele și indiciile se șterg. Răspunsurile tale despre T rămân în cutie.', da: 'Da, de la început', nu: 'Nu, rămân aici' },
};
