// Cofradía San Juan 1 Lealtad · interacciones
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Programa: selector de días ----------
const dias = [...document.querySelectorAll('.dia')];
const elegirDia = (dia, enfocar, sinDesplazar) => {
  dias.forEach((d) => {
    const activo = d === dia;
    d.classList.toggle('activo', activo);
    d.setAttribute('aria-selected', String(activo));
    d.tabIndex = activo ? 0 : -1;
    document.getElementById('dia-' + d.dataset.dia).hidden = !activo;
  });
  if (enfocar) dia.focus();
  if (!sinDesplazar) dia.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
};
dias.forEach((dia, i) => {
  dia.addEventListener('click', () => elegirDia(dia));
  dia.addEventListener('keydown', (e) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (paso) { e.preventDefault(); elegirDia(dias[(i + paso + dias.length) % dias.length], true); }
  });
});

// ---------- Historia: Niños Jesús con efecto 3D ----------
const ninos = document.getElementById('ninos');
if (ninos && !sinMovimiento && window.matchMedia('(hover: hover)').matches) {
  const escena = ninos.querySelector('.ninos-escena');
  ninos.addEventListener('pointermove', (e) => {
    const r = ninos.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    escena.style.setProperty('--ry', (x * 16).toFixed(2) + 'deg');
    escena.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg');
  });
  ninos.addEventListener('pointerleave', () => {
    escena.style.setProperty('--ry', '0deg');
    escena.style.setProperty('--rx', '0deg');
  });
}

// ---------- Galería: doble franja en movimiento ----------
const fuente = [...document.querySelectorAll('#gal-fuente figure')].map((f) => ({
  src: f.querySelector('img').getAttribute('src'),
  alt: f.querySelector('img').alt,
  texto: f.querySelector('figcaption').textContent,
}));
const pistas = [...document.querySelectorAll('.franja-pista')];

// Con pocas fotos, ambas franjas muestran todas (en distinto orden); con muchas, se reparten.
const filas = fuente.length >= 10
  ? [fuente.map((_, i) => i).filter((i) => i % 2 === 0), fuente.map((_, i) => i).filter((i) => i % 2 === 1)]
  : [fuente.map((_, i) => i), fuente.map((_, i) => (i + Math.ceil(fuente.length / 2)) % fuente.length)];

const crearFoto = (i, accesible) => {
  const f = fuente[i];
  const fig = document.createElement('figure');
  fig.className = 'fr-foto';
  fig.innerHTML = `<img src="${f.src}" alt="${accesible ? f.alt : ''}" loading="lazy" draggable="false"><figcaption>${f.texto}</figcaption>`;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'fr-abrir';
  b.setAttribute('aria-label', 'Ver en grande: ' + f.texto);
  if (!accesible) { b.tabIndex = -1; fig.setAttribute('aria-hidden', 'true'); }
  b.addEventListener('click', () => abrirVisor(i));
  fig.appendChild(b);
  return fig;
};

pistas.forEach((pista, n) => {
  const orden = filas[n];
  const repetir = Math.max(1, Math.ceil(8 / orden.length)); // que la franja siempre llene la pantalla
  const tanda = [].concat(...Array(repetir).fill(orden));
  // Dos copias idénticas: al llegar a la mitad, el bucle vuelve al inicio sin saltos
  [0, 1].forEach((copia) => tanda.forEach((i, k) => pista.appendChild(crearFoto(i, n === 0 && copia === 0 && k < orden.length))));
  pista.style.setProperty('--dur', tanda.length * 7 + 's');
});

// Visor de foto ampliada (con flechas para pasar)
const visor = document.getElementById('visor');
const visorImg = document.getElementById('visor-img');
const visorTexto = document.getElementById('visor-texto');
let actualVisor = 0, ultimoFoco = null;
const mostrar = (i) => {
  if (visor.classList.contains('unica')) return;
  actualVisor = (i + fuente.length) % fuente.length;
  visorImg.src = fuente[actualVisor].src;
  visorImg.alt = fuente[actualVisor].alt;
  visorTexto.textContent = fuente[actualVisor].texto;
  visorImg.style.animation = 'none'; void visorImg.offsetWidth; visorImg.style.animation = '';
};
function abrirVisor(i) {
  ultimoFoco = document.activeElement;
  mostrar(i);
  visor.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('visor-cerrar').focus();
}
const cerrarVisor = () => {
  visor.hidden = true;
  visor.classList.remove('unica');
  document.body.style.overflow = '';
  if (ultimoFoco) ultimoFoco.focus();
};
document.getElementById('visor-cerrar').addEventListener('click', cerrarVisor);
document.getElementById('visor-ant').addEventListener('click', () => mostrar(actualVisor - 1));
document.getElementById('visor-sig').addEventListener('click', () => mostrar(actualVisor + 1));
visor.addEventListener('click', (e) => { if (e.target === visor) cerrarVisor(); });
document.addEventListener('keydown', (e) => {
  if (visor.hidden) return;
  if (e.key === 'Escape') cerrarVisor();
  if (e.key === 'ArrowLeft') mostrar(actualVisor - 1);
  if (e.key === 'ArrowRight') mostrar(actualVisor + 1);
  if (e.key === 'Tab') { // mantiene el foco dentro del visor
    const botones = [...visor.querySelectorAll('button')].filter((b) => b.offsetParent);
    const i = botones.indexOf(document.activeElement);
    e.preventDefault();
    botones[(i + (e.shiftKey ? -1 : 1) + botones.length) % botones.length].focus();
  }
});
// Deslizar con el dedo dentro del visor
let toqueX = null;
visor.addEventListener('touchstart', (e) => { toqueX = e.touches[0].clientX; }, { passive: true });
visor.addEventListener('touchend', (e) => {
  if (toqueX === null) return;
  const dx = e.changedTouches[0].clientX - toqueX;
  if (Math.abs(dx) > 50) mostrar(actualVisor + (dx < 0 ? 1 : -1));
  toqueX = null;
});

// Una sola imagen en el visor, sin flechas (por ejemplo, los auspiciadores)
const abrirUnica = (src, alt, texto) => {
  ultimoFoco = document.activeElement;
  visor.classList.add('unica');
  visorImg.src = src; visorImg.alt = alt; visorTexto.textContent = texto;
  visorImg.style.animation = 'none'; void visorImg.offsetWidth; visorImg.style.animation = '';
  visor.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('visor-cerrar').focus();
};
const auspicios = document.getElementById('auspicios-img');
if (auspicios) auspicios.addEventListener('click', () => {
  const img = auspicios.querySelector('img');
  abrirUnica(auspicios.dataset.grande, img.alt, (window.tr || String)('Auspiciadores oficiales 2027'));
});

// ---------- Botón "Síguenos": al tocarlo muestra las redes ----------
const redesCta = document.getElementById('redes-cta');
if (redesCta) {
  const btn = redesCta.querySelector('.redes-cta-btn');
  btn.addEventListener('click', () => {
    const abierto = redesCta.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', String(abierto));
  });
  document.addEventListener('click', (e) => {
    if (!redesCta.contains(e.target)) { redesCta.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
  });
}

// ---------- Programa: un icono para cada actividad, según lo que dice ----------
const iconos = [
  [/misa|confesi/i, '<path d="M12 2v5M9.5 4.5h5"/><path d="M5 11l7-4 7 4v10H5z"/><path d="M10 21v-5h4v5"/>'],
  [/baile|pachahuara|art[ií]stic|banda|m[uú]sic/i, '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'],
  [/almuerzo|cena|desayuno|locreada/i, '<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2"/><path d="M18 2c-2 2-3 4.5-3 8h3v12"/>'],
  [/despedida/i, '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'],
  [/presentaci/i, '<path d="M12 3l2.6 5.6 6 .6-4.5 4.1 1.3 6L12 16.3 6.6 19.3l1.3-6L3.4 9.2l6-.6z"/>'],
  [/adoraci|gratitud/i, '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'],
  [/entrega|trucay/i, '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/>'],
  [/visita/i, '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>'],
  [/concentraci|retorno|local|recepci/i, '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>'],
];
document.querySelectorAll('.linea li').forEach((li) => {
  const texto = li.querySelector('p').textContent;
  const forma = (iconos.find(([re]) => re.test(texto)) || [0, '<path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'])[1];
  const ico = document.createElement('span');
  ico.className = 'linea-ico';
  ico.setAttribute('aria-hidden', 'true');
  ico.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${forma}</svg>`;
  li.insertBefore(ico, li.querySelector('time').nextSibling);
});

// ---------- Barra de atajos: aparece al pasar la portada ----------
const atajos = document.getElementById('atajos');
let navegando = 0; // momento del último salto desde un enlace (para no esconder la barra mientras se desplaza)
if (atajos) {
  const portada = document.getElementById('inicio');
  const enlaces = [...atajos.querySelectorAll('[data-sec]')];
  // Cada atajo se ilumina mientras se ve su sección ("Contacto" incluye también el mapa)
  const zonas = enlaces.map((a) => [a, [document.getElementById(a.dataset.sec), a.dataset.sec === 'contacto' && document.getElementById('ensayos')].filter(Boolean)]);
  let ultimoY = window.scrollY, activoAntes = null;
  const actualizar = () => {
    const y = window.scrollY;
    const pasoPortada = y > portada.offsetHeight - 120;
    const bajando = y > ultimoY + 4, subiendo = y < ultimoY - 4;
    const enCelular = window.innerWidth <= 860;
    if (!pasoPortada) atajos.classList.remove('visible', 'escondida');
    else {
      atajos.classList.add('visible');
      // En celular se esconde al bajar (para no estorbar) y vuelve al subir un poco
      if (enCelular && bajando && Date.now() - navegando > 1200) atajos.classList.add('escondida');
      if (!enCelular || subiendo) atajos.classList.remove('escondida');
    }
    if (bajando || subiendo) ultimoY = y;
    const medio = window.innerHeight * 0.4;
    let activo = null;
    zonas.forEach(([a, secs]) => { if (secs.some((s) => { const r = s.getBoundingClientRect(); return r.top <= medio && r.bottom > medio; })) activo = a; });
    if (activo !== activoAntes) {
      enlaces.forEach((a) => { a.classList.toggle('activo', a === activo); if (a === activo) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (activo && atajos.scrollWidth > atajos.clientWidth) atajos.scrollTo({ left: activo.offsetLeft - atajos.clientWidth / 2 + activo.offsetWidth / 2, behavior: 'smooth' });
      activoAntes = activo;
    }
  };
  let pendiente = false;
  window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(() => { pendiente = false; actualizar(); }); } }, { passive: true });
  window.addEventListener('resize', actualizar);
  atajos.addEventListener('focusin', () => atajos.classList.remove('escondida'));
  actualizar();
}

// ---------- Cuenta regresiva para la víspera (y, durante la fiesta, la próxima actividad del programa) ----------
// Para la próxima fiesta, cambia estas fechas (hora de Perú, -05:00), el texto de la fecha en index.html y DIAS_FIESTA.
const VISPERA = new Date('2027-01-07T16:00:00-05:00'); // concentración de la víspera
const FIN_FIESTA = new Date('2027-01-11T02:00:00-05:00'); // después del baile social de la gran despedida
const DIAS_FIESTA = ['2027-01-07', '2027-01-08', '2027-01-09', '2027-01-10']; // una fecha por pestaña del programa
const reloj = document.getElementById('cuenta-reloj');
if (reloj) {
  const msg = document.getElementById('cuenta-msg');
  const prox = document.getElementById('cuenta-prox');
  const tr = (s) => (window.tr || String)(s);
  const nums = Object.fromEntries([...reloj.querySelectorAll('[data-u]')].map((n) => [n.dataset.u, n]));
  const dos = (n) => String(n).padStart(2, '0');
  // Fecha y minutos del día en hora de Perú, sin importar la zona horaria del celular
  const peru = (t) => new Date(t - 5 * 3600e3);
  const fechaPeru = (t) => peru(t).toISOString().slice(0, 10);
  const minutosPeru = (t) => peru(t).getUTCHours() * 60 + peru(t).getUTCMinutes();
  const minutos = (li) => { const [h, m] = li.querySelector('time').textContent.split(':').map(Number); return h * 60 + m; };
  const actividades = (i) => [...document.querySelectorAll(`#dia-${i} .linea li`)];

  // Busca la próxima actividad: hoy (desde la hora actual) o, si ya terminó el día, la primera de mañana
  const siguiente = (ahora) => {
    const hoy = DIAS_FIESTA.indexOf(fechaPeru(ahora));
    if (hoy < 0) return null;
    const li = actividades(hoy).find((x) => minutos(x) >= minutosPeru(ahora));
    if (li) return { dia: hoy, li, cuando: 'Hoy' };
    if (hoy + 1 < DIAS_FIESTA.length) return { dia: hoy + 1, li: actividades(hoy + 1)[0], cuando: 'Mañana' };
    return { dia: hoy, li: null };
  };

  // Marca en el programa lo que ya pasó (✓) y lo que está en curso (dorado), día por día.
  // Cada actividad dura hasta que empieza la siguiente; la última del día, 3 horas
  // (la última de la fiesta, hasta FIN_FIESTA). Fuera de la fiesta no se marca nada.
  let claveMarcas = '';
  const marcarPrograma = (ahora, forzar) => {
    const inicio = new Date(DIAS_FIESTA[0] + 'T00:00:00-05:00');
    const enFiesta = ahora >= inicio && ahora < FIN_FIESTA;
    const estados = [];
    DIAS_FIESTA.forEach((fecha, i) => {
      const lis = actividades(i);
      const inicios = lis.map((li) => new Date(`${fecha}T${li.querySelector('time').textContent.trim()}:00-05:00`).getTime());
      lis.forEach((li, j) => {
        const fin = j + 1 < lis.length ? inicios[j + 1]
          : (i === DIAS_FIESTA.length - 1 ? FIN_FIESTA.getTime() : inicios[j] + 3 * 3600e3);
        const estado = !enFiesta ? '' : ahora >= fin ? 'pasada' : ahora >= inicios[j] ? 'ahora' : '';
        estados.push([li, estado]);
      });
    });
    const nueva = estados.map(([, e]) => e[0] || '-').join('') + document.documentElement.lang;
    if (nueva === claveMarcas && !forzar) return;
    claveMarcas = nueva;
    estados.forEach(([li, estado]) => {
      li.classList.toggle('act-pasada', estado === 'pasada');
      li.classList.toggle('act-ahora', estado === 'ahora');
      li.querySelector('.act-estado')?.remove();
      if (!estado) return;
      const et = document.createElement('span');
      et.className = 'act-estado';
      et.textContent = tr(estado === 'ahora' ? 'En curso' : 'Ya pasó');
      li.querySelector('.act p').after(et);
    });
  };

  let timer = null, clave = '', diaElegido = false;
  const pintarFiesta = (ahora, forzar) => {
    const enFiesta = ahora < FIN_FIESTA;
    msg.dataset.es = enFiesta ? '¡La fiesta ya empezó! Te esperamos en el barrio.' : 'Gracias por acompañarnos en la fiesta 2027. Pronto anunciaremos la próxima.';
    msg.textContent = tr(msg.dataset.es);
    const s = enFiesta ? siguiente(ahora) : null;
    // Durante la fiesta, el programa se abre en el día de hoy
    if (s && !diaElegido) { const tab = document.getElementById('tab-' + DIAS_FIESTA.indexOf(fechaPeru(ahora))); if (tab) elegirDia(tab, false, true); diaElegido = true; }
    const nueva = s && s.li ? `${s.dia}-${s.li.querySelector('time').textContent}-${document.documentElement.lang}` : 'nada';
    if (nueva === clave && !forzar) return;
    clave = nueva;
    if (!s || !s.li) { prox.hidden = true; prox.innerHTML = ''; return; }
    const nombreDia = document.querySelector(`#tab-${s.dia} .dia-nom`).textContent;
    const lugar = s.li.querySelector('.act-lugar');
    prox.innerHTML = `<p class="cuenta-prox-et">${tr('Próxima actividad')} · ${tr(s.cuando)} · ${nombreDia}</p>`
      + `<div class="cuenta-prox-fila"><time>${s.li.querySelector('time').textContent}</time><p>${(s.li.querySelector('.act p') || s.li.querySelector('.act')).textContent}</p></div>`
      + (lugar ? lugar.outerHTML : '');
    prox.hidden = false;
  };
  const pintar = () => {
    const ahora = Date.now();
    marcarPrograma(ahora);
    const falta = VISPERA - ahora;
    if (falta > 0) {
      const s = Math.floor(falta / 1000);
      const valores = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      Object.entries(valores).forEach(([u, v]) => { const t = dos(v); if (nums[u].textContent !== t) nums[u].textContent = t; });
      return;
    }
    // Ya llegó la víspera: el reloj se cambia por un mensaje y la próxima actividad
    if (!reloj.hidden) { reloj.hidden = true; msg.hidden = false; reloj.closest('.cuenta-caja').classList.add('en-curso'); clearInterval(timer); timer = setInterval(pintar, 20000); }
    pintarFiesta(ahora);
  };
  pintar();
  if (!timer) timer = setInterval(pintar, 1000);
  document.addEventListener('idiomacambio', () => { marcarPrograma(Date.now(), true); if (msg.dataset.es) pintarFiesta(Date.now(), true); });
}

// ---------- Menú: lleva justo al título de cada sección ----------
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const seccion = document.querySelector(id);
    if (!seccion) return;
    e.preventDefault();
    // Destino: lo primero que se ve de la sección (título o imagen), con un pequeño margen
    let y = seccion.getBoundingClientRect().top;
    const cont = seccion.querySelector('.sec');
    if (id !== '#inicio' && cont) {
      const tops = [...cont.children].map((c) => c.getBoundingClientRect().top);
      y = Math.min(...tops) - 36 - (atajos ? atajos.offsetHeight + 12 : 0); // deja sitio para la barra de atajos
    }
    navegando = Date.now();
    window.scrollTo({ top: window.scrollY + y, behavior: sinMovimiento ? 'auto' : 'smooth' });
    history.pushState(null, '', id);
  });
});

// ---------- Menú del celular (botón ☰) ----------
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const cerrarMenu = () => {
  navLinks.classList.remove('abierto');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', (window.tr || String)('Abrir menú'));
  document.body.style.overflow = '';
};
menuBtn.addEventListener('click', () => {
  const abrir = !navLinks.classList.contains('abierto');
  if (!abrir) return cerrarMenu();
  navLinks.classList.add('abierto');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.setAttribute('aria-label', (window.tr || String)('Cerrar menú'));
  document.body.style.overflow = 'hidden';
});
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrarMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && navLinks.classList.contains('abierto')) { cerrarMenu(); menuBtn.focus(); } });
window.addEventListener('resize', () => { if (window.innerWidth > 860) cerrarMenu(); });

// ---------- Intro: el escudo se dibuja y luego entra la página ----------
const cargador = document.getElementById('cargador');
if (cargador) {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('con-intro')) cargador.remove();
  else {
    let hecho = false;
    const salir = () => {
      if (hecho) return; hecho = true;
      // Que se vea el dibujo completo (≈1,9 s desde que abre la página) aunque cargue antes
      setTimeout(() => {
        cargador.classList.add('fuera');
        raiz.classList.add('intro-fin');
        try { sessionStorage.setItem('intro', '1'); } catch (e) {}
        setTimeout(() => cargador.remove(), 700);
      }, Math.max(0, 1900 - performance.now()));
    };
    if (document.readyState === 'complete') salir(); else window.addEventListener('load', salir);
    setTimeout(salir, 4000); // si algo tarda demasiado, no hacer esperar más
  }
}

// ---------- Esqueletos con brillo mientras cargan las fotos y el mapa ----------
const esqueleto = (cont, conLineas) => {
  const s = document.createElement('span');
  s.className = 'esqueleto';
  s.setAttribute('aria-hidden', 'true');
  if (conLineas) s.innerHTML = '<i></i><i></i>';
  cont.appendChild(s);
  return () => { s.classList.add('listo'); setTimeout(() => s.remove(), 600); };
};
document.querySelectorAll('.pj > img, .fr-foto img').forEach((img) => {
  if (img.complete && img.naturalWidth) return;
  const cont = img.parentElement;
  const listo = esqueleto(cont, cont.classList.contains('fr-foto'));
  img.addEventListener('load', listo, { once: true });
  img.addEventListener('error', listo, { once: true });
});
const mapa = document.querySelector('.mapa-vidrio iframe');
if (mapa) mapa.addEventListener('load', esqueleto(mapa.parentElement, false), { once: true });

// ---------- Cuenta regresiva: rejilla de puntos que crecen cerca del dedo o del mouse ----------
const puntos = document.getElementById('puntos');
if (puntos && puntos.getContext) {
  const sec = puntos.parentElement;
  const ctx = puntos.getContext('2d');
  const PASO = 28, RADIO = 160;
  let pts = [], w = 0, h = 0, cx = -1e4, cy = -1e4, activo = false, raf = null;
  const pintar = () => {
    ctx.clearRect(0, 0, w, h);
    let sigue = false;
    for (const p of pts) {
      const meta = activo ? Math.max(0, 1 - Math.hypot(p.x - cx, p.y - cy) / RADIO) : 0;
      p.v += (meta - p.v) * (sinMovimiento ? 1 : 0.12);
      if (Math.abs(meta - p.v) > 0.003) sigue = true;
      const e = p.v * p.v * (3 - 2 * p.v); // suavizado
      ctx.fillStyle = `rgba(241,215,138,${0.14 + e * 0.8})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1 + e * 2.8, 0, 6.3);
      ctx.fill();
    }
    raf = sigue ? requestAnimationFrame(pintar) : null;
  };
  const preparar = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = sec.offsetWidth; h = sec.offsetHeight;
    puntos.width = w * dpr; puntos.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    for (let y = PASO / 2; y < h; y += PASO) for (let x = (w % PASO) / 2 + PASO / 2; x < w; x += PASO) pts.push({ x, y, v: 0 });
    pintar();
  };
  const mover = (x, y) => {
    const r = sec.getBoundingClientRect();
    cx = x - r.left; cy = y - r.top; activo = true;
    if (!raf) raf = requestAnimationFrame(pintar);
  };
  const soltar = () => { activo = false; if (!raf) raf = requestAnimationFrame(pintar); };
  sec.addEventListener('pointermove', (e) => mover(e.clientX, e.clientY));
  sec.addEventListener('pointerleave', soltar);
  const toque = (e) => { const t = e.touches && e.touches[0]; if (t) mover(t.clientX, t.clientY); };
  sec.addEventListener('touchstart', toque, { passive: true });
  sec.addEventListener('touchmove', toque, { passive: true });
  sec.addEventListener('touchend', soltar);
  if ('ResizeObserver' in window) new ResizeObserver(preparar).observe(sec); else preparar();
}

// ---------- Pie de página: degradado "bordado" en punto de cruz (tramado Bayer 4×4, dos colores) ----------
const pieDither = document.getElementById('pie-dither');
if (pieDither && pieDither.getContext) {
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const A = [4, 26, 19], B = [42, 15, 69]; // verde de la página → morado de la cofradía
  const PX = 4; // tamaño de cada "puntada"
  let ancho = 0;
  const dibujar = () => {
    if (pieDither.offsetWidth === ancho) return;
    ancho = pieDither.offsetWidth;
    const w = Math.ceil(ancho / PX), h = Math.ceil(pieDither.offsetHeight / PX);
    if (!w || !h) return;
    pieDither.width = w; pieDither.height = h;
    const c = pieDither.getContext('2d');
    const img = c.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const t = 0.8 * (y / (h - 1)) + 0.35 * Math.abs(x / (w - 1) - 0.5) - 0.12;
      const col = t > (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 ? B : A;
      const i = (y * w + x) * 4;
      img.data[i] = col[0]; img.data[i + 1] = col[1]; img.data[i + 2] = col[2]; img.data[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
  };
  dibujar();
  window.addEventListener('resize', dibujar);
}

// ---------- Personajes: la tarjeta se voltea y muestra la descripción ----------
document.querySelectorAll('.pj').forEach((carta) => {
  const dorso = carta.querySelector('.pj-dorso');
  const nombre = carta.querySelector('.pj-txt h3');
  if (!dorso || !nombre) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pj-voltear';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', dorso.id);
  btn.innerHTML = '<span class="pj-giro" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 4v5h-5"/></svg></span>';
  const etiquetar = () => btn.setAttribute('aria-label', (window.tr || String)('Ver descripción') + ': ' + nombre.textContent);
  etiquetar();
  document.addEventListener('idiomacambio', etiquetar);
  carta.appendChild(btn);
  // Adornos de la cara de atrás: esquinas doradas y una línea con ✦ bajo el nombre
  const ESQUINA = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M2 38V15Q2 2 15 2h23"/><path d="M8 38V19q0-11 11-11h19" opacity=".45"/><path d="M13 22q0-9 9-9" opacity=".8"/><circle cx="13.5" cy="13.5" r="2.2" fill="currentColor" stroke="none"/></svg>';
  const marco = document.createElement('span');
  marco.className = 'pj-marco';
  marco.setAttribute('aria-hidden', 'true');
  marco.innerHTML = ('<i>' + ESQUINA + '</i>').repeat(4);
  dorso.prepend(marco);
  const orn = document.createElement('span');
  orn.className = 'pj-orn';
  orn.setAttribute('aria-hidden', 'true');
  orn.textContent = '✦';
  dorso.querySelector('.pj-dorso-tit').after(orn);
  const foto = carta.querySelector(':scope > img');
  let girando = false;
  btn.addEventListener('click', () => {
    if (girando) return;
    const volteada = !carta.classList.contains('volteada');
    // La foto del personaje, desenfocada, como fondo de la cara de atrás (se carga al primer giro)
    if (foto && !dorso.style.getPropertyValue('--foto')) dorso.style.setProperty('--foto', `url("${foto.getAttribute('src')}")`);
    const cambiar = () => {
      carta.classList.toggle('volteada', volteada);
      btn.setAttribute('aria-expanded', String(volteada));
      if (volteada) dorso.scrollTop = 0;
    };
    if (sinMovimiento || !carta.animate) return cambiar();
    // Medio giro, cambia de cara y termina el giro (se ve como una carta que se da vuelta)
    girando = true;
    const lado = volteada ? 1 : -1;
    carta.animate([{ transform: 'perspective(1100px) rotateY(0deg)' }, { transform: `perspective(1100px) rotateY(${90 * lado}deg) scale(.97)` }], { duration: 230, easing: 'cubic-bezier(.5,0,.9,.6)' })
      .finished.then(() => {
        cambiar();
        return carta.animate([{ transform: `perspective(1100px) rotateY(${-90 * lado}deg) scale(.97)` }, { transform: 'perspective(1100px) rotateY(0deg)' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.3,1.15)' }).finished;
      })
      .finally(() => { girando = false; });
  });
});

// ---------- Invitaciones: el integrante llena sus datos y descarga una invitación (imagen) ----------
(() => {
  const lienzo = document.getElementById('inv-canvas');
  if (!lienzo) return;
  const ctx = lienzo.getContext('2d');
  const W = lienzo.width, H = lienzo.height;
  const tr = (s) => (window.tr || String)(s);
  const $ = (id) => document.getElementById(id);
  const form = $('inv-form'), para = $('inv-para'), de = $('inv-de'), pj = $('inv-pj'), texto = $('inv-texto');
  const nota = $('inv-nota'), error = $('inv-error'), notaBase = () => tr('Se guarda como imagen. Luego envíala por WhatsApp como una foto.');

  // Diseños (colores de la marca)
  const TEMAS = {
    morado: { fondo: ['#3E1767', '#240C3D', '#14061F'], brillo: 'rgba(122,63,184,.55)', oro: ['#B8893A', '#F1D78A', '#FFF3C9', '#D6B25E'], oroTxt: '#F1D78A', texto: '#FAF4E6', suave: '#DCCDE8', estrella: '#2FBF71', caja: 'rgba(20,6,34,.45)', rejilla: 'rgba(214,178,94,.07)', cinta: '#2A0F45', marcoFoto: '#14061F' },
    esmeralda: { fondo: ['#0E4031', '#082A1F', '#03140E'], brillo: 'rgba(47,191,113,.3)', oro: ['#B8893A', '#F1D78A', '#FFF3C9', '#D6B25E'], oroTxt: '#F1D78A', texto: '#FAF4E6', suave: '#CFE0D6', estrella: '#F1D78A', caja: 'rgba(3,20,14,.5)', rejilla: 'rgba(214,178,94,.07)', cinta: '#06231A', marcoFoto: '#03140E' },
    marfil: { fondo: ['#FFFBF1', '#F6EDD8', '#EADBB8'], brillo: 'rgba(214,178,94,.35)', oro: ['#5E3E0E', '#8E6420', '#A97C2E', '#6E4A12'], oroTxt: '#8E6420', texto: '#2A0F45', suave: '#4E3B5E', estrella: '#1F9D57', caja: 'rgba(255,255,255,.5)', rejilla: 'rgba(142,100,32,.08)', cinta: '#2A0F45', marcoFoto: '#2A0F45' },
  };
  // Fotos: archivo y punto de interés (x, y de 0 a 1) para el recorte
  const FOTOS = [
    ['img/ninos-jesus.webp', .5, .35], ['img/caporales.jpg', .5, .3], ['img/negrito-campanilla.jpg', .5, .25],
    ['img/personaje-rojo.jpg', .42, .3], ['img/dama-caballero.jpg', .5, .3], ['img/corochanos-yuncan.jpg', .5, .55], ['img/cargadoras.jpg', .42, .5],
  ];
  const ESQUINA = new Path2D('M2 38V15Q2 2 15 2h23M8 38V19q0-11 11-11h19M13 22q0-9 9-9');

  const cargar = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const imgs = {};
  const imagen = (src) => (imgs[src] ||= cargar(src));
  const valor = (n) => form.querySelector(`[name="${n}"]:checked`).value;

  // Ayudas de dibujo
  const fuente = (peso, tam, fam, it) => `${it ? 'italic ' : ''}${peso} ${tam}px ${fam === 'c' ? '"Cormorant Garamond", Georgia, serif' : 'Manrope, system-ui, sans-serif'}`;
  const espacio = (px) => { if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px'; };
  const oro = (t, y, alto) => { const g = ctx.createLinearGradient(W / 2 - 300, y - alto, W / 2 + 300, y); t.oro.forEach((c, i) => g.addColorStop(i / (t.oro.length - 1), c)); return g; };
  const ajustar = (txt, max, peso, tam, fam, it, min) => { do { ctx.font = fuente(peso, tam, fam, it); if (ctx.measureText(txt).width <= max) break; tam -= 2; } while (tam > min); return tam; };
  const lineas = (txt, max) => {
    // Chino: se corta por caracteres; el resto, por palabras
    const partes = /[\u3400-\u9fff]/.test(txt) ? [...txt] : txt.split(/\s+/);
    const sep = /[\u3400-\u9fff]/.test(txt) ? '' : ' ';
    const out = []; let l = '';
    partes.forEach((p) => { const prueba = l ? l + sep + p : p; if (ctx.measureText(prueba).width > max && l) { out.push(l); l = p; } else l = prueba; });
    if (l) out.push(l);
    return out;
  };
  const rombo = (x, y, s, color) => { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * .62, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s * .62, y); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const filete = (y, ancho, t) => {
    ctx.save();
    [-1, 1].forEach((lado) => { const g = ctx.createLinearGradient(W / 2, 0, W / 2 + lado * ancho, 0); g.addColorStop(0, t.oro[3]); g.addColorStop(1, 'rgba(214,178,94,0)'); ctx.fillStyle = g; ctx.fillRect(lado > 0 ? W / 2 + 22 : W / 2 - 22 - ancho, y - 1, ancho, 2); });
    rombo(W / 2, y, 11, t.estrella); rombo(W / 2 - 36, y, 5, t.oro[3]); rombo(W / 2 + 36, y, 5, t.oro[3]);
    ctx.restore();
  };

  let pendiente = 0;
  const dibujar = async () => {
    const t = TEMAS[valor('inv-tema')] || TEMAS.morado;
    const [src, fx, fy] = FOTOS[+valor('inv-foto')] || FOTOS[0];
    const [escudo, foto, grano] = await Promise.all([imagen('img/escudo-chico.png'), imagen(src), imagen('img/grano.png')]);
    await document.fonts.ready;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); espacio(0);
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';

    // Fondo: degradado, brillo arriba, rejilla de rombos y viñeta
    let g = ctx.createLinearGradient(0, 0, 0, H); t.fondo.forEach((c, i) => g.addColorStop(i / 2, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(W / 2, 300, 40, W / 2, 300, 720); g.addColorStop(0, t.brillo); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.strokeStyle = t.rejilla; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let k = -H; k < W + H; k += 46) { ctx.moveTo(k, 0); ctx.lineTo(k + H, H); ctx.moveTo(k + H, 0); ctx.lineTo(k, H); }
    ctx.stroke(); ctx.restore();
    g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, t === TEMAS.marfil ? 'rgba(142,100,32,.18)' : 'rgba(0,0,0,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Marco dorado doble con adornos en las esquinas
    ctx.save();
    ctx.strokeStyle = t.oro[3]; ctx.lineWidth = 3; ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.globalAlpha = .45; ctx.lineWidth = 1.5; ctx.strokeRect(44, 44, W - 88, H - 88);
    ctx.globalAlpha = 1; ctx.strokeStyle = t.oroTxt; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
    [[54, 54, 1, 1], [W - 54, 54, -1, 1], [54, H - 54, 1, -1], [W - 54, H - 54, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(sx * 2.3, sy * 2.3); ctx.stroke(ESQUINA); ctx.fillStyle = t.oroTxt; ctx.beginPath(); ctx.arc(13.5, 13.5, 2.2, 0, 7); ctx.fill(); ctx.restore();
    });
    ctx.restore();

    // Cabecera: escudo y nombre de la cofradía
    if (escudo) { const h = 128, w = h * escudo.width / escudo.height; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.drawImage(escudo, W / 2 - w / 2, 78, w, h); ctx.restore(); }
    ctx.fillStyle = t.oroTxt; ctx.font = fuente(700, 22, 'm'); espacio(9);
    ctx.fillText(tr('Cofradía de Negritos').toUpperCase(), W / 2 + 4.5, 250); espacio(0);
    ctx.font = fuente(700, 66, 'c'); ctx.fillStyle = oro(t, 318, 60); ctx.fillText('San Juan 1 Lealtad', W / 2, 318);

    // Foto en un medallón redondo con rayos dorados, como una custodia
    const mx = W / 2, my = 632, R = 236;
    const ax = mx - R, ay = my - R, aw = R * 2, ah = R * 2;
    // Rayos: finos, alternando largos y cortos, que se desvanecen hacia afuera
    ctx.save();
    g = ctx.createRadialGradient(mx, my, R, mx, my, R + 100);
    g.addColorStop(0, t.oro[3]); g.addColorStop(1, 'rgba(214,178,94,0)');
    ctx.fillStyle = g; ctx.globalAlpha = t === TEMAS.marfil ? .55 : .7; ctx.beginPath();
    for (let k = 0; k < 64; k++) {
      const a = (k / 64) * Math.PI * 2 - Math.PI / 2, largo = k % 2 ? 62 : 100, ancho = k % 2 ? .012 : .02;
      ctx.moveTo(mx + Math.cos(a - ancho) * (R + 8), my + Math.sin(a - ancho) * (R + 8));
      ctx.lineTo(mx + Math.cos(a) * (R + largo), my + Math.sin(a) * (R + largo));
      ctx.lineTo(mx + Math.cos(a + ancho) * (R + 8), my + Math.sin(a + ancho) * (R + 8));
    }
    ctx.fill(); ctx.restore();
    // Sombra y fondo del medallón
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18;
    ctx.beginPath(); ctx.arc(mx, my, R + 22, 0, Math.PI * 2); ctx.fillStyle = t.marcoFoto; ctx.fill(); ctx.restore();
    // Foto recortada en círculo
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI * 2); ctx.clip();
    if (foto) {
      const e = Math.max(aw / foto.width, ah / foto.height), fw = foto.width * e, fh = foto.height * e;
      const x = Math.min(ax, Math.max(ax + aw - fw, ax + aw / 2 - fw * fx)), y = Math.min(ay, Math.max(ay + ah - fh, ay + ah / 2 - fh * fy));
      ctx.drawImage(foto, x, y, fw, fh);
    }
    g = ctx.createLinearGradient(0, my + R * .35, 0, my + R); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = g; ctx.fillRect(ax, ay, aw, ah);
    g = ctx.createRadialGradient(mx, my, R * .7, mx, my, R); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); ctx.fillStyle = g; ctx.fillRect(ax, ay, aw, ah);
    ctx.restore();
    // Borde: aro dorado grueso, festón de arquitos y perlitas
    ctx.save();
    ctx.strokeStyle = oro(t, my + R, R * 2); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(mx, my, R + 3, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = .55; ctx.strokeStyle = t.oroTxt; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx, my, R - 9, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1; ctx.strokeStyle = t.oro[3]; ctx.lineWidth = 2; ctx.beginPath();
    const N = 40, rf = R + 21;
    for (let k = 0; k < N; k++) {
      const a0 = (k / N) * Math.PI * 2, a1 = ((k + 1) / N) * Math.PI * 2, am = (a0 + a1) / 2;
      const x0 = mx + Math.cos(a0) * rf, y0 = my + Math.sin(a0) * rf;
      if (k === 0) ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(mx + Math.cos(am) * (rf + 14), my + Math.sin(am) * (rf + 14), mx + Math.cos(a1) * rf, my + Math.sin(a1) * rf);
    }
    ctx.stroke();
    ctx.fillStyle = t.oroTxt;
    for (let k = 0; k < N; k++) { const a = (k / N) * Math.PI * 2; ctx.beginPath(); ctx.arc(mx + Math.cos(a) * (R + 13), my + Math.sin(a) * (R + 13), 2.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    // Adorno arriba: rombo dorado con centro verde
    rombo(mx, my - R - 26, 15, t.oroTxt); rombo(mx, my - R - 26, 6, t.estrella);

    // Cinta "Invitación" sobre el borde de la foto
    const cinta = tr('Invitación').toUpperCase();
    ctx.font = fuente(700, 24, 'm'); espacio(10);
    const cw = ctx.measureText(cinta).width + 110, cy = my + R + 6;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    ctx.beginPath(); ctx.roundRect(W / 2 - cw / 2, cy - 32, cw, 64, 32); ctx.fillStyle = oro(t, cy + 32, 64); ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(W / 2 - cw / 2 + 7, cy - 25, cw - 14, 50, 25); ctx.strokeStyle = 'rgba(42,15,69,.35)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    ctx.fillStyle = t.cinta; ctx.textBaseline = 'middle'; ctx.fillText(cinta, W / 2 + 5, cy + 2); ctx.textBaseline = 'alphabetic'; espacio(0);
    rombo(W / 2 - cw / 2 + 28, cy, 6, t.cinta); rombo(W / 2 + cw / 2 - 28, cy, 6, t.cinta);

    // A quién se invita
    ctx.fillStyle = t.suave; ctx.font = fuente(500, 28, 'm'); ctx.fillText(tr('Con mucho cariño invitamos a'), W / 2, 966);
    const nombre = para.value.trim();
    const n = nombre || tr('Nombre del invitado');
    const tam = ajustar(n, 860, 600, 84, 'c', true, 46);
    ctx.font = fuente(600, tam, 'c', true); ctx.fillStyle = oro(t, 1050, tam);
    ctx.save(); if (!nombre) ctx.globalAlpha = .38; ctx.fillText(n, W / 2, 1048); ctx.restore();

    // Mensaje
    const propio = valor('inv-msj') === 'propio';
    const msj = (propio ? texto.value.trim() : form.querySelector('[name="inv-msj"]:checked + span').textContent.trim()) || tr('Escribe aquí tu mensaje');
    ctx.font = fuente(400, 29, 'm'); ctx.fillStyle = t.texto;
    let ls = lineas(msj, 820); let alto = 45;
    if (ls.length > 4) { ctx.font = fuente(400, 25, 'm'); ls = lineas(msj, 840).slice(0, 5); alto = 38; }
    const y0 = 1100 + (4 * 45 - ls.length * alto) / 2 + 30;
    ctx.save(); if (propio && !texto.value.trim()) ctx.globalAlpha = .4; ls.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * alto)); ctx.restore();

    // Datos de la fiesta
    const bx = 130, by = 1318, bw = W - 260, bh = 168;
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 22); ctx.fillStyle = t.caja; ctx.fill(); ctx.strokeStyle = t.oro[3]; ctx.globalAlpha = .55; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    rombo(bx, by + bh / 2, 9, t.oroTxt); rombo(bx + bw, by + bh / 2, 9, t.oroTxt);
    ctx.font = fuente(700, 40, 'c'); ctx.fillStyle = oro(t, by + 58, 40); ctx.fillText(tr('Fiesta del Niño Jesús · 2027'), W / 2, by + 58);
    ctx.font = fuente(600, ajustar(tr('Víspera: jueves 7 de enero · 4:00 p. m.'), bw - 60, 600, 27, 'm', false, 18), 'm'); ctx.fillStyle = t.texto; ctx.fillText(tr('Víspera: jueves 7 de enero · 4:00 p. m.'), W / 2, by + 104);
    ctx.font = fuente(400, ajustar(tr('Jr. Seichi Izumi cdra. 2 · Barrio San Juan Cuchillo · Huánuco'), bw - 60, 400, 22, 'm', false, 15), 'm'); ctx.fillStyle = t.suave; ctx.fillText(tr('Jr. Seichi Izumi cdra. 2 · Barrio San Juan Cuchillo · Huánuco'), W / 2, by + 142);

    // Firma
    filete(1528, 150, t);
    ctx.font = fuente(500, 24, 'm', true); ctx.fillStyle = t.suave; ctx.fillText(tr('Te espera con cariño,'), W / 2, 1574);
    const quien = de.value.trim() || tr('Cofradía San Juan 1 Lealtad');
    ctx.font = fuente(700, ajustar(quien, 760, 700, 44, 'c', false, 30), 'c'); ctx.fillStyle = oro(t, 1622, 44); ctx.fillText(quien, W / 2, 1622);
    if (de.value.trim()) {
      const rol = (pj.value ? pj.options[pj.selectedIndex].text + ' · ' : '') + 'San Juan 1 Lealtad';
      ctx.font = fuente(700, 19, 'm'); espacio(5); ctx.fillStyle = t.oroTxt; ctx.fillText(rol.toUpperCase(), W / 2 + 2.5, 1658); espacio(0);
    }

    // Grano fino para que parezca impresa
    if (grano) { ctx.save(); ctx.globalAlpha = .07; ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = ctx.createPattern(grano, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); }

    lienzo.setAttribute('aria-label', `${tr('Vista previa de la invitación')}: ${n}. ${msj} ${tr('Fiesta del Niño Jesús · 2027')}. ${tr('Víspera: jueves 7 de enero · 4:00 p. m.')}`);
  };
  const redibujar = () => { cancelAnimationFrame(pendiente); pendiente = requestAnimationFrame(dibujar); };

  form.addEventListener('input', () => {
    texto.hidden = valor('inv-msj') !== 'propio';
    if (para.value.trim()) { error.hidden = true; para.removeAttribute('aria-invalid'); }
    redibujar();
  });
  form.addEventListener('change', (e) => { if (e.target.value === 'propio') texto.focus(); });
  form.addEventListener('submit', (e) => e.preventDefault());
  document.addEventListener('idiomacambio', () => { nota.textContent = notaBase(); redibujar(); });

  // Se dibuja cuando la sección se acerca a la pantalla (así no se cargan fotos antes de tiempo)
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { dibujar(); o.disconnect(); } }, { rootMargin: '600px' }).observe(lienzo);

  const listo = () => {
    if (para.value.trim()) return true;
    error.hidden = false; para.setAttribute('aria-invalid', 'true'); para.focus();
    return false;
  };
  const archivo = async () => {
    await dibujar();
    const blob = await new Promise((ok) => lienzo.toBlob(ok, 'image/jpeg', .92));
    const limpio = para.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return new File([blob], `invitacion-san-juan-1-lealtad${limpio ? '-' + limpio : ''}.jpg`, { type: 'image/jpeg' });
  };

  $('inv-bajar').addEventListener('click', async () => {
    if (!listo()) return;
    const f = await archivo();
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    nota.textContent = tr('¡Lista! Revisa tus descargas y envíala a quien invitas.');
  });

  // Compartir directo (celulares que lo permiten: WhatsApp, Facebook, etc.)
  const compartir = $('inv-compartir');
  try { if (navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.jpg', { type: 'image/jpeg' })] })) compartir.hidden = false; } catch (e) {}
  compartir.addEventListener('click', async () => {
    if (!listo()) return;
    const f = await archivo();
    try { await navigator.share({ files: [f], text: tr('Te invito a la fiesta del Niño Jesús con la Cofradía San Juan 1 Lealtad.') }); } catch (e) {}
  });
})();

// ---------- Selector "Tu personaje" con el estilo de la página (reemplaza la lista nativa) ----------
(() => {
  const sel = document.getElementById('inv-pj');
  if (!sel) return;
  const caja = document.createElement('div');
  caja.className = 'combo';
  caja.innerHTML = '<button type="button" class="combo-btn" id="inv-pj-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="inv-pj-tit inv-pj-btn"><span class="combo-valor"></span><svg class="combo-flecha" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><ul class="combo-lista" role="listbox" tabindex="-1" aria-labelledby="inv-pj-tit"></ul>';
  sel.after(caja);
  const btn = caja.querySelector('.combo-btn'), valor = caja.querySelector('.combo-valor'), lista = caja.querySelector('.combo-lista');
  const CHECK = '<svg class="combo-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  let activo = 0;

  const pintar = () => {
    lista.innerHTML = [...sel.options].map((o, i) => `<li role="option" id="inv-pj-op${i}" data-i="${i}" aria-selected="${i === sel.selectedIndex}"><span class="combo-rombo" aria-hidden="true"></span><span>${o.text}</span>${CHECK}</li>`).join('');
    valor.textContent = sel.options[sel.selectedIndex].text;
  };
  const marcar = (i) => {
    activo = (i + sel.options.length) % sel.options.length;
    lista.querySelectorAll('[role=option]').forEach((li, k) => li.classList.toggle('activo', k === activo));
    lista.setAttribute('aria-activedescendant', 'inv-pj-op' + activo);
    lista.children[activo].scrollIntoView({ block: 'nearest' });
  };
  const abrir = () => {
    caja.classList.add('abierto'); btn.setAttribute('aria-expanded', 'true');
    // Si no hay espacio abajo, la lista se abre hacia arriba
    const r = btn.getBoundingClientRect();
    caja.classList.toggle('arriba', innerHeight - r.bottom < 320 && r.top > innerHeight - r.bottom);
    marcar(sel.selectedIndex); lista.focus({ preventScroll: true });
    requestAnimationFrame(() => { if (caja.classList.contains('abierto')) lista.focus({ preventScroll: true }); });
  };
  const cerrar = (foco) => { caja.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); if (foco) btn.focus(); };
  const elegir = (i) => {
    sel.selectedIndex = i; pintar();
    sel.dispatchEvent(new Event('input', { bubbles: true }));
    cerrar(true);
  };

  btn.addEventListener('click', () => (caja.classList.contains('abierto') ? cerrar(true) : abrir()));
  btn.addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); abrir(); } });
  lista.addEventListener('click', (e) => { const li = e.target.closest('[role=option]'); if (li) elegir(+li.dataset.i); });
  lista.addEventListener('pointermove', (e) => { const li = e.target.closest('[role=option]'); if (li && +li.dataset.i !== activo) marcar(+li.dataset.i); });
  lista.addEventListener('keydown', (e) => {
    const n = sel.options.length;
    if (e.key === 'ArrowDown') marcar(activo + 1);
    else if (e.key === 'ArrowUp') marcar(activo - 1);
    else if (e.key === 'Home') marcar(0);
    else if (e.key === 'End') marcar(n - 1);
    else if (e.key === 'Enter' || e.key === ' ') elegir(activo);
    else if (e.key === 'Escape') cerrar(true);
    else if (e.key === 'Tab') { cerrar(false); return; }
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  lista.addEventListener('focusout', (e) => { if (!caja.contains(e.relatedTarget)) cerrar(false); });
  document.addEventListener('pointerdown', (e) => { if (!caja.contains(e.target)) cerrar(false); });
  document.addEventListener('idiomacambio', pintar);
  pintar();
})();

// ---------- Fondos vivos: cada sección tiene su propio fondo animado (solo se mueve cuando se ve) ----------
(() => {
  const secciones = [...document.querySelectorAll('[data-fondo]')];
  if (!secciones.length || !HTMLCanvasElement.prototype.getContext) return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ORO = '214,178,94', ORO2 = '241,215,138', VERDE = '47,191,113', LILA = '160,110,220';

  // Cada efecto: crear(w, h) prepara sus piezas; dibujar(c, w, h, t, p) pinta un cuadro (p = puntero o null)
  const EFECTOS = {
    // Historia: hilos dorados que ondulan como un bordado y se apartan del puntero
    hilos: {
      crear: (w, h) => ({ hilos: Array.from({ length: 7 }, (_, i) => ({ y: h * (.12 + i * .125), a: rnd(14, 34), k: rnd(.0035, .007), v: rnd(.25, .5), f: rnd(0, 6), cuenta: rnd(0, 1) })) }),
      dibujar(c, w, h, t, p, e) {
        e.hilos.forEach((l, i) => {
          const y = (x) => {
            let v = l.y + Math.sin(x * l.k + t * l.v + l.f) * l.a + Math.sin(x * l.k * 2.3 + t * l.v * .6) * l.a * .35;
            if (p) { const dx = x - p.x, dy = v - p.y, d = Math.exp(-(dx * dx + dy * dy) / 26000); v += (dy >= 0 ? 1 : -1) * d * 46; }
            return v;
          };
          const g = c.createLinearGradient(0, 0, w, 0);
          g.addColorStop(0, `rgba(${ORO},0)`); g.addColorStop(.5, `rgba(${i % 3 ? ORO : VERDE},${i % 3 ? .34 : .3})`); g.addColorStop(1, `rgba(${ORO},0)`);
          c.strokeStyle = g; c.lineWidth = i % 2 ? 1.2 : 1.8; c.setLineDash(i % 2 ? [6, 7] : []);
          c.beginPath(); for (let x = 0; x <= w; x += 12) c.lineTo(x, y(x)); c.stroke();
          // Cuenta (perla) que viaja por el hilo
          const bx = ((l.cuenta + t * .035 * (1 + i % 3)) % 1.2 - .1) * w;
          c.setLineDash([]); c.fillStyle = `rgba(${ORO2},.55)`; c.shadowColor = `rgba(${ORO2},.8)`; c.shadowBlur = 10;
          c.beginPath(); c.arc(bx, y(bx), 2.2, 0, 7); c.fill(); c.shadowBlur = 0;
        });
      },
    },
    // Cofradía: constelación de puntos dorados que se unen (y se unen al puntero)
    constelacion: {
      crear: (w, h) => ({ ps: Array.from({ length: Math.min(80, Math.round(w * h / 16000)) }, () => ({ x: rnd(0, w), y: rnd(0, h), vx: rnd(-.18, .18), vy: rnd(-.18, .18), r: rnd(.8, 2), f: rnd(0, 6) })) }),
      dibujar(c, w, h, t, p, e) {
        const ps = e.ps;
        ps.forEach((a) => { a.x = (a.x + a.vx + w) % w; a.y = (a.y + a.vy + h) % h; });
        c.lineWidth = 1;
        for (let i = 0; i < ps.length; i++) {
          for (let j = i + 1; j < ps.length; j++) {
            const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, d = dx * dx + dy * dy;
            if (d < 15000) { c.strokeStyle = `rgba(${ORO},${(1 - d / 15000) * .3})`; c.beginPath(); c.moveTo(ps[i].x, ps[i].y); c.lineTo(ps[j].x, ps[j].y); c.stroke(); }
          }
          if (p) { const dx = ps[i].x - p.x, dy = ps[i].y - p.y, d = dx * dx + dy * dy; if (d < 34000) { c.strokeStyle = `rgba(${ORO2},${(1 - d / 34000) * .45})`; c.beginPath(); c.moveTo(ps[i].x, ps[i].y); c.lineTo(p.x, p.y); c.stroke(); } }
        }
        ps.forEach((a) => { c.fillStyle = `rgba(${ORO2},${.55 + Math.sin(t * 1.5 + a.f) * .3})`; c.beginPath(); c.arc(a.x, a.y, a.r, 0, 7); c.fill(); });
      },
    },
    // Programa: luciérnagas verdes y doradas que suben despacio, como velas en la noche de víspera
    luciernagas: {
      crear: (w, h) => ({ ls: Array.from({ length: Math.min(46, Math.round(w * h / 26000)) }, () => ({ x: rnd(0, w), y: rnd(0, h), v: rnd(.15, .45), r: rnd(1.4, 3.2), f: rnd(0, 6), oro: Math.random() < .45 })) }),
      dibujar(c, w, h, t, p, e) {
        e.ls.forEach((l) => {
          l.y -= l.v; if (l.y < -20) { l.y = h + 20; l.x = rnd(0, w); }
          let x = l.x + Math.sin(t * .7 + l.f) * 18;
          if (p) { const dx = x - p.x, dy = l.y - p.y, d = Math.hypot(dx, dy); if (d < 140) { l.x += dx / d * 1.2; l.y += dy / d * .6; } }
          const a = .42 + Math.sin(t * 2 + l.f * 3) * .25, col = l.oro ? ORO2 : VERDE;
          const g = c.createRadialGradient(x, l.y, 0, x, l.y, l.r * 6);
          g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.25, `rgba(${col},${a * .5})`); g.addColorStop(1, `rgba(${col},0)`);
          c.fillStyle = g; c.beginPath(); c.arc(x, l.y, l.r * 6, 0, 7); c.fill();
        });
      },
    },
    // Invitaciones: destellos dorados que titilan y polvo de oro; el puntero deja una estela de estrellitas
    destellos: {
      crear: (w, h) => ({ es: Array.from({ length: Math.min(40, Math.round(w * h / 30000)) }, () => ({ x: rnd(0, w), y: rnd(0, h), s: rnd(4, 11), f: rnd(0, 6), v: rnd(.6, 1.4) })), polvo: Array.from({ length: 50 }, () => ({ x: rnd(0, w), y: rnd(0, h), v: rnd(.1, .35) })), estela: [], ult: null }),
      dibujar(c, w, h, t, p, e) {
        const estrella = (x, y, s, a, col) => {
          c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.moveTo(x, y - s);
          c.quadraticCurveTo(x, y, x + s * .7, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s * .7, y); c.quadraticCurveTo(x, y, x, y - s); c.fill();
        };
        e.polvo.forEach((d) => { d.y += d.v; if (d.y > h) { d.y = 0; d.x = rnd(0, w); } c.fillStyle = `rgba(${ORO},.25)`; c.fillRect(d.x, d.y, 1.4, 1.4); });
        e.es.forEach((d) => { const k = Math.max(0, Math.sin(t * d.v + d.f)); estrella(d.x, d.y, d.s * (.4 + k * .6), k * .65, k > .8 ? ORO2 : ORO); });
        if (p && (!e.ult || Math.hypot(p.x - e.ult.x, p.y - e.ult.y) > 26)) { e.estela.push({ x: p.x + rnd(-8, 8), y: p.y + rnd(-8, 8), s: rnd(5, 10), vida: 1 }); e.ult = { ...p }; }
        e.estela = e.estela.filter((d) => (d.vida -= .02) > 0);
        e.estela.forEach((d) => { d.y += .3; estrella(d.x, d.y, d.s * d.vida, d.vida * .75, ORO2); });
      },
    },
    // Dónde ensayamos: ondas que salen desde el mapa, como una señal de "aquí estamos"
    ondas: {
      crear: (w, h, sec) => {
        const m = sec.querySelector('.mapa-marco'), r = sec.getBoundingClientRect();
        const mr = m ? m.getBoundingClientRect() : null;
        return { cx: mr ? mr.left - r.left + mr.width / 2 : w * .7, cy: mr ? mr.top - r.top + mr.height / 2 : h / 2 };
      },
      dibujar(c, w, h, t, p, e) {
        const max = Math.hypot(w, h) * .62;
        c.lineWidth = 1.6;
        for (let k = 0; k < 6; k++) {
          const f = ((t * .07 + k / 6) % 1), r = 60 + f * max, a = (1 - f) * .42;
          c.strokeStyle = `rgba(${k % 2 ? ORO : VERDE},${a})`; c.setLineDash(k % 2 ? [3, 9] : []);
          c.beginPath(); c.arc(e.cx, e.cy, r, 0, 7); c.stroke();
        }
        c.setLineDash([]);
        if (p) { const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 180); g.addColorStop(0, `rgba(${LILA},.14)`); g.addColorStop(1, `rgba(${LILA},0)`); c.fillStyle = g; c.fillRect(p.x - 180, p.y - 180, 360, 360); }
      },
    },
  };

  const vivos = [];
  secciones.forEach((sec) => {
    const ef = EFECTOS[sec.dataset.fondo]; if (!ef) return;
    const cv = document.createElement('canvas');
    cv.className = 'fondo-vivo'; cv.setAttribute('aria-hidden', 'true');
    sec.prepend(cv);
    const v = { sec, cv, c: cv.getContext('2d'), ef, w: 0, h: 0, e: null, p: null, visible: false };
    const medir = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      v.w = sec.clientWidth; v.h = sec.clientHeight;
      cv.width = v.w * dpr; cv.height = v.h * dpr; v.c.setTransform(dpr, 0, 0, dpr, 0, 0);
      v.e = ef.crear(v.w, v.h, sec);
      if (quieto) cuadro(v, 0);
    };
    v.medir = medir;
    new ResizeObserver(() => medir()).observe(sec);
    const mover = (x, y) => { const r = sec.getBoundingClientRect(); v.p = { x: x - r.left, y: y - r.top }; };
    sec.addEventListener('pointermove', (e) => mover(e.clientX, e.clientY), { passive: true });
    sec.addEventListener('pointerleave', () => { v.p = null; });
    sec.addEventListener('touchend', () => { v.p = null; }, { passive: true });
    vivos.push(v);
  });
  const cuadro = (v, t) => { v.c.clearRect(0, 0, v.w, v.h); v.ef.dibujar(v.c, v.w, v.h, t, v.p, v.e); };
  if (quieto) return;

  const io = new IntersectionObserver((es) => es.forEach((en) => { const v = vivos.find((x) => x.sec === en.target); if (v) v.visible = en.isIntersecting; }));
  vivos.forEach((v) => io.observe(v.sec));
  const bucle = (ms) => {
    if (!document.hidden) vivos.forEach((v) => { if (v.visible && v.e) cuadro(v, ms / 1000); });
    requestAnimationFrame(bucle);
  };
  requestAnimationFrame(bucle);
})();

// ---------- Historia: los "años de fe" se calculan solos desde la fundación (1989) ----------
const aniosFe = document.getElementById('anios-fe');
if (aniosFe) aniosFe.textContent = new Date().getFullYear() - Number(aniosFe.dataset.fundacion);

// ---------- Música de negritos: suena de fondo al entrar; el botón flotante la pausa ----------
(() => {
  const boton = document.getElementById('musica');
  const audio = document.getElementById('musica-audio');
  if (!boton || !audio) return;
  const VOL = 0.4;
  const t = (es) => (window.tr ? window.tr(es) : es);
  let animacion = 0;
  let pausadaPorPestana = false;
  let encendida = false;

  // El botón aparece solo si la canción existe (así nunca se ve un botón roto)
  fetch(audio.getAttribute('src'), { method: 'HEAD' })
    .then((r) => { if (r.ok) boton.hidden = false; })
    .catch(() => {});

  const rotular = () => {
    const sonando = !audio.paused;
    boton.classList.toggle('sonando', sonando);
    boton.setAttribute('aria-pressed', String(sonando));
    const txt = t(sonando ? 'Pausar la música' : 'Escuchar música de negritos');
    boton.setAttribute('aria-label', txt);
    boton.title = txt;
  };

  // Sube o baja el volumen poco a poco para que no entre de golpe
  const fundir = (hasta, ms, alTerminar) => {
    cancelAnimationFrame(animacion);
    const desde = audio.volume;
    const inicio = performance.now();
    const paso = (ahora) => {
      const k = Math.min(1, (ahora - inicio) / ms);
      audio.volume = Math.min(1, Math.max(0, desde + (hasta - desde) * k));
      if (k < 1) animacion = requestAnimationFrame(paso);
      else if (alTerminar) alTerminar();
    };
    animacion = requestAnimationFrame(paso);
  };

  const tocar = () => {
    encendida = true;
    audio.volume = 0;
    const p = audio.play();
    if (p) p.then(() => fundir(VOL, 1800)).catch(() => { encendida = false; rotular(); });
    else fundir(VOL, 1800);
  };
  const pausar = (recordar = true) => {
    encendida = false;
    boton.classList.remove('sonando');
    fundir(0, 600, () => { audio.pause(); });
    if (recordar) { try { sessionStorage.setItem('musica', '0'); } catch (e) {} }
  };

  boton.addEventListener('click', () => {
    boton.classList.add('usado');
    if (!encendida) {
      tocar();
      try { sessionStorage.removeItem('musica'); } catch (e) {}
    } else {
      pausar();
    }
  });
  audio.addEventListener('play', rotular);
  audio.addEventListener('pause', rotular);
  audio.addEventListener('error', () => { boton.hidden = true; });

  // Si la persona cambia de pestaña, la música descansa y vuelve al regresar
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !audio.paused) { pausadaPorPestana = true; audio.pause(); }
    else if (!document.hidden && pausadaPorPestana) { pausadaPorPestana = false; tocar(); }
  });

  // Al entrar, la música suena de fondo sola. Si el navegador no deja (pide un toque
  // primero), empieza con el primer toque o tecla en cualquier parte de la página.
  // Si la persona la pausó, se respeta durante esa visita.
  let pausadaAntes = false;
  try { pausadaAntes = sessionStorage.getItem('musica') === '0'; } catch (e) {}
  // En el celular el permiso llega al levantar el dedo (touchend/click), no al apoyarlo:
  // por eso se intenta en cada uno y solo se deja de escuchar cuando de verdad suena.
  const conToque = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
  const alPrimerToque = (e) => {
    if (boton.contains(e.target)) return quitarToque();
    if (audio.paused) tocar();
  };
  const quitarToque = () => conToque.forEach((ev) => document.removeEventListener(ev, alPrimerToque, true));
  audio.addEventListener('playing', quitarToque);
  if (!pausadaAntes) {
    conToque.forEach((ev) => document.addEventListener(ev, alPrimerToque, true));
    audio.preload = 'auto';
    tocar();
  }

  document.addEventListener('idiomacambio', rotular);
})();
