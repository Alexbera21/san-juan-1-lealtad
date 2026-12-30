// Genera los PDF del programa (uno por idioma) a partir de la propia página.
// Uso: 1) sirve la web en http://127.0.0.1:5500  2) node herramientas/generar-pdf.js
// Necesita Playwright y Google Chrome. Variables opcionales: PLAYWRIGHT (ruta del módulo), CHROME (ruta de chrome.exe), WEB (dirección de la web).
const fs = require('fs');
const path = require('path');
let playwright;
try { playwright = require(process.env.PLAYWRIGHT || 'playwright'); } catch (e) {
  console.error('No encuentro Playwright. Instálalo con "npm i playwright" o indica su ruta en la variable PLAYWRIGHT.');
  process.exit(1);
}
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const WEB = process.env.WEB || 'http://127.0.0.1:5500/';
const ANIO = '2027';
const SALIDA = path.join(__dirname, '..', 'pdf');
const IDIOMAS = ['es', 'en', 'it', 'zh', 'qu'];
const ESCUDO = 'img/escudo-chico.png';

// Lee de la página (ya traducida) todo lo que va en el PDF
const leer = () => {
  const t = (sel, raiz = document) => (raiz.querySelector(sel)?.textContent || '').replace(/\s+/g, ' ').trim();
  const meta = document.querySelector('.prog-meta');
  const lugar = [...meta.childNodes].find((n) => n.nodeType === 3 && n.nodeValue.trim())?.nodeValue.trim() || '';
  const datos = [...document.querySelectorAll('.ens-datos li')];
  const wa = document.querySelector('.ens-datos a');
  return {
    lang: document.documentElement.lang,
    marca: t('.hero-eb'),
    programa: t('#programa .eb'),
    fechas: t('.prog-meta span'),
    lugar,
    cinta: [...document.querySelectorAll('.mq span:not([style])')].slice(0, 4).map((s) => s.textContent.trim()),
    dias: [...document.querySelectorAll('.panel')].map((p) => ({
      num: t('.panel-num', p), fecha: t('.panel-fecha', p), titulo: t('.panel-titulo', p),
      mayorTit: t('.panel-mayor-tit', p), mayorQue: t('.panel-mayor-que', p), mayorNom: t('.panel-mayor-nom', p),
      acts: [...p.querySelectorAll('.linea li')].map((li) => {
        const a = li.querySelector('.act-lugar');
        return { hora: t('time', li), texto: t('.act p:not(.act-orquesta)', li), orquesta: t('.act-orquesta', li), ico: li.querySelector('.linea-ico svg')?.outerHTML || '', lugar: a ? t('span', a) : '', mapa: a ? a.href : '' };
      }),
    })),
    localTit: t('.mapa-sello-tit'),
    dir: t('p:last-child', datos[0]), refTit: t('.ens-tit', datos[1]), ref: t('p:last-child', datos[1]),
    waTexto: wa.textContent.trim(), waHref: wa.href,
    siguenos: t('.redes-cta-btn'),
    gracias: t('footer > div:last-child p:last-child'),
    copy: t('footer > div:last-child p:first-child'),
  };
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>';

// Una foto de fondo por día (mismo orden que las pestañas del programa) y dónde se enfoca
const FOTOS = [
  ['img/vispera.jpg', '50% 40%'],
  ['img/negrito-campanilla.jpg', '50% 30%'],
  ['img/corochanos-yuncan.jpg', '50% 45%'],
  ['img/plaza-armas.jpg', '50% 72%', 'alto: 122mm'], // foto horizontal: se muestra el grupo, no solo el árbol
];
const ICONOS_PIE = {
  lugar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21l1.6-4.6A9 9 0 1 1 7.6 19.4L3 21z"/><path d="M9 8.6c.2 3.2 3.2 6.2 6.4 6.4l1.1-1.5-2-1-1 .8a5 5 0 0 1-2.8-2.8l.8-1-1-2L9 8.6z" fill="currentColor" stroke-width="1"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 22v-8h2.8l.5-3.4H14V8.5c0-1 .3-1.6 1.7-1.6h1.7v-3a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.5H8V14h2.7v8H14z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.2 2.5c.4 2.4 1.9 4 4.3 4.2v3.3a7.6 7.6 0 0 1-4.3-1.4v6.6a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.4a2.7 2.7 0 1 0 1.8 2.5V2.5h3.2z"/></svg>',
  corona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
};

const plantilla = (d) => {
  const total = d.dias.length;
  const hoja = (x, i) => {
    const [foto, foco, extra = ''] = FOTOS[i % FOTOS.length];
    const largo = x.acts.length > 9;
    return `
<div class="hoja${largo ? ' larga' : ''}">
  <div class="foto" style="background-image:url('${foto}');background-position:${foco};${extra ? 'bottom:auto;height:' + extra.replace('alto: ', '') : ''}"></div>${extra ? `<div class="foto-fin" style="top:calc(${extra.replace('alto: ', '')} - 40mm)"></div>` : ''}
  <div class="velo"></div>
  <div class="marco"></div><span class="esq e1"></span><span class="esq e2"></span><span class="esq e3"></span><span class="esq e4"></span>
  <header class="cab">
    <img src="${ESCUDO}" alt="">
    <div><p class="marca">${esc(d.marca)}</p><h1>San Juan 1 Lealtad</h1></div>
    <div class="cab-der"><p class="prog">${esc(d.programa)} ${ANIO}</p><p class="cuando">${esc(d.fechas)}</p></div>
  </header>
  <section class="heroe">
    <span class="num">${esc(x.num)}</span>
    <div>
      <p class="fecha">${esc(x.fecha)}</p>
      <h2>${esc(x.titulo)}</h2>
      ${x.mayorNom ? `<p class="mayor">${ICONOS_PIE.corona}<span><b>${esc(x.mayorTit)}</b>${x.mayorQue ? esc(x.mayorQue) + ' · ' : ''}<strong>${esc(x.mayorNom)}</strong></span></p>` : ''}
    </div>
  </section>
  <section class="tarjeta">
    <ol>${x.acts.map((a) => `<li><time>${esc(a.hora)}</time><span class="ico">${a.ico}</span><div><p>${esc(a.texto)}</p>${a.orquesta ? `<span class="orquesta">♪ ${esc(a.orquesta)}</span>` : ''}${a.lugar ? `<a class="lugar" href="${esc(a.mapa).replace(/"/g, '&quot;')}">${PIN}${esc(a.lugar)}</a>` : ''}</div></li>`).join('')}</ol>
  </section>
  <footer class="pie">
    <div class="cinta">${d.cinta.map(esc).join('<i>✦</i>')}</div>
    <div class="fila">
      <span class="dato">${ICONOS_PIE.lugar}<span><b>${esc(d.localTit)}</b>${esc(d.dir)}</span></span>
      <a class="boton" href="${d.waHref.replace(/&/g, '&amp;')}">${ICONOS_PIE.wa}${esc(d.waTexto)}</a>
      <span class="redes"><a href="https://www.facebook.com/share/1J6su4DQoR/">${ICONOS_PIE.fb}</a><a href="https://www.instagram.com/c.n.sanjuan1lealtad/">${ICONOS_PIE.ig}</a><a href="https://www.tiktok.com/@cnsanjuan1lealtad89">${ICONOS_PIE.tt}</a><span>@c.n.sanjuan1lealtad</span></span>
    </div>
    <div class="final"><span>${esc(d.copy)}</span><i>✦</i><a href="https://alexbera21.github.io/san-juan-1-lealtad/">alexbera21.github.io/san-juan-1-lealtad</a><i>✦</i><span>${i + 1} / ${total}</span></div>
  </footer>
</div>`;
  };
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><base href="${WEB}">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope,'Microsoft YaHei','PingFang SC',sans-serif;color:#FAF4E6;background:#06231A}
.hoja{position:relative;width:210mm;height:297mm;overflow:hidden;display:flex;flex-direction:column;padding:14mm 16mm 11mm;break-after:page;background:#06231A}
.hoja:last-child{break-after:auto}
/* Foto de fondo: se ve arriba y se funde en el verde/morado de la cofradía */
.foto{position:absolute;inset:0 0 28% 0;background-size:cover}
.foto-fin{position:absolute;left:0;right:0;height:40mm;background:linear-gradient(180deg,rgba(6,35,26,0),#06231A)}
.velo{position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(6,35,26,.78) 0%,rgba(6,35,26,.25) 16%,rgba(6,35,26,.2) 30%,rgba(6,35,26,.82) 52%,#06231A 70%),
  radial-gradient(ellipse 90% 45% at 50% 100%,rgba(74,29,115,.55),transparent 75%),
  linear-gradient(90deg,rgba(42,15,69,.45),transparent 40%,transparent 60%,rgba(42,15,69,.45))}
.marco{position:absolute;inset:7mm;border:.35mm solid rgba(241,215,138,.6);border-radius:4mm;pointer-events:none}
.marco::after{content:'';position:absolute;inset:1.4mm;border:.15mm solid rgba(241,215,138,.28);border-radius:3mm}
.esq{position:absolute;width:12mm;height:12mm;border:.7mm solid #F1D78A}
.e1{top:5mm;left:5mm;border-right:0;border-bottom:0;border-top-left-radius:3.5mm}
.e2{top:5mm;right:5mm;border-left:0;border-bottom:0;border-top-right-radius:3.5mm}
.e3{bottom:5mm;left:5mm;border-right:0;border-top:0;border-bottom-left-radius:3.5mm}
.e4{bottom:5mm;right:5mm;border-left:0;border-top:0;border-bottom-right-radius:3.5mm}
/* Cabecera */
.cab{position:relative;display:flex;align-items:center;gap:3.5mm}
.cab img{width:13mm;height:auto}
.marca{margin:0;font-size:5.8pt;font-weight:700;letter-spacing:.26em;text-transform:uppercase;color:#F1D78A;text-shadow:0 1px 4px rgba(0,0,0,.8)}
h1{margin:.6mm 0 0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-weight:600;font-size:19pt;line-height:1;text-shadow:0 2px 8px rgba(0,0,0,.7)}
.cab-der{margin-left:auto;text-align:right}
.prog{margin:0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-style:italic;font-weight:600;font-size:13pt;color:#F1D78A;text-shadow:0 1px 6px rgba(0,0,0,.8);font-feature-settings:"lnum"}
.cuando{margin:.6mm 0 0;font-size:7pt;font-weight:600;color:#FAF4E6;text-shadow:0 1px 4px rgba(0,0,0,.8)}
:lang(zh) .prog,:lang(zh) h2{font-style:normal}
/* Día en grande sobre la foto */
.heroe{position:relative;flex:1;display:flex;align-items:flex-end;gap:5mm;padding-bottom:5mm;min-height:40mm}
.heroe::before{content:'';position:absolute;left:-16mm;right:-16mm;bottom:-70mm;height:130mm;background:linear-gradient(180deg,transparent,rgba(6,35,26,.5) 30%,rgba(6,35,26,.88) 52%,#06231A 72%);pointer-events:none}
.heroe>*{position:relative}
.num{font-family:'Cormorant Garamond',serif;font-weight:700;font-size:92pt;line-height:.75;color:transparent;-webkit-text-stroke:.5mm #F1D78A;text-shadow:0 0 12mm rgba(241,215,138,.25);font-feature-settings:"lnum"}
.fecha{margin:0 0 1.2mm;font-size:7.4pt;font-weight:700;letter-spacing:.26em;text-transform:uppercase;color:#F1D78A}
h2{margin:0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-weight:600;font-size:31pt;line-height:1;text-shadow:0 2px 10px rgba(0,0,0,.6)}
.mayor{display:flex;align-items:flex-start;gap:2mm;margin:3mm 0 0;padding:2mm 3.4mm;border-radius:2.5mm;border:.25mm solid rgba(241,215,138,.4);background:rgba(42,15,69,.72);font-size:7.6pt;line-height:1.4;color:#E9DDF3;max-width:118mm}
.mayor svg{width:3.6mm;height:3.6mm;color:#F1D78A;flex:none;margin-top:.4mm}
.mayor b{display:block;font-size:5.8pt;letter-spacing:.24em;text-transform:uppercase;color:#F1D78A}
.mayor strong{color:#FAF4E6}
/* Tarjeta con las actividades */
.tarjeta{position:relative;padding:5mm 6mm 4.6mm;border-radius:4mm;border:.3mm solid rgba(241,215,138,.38);background:linear-gradient(160deg,rgba(11,46,35,.9),rgba(6,35,26,.9));box-shadow:0 3mm 10mm rgba(0,0,0,.45)}
ol{list-style:none;margin:0;padding:0;position:relative}
li{position:relative;display:grid;grid-template-columns:15mm 7mm 1fr;align-items:start;gap:0 3mm;padding:1.5mm 0}
li:not(:last-child)::before{content:'';position:absolute;left:calc(15mm + 3mm + 3.5mm - .1mm);top:8.5mm;bottom:-1.6mm;width:.25mm;background:linear-gradient(rgba(241,215,138,.6),rgba(214,178,94,.2))}
time{font-family:'Cormorant Garamond',serif;font-weight:700;font-size:15pt;line-height:7mm;color:#F1D78A;text-align:right;font-feature-settings:"lnum","tnum"}
.ico{position:relative;z-index:1;width:7mm;height:7mm;border-radius:50%;border:.3mm solid #D6B25E;background:#0B2E23;display:grid;place-items:center;color:#F1D78A}
li:first-child .ico{background:linear-gradient(135deg,#D6B25E,#F1D78A);color:#06231A}
.ico svg{width:3.7mm;height:3.7mm}
li p{margin:0;padding-top:1.1mm;font-size:10pt;line-height:1.35;color:#F3EEE2}
.lugar{display:inline-flex;align-items:center;gap:1.2mm;margin-top:.9mm;padding:.5mm 2.2mm .5mm 1.6mm;border-radius:99mm;border:.2mm solid rgba(214,178,94,.35);background:rgba(4,26,19,.6);font-size:7.4pt;color:#E2D3A4;text-decoration:none}
.orquesta{display:inline-block;margin-top:.9mm;padding:.5mm 2.4mm;border-radius:99mm;border:.2mm solid rgba(241,215,138,.55);background:linear-gradient(90deg,rgba(74,29,115,.75),rgba(42,15,69,.75));font-size:7.6pt;font-weight:700;letter-spacing:.02em;color:#F1D78A}
.lugar svg{width:2.8mm;height:2.8mm;color:#2FBF71;flex:none}
/* Días con muchas actividades: un poco más compacto */
.larga .heroe{min-height:30mm;padding-bottom:4mm}
.larga .num{font-size:74pt}
.larga h2{font-size:26pt}
.larga li{padding:1mm 0}
.larga li p{font-size:9.2pt;padding-top:.9mm}
.larga time{font-size:13.5pt;line-height:6.4mm}
.larga .ico{width:6.4mm;height:6.4mm}
.larga li:not(:last-child)::before{top:7.6mm;left:calc(15mm + 3mm + 3.2mm - .1mm)}
.larga .lugar{font-size:7pt;margin-top:.6mm}
.larga .tarjeta{padding:4mm 6mm 3.8mm}
/* Pie */
.pie{position:relative;margin-top:4mm}
.cinta{display:flex;justify-content:center;align-items:center;gap:4mm;padding:1.6mm 4mm;border-radius:99mm;border:.25mm solid rgba(214,178,94,.35);background:linear-gradient(90deg,rgba(42,15,69,.25),rgba(42,15,69,.9),rgba(42,15,69,.25));font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-style:italic;font-size:11.5pt;color:#F1D78A}
:lang(zh) .cinta{font-style:normal}
.cinta i{font-style:normal;color:#2FBF71;font-size:6.5pt}
.fila{display:flex;align-items:center;justify-content:space-between;gap:4mm;margin-top:2.8mm;font-size:7pt;color:#CFE0D6}
.dato{display:flex;align-items:center;gap:1.8mm;line-height:1.35}
.dato b{display:block;font-size:5.8pt;letter-spacing:.2em;text-transform:uppercase;color:#D6B25E}
.dato svg,.redes svg{width:3.4mm;height:3.4mm;color:#F1D78A;flex:none}
.boton{display:inline-flex;align-items:center;gap:1.5mm;padding:1.3mm 3.4mm;border-radius:99mm;background:linear-gradient(120deg,#1F9D57,#2FBF71);color:#fff;font-weight:700;font-size:7.2pt;text-decoration:none;white-space:nowrap}
.boton svg{width:3.2mm;height:3.2mm}
.redes{display:inline-flex;align-items:center;gap:2mm}
.redes a{display:grid;place-items:center;width:6mm;height:6mm;border-radius:50%;border:.25mm solid rgba(214,178,94,.45)}
.redes span{color:#8FA89B}
.final{display:flex;justify-content:center;align-items:center;gap:2.6mm;margin-top:2.4mm;font-size:6.2pt;color:#8FA89B}
.final i{font-style:normal;color:#2FBF71;font-size:5pt}
.final a{color:#8FA89B;text-decoration:none}
</style></head><body>${d.dias.map(hoja).join('')}</body></html>`;
};

(async () => {
  fs.mkdirSync(SALIDA, { recursive: true });
  const navegador = await playwright.chromium.launch({ executablePath: CHROME });
  for (const l of IDIOMAS) {
    const ctx = await navegador.newContext({ viewport: { width: 1200, height: 900 } });
    await ctx.addInitScript((idioma) => localStorage.setItem('idioma', idioma), l);
    const web = await ctx.newPage();
    await web.goto(WEB, { waitUntil: 'networkidle' });
    // Esperar a que la página termine de traducirse antes de leerla (a veces tarda)
    await web.waitForFunction((idioma) => document.documentElement.lang.slice(0, 2) === idioma, l);
    const datos = await web.evaluate(leer);
    const hoja = await ctx.newPage();
    await hoja.setContent(plantilla(datos), { waitUntil: 'networkidle' });
    await hoja.evaluate(() => document.fonts.ready);
    const sobras = await hoja.$$eval('.hoja', (hs) => hs.map((h) => h.scrollHeight - h.clientHeight));
    sobras.forEach((sobra, i) => { if (sobra > 0) console.warn(`  ¡Ojo! [${l}] la hoja ${i + 1} se pasa por ${sobra}px`); });
    const archivo = path.join(SALIDA, `programa-${ANIO}-${l}.pdf`);
    await hoja.pdf({ path: archivo, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('PDF listo:', path.relative(process.cwd(), archivo), Math.round(fs.statSync(archivo).size / 1024) + ' KB');
    await ctx.close();
  }
  await navegador.close();
})().catch((e) => { console.error(e); process.exit(1); });
