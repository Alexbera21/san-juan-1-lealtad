// Cofradía San Juan 1 Lealtad · interacciones
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Programa: selector de días ----------
const dias = [...document.querySelectorAll('.dia')];
const elegirDia = (dia, enfocar) => {
  dias.forEach((d) => {
    const activo = d === dia;
    d.classList.toggle('activo', activo);
    d.setAttribute('aria-selected', String(activo));
    d.tabIndex = activo ? 0 : -1;
    document.getElementById('dia-' + d.dataset.dia).hidden = !activo;
  });
  if (enfocar) dia.focus();
  dia.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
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
    const botones = [...visor.querySelectorAll('button')];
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
  [/baile|pachahuara|art[ií]stic/i, '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'],
  [/almuerzo|cena/i, '<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2"/><path d="M18 2c-2 2-3 4.5-3 8h3v12"/>'],
  [/despedida/i, '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'],
  [/presentaci/i, '<path d="M12 3l2.6 5.6 6 .6-4.5 4.1 1.3 6L12 16.3 6.6 19.3l1.3-6L3.4 9.2l6-.6z"/>'],
  [/adoraci|gratitud/i, '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'],
  [/entrega/i, '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/>'],
  [/visita/i, '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>'],
  [/concentraci|retorno|local/i, '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>'],
];
document.querySelectorAll('.linea li').forEach((li) => {
  const texto = li.querySelector('p').textContent;
  const forma = (iconos.find(([re]) => re.test(texto)) || [0, '<path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'])[1];
  const ico = document.createElement('span');
  ico.className = 'linea-ico';
  ico.setAttribute('aria-hidden', 'true');
  ico.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${forma}</svg>`;
  li.insertBefore(ico, li.querySelector('p'));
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

// ---------- Cuenta regresiva para la víspera ----------
// Para la próxima fiesta, cambia esta fecha (hora de Perú, -05:00) y el texto de la fecha en index.html
const VISPERA = new Date('2027-01-07T16:00:00-05:00');
const FIN_FIESTA = new Date('2027-01-12T00:00:00-05:00'); // después de la gran despedida
const reloj = document.getElementById('cuenta-reloj');
if (reloj) {
  const msg = document.getElementById('cuenta-msg');
  const nums = Object.fromEntries([...reloj.querySelectorAll('[data-u]')].map((n) => [n.dataset.u, n]));
  const dos = (n) => String(n).padStart(2, '0');
  let timer = null;
  const pintar = () => {
    const ahora = Date.now();
    const falta = VISPERA - ahora;
    if (falta > 0) {
      const s = Math.floor(falta / 1000);
      const valores = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      Object.entries(valores).forEach(([u, v]) => { const t = u === 'd' ? String(v) : dos(v); if (nums[u].textContent !== t) nums[u].textContent = t; });
      return;
    }
    // Ya llegó la víspera: cambia el reloj por un mensaje
    clearInterval(timer);
    reloj.hidden = true;
    msg.hidden = false;
    msg.dataset.es = ahora < FIN_FIESTA ? '¡La fiesta ya empezó! Te esperamos en el barrio.' : 'Gracias por acompañarnos en la fiesta 2027. Pronto anunciaremos la próxima.';
    msg.textContent = (window.tr || String)(msg.dataset.es);
  };
  pintar();
  timer = setInterval(pintar, 1000);
  document.addEventListener('idiomacambio', () => { if (msg.dataset.es) msg.textContent = (window.tr || String)(msg.dataset.es); });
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
