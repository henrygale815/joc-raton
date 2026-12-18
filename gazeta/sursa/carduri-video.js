// Cartoanele de la începutul și sfârșitul Jurnalului de știri (1280×720).
// node gazeta/sursa/carduri-video.js 2 "NE VEDEM PE<br>7 MARTIE!"
// → gazeta/sursa/build/intro.png și outro.png. Montajul cu ffmpeg e descris în README.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const G = 'file://' + path.resolve(__dirname, '..') + '/';
const NR = process.argv[2] || '1', OUTRO = process.argv[3] || 'NE VEDEM PE<br>7 FEBRUARIE!';
const OUT = path.join(__dirname, 'build'); fs.mkdirSync(OUT, { recursive: true });
const card = (title, sub, small) => `<html><head><style>
@font-face{font-family:Bevan;src:url(${G}fonts/bevan-latin-400-normal.woff2);unicode-range:U+0000-00FF}
@font-face{font-family:Bevan;src:url(${G}fonts/bevan-latin-ext-400-normal.woff2);unicode-range:U+0100-024F}
@font-face{font-family:SE;src:url(${G}fonts/special-elite-latin-400-normal.woff2);unicode-range:U+0000-00FF}
@font-face{font-family:SE;src:url(${G}fonts/special-elite-latin-ext-400-normal.woff2);unicode-range:U+0100-024F}
body{margin:0;width:1280px;height:720px;overflow:hidden;position:relative;background:#14202c}
.bg{position:absolute;inset:-30px;background:url(${G}nr${NR}/studio.jpg) center/cover;filter:blur(10px) brightness(.45)}
.box{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-2deg);background:#f6eedb;border:6px solid #2b2118;border-radius:18px;padding:34px 60px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.k{white-space:nowrap;font:30px SE;letter-spacing:.14em;color:#c8372d;text-transform:uppercase}
.t{font:92px/1.05 Bevan;color:#2b2118;margin:8px 0;white-space:nowrap}
.s{white-space:nowrap;font:30px SE;color:#76644e;text-transform:uppercase;letter-spacing:.08em}
.dot{display:inline-block;width:20px;height:20px;border-radius:50%;background:#e0362a;margin-right:10px;vertical-align:2px}
</style></head><body><div class="bg"></div><div class="box"><div class="k"><span class="dot"></span>${small}</div><div class="t">${title}</div><div class="s">${sub}</div></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const tmp = path.join(OUT, 'card.html');
  for (const [name, html] of [['intro', card('JURNALUL<br>DE ȘTIRI', `Gazeta Mișșișșippi · Nr. ${NR}`, 'Canalul Ghinda · în direct')], ['outro', card(OUTRO, 'Gazeta Mișșișșippi', 'Sfârșitul emisiunii')]]) {
    fs.writeFileSync(tmp, html); await p.goto('file://' + tmp); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, name + '.png') });
  }
  fs.unlinkSync(tmp); await b.close();
})();
