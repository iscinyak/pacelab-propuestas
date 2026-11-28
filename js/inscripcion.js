/* PaceLab Club — Formulario de inscripción por pasos
   Usa los datos de js/main.js (window.PACELAB). Pasos: Carrera → Tus datos → Salud → Confirmar. */
(() => {
  const P = window.PACELAB;
  const form = document.getElementById('regForm');
  if (!P || !form) return;
  const { CONFIG, CARRERAS, esc, parseDate, waUrl, reduceMotion } = P;
  const BASE = P.BASE || '';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const upcoming = CARRERAS.filter((c) => !c.past);
  const steps = $$('[data-step]', form);
  const dots = $$('[data-step-dot]', form);
  const back = $('#regBack');
  const next = $('#regNext');
  const submit = $('#regSubmit');
  const alertBox = $('#regAlert');
  const DRAFT = 'pacelab-inscripcion';
  let current = 0;

  /* ---------- Mensajes de error (uno por campo) ---------- */
  const MSG = {
    carrera: 'Elige la carrera en la que quieres correr.',
    distancia: 'Elige la distancia.',
    talla: 'Elige la talla de tu camiseta.',
    nombre: 'Escribe tu nombre.',
    apellido: 'Escribe tu apellido.',
    documento: 'Escribe tu cédula o pasaporte, por ejemplo 8-123-4567.',
    nacimiento: 'Escribe tu fecha de nacimiento completa.',
    sexo: 'Elige una opción.',
    correo: 'Escribe un correo válido, como nombre@correo.com.',
    correo2: 'Los dos correos deben ser iguales.',
    whatsapp: 'Escribe un número de WhatsApp válido, por ejemplo 6123-4567.',
    tutor: 'Escribe el nombre de tu padre, madre o tutor.',
    tutorDocumento: 'Escribe la cédula de tu padre, madre o tutor.',
    emergenciaNombre: 'Escribe el nombre de tu contacto de emergencia.',
    emergenciaTelefono: 'Escribe un teléfono válido para tu contacto de emergencia.',
    parentesco: 'Elige el parentesco.',
    sangre: 'Elige tu tipo de sangre, o "No lo sé".',
    pago: 'Elige cómo prefieres pagar.',
    terminos: 'Para inscribirte debes aceptar el reglamento y el descargo de responsabilidad.',
    autorizacionTutor: 'Tu padre, madre o tutor debe autorizar tu participación.',
  };

  /* ---------- Lectura de valores ---------- */
  const val = (name) => {
    const el = form.elements[name];
    if (!el) return '';
    if (el instanceof RadioNodeList) return el.value;
    if (el.type === 'checkbox' || el.type === 'radio') return el.checked ? el.value : '';
    return el.value.trim();
  };
  const race = () => CARRERAS.find((c) => c.id === val('carrera'));
  const priceFor = (c, d) => (c && d && c.precios && c.precios[d] != null ? c.precios[d] : null);
  const money = (n) => `$${Number(n).toFixed(2)}`;
  const raceDate = (c) => `${c.dia} ${c.diaMes} de ${c.date.getFullYear()}`;
  const fmtDate = (iso) => { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
  const ageOn = (iso, date) => {
    const b = parseDate(iso);
    let a = date.getFullYear() - b.getFullYear();
    const m = date.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && date.getDate() < b.getDate())) a -= 1;
    return a;
  };
  const runnerAge = () => {
    const c = race();
    const n = val('nacimiento');
    return c && /^\d{4}-\d{2}-\d{2}$/.test(n) ? ageOn(n, c.date) : null;
  };

  /* ---------- Opciones que dependen de los datos ---------- */
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  $('#raceOptions').innerHTML = upcoming.length
    ? upcoming.map((c) => `
      <label class="race-option">
        <input type="radio" name="carrera" value="${c.id}" required>
        <img src="${BASE}${c.poster}" alt="" width="960" height="1280" loading="lazy">
        <span class="race-option__text"><strong>${esc(c.nombre)}</strong><span>${c.dia} ${c.diaMes} · ${c.dist}</span></span>
        <span class="race-option__check" aria-hidden="true">${check}</span>
      </label>`).join('')
    : '<p class="field__hint">No hay carreras con inscripciones abiertas en este momento.</p>';

  const pagos = CONFIG.metodosPago || [];
  if (pagos.length) {
    $('#pagoOptions').innerHTML = pagos.map((p, i) => `<label class="pill"><input type="radio" name="pago" value="${esc(p)}"${i === 0 ? ' required' : ''}><span>${esc(p)}</span></label>`).join('');
  } else {
    $('#pagoField').hidden = true;
  }

  const renderDistances = () => {
    const c = race();
    const box = $('#distOptions');
    const prev = val('distancia');
    if (!c) { box.innerHTML = '<p class="field__hint">Primero elige una carrera.</p>'; return; }
    box.innerHTML = c.distancias.map((d) => {
      const p = priceFor(c, d);
      const checked = prev === d || c.distancias.length === 1;
      return `<label class="pill"><input type="radio" name="distancia" value="${d}" required${checked ? ' checked' : ''}><span>${d}${p != null ? ` · ${money(p)}` : ''}</span></label>`;
    }).join('');
  };

  // Menores de 18 el día de la carrera: datos y autorización del tutor
  const syncMinor = () => {
    const age = runnerAge();
    $('#hint-edad').textContent = age != null && age >= 0 ? `Tendrás ${age} años el día de la carrera.` : '';
    const minor = age != null && age >= 0 && age < 18;
    $('#minorBlock').hidden = !minor;
    $('#autorizacionField').hidden = !minor;
    ['tutor', 'tutorDocumento', 'autorizacionTutor'].forEach((n) => { form.elements[n].required = minor; });
  };

  // Tarjeta lateral
  const updateCard = () => {
    const c = race();
    const d = val('distancia');
    const poster = $('#cardPoster');
    poster.src = BASE + (c ? c.poster : 'assets/img/mascotas-grupo.webp');
    poster.parentElement.classList.toggle('is-empty', !c);
    $('#cardName').textContent = c ? c.nombre : 'Elige una carrera';
    $('#cardMeta').textContent = c ? raceDate(c) : 'Temporada 2027';
    $('#cardDist').textContent = d || '—';
    $('#cardTalla').textContent = val('talla') || '—';
    const p = priceFor(c, d);
    $$('.js-price').forEach((el) => { el.hidden = p == null; });
    if (p != null) $('#cardPrice').textContent = money(p);
  };

  /* ---------- Validación ---------- */
  $$('fieldset.field').forEach((fs) => {
    const err = $('.field__error', fs);
    if (err) fs.setAttribute('aria-describedby', err.id);
  });

  const setError = (name, text) => {
    const controls = $$(`[name="${name}"]`, form);
    const field = controls[0]?.closest('.field');
    const err = document.getElementById(`err-${name}`);
    if (err) err.textContent = text || '';
    if (field) field.classList.toggle('has-error', Boolean(text));
    controls.forEach((c) => (text ? c.setAttribute('aria-invalid', 'true') : c.removeAttribute('aria-invalid')));
  };

  const checkField = (name) => {
    const controls = $$(`[name="${name}"]`, form);
    if (!controls.length) return true;
    const el = controls[0];
    if (el.closest('[hidden]')) { setError(name, ''); return true; }
    const v = val(name);
    let msg = '';
    if (el.required && !v) msg = MSG[name] || 'Completa este campo.';
    else if (v && el.validity && !el.validity.valid) msg = MSG[name] || 'Revisa este dato.';
    if (!msg && name === 'correo2' && v.toLowerCase() !== val('correo').toLowerCase()) msg = MSG.correo2;
    if (!msg && name === 'nacimiento' && v) {
      const b = parseDate(v);
      if (b > new Date()) msg = 'La fecha de nacimiento no puede ser en el futuro.';
    }
    setError(name, msg);
    return !msg;
  };

  const namesIn = (el) => [...new Set($$('input[name], select[name], textarea[name]', el).map((e) => e.name))];

  const validateStep = (i) => {
    const names = namesIn(steps[i]);
    const ok = names.map(checkField);
    const firstBad = names.find((_, k) => !ok[k]);
    if (!firstBad) return true;
    const target = $(`[name="${firstBad}"]`, form);
    target.focus({ preventScroll: true });
    target.closest('.field').scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    return false;
  };

  /* ---------- Borrador (se guarda en esta pestaña mientras completas) ---------- */
  let draftTimer;
  const saveDraft = (() => {
    return () => {
      clearTimeout(draftTimer);
      draftTimer = setTimeout(() => {
        try {
          const data = {};
          for (const el of form.elements) {
            if (!el.name || el.name === 'terminos' || el.name === 'autorizacionTutor') continue;
            if (el.type === 'radio') { if (el.checked) data[el.name] = el.value; } else if (el.type === 'checkbox') data[el.name] = el.checked; else data[el.name] = el.value;
          }
          sessionStorage.setItem(DRAFT, JSON.stringify(data));
        } catch { /* sin almacenamiento disponible */ }
      }, 300);
    };
  })();
  const clearDraft = () => {
    clearTimeout(draftTimer); // cancela un guardado pendiente para que no reaparezca tras enviar
    try { sessionStorage.removeItem(DRAFT); } catch { /* nada */ }
  };
  const pickRace = (id) => {
    const r = $$('input[name="carrera"]', form).find((i) => i.value === id);
    if (r) r.checked = true;
    return Boolean(r);
  };
  const restoreDraft = () => {
    let data = null;
    try { data = JSON.parse(sessionStorage.getItem(DRAFT) || 'null'); } catch { data = null; }
    if (!data) return;
    if (data.carrera) pickRace(data.carrera);
    renderDistances();
    Object.entries(data).forEach(([k, v]) => {
      if (k === 'carrera') return;
      $$(`[name="${k}"]`, form).forEach((el) => {
        if (el.type === 'radio') el.checked = el.value === v;
        else if (el.type === 'checkbox') el.checked = Boolean(v);
        else el.value = v;
      });
    });
  };

  /* ---------- Cambios en el formulario ---------- */
  form.addEventListener('change', (e) => {
    const n = e.target.name;
    if (!n) return;
    if (n === 'carrera') { renderDistances(); setError('carrera', ''); setError('distancia', ''); syncMinor(); }
    if (n === 'nacimiento') syncMinor();
    if (e.target.closest('.field')?.classList.contains('has-error')) checkField(n);
    updateCard();
    saveDraft();
  });
  form.addEventListener('input', (e) => {
    const n = e.target.name;
    if (!n) return;
    if (e.target.closest('.field')?.classList.contains('has-error')) checkField(n);
    if (n === 'correo' && $('#f-correo2').closest('.field').classList.contains('has-error')) checkField('correo2');
    if (n === 'nacimiento') syncMinor();
    saveDraft();
  });

  /* ---------- Resumen (paso 4) ---------- */
  const row = (k, v) => (v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : '');
  const group = (title, step, rows) => `
    <section class="summary__group">
      <div class="summary__head"><h3>${title}</h3><button type="button" class="summary__edit" data-goto="${step}">Editar</button></div>
      <dl>${rows}</dl>
    </section>`;
  const renderSummary = () => {
    const c = race();
    const age = runnerAge();
    const p = priceFor(c, val('distancia'));
    $('#regSummary').innerHTML =
      group('Carrera', 0, row('Carrera', c ? c.nombre : '') + row('Fecha', c ? raceDate(c) : '') + row('Distancia', val('distancia')) + row('Talla', val('talla')) + (p != null ? row('Precio', money(p)) : '')) +
      group('Corredor', 1, row('Nombre', `${val('nombre')} ${val('apellido')}`.trim()) + row('Documento', val('documento')) + row('Edad en la carrera', age != null ? `${age} años` : '') + row('Sexo', val('sexo')) + row('Correo', val('correo')) + row('WhatsApp', val('whatsapp')) + row('Equipo', val('equipo')) + (age != null && age < 18 ? row('Tutor', `${val('tutor')} · ${val('tutorDocumento')}`) : '')) +
      group('Emergencia', 2, row('Contacto', `${val('emergenciaNombre')} (${val('parentesco')})`) + row('Teléfono', val('emergenciaTelefono')) + row('Tipo de sangre', val('sangre')) + row('Salud', val('salud')));
  };
  $('#regSummary').addEventListener('click', (e) => {
    const b = e.target.closest('[data-goto]');
    if (b) show(Number(b.dataset.goto));
  });

  /* ---------- Navegación entre pasos ---------- */
  const show = (i) => {
    const dir = i > current ? 1 : -1;
    steps[current].hidden = true;
    steps[current].classList.remove('is-active', 'is-back');
    current = i;
    const s = steps[i];
    s.hidden = false;
    s.classList.toggle('is-back', dir < 0);
    void s.offsetWidth;
    s.classList.add('is-active');
    dots.forEach((d, k) => {
      d.classList.toggle('is-current', k === i);
      d.classList.toggle('is-done', k < i);
      if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    $('#regProgress').style.transform = `scaleX(${(i + 1) / steps.length})`;
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    submit.hidden = i !== steps.length - 1;
    alertBox.hidden = true;
    if (i === steps.length - 1) renderSummary();
    const top = form.getBoundingClientRect().top + window.scrollY - 96;
    if (window.scrollY > top) window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    $('h2', s).focus({ preventScroll: true });
  };
  next.addEventListener('click', () => { if (validateStep(current)) show(current + 1); });
  back.addEventListener('click', () => show(current - 1));

  /* ---------- Envío ---------- */
  const collect = () => {
    const c = race();
    const age = runnerAge();
    const d = {
      carrera: c ? c.nombre : '', fecha: c ? c.fecha : '', distancia: val('distancia'), talla: val('talla'),
      nombre: val('nombre'), apellido: val('apellido'), documento: val('documento'), nacimiento: val('nacimiento'), edad: age,
      sexo: val('sexo'), nacionalidad: val('nacionalidad'), correo: val('correo'), whatsapp: val('whatsapp'), equipo: val('equipo'),
      emergenciaNombre: val('emergenciaNombre'), emergenciaTelefono: val('emergenciaTelefono'), parentesco: val('parentesco'),
      sangre: val('sangre'), salud: val('salud'), pago: val('pago'),
      terminos: val('terminos') ? 'Sí' : 'No', imagen: val('imagen') ? 'Sí' : 'No',
    };
    if (age != null && age < 18) Object.assign(d, { tutor: val('tutor'), tutorDocumento: val('tutorDocumento'), autorizacionTutor: val('autorizacionTutor') ? 'Sí' : 'No' });
    return d;
  };

  const message = (d) => {
    const c = race();
    const L = ['*Inscripción PaceLab 2027*', `Carrera: ${d.carrera}${c ? ` (${raceDate(c)})` : ''}`, `Distancia: ${d.distancia}`, `Talla de camiseta: ${d.talla}`, '',
      '*Corredor*', `Nombre: ${d.nombre} ${d.apellido}`, `Cédula o pasaporte: ${d.documento}`, `Fecha de nacimiento: ${fmtDate(d.nacimiento)} (${d.edad} años el día de la carrera)`, `Sexo: ${d.sexo}`];
    if (d.nacionalidad) L.push(`Nacionalidad: ${d.nacionalidad}`);
    L.push(`Correo: ${d.correo}`, `WhatsApp: ${d.whatsapp}`);
    if (d.equipo) L.push(`Equipo: ${d.equipo}`);
    if (d.tutor) L.push('', '*Padre, madre o tutor*', `Nombre: ${d.tutor}`, `Cédula: ${d.tutorDocumento}`, `Autoriza la participación: ${d.autorizacionTutor}`);
    L.push('', '*Emergencia*', `Contacto: ${d.emergenciaNombre} (${d.parentesco})`, `Teléfono: ${d.emergenciaTelefono}`, `Tipo de sangre: ${d.sangre}`);
    if (d.salud) L.push(`Salud: ${d.salud}`);
    L.push('');
    if (d.pago) L.push(`Pago preferido: ${d.pago}`);
    L.push(`Acepta el reglamento: ${d.terminos}`, `Autoriza uso de imagen: ${d.imagen}`);
    return L.join('\n');
  };

  const finish = (mode, d) => {
    const c = race();
    const first = d.nombre.split(' ')[0];
    const copy = {
      sent: [`¡Listo, ${first}!`, `Recibimos tu inscripción a ${d.carrera}. Te escribiremos a ${d.correo} con los siguientes pasos.`],
      whatsapp: [`¡Ya casi, ${first}!`, `Abrimos WhatsApp con tu inscripción a ${d.carrera}. Envía el mensaje para completarla.`],
      email: [`¡Ya casi, ${first}!`, `Abrimos tu correo con tu inscripción a ${d.carrera}. Envíalo para completarla. Si no se abrió, escríbenos a ${CONFIG.email}.`],
    }[mode];
    $('#doneMascot').src = BASE + (c && c.mascota ? c.mascota : 'assets/img/mascota-guepardo-sm.webp');
    $('#doneTitle').textContent = copy[0];
    $('#doneText').textContent = copy[1];
    form.hidden = true;
    const box = $('#regDone');
    box.hidden = false;
    box.focus({ preventScroll: true });
    const top = box.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (current < steps.length - 1) { if (validateStep(current)) show(current + 1); return; }
    if (!validateStep(current)) return;

    const d = collect();
    const label = submit.textContent;
    submit.disabled = true; back.disabled = true; submit.textContent = 'Enviando…';
    let mode;
    try {
      if (CONFIG.endpoint) {
        const r = await fetch(CONFIG.endpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        mode = 'sent';
      } else {
        const text = message(d);
        const wa = waUrl(text);
        if (wa) {
          window.open(wa, '_blank', 'noopener');
          mode = 'whatsapp';
        } else {
          const subject = encodeURIComponent(`Inscripción ${d.carrera} 2027 – ${d.nombre} ${d.apellido}`);
          window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${encodeURIComponent(text.replace(/\*/g, ''))}`;
          mode = 'email';
        }
      }
    } catch {
      alertBox.textContent = `No pudimos enviar tu inscripción. Revisa tu conexión e inténtalo de nuevo, o escríbenos a ${CONFIG.email}.`;
      alertBox.hidden = false;
      return;
    } finally {
      submit.disabled = false; back.disabled = false; submit.textContent = label;
    }
    clearDraft();
    finish(mode, d);
  });

  // Inscribir a otra persona en la misma carrera
  $('#regAnother').addEventListener('click', () => {
    const keep = val('carrera');
    form.reset();
    if (keep) pickRace(keep);
    renderDistances();
    syncMinor();
    updateCard();
    $$('.field.has-error', form).forEach((f) => f.classList.remove('has-error'));
    $$('.field__error', form).forEach((el) => { el.textContent = ''; });
    $('#regDone').hidden = true;
    form.hidden = false;
    show(0);
  });

  /* ---------- Inicio ---------- */
  restoreDraft();
  const pedida = new URLSearchParams(location.search).get('carrera');
  if (pedida) pickRace(pedida);
  renderDistances();
  syncMinor();
  updateCard();
})();
