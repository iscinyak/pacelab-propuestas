/* PaceLab Club — Temporada 2027
   Lógica compartida por la propuesta 1 (raíz) y la propuesta 2 (carpeta propuesta-2).
   Los datos de las carreras y la configuración están en js/datos.js. */
(() => {
  const DATA = window.PACELAB_DATA;
  if (!DATA) return;
  const { CONFIG, INFO_EJEMPLO } = DATA;
  const BASE = document.documentElement.dataset.base || ''; // ruta a la raíz del sitio: '' en la propuesta 1, '../' en la propuesta 2
  const CARRERAS = [...DATA.CARRERAS, ...(DATA.OTRAS_CARRERAS || [])].map((c) => ({ ...c }));

  const CIRCUITOS = { summer: 'Summer Circuit', hybrid: 'Hybrid Race', adventure: 'Adventure Circuit', otras: 'Fuera del circuito' };
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const MESES_CORTO = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  /* ---------- Utilidades ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const parseDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const joinDist = (list) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} y ${list[list.length - 1]}` : list[0]);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const html = document.documentElement;

  const today = new Date(); today.setHours(0, 0, 0, 0);
  CARRERAS.forEach((c) => {
    c.date = parseDate(c.fecha);
    c.past = c.date < today;
    c.days = Math.round((c.date - today) / 86400000);
    c.dia = DIAS[c.date.getDay()];
    c.diaMes = `${c.date.getDate()} de ${MESES[c.date.getMonth()]}`;
    c.dist = joinDist(c.distancias);
  });
  CARRERAS.sort((a, b) => a.date - b.date);
  const proximas = CARRERAS.filter((c) => !c.past);
  const CIRCUITO = CARRERAS.filter((c) => c.circuito !== 'otras'); // Circuito PaceLab 2027
  const OTRAS = CARRERAS.filter((c) => c.circuito === 'otras');     // otras carreras (La Fontana, etc.)
  const OTRAS_PROX = OTRAS.filter((c) => !c.past);                  // las que aún no pasan: sección Próximo evento

  const waUrl = (text) => (CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}` : null);
  // Inscripción por carrera: cada una lleva su propio link (campo "inscripcion" en js/datos.js,
  // con el slug que genera el panel). Sin link, su botón dice "Inscripciones pronto".
  const regUrl = (c) => (c.inscripcion || '').trim();
  const INSC_OPEN = proximas.some((c) => regUrl(c)); // hay al menos una carrera con inscripción abierta
  const SOON = CONFIG.textoInscripcionesCerradas || 'Inscripciones pronto';
  const soonChip = (cls) => `<span class="btn ${cls} is-disabled is-soon" aria-disabled="true">${esc(SOON)}</span>`;
  const signupBtn = (c, cls, label) => (regUrl(c)
    ? `<a class="btn btn--primary ${cls}" href="${esc(regUrl(c))}" target="_blank" rel="noopener">${label}</a>`
    : soonChip(cls));

  // Compartido con js/inscripcion.js
  window.PACELAB = { CONFIG, CARRERAS, CIRCUITOS, MESES, esc, parseDate, waUrl, reduceMotion, BASE };

  /* =====================================================
     TRANSICIÓN ENTRE PÁGINAS
     Una cortina con el degradado del calendario sube al salir
     y se retira hacia arriba al entrar a la página nueva.
     ===================================================== */
  const curtain = document.createElement('div');
  curtain.className = 'pt';
  curtain.setAttribute('aria-hidden', 'true');
  const ridge = '<path d="M0 100 L0 58 L140 30 L260 66 L400 18 L540 62 L700 30 L860 72 L1000 22 L1150 66 L1290 36 L1440 60 L1440 100 Z"/>';
  curtain.innerHTML = `<svg class="pt__edge pt__edge--top" viewBox="0 0 1440 100" preserveAspectRatio="none">${ridge}</svg><svg class="pt__edge pt__edge--bottom" viewBox="0 0 1440 100" preserveAspectRatio="none">${ridge}</svg><i></i><i></i><i data-pt-end></i><b></b>`;
  document.body.appendChild(curtain);

  const arrivedWithCurtain = html.classList.contains('pt-enter');
  if (arrivedWithCurtain) {
    curtain.classList.add('is-covering');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      html.classList.remove('pt-enter');
      curtain.classList.remove('is-covering');
      curtain.classList.add('is-out');
    }));
    const onOutEnd = (e) => {
      if (e.target !== curtain && !e.target.hasAttribute('data-pt-end')) return;
      curtain.removeEventListener('transitionend', onOutEnd);
      curtain.classList.remove('is-out');
    };
    curtain.addEventListener('transitionend', onOutEnd);
  }

  const isInternalPage = (a) => {
    if (a.target && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;
    const url = new URL(a.href, location.href);
    if (url.protocol !== location.protocol || url.host !== location.host) return false;
    if (!/(\.html|\/)$/.test(url.pathname)) return false;
    if (url.pathname === location.pathname && url.search === location.search) return false; // misma página: ancla normal
    return url;
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    const url = isInternalPage(a);
    if (!url) return;
    e.preventDefault();
    // Un <dialog> abierto vive en una capa superior: se cierra para que la cortina quede encima
    $$('dialog[open]').forEach((d) => d.close());
    try { sessionStorage.setItem('pl-transition', '1'); } catch { /* sin almacenamiento: solo animación de salida */ }
    let gone = false;
    const go = () => { if (!gone) { gone = true; location.href = url.href; } };
    curtain.classList.remove('is-out', 'is-covering');
    void curtain.offsetWidth;
    curtain.classList.add('is-in');
    curtain.addEventListener('transitionend', (ev) => { if (ev.target === curtain || ev.target.hasAttribute('data-pt-end')) go(); });
    setTimeout(go, 700); // respaldo si transitionend no llega
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) { curtain.className = 'pt'; html.classList.remove('pt-enter'); }
  });

  const prefetched = new Set();
  const prefetch = (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const url = isInternalPage(a);
    if (!url || prefetched.has(url.pathname)) return;
    prefetched.add(url.pathname);
    const link = document.createElement('link');
    link.rel = 'prefetch'; link.href = url.pathname.split('/').pop();
    document.head.appendChild(link);
  };
  document.addEventListener('pointerover', prefetch, { passive: true });
  document.addEventListener('touchstart', prefetch, { passive: true });

  /* =====================================================
     TARJETAS DE CARRERA
     Toda la tarjeta abre la ficha; "Inscribirme" va directo al formulario.
     ===================================================== */
  const raceCard = (c) => `
    <article class="race${c.past ? ' is-past' : ''}" id="${c.id}" data-circuit="${c.circuito}">
      <div class="race__poster">
        <img src="${BASE}${c.poster}" alt="" width="960" height="1280" loading="lazy">
        <span class="race__peek" aria-hidden="true">Ver detalles</span>
      </div>
      <div class="race__body">
        <time class="race__date" datetime="${c.fecha}"><strong>${pad(c.date.getDate())}</strong><span>${MESES_CORTO[c.date.getMonth()]}</span></time>
        <div class="race__info">
          <span class="tag tag--${c.circuito}">${CIRCUITOS[c.circuito]}</span>
          <h3><button type="button" class="race__open" data-race-open="${c.id}" aria-haspopup="dialog">${esc(c.nombre)}<span class="sr-only">: ver detalles</span></button></h3>
          <p>${c.dia} · ${c.dist}</p>
        </div>
        ${c.past
          ? '<span class="btn btn--block race__cta is-disabled" aria-disabled="true">Finalizada</span>'
          : signupBtn(c, 'btn--block race__cta', 'Inscribirme')}
      </div>
    </article>`;

  const faltan = (c) => (c.past ? 'Finalizada' : c.days === 0 ? '¡Es hoy!' : c.days === 1 ? 'Falta 1 día' : `Faltan ${c.days} días`);

  /* Fila de carrera (propuesta 2, Eventos): toda la fila abre la ficha */
  const raceRow = (c) => `
    <article class="race race--row${c.past ? ' is-past' : ''}" id="${c.id}" data-circuit="${c.circuito}" style="--race-color:${c.color}">
      <time class="row__date" datetime="${c.fecha}"><strong>${pad(c.date.getDate())}</strong><span>${MESES_CORTO[c.date.getMonth()]}</span><em>${c.dia}</em></time>
      <div class="row__poster"><img src="${BASE}${c.poster}" alt="" width="960" height="1280" loading="lazy"></div>
      <div class="row__info">
        <span class="tag tag--${c.circuito}">${CIRCUITOS[c.circuito]}</span>
        <h3><button type="button" class="race__open" data-race-open="${c.id}" aria-haspopup="dialog">${esc(c.nombre)}<span class="sr-only">: ver detalles</span></button></h3>
        <p>${c.dist} · ${faltan(c)}</p>
      </div>
      ${c.mascota ? `<img class="row__mascot" src="${BASE}${c.mascota}" alt="" width="233" height="280" loading="lazy">` : '<span class="row__mascot" aria-hidden="true"></span>'}
      ${c.past
        ? '<span class="btn race__cta is-disabled" aria-disabled="true">Finalizada</span>'
        : signupBtn(c, 'race__cta', 'Inscribirme')}
    </article>`;

  $$('[data-races]').forEach((el) => {
    const mode = el.dataset.races;
    const list = mode === 'upcoming' ? proximas.slice(0, Number(el.dataset.limit) || 3) : mode === 'otras' ? OTRAS_PROX : CIRCUITO;
    const tpl = el.dataset.layout === 'row' ? raceRow : raceCard;
    el.innerHTML = list.length ? list.map(tpl).join('') : '<p class="lead">La temporada 2027 terminó. Muy pronto anunciamos las carreras de 2028.</p>';
  });

  /* Ruta 2027 (propuesta 2, Inicio): la temporada como un recorrido de 6 paradas */
  const routeStop = (c, i) => `
    <li class="stop${c.past ? ' is-past' : ''}${c === proximas[0] ? ' is-next' : ''}" style="--race-color:${c.color};--i:${i}">
      <button type="button" class="stop__btn" data-race-open="${c.id}" aria-haspopup="dialog">
        <span class="stop__month">${MESES_CORTO[c.date.getMonth()]}</span>
        <span class="stop__dot">${c.mascota
          ? `<img src="${BASE}${c.mascota}" alt="" width="233" height="280" loading="lazy">`
          : `<img class="is-poster" src="${BASE}${c.poster}" alt="" width="960" height="1280" loading="lazy">`}</span>
        <span class="stop__day">${pad(c.date.getDate())}</span>
        <strong class="stop__name">${esc(c.nombre)}</strong>
        <span class="stop__dist">${c.distancias.join(' · ')}${c === proximas[0] ? ' · Próxima' : ''}</span>
      </button>
    </li>`;
  $$('[data-route]').forEach((el) => { el.innerHTML = CIRCUITO.map(routeStop).join(''); });

  /* =====================================================
     FICHA DE CARRERA (modal)
     Póster a la izquierda con una animación según la temática;
     información e inscripción a la derecha.
     ===================================================== */
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const vars = (o) => Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(';');
  const LEAF = '<svg viewBox="0 0 24 24"><path d="M12 2C5 7 3.5 14 7 21c7-2.5 10.5-9.5 5-19Z"/><path d="M12 5.5 8.5 19" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/></svg>';

  // Puntos medidos sobre el arte de los pósters (en % del póster). Si cambia el póster, ajustar aquí.
  const PUNTOS = {
    linterna: { x: '49.2%', y: '49.2%' }, // linterna del búho, Night Running
    sol: { x: '83.9%', y: '27.3%' },      // sol detrás de las montañas, Reto Cerro San Cristóbal
  };

  /* Salpicaduras: cada una es una forma única (centro irregular, brazos y gotas) */
  // avoid: zonas del póster (x0, x1, y0, y1 en %) donde no caen manchas, para no tapar título, fecha ni distancia
  const SPLATS = {
    paint: { colors: ['#ff2d9b', '#ffd60a', '#ff3b3b', '#8ee000', '#ff7b00', '#a23cff'], size: [70, 140], y: [14, 95], d: [2.6, 3.8], avoid: [[10, 90, 12, 44], [60, 97, 43, 62], [26, 66, 40, 60]] },
    mud: { colors: ['#6e4524', '#7a4e2a', '#5e3b1e', '#84562e'], size: [72, 140], y: [44, 96], d: [2.4, 3.6], avoid: [[12, 88, 18, 47], [56, 95, 43, 61], [26, 64, 44, 66]] },
  };
  const splatSvg = () => {
    const n = 16;
    const r0 = rand(17, 21);
    const arms = new Set(Array.from({ length: Math.round(rand(3, 6)) }, () => Math.floor(rand(0, n))));
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + rand(-0.12, 0.12);
      const r = arms.has(i) ? r0 * rand(1.55, 2.15) : r0 * rand(0.82, 1.12);
      return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
    });
    // Curva suave que pasa por todos los puntos (Catmull-Rom convertida a Bézier)
    const f = (v) => v.toFixed(1);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n]; const p1 = pts[i]; const p2 = pts[(i + 1) % n]; const p3 = pts[(i + 2) % n];
      d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    const drops = Array.from({ length: Math.round(rand(5, 9)) }, () => {
      const a = rand(0, Math.PI * 2);
      const dist = rand(30, 45);
      return `<circle cx="${f(50 + Math.cos(a) * dist)}" cy="${f(50 + Math.sin(a) * dist)}" r="${rand(1.2, 4).toFixed(1)}"/>`;
    }).join('');
    return `<svg viewBox="0 0 100 100"><path d="${d}Z"/>${drops}<ellipse class="fx-splat__shine" cx="43" cy="42" rx="9" ry="4.5" transform="rotate(-35 43 42)"/><circle class="fx-splat__shine" cx="57" cy="57" r="2.2"/></svg>`;
  };
  const splatPlace = (el, kind) => {
    const cfg = SPLATS[kind];
    let x; let y; let tries = 0;
    do {
      x = rand(6, 94); y = rand(cfg.y[0], cfg.y[1]); tries += 1;
    } while (tries < 30 && cfg.avoid.some(([x0, x1, y0, y1]) => x > x0 && x < x1 && y > y0 && y < y1));
    el.style.setProperty('--x', `${x.toFixed(1)}%`);
    el.style.setProperty('--y', `${y.toFixed(1)}%`);
    el.style.setProperty('--s', `${Math.round(rand(cfg.size[0], cfg.size[1]))}px`);
    el.style.setProperty('--r', `${Math.round(rand(0, 360))}deg`);
    el.style.setProperty('--c', pick(cfg.colors));
  };
  const splat = (kind) => {
    const cfg = SPLATS[kind];
    const d = rand(cfg.d[0], cfg.d[1]);
    const tmp = document.createElement('span');
    splatPlace(tmp, kind);
    return `<span class="fx-splat fx-splat--${kind}" data-kind="${kind}" style="${tmp.style.cssText};--d:${d.toFixed(2)}s;--delay:${(-rand(0, d)).toFixed(2)}s">${splatSvg()}</span>`;
  };

  // Cada tema devuelve las piezas animadas que van sobre el póster
  const FX = {
    trail: () => Array.from({ length: 12 }, () => {
      const d = rand(5, 9);
      return `<span class="fx-leaf" style="${vars({ x: `${rand(0, 95)}%`, d: `${d}s`, delay: `${-rand(0, d)}s`, s: rand(0.9, 1.6).toFixed(2), sway: `${rand(24, 60)}px`, c: pick(['#c6e26f', '#8cc63f', '#5fae3b', '#e6ef7a']) })}">${LEAF}</span>`;
    }).join(''),
    hybrid: () => Array.from({ length: 6 }, (_, i) => {
      const d = rand(1.6, 2.8);
      return `<span class="fx-lane" style="${vars({ y: `${8 + i * 15 + rand(-4, 4)}%`, d: `${d}s`, delay: `${-rand(0, d)}s`, s: rand(0.6, 1.2).toFixed(2), c: i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(224,54,91,.55)' })}"><i></i><i></i><i></i></span>`;
    }).join(''),
    // Night Running: estrellas, estrellas fugaces y el destello de la linterna del búho
    night: () => Array.from({ length: 26 }, () => {
      const d = rand(1.4, 3.4);
      return `<span class="fx-star" style="${vars({ x: `${rand(2, 98)}%`, y: `${rand(2, 40)}%`, d: `${d}s`, delay: `${-rand(0, d)}s`, s: `${rand(2, 4.5).toFixed(1)}px` })}"></span>`;
    }).join('')
      + [0, 1].map((i) => `<span class="fx-shoot" style="${vars({ x: `${rand(8, 50)}%`, y: `${rand(3, 20)}%`, d: `${rand(5.5, 7.5).toFixed(1)}s`, delay: `${(i * 3.4 + rand(0.3, 1.2)).toFixed(1)}s` })}"></span>`).join('')
      + `<span class="fx-lamp" style="${vars(PUNTOS.linterna)}"></span>`,
    // Reto Cerro San Cristóbal: resplandor y rayos centrados en el sol del póster, y destellos que suben
    mountain: () => `<span class="fx-rays" style="${vars(PUNTOS.sol)}"></span><span class="fx-halo" style="${vars(PUNTOS.sol)}"></span>`
      + Array.from({ length: 14 }, () => {
        const d = rand(6, 11);
        return `<span class="fx-mote" style="${vars({ x: `${rand(0, 100)}%`, d: `${d}s`, delay: `${-rand(0, d)}s`, s: `${rand(3, 7).toFixed(1)}px`, sway: `${rand(-30, 30)}px` })}"></span>`;
      }).join(''),
    // Splash Color Run: salpicaduras de pintura
    splash: () => Array.from({ length: 9 }, () => splat('paint')).join(''),
    // Carrera Extrema: las mismas salpicaduras, pero de lodo
    mud: () => Array.from({ length: 11 }, () => splat('mud')).join(''),
  };

  let modal = null;
  if ($('[data-races], [data-route], [data-race-open]')) {
    modal = document.createElement('dialog');
    modal.className = 'race-modal';
    modal.setAttribute('aria-labelledby', 'rmTitle');
    modal.innerHTML = `
      <svg class="race-modal__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="mudFill" cx="44%" cy="40%" r="62%">
            <stop offset="0" stop-color="#9a6634"/><stop offset=".5" stop-color="#5e3819"/><stop offset="1" stop-color="#33200d"/>
          </radialGradient>
        </defs>
      </svg>
      <div class="race-modal__card">
        <button type="button" class="race-modal__close" aria-label="Cerrar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
        <div class="race-modal__media">
          <div class="race-modal__frame">
            <img class="race-modal__poster" alt="" width="960" height="1280">
            <div class="race-fx" aria-hidden="true"></div>
          </div>
        </div>
        <div class="race-modal__info">
          <div class="race-modal__top">
            <span class="tag race-modal__tag"></span>
            <span class="race-modal__count"></span>
          </div>
          <h2 id="rmTitle" tabindex="-1" autofocus></h2>
          <p class="race-modal__date"></p>
          <ul class="race-modal__dist" aria-label="Distancias"></ul>
          <p class="race-modal__desc"></p>
          <dl class="race-modal__facts"></dl>
          <div class="race-modal__incluye">
            <h3>Incluye</h3>
            <ul></ul>
          </div>
          <div class="race-modal__estaciones" hidden>
            <h3>Las 8 estaciones</h3>
            <ol></ol>
          </div>
          <div class="race-modal__mapa" hidden>
            <h3>Recorrido</h3>
            <a target="_blank" rel="noopener"><img alt="" loading="lazy"><span>Ver mapa completo</span></a>
          </div>
          <div class="race-modal__kit" hidden>
            <h3>Tu kit</h3>
            <ul></ul>
          </div>
          <div class="race-modal__actions">
            <div class="race-modal__cta-wrap"></div>
            <img class="race-modal__mascot" alt="">
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    // Cada vez que una salpicadura termina su ciclo, reaparece en otro lugar con otra forma y color
    $('.race-fx', modal).addEventListener('animationiteration', (e) => {
      const el = e.target;
      if (!el.classList || !el.classList.contains('fx-splat')) return;
      splatPlace(el, el.dataset.kind);
      el.innerHTML = splatSvg();
    });
  }

  const openRace = (c) => {
    if (!modal || !c) return;
    const info = { ...INFO_EJEMPLO, ...c.info };
    const card = $('.race-modal__card', modal);
    card.dataset.theme = c.tema;
    card.style.setProperty('--race-color', c.color);

    const poster = $('.race-modal__poster', modal);
    poster.src = BASE + c.poster;
    poster.alt = `Póster de ${c.nombre}, ${c.diaMes} de ${c.date.getFullYear()}`;
    $('.race-fx', modal).innerHTML = reduceMotion ? '' : (FX[c.tema] || (() => ''))();

    const tag = $('.race-modal__tag', modal);
    tag.className = `tag race-modal__tag tag--${c.circuito}`;
    tag.textContent = CIRCUITOS[c.circuito];
    $('.race-modal__count', modal).textContent = c.past ? 'Finalizada' : c.days === 0 ? '¡Es hoy!' : c.days === 1 ? 'Falta 1 día' : `Faltan ${c.days} días`;
    $('#rmTitle', modal).textContent = c.nombre;
    $('.race-modal__date', modal).textContent = `${c.dia} ${c.diaMes} de ${c.date.getFullYear()}`;
    $('.race-modal__dist', modal).innerHTML = c.distancias.map((d) => {
      const p = c.precios && c.precios[d] != null ? ` · $${Number(c.precios[d]).toFixed(2)}` : '';
      return `<li>${d}${p}</li>`;
    }).join('');
    $('.race-modal__desc', modal).textContent = info.descripcion;
    $('.race-modal__facts', modal).innerHTML = [['Lugar', info.lugar], ['Salida', info.salida], ['Entrega de kits', info.kits]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('.race-modal__incluye ul', modal).innerHTML = info.incluye.map((t) => `<li>${esc(t)}</li>`).join('');

    const est = $('.race-modal__estaciones', modal);
    est.hidden = !(c.estaciones && c.estaciones.length);
    $('ol', est).innerHTML = (c.estaciones || []).map((s, i) => `
      <li><img src="${BASE}${s.icono}" alt="" width="48" height="48" loading="lazy"><span class="est__txt"><strong>${esc(s.nombre)}</strong>${s.meta ? `<span>${esc(s.meta)}</span>` : ''}</span></li>`).join('');

    // "Tu kit" (camiseta y medalla) o, si la carrera tiene categorías (Hybrid Race), "Categorías"
    const kit = $('.race-modal__kit', modal);
    const cats = c.categorias || [];
    kit.hidden = !(cats.length || (c.kit && c.kit.length));
    kit.classList.toggle('is-cats', cats.length > 0);
    $('h3', kit).textContent = cats.length ? 'Categorías' : 'Tu kit';
    $('ul', kit).innerHTML = cats.length
      ? cats.map((t) => `<li class="cat"><strong>${esc(t)}</strong></li>`).join('')
      : (c.kit || []).map((k) => `
      <li><img src="${BASE}${k.img}" alt="${esc(k.label)} de ${esc(c.nombre)}" loading="lazy"><span>${esc(k.label)}</span></li>`).join('');

    // Mapa del recorrido (opcional, campo "mapa")
    const mapa = $('.race-modal__mapa', modal);
    mapa.hidden = !c.mapa;
    if (c.mapa) {
      $('a', mapa).href = BASE + (c.mapaCompleto || c.mapa);
      $('img', mapa).src = BASE + c.mapa;
      $('img', mapa).alt = `Mapa del recorrido de ${c.nombre}`;
    }
    $('.race-modal__cta-wrap', modal).innerHTML = c.past
      ? '<span class="btn btn--block is-disabled" aria-disabled="true">Carrera finalizada</span>'
      : signupBtn(c, regUrl(c) ? 'race-modal__cta' : 'btn--block', `Inscribirme en ${esc(c.nombre)}`);

    const mascot = $('.race-modal__mascot', modal);
    mascot.hidden = !c.mascota;
    if (c.mascota) mascot.src = BASE + c.mascota;
    $('.race-modal__info', modal).scrollTop = 0;

    modal.classList.remove('is-closing');
    if (!modal.open) modal.showModal();
    html.classList.add('modal-open');
    history.replaceState(null, '', `#${c.id}`);
  };

  const closeRace = () => {
    if (!modal || !modal.open || modal.classList.contains('is-closing')) return;
    if (reduceMotion) { modal.close(); return; }
    modal.classList.add('is-closing');
    let done = false;
    const finish = () => { if (done) return; done = true; modal.classList.remove('is-closing'); modal.close(); };
    const card = $('.race-modal__card', modal);
    card.addEventListener('animationend', function onEnd(e) {
      if (e.target !== card) return;
      card.removeEventListener('animationend', onEnd);
      finish();
    });
    setTimeout(finish, 320);
  };

  if (modal) {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-race-open]');
      if (trigger) openRace(CARRERAS.find((c) => c.id === trigger.dataset.raceOpen));
    });
    // Toda la tarjeta es clicable (menos el botón Inscribirme, que navega)
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.race');
      if (!card || e.target.closest('a, button')) return;
      openRace(CARRERAS.find((c) => c.id === card.id));
    });
    $('.race-modal__close', modal).addEventListener('click', closeRace);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeRace(); });
    modal.addEventListener('cancel', (e) => { e.preventDefault(); closeRace(); });
    modal.addEventListener('close', () => {
      html.classList.remove('modal-open');
      $('.race-fx', modal).innerHTML = '';
      if (CARRERAS.some((c) => `#${c.id}` === location.hash)) history.replaceState(null, '', location.pathname + location.search);
    });
  }

  /* ---------- Próxima carrera (Inicio) ---------- */
  const nextCard = $('#nextRace');
  if (nextCard && proximas.length) {
    const c = proximas[0];
    $('#nextName').textContent = c.nombre;
    $('#nextWhen').textContent = `${c.dia} ${c.diaMes} · ${c.dist}`;
    $('#nextDays').textContent = c.days === 0 ? '¡Hoy!' : c.days;
    $('#nextDaysLabel').textContent = c.days === 0 ? '' : c.days === 1 ? 'día' : 'días';
    const mascot = $('#nextMascot');
    if (c.mascota) mascot.src = BASE + c.mascota; else mascot.hidden = true;
    nextCard.href = `eventos.html#${c.id}`;
    nextCard.hidden = false;
  }

  /* ---------- Próxima carrera con cuenta regresiva en vivo (propuesta 2) ---------- */
  const spot = $('#spotlight');
  if (spot && proximas.length) {
    const c = proximas[0];
    $('#spotName').textContent = c.nombre;
    $('#spotWhen').textContent = `${c.dia} ${c.diaMes} · ${c.dist}`;
    $('#spotPoster').src = BASE + c.poster;
    $('#spotPoster').alt = `Póster de ${c.nombre}`;
    const m = $('#spotMascot');
    if (c.mascota) m.src = BASE + c.mascota; else m.hidden = true;
    $('#spotOpen').dataset.raceOpen = c.id;
    const [hh, mm] = (c.hora || '00:00').split(':').map(Number);
    const target = new Date(c.date); target.setHours(hh || 0, mm || 0, 0, 0);
    const u = (k) => $(`[data-u="${k}"]`, spot);
    const tick = () => {
      let ms = Math.max(0, target - Date.now());
      const d = Math.floor(ms / 864e5); ms -= d * 864e5;
      const h = Math.floor(ms / 36e5); ms -= h * 36e5;
      const mi = Math.floor(ms / 6e4); ms -= mi * 6e4;
      u('d').textContent = d; u('h').textContent = pad(h); u('m').textContent = pad(mi); u('s').textContent = pad(Math.floor(ms / 1e3));
    };
    tick();
    setInterval(tick, 1000);
    spot.hidden = false;
  }

  /* ---------- Filtros por circuito (Eventos) ---------- */
  const filters = $$('.filter');
  filters.forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $$('[data-races="all"] .race').forEach((race) => {
      const show = f === 'all' || race.dataset.circuit === f;
      race.hidden = !show;
      race.classList.remove('is-entering');
      if (show) { void race.offsetWidth; race.classList.add('is-entering'); }
    });
  }));

  /* ---------- Visor de imágenes (calendario completo) ---------- */
  const lightbox = $('#lightbox');
  if (lightbox) {
    const img = $('#lightboxImg');
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-full]');
      if (!trigger) return;
      if (typeof lightbox.showModal !== 'function') { window.open(trigger.dataset.full, '_blank'); return; }
      img.src = trigger.dataset.full;
      img.alt = trigger.querySelector('img')?.alt || '';
      lightbox.showModal();
    });
    $('#lightboxClose').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', () => img.removeAttribute('src'));
  }

  /* ---------- Enlaces generales de WhatsApp ---------- */
  const generalWa = waUrl('Hola PaceLab, quiero información sobre la temporada 2027.');

  /* ---------- Próximo evento (Eventos): carreras fuera del circuito que aún no pasan; se oculta si no hay ---------- */
  $$('[data-otras]').forEach((el) => { el.hidden = !OTRAS_PROX.length; });
  $$('[data-otras-title]').forEach((el) => { el.textContent = OTRAS_PROX.length > 1 ? 'Próximos eventos' : 'Próximo evento'; });

  /* ---------- Página de Inscripción: lista de carreras, cada una con el link a su formulario ---------- */
  const inscLead = $('.page-head [data-insc-lead]');
  if (inscLead && !INSC_OPEN) inscLead.textContent = 'Las inscripciones de la temporada 2027 abren pronto. Aquí tendrás el botón de cada carrera.';

  /* ---------- Ninguna carrera con inscripción abierta: ocultar "Inscríbete" y desactivar los botones generales ---------- */
  if (!INSC_OPEN) {
    html.classList.add('insc-closed');
    $$('a[href^="inscripcion.html"]').forEach((a) => {
      if (a.hasAttribute('data-wa-link')) {
        // Sin número de WhatsApp, estos enlaces llevaban a Inscripción: se ocultan mientras está cerrada
        if (!generalWa) (a.closest('footer li') || a).hidden = true;
        return;
      }
      if (a.closest('nav') || a.classList.contains('hdr__cta')) { a.hidden = true; return; }
      if (a.closest('footer li')) { a.closest('li').hidden = true; return; }
      if (a.classList.contains('btn')) {
        const chip = document.createElement('span');
        chip.className = `${a.className} is-disabled is-soon`;
        chip.setAttribute('aria-disabled', 'true');
        chip.textContent = SOON;
        a.replaceWith(chip);
      }
    });
  }

  if (generalWa) {
    $$('[data-wa-link]').forEach((a) => { a.href = generalWa; a.target = '_blank'; a.rel = 'noopener'; });
  }

  /* ---------- Header y menú móvil ---------- */
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const nav = $('#nav');

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      header.classList.toggle('menu-open', open);
      html.classList.toggle('menu-locked', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 881px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  }

  // Llegar con #carrera (por ejemplo desde "Próxima carrera"): mostrar la tarjeta y abrir su ficha
  if (location.hash.length > 1) {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'center' }));
      const race = CARRERAS.find((c) => c.id === id);
      if (race && modal) setTimeout(() => openRace(race), arrivedWithCurtain ? 650 : 250);
    }
  }

  /* ---------- Año ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
