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
        return { hora: t('time', li), texto: t('.act p', li), ico: li.querySelector('.linea-ico svg')?.outerHTML || '', lugar: a ? t('span', a) : '', mapa: a ? a.href : '' };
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

const plantilla = (d) => {
  const dia = (x) => `
    <section class="dia">
      <header><span class="num">${esc(x.num)}</span><div><p class="fecha">${esc(x.fecha)}</p><h3>${esc(x.titulo)}</h3></div></header>
      ${x.mayorNom ? `<p class="mayor"><b>${esc(x.mayorTit)}</b>${x.mayorQue ? esc(x.mayorQue) + ': ' : ''}<span>${esc(x.mayorNom)}</span></p>` : ''}
      <ol>${x.acts.map((a) => `<li><time>${esc(a.hora)}</time><span class="ico">${a.ico}</span><div><p>${esc(a.texto)}</p>${a.lugar ? `<a class="lugar" href="${esc(a.mapa).replace(/"/g, '&quot;')}">${PIN}${esc(a.lugar)}</a>` : ''}</div></li>`).join('')}</ol>
    </section>`;
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><base href="${WEB}">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope,'Microsoft YaHei','PingFang SC',sans-serif;color:#FAF4E6}
.hoja{position:relative;width:210mm;height:297mm;overflow:hidden;break-after:page;display:flex;flex-direction:column;padding:13mm 15mm 12mm;
  background:radial-gradient(ellipse 95% 38% at 50% 0%,rgba(74,29,115,.6),transparent 72%),radial-gradient(ellipse 80% 30% at 50% 100%,rgba(42,15,69,.55),transparent 75%),linear-gradient(180deg,#06231A,#082B20 50%,#06231A)}
.marco{position:absolute;inset:7mm;border:.35mm solid rgba(214,178,94,.5);border-radius:4mm;pointer-events:none}
.marco::after{content:'';position:absolute;inset:1.4mm;border:.15mm solid rgba(214,178,94,.22);border-radius:3mm}
.esq{position:absolute;width:11mm;height:11mm;border:.6mm solid #F1D78A}
.e1{top:5mm;left:5mm;border-right:0;border-bottom:0;border-top-left-radius:3.5mm}
.e2{top:5mm;right:5mm;border-left:0;border-bottom:0;border-top-right-radius:3.5mm}
.e3{bottom:5mm;left:5mm;border-right:0;border-top:0;border-bottom-left-radius:3.5mm}
.e4{bottom:5mm;right:5mm;border-left:0;border-top:0;border-bottom-right-radius:3.5mm}
.anio{position:absolute;right:-6mm;top:52mm;font-family:'Cormorant Garamond',serif;font-weight:700;font-size:62mm;line-height:1;color:transparent;-webkit-text-stroke:.25mm rgba(214,178,94,.13);letter-spacing:-1mm;font-feature-settings:"lnum"}
.cab{position:relative;text-align:center}
.cab img{width:19mm;height:auto;display:block;margin:0 auto 2.2mm;filter:drop-shadow(0 2mm 4mm rgba(0,0,0,.5))}
.marca{margin:0;font-size:6.6pt;font-weight:700;letter-spacing:.32em;text-transform:uppercase;color:#D6B25E}
h1{margin:1.5mm 0 0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-weight:600;font-size:26pt;line-height:1}
.orn{display:flex;align-items:center;justify-content:center;gap:3mm;margin:2.2mm auto 1.8mm;color:#2FBF71;font-size:7pt}
.orn::before,.orn::after{content:'';width:22mm;height:.25mm;background:linear-gradient(90deg,transparent,#D6B25E)}
.orn::after{transform:scaleX(-1)}
h2{margin:0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-style:italic;font-weight:600;font-size:17pt;color:#F1D78A;font-feature-settings:"lnum"}
:lang(zh) h2,:lang(zh) h3{font-style:normal}
.cuando{margin:1.8mm 0 0;font-size:8.4pt;color:#CFE0D6;letter-spacing:.04em}
.cuando b{color:#F1D78A;font-weight:700}
.cuerpo{position:relative;flex:1;display:flex;gap:6mm;margin-top:4.5mm}
.col{flex:1;display:flex;flex-direction:column;gap:3.6mm}
.dia{border:.25mm solid rgba(214,178,94,.32);border-radius:3.5mm;padding:3mm 4mm 2.6mm;background:linear-gradient(160deg,rgba(250,244,230,.05),rgba(250,244,230,.015));break-inside:avoid}
.dia header{display:flex;align-items:center;gap:3.2mm;padding-bottom:2.2mm;margin-bottom:1.8mm;border-bottom:.2mm solid rgba(214,178,94,.22)}
.num{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:24pt;line-height:.9;color:transparent;-webkit-text-stroke:.3mm #D6B25E;font-feature-settings:"lnum"}
.fecha{margin:0 0 .6mm;font-size:6.3pt;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#D6B25E}
h3{margin:0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-weight:600;font-size:14pt;line-height:1.05}
ol{list-style:none;margin:0;padding:0;position:relative}
li{position:relative;display:grid;grid-template-columns:12mm 6mm 1fr;align-items:start;gap:0 2.4mm;padding:.9mm 0}
li:not(:last-child)::before{content:'';position:absolute;left:calc(12mm + 2.4mm + 3mm - .1mm);top:7mm;bottom:-1.2mm;width:.2mm;background:rgba(214,178,94,.35)}
time{font-family:'Cormorant Garamond',serif;font-weight:700;font-size:12pt;line-height:6mm;color:#F1D78A;text-align:right;font-feature-settings:"lnum","tnum"}
.ico{position:relative;z-index:1;width:6mm;height:6mm;border-radius:50%;border:.25mm solid #D6B25E;background:#0B2E23;display:grid;place-items:center;color:#F1D78A}
.ico svg{width:3.2mm;height:3.2mm}
li p{margin:0;padding-top:.8mm;font-size:8.4pt;line-height:1.32;color:#E3EEE8}
.lugar{display:inline-flex;align-items:center;gap:1mm;margin-top:.4mm;font-size:6.9pt;color:#D9C99A;text-decoration:none}
.lugar svg{width:2.6mm;height:2.6mm;color:#2FBF71;flex:none}
.mayor{margin:0 0 1.8mm;padding:1.5mm 2.4mm;border-radius:2mm;background:rgba(74,29,115,.35);font-size:7pt;line-height:1.4;color:#CFE0D6}
.mayor b{display:block;font-size:5.8pt;letter-spacing:.22em;text-transform:uppercase;color:#D6B25E}
.mayor span{color:#FAF4E6;font-weight:700}
.mini{position:relative;display:flex;align-items:center;justify-content:center;gap:3mm;padding-bottom:3mm;border-bottom:.25mm solid rgba(214,178,94,.25)}
.mini img{width:9mm;height:auto}
.mini p{margin:0;font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-size:15pt;font-weight:600}
.mini span{font-size:7pt;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#D6B25E}
.cinta{position:relative;display:flex;justify-content:center;align-items:center;gap:4mm;margin-top:3.8mm;padding:2mm 4mm;border-radius:99mm;border:.25mm solid rgba(214,178,94,.35);background:linear-gradient(90deg,rgba(42,15,69,.2),rgba(42,15,69,.85),rgba(42,15,69,.2));font-family:'Cormorant Garamond','Microsoft YaHei',serif;font-style:italic;font-size:12.5pt;color:#F1D78A}
:lang(zh) .cinta{font-style:normal}
.cinta i{font-style:normal;color:#2FBF71;font-size:7pt}
.pie{position:relative;display:grid;grid-template-columns:1fr 1fr 1fr;margin-top:3.4mm;padding:3.2mm 2mm 3.2mm;border-radius:3.5mm;border:.25mm solid rgba(214,178,94,.3);background:linear-gradient(160deg,rgba(250,244,230,.05),rgba(250,244,230,.015));text-align:center;font-size:7.6pt;line-height:1.5;color:#CFE0D6}
.pie>div{position:relative;display:flex;flex-direction:column;align-items:center;padding:0 3.5mm}
.pie>div+div::before{content:'';position:absolute;left:0;top:1mm;bottom:1mm;width:.2mm;background:linear-gradient(180deg,transparent,rgba(214,178,94,.45),transparent)}
.pie .ic{width:6.4mm;height:6.4mm;margin-bottom:1.3mm;border-radius:50%;border:.25mm solid #D6B25E;background:#0B2E23;display:grid;place-items:center;color:#F1D78A}
.pie .ic svg{width:3.2mm;height:3.2mm}
.pie .t{margin:0 0 1.2mm;font-size:6.2pt;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#D6B25E}
.pie p{margin:0}
.pie .sub{margin-top:.6mm;font-size:6.9pt;color:#8FA89B}
.pie .boton{display:inline-flex;align-items:center;gap:1.5mm;margin-top:.4mm;padding:1.3mm 3.4mm;border-radius:99mm;background:linear-gradient(120deg,#1F9D57,#2FBF71);color:#fff;font-weight:700;font-size:7.4pt;text-decoration:none}
.pie .boton svg{width:3.2mm;height:3.2mm}
.pie .redes{display:inline-flex;flex-direction:column;gap:.9mm;align-items:flex-start;text-align:left}
.pie .redes a{display:inline-flex;align-items:center;gap:1.6mm;color:#FAF4E6;text-decoration:none;font-weight:600}
.pie .redes svg{width:3.2mm;height:3.2mm;color:#F1D78A;flex:none}
.pie .redes span{color:#8FA89B;font-weight:400}
.final{position:relative;display:flex;justify-content:center;align-items:center;gap:3mm;margin-top:2.6mm;font-size:6.4pt;color:#8FA89B}
.final i{font-style:normal;color:#2FBF71;font-size:5pt}
.final a{color:#8FA89B;text-decoration:none}
</style></head><body><div class="hoja">
<div class="marco"></div><span class="esq e1"></span><span class="esq e2"></span><span class="esq e3"></span><span class="esq e4"></span>
<span class="anio">${ANIO}</span>
<div class="cab">
  <img src="${ESCUDO}" alt="">
  <p class="marca">${esc(d.marca)}</p>
  <h1>San Juan 1 Lealtad</h1>
  <div class="orn">✦</div>
  <h2>${esc(d.programa)} ${ANIO}</h2>
  <p class="cuando"><b>${esc(d.fechas)}</b> · ${esc(d.lugar)}</p>
</div>
<div class="cuerpo">
  <div class="col">${dia(d.dias[0])}</div>
  <div class="col">${dia(d.dias[1])}</div>
</div>
</div>
<div class="hoja">
<div class="marco"></div><span class="esq e1"></span><span class="esq e2"></span><span class="esq e3"></span><span class="esq e4"></span>
<div class="mini"><img src="${ESCUDO}" alt=""><p>San Juan 1 Lealtad</p><span>${esc(d.programa)} ${ANIO}</span></div>
<div class="cuerpo">
  <div class="col">${dia(d.dias[2])}</div>
  <div class="col">${dia(d.dias[3])}</div>
</div>
<div class="cinta">${d.cinta.map(esc).join('<i>✦</i>')}</div>
<div class="pie">
  <div><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg></span><p class="t">${esc(d.localTit)}</p><p>${esc(d.dir)}</p><p class="sub">${esc(d.refTit)}: ${esc(d.ref)}</p></div>
  <div><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21l1.6-4.6A9 9 0 1 1 7.6 19.4L3 21z"/><path d="M9 8.6c.2 3.2 3.2 6.2 6.4 6.4l1.1-1.5-2-1-1 .8a5 5 0 0 1-2.8-2.8l.8-1-1-2L9 8.6z" fill="currentColor" stroke-width="1"/></svg></span><p class="t">WhatsApp</p><a class="boton" href="${d.waHref.replace(/&/g, '&amp;')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21l1.6-4.6A9 9 0 1 1 7.6 19.4L3 21z"/><path d="M9 8.6c.2 3.2 3.2 6.2 6.4 6.4l1.1-1.5-2-1-1 .8a5 5 0 0 1-2.8-2.8l.8-1-1-2L9 8.6z" fill="currentColor" stroke-width="1"/></svg>${esc(d.waTexto)}</a></div>
  <div><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><p class="t">${esc(d.siguenos)}</p><div class="redes">
    <a href="https://www.facebook.com/share/1J6su4DQoR/"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 22v-8h2.8l.5-3.4H14V8.5c0-1 .3-1.6 1.7-1.6h1.7v-3a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.5H8V14h2.7v8H14z"/></svg>Facebook</a>
    <a href="https://www.instagram.com/c.n.sanjuan1lealtad/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>Instagram <span>@c.n.sanjuan1lealtad</span></a>
    <a href="https://www.tiktok.com/@cnsanjuan1lealtad89"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.2 2.5c.4 2.4 1.9 4 4.3 4.2v3.3a7.6 7.6 0 0 1-4.3-1.4v6.6a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.4a2.7 2.7 0 1 0 1.8 2.5V2.5h3.2z"/></svg>TikTok <span>@cnsanjuan1lealtad89</span></a></div></div>
</div>
<div class="final"><span>${esc(d.copy)}</span><i>✦</i><a href="https://alexbera21.github.io/san-juan-1-lealtad/">alexbera21.github.io/san-juan-1-lealtad</a></div>
</div></body></html>`;
};

(async () => {
  fs.mkdirSync(SALIDA, { recursive: true });
  const navegador = await playwright.chromium.launch({ executablePath: CHROME });
  for (const l of IDIOMAS) {
    const ctx = await navegador.newContext({ viewport: { width: 1200, height: 900 } });
    await ctx.addInitScript((idioma) => localStorage.setItem('idioma', idioma), l);
    const web = await ctx.newPage();
    await web.goto(WEB, { waitUntil: 'networkidle' });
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
