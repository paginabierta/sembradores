/* Sembradores · navegación y pantallas */
{
  const $ = s => document.querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = window.CONFIG || {};
  const E = window.SEM.escuelas;
  const porId = id => E.find(e => e.id === id);
  const MOD = e => (e.modulos && e.modulos.length ? e.modulos : (e.modulo ? [e.modulo] : []));
  const clave = (id, m, n) => m === 1 ? id + '-' + n : id + '-m' + m + '-' + n;
  const ruta = (id, m, n) => m === 1 ? 'leccion-' + id + '-' + n : 'leccion-' + id + '-' + m + '-' + n;
  const plano = e => MOD(e).flatMap((x, mi) => x.lecciones.map((l, i) => ({ m: mi + 1, n: i + 1, l, mod: x })));
  const totalE = e => plano(e).length;
  const hechaE = (e, m, n) => DATOS.hechaK(clave(e.id, m, n));
  const hechasE = e => plano(e).filter(x => hechaE(e, x.m, x.n)).length;
  const numero = (l, i) => { const m = String(l.titulo || '').match(/^Sesi[oó]n (\d+)/); return m ? m[1] : /^Introducci/i.test(l.titulo || '') ? 'i' : i + 1; };
  const urlSegura = u => /^(https?:\/\/|recursos\/|\.\/)/i.test(String(u || '').trim()) ? String(u).trim() : '';
  function recursos(l) {
    const R = (l.recursos || []).filter(r => urlSegura(r.url));
    if (!R.length) return '';
    return `<section class="no-print"><h2>Recursos de la lección</h2><div class="recursos">${R.map(r => {
      const u = urlSegura(r.url), t = esc(r.titulo || 'Recurso'), low = u.toLowerCase().split('?')[0];
      if (/\.(mp3|m4a|ogg|wav|aac|opus)$/.test(low)) return `<div class="recurso"><b>${t}</b><audio controls preload="none" src="${esc(u)}"></audio><a class="nota" href="${esc(u)}" target="_blank" rel="noopener">Descargar el audio</a></div>`;
      if (/\.(jpg|jpeg|png|webp|gif)$/.test(low)) return `<div class="recurso"><b>${t}</b><img src="${esc(u)}" alt="${t}" loading="lazy"></div>`;
      const tipo = /\.pdf$/.test(low) ? 'PDF' : /youtu\.?be/.test(low) ? 'Video' : /\.(docx?|pptx?)$/.test(low) ? 'Documento' : 'Enlace';
      return `<a class="recurso enlace" href="${esc(u)}" target="_blank" rel="noopener">${icono.ficha}<span><b>${t}</b><br><span class="nota">${tipo}</span></span></a>`;
    }).join('')}</div></section>`;
  }
  const colores = { trigo: 'var(--trigo)', barro: 'var(--barro)', cafetal: 'var(--cafetal)', cielo: 'var(--cielo)', oro: 'var(--oro-claro)' };
  const GRUPOS = ['Escuela de Jesús', 'Fundamentos', 'Ministerios', 'Sectores', 'Sacramentos'];
  /* Las etapas oficiales de la Escuela Parroquial de Formación en Discipulado Misionero. */
  const PASOS = [
    { n: 1, t: 'Etapa inicial kerigmática', p: 'Aspirante', dur: '5 meses', d: 'El encuentro con Jesucristo en 18 sesiones. Abierta a todos, sin requisitos.', rito: 'Entrega del signo de la Cruz', c: '#E07A5C', ir: 'escuela-kerigma' },
    { n: 2, t: 'Etapa básica', p: 'Catecúmeno', dur: '18 meses', d: 'Itinerario de fe en seis bloques: hijo de Dios, la Escritura, discípulo, apóstol, oración y Credo.', rito: 'Una entrega al final de cada bloque', c: '#C99A2E', ir: 'escuela-fe' },
    { n: 3, t: 'Etapa específica', p: 'Fiel cristiano', dur: '1 año', d: 'La escuela de tu servicio: catequesis, liturgia, familia, escucha… con práctica en tu parroquia.', rito: 'Petición del ministerio, escrutinio, retiro, recepción del ministerio y envío', c: '#9FB58A', ir: 'escuelas' },
    { n: 4, t: 'Formación superior', p: 'Ministro', dur: 'Diplomados', d: 'Diplomados presenciales en el Instituto Diocesano y formación permanente de agentes y presbíteros.', rito: '', c: '#C4D2E0', ir: 'escuela-clero' }
  ];
  const SACRAMENTAL = { n: 0, t: 'Preparación para los sacramentos', p: 'Familia', dur: 'Antes de la celebración', d: '', rito: '', c: '#C4D2E0', ir: 'escuelas' };
  const etapa = e => (e && e.paso === 0) ? SACRAMENTAL : (PASOS[(e && e.paso ? e.paso : 3) - 1] || PASOS[2]);
  const ACRED_ESPECIFICA = {
    texto: 'Al terminar la etapa escribe un resumen de mínimo dos páginas sobre la experiencia que viviste y lo que recibiste. Tu párroco y el subcomité de formación lo leen y lo presentan a la Delegación de Ministerios Laicales.',
    preguntas: ['¿Qué aprendí en esta etapa para mi servicio?', '¿Cómo viví la práctica pastoral en mi parroquia?', '¿Qué ministerio siento que Dios me pide y por qué?']
  };
  const acreditacionDe = e => e.acreditacion || (e.paso === 3 ? ACRED_ESPECIFICA : null);
  const ritoFinalDe = e => e.ritoFinal || (e.paso === 3 ? PASOS[2].rito : '');
  const REV = () => DATOS.revision();
  const MIN_PALABRAS = 400;
  const palabras = s => (String(s || '').trim().match(/\S+/g) || []).length;

  const icono = {
    radio: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8l10-5"/><circle cx="15" cy="14" r="3"/><path d="M6 12h3M6 15h3"/></svg>',
    wa: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8.5 19z"/><path d="M9 10h6M9 13h4"/></svg>',
    grupo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 2-5 4-5s6 2 6 5"/></svg>',
    pantalla: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    ficha: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
    brote: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 21v-9"/><path d="M12 13c-4 0-6-3-6-6 4 0 6 3 6 6zM12 11c3 0 5-2 5-5-3 0-5 2-5 5z"/><path d="M7 21h10"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="#2B2118"/></svg>',
    stop: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="#2B2118"/></svg>'
  };

  const montana = `<svg viewBox="0 0 520 440" role="img" aria-label="Montaña santandereana sembrada en terrazas, con una capilla en la cima">
    <rect width="520" height="440" rx="28" fill="#EBD9A8"/><circle cx="410" cy="92" r="40" fill="#F3D58A"/>
    <path d="M0 250 C90 150 170 120 250 150 C330 180 400 120 520 170 L520 440 L0 440Z" fill="#C9D6B8"/>
    <path d="M0 300 C110 220 200 205 290 228 C380 250 440 210 520 236 L520 440 L0 440Z" fill="#9FB58A"/>
    <path d="M0 360 C120 300 220 292 320 310 C410 326 470 300 520 312 L520 440 L0 440Z" fill="#6F8A5C"/>
    <path d="M0 410 C140 370 260 366 380 380 C450 388 490 380 520 384 L520 440 L0 440Z" fill="#A8432A"/>
    <g stroke="#F6F1E7" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round" fill="none" opacity=".8"><path d="M20 285 C120 215 210 200 300 222 C390 244 450 206 510 230"/><path d="M20 345 C130 290 230 282 330 300 C420 316 470 292 510 302"/></g>
    <g transform="translate(232 112)"><rect x="0" y="16" width="36" height="28" fill="#F6F1E7"/><path d="M-4 18 L18 2 L40 18Z" fill="#A8432A"/><rect x="14" y="28" width="8" height="16" fill="#1F3A5F"/><path d="M18 -14 V2 M12 -8 H24" stroke="#1F3A5F" stroke-width="2.5"/></g>
    <g fill="#2B2118"><path d="M88 318 c0-8 6-12 10-12 c0 6-4 12-10 12z"/><path d="M150 302 c0-8 6-12 10-12 c0 6-4 12-10 12z"/><path d="M212 296 c0-8 6-12 10-12 c0 6-4 12-10 12z"/><path d="M380 300 c0-8 6-12 10-12 c0 6-4 12-10 12z"/></g></svg>`;

  /* ---------- Piezas ---------- */
  function sobre(e) {
    const total = Math.max(1, totalE(e)), hechas = hechasE(e);
    const pct = Math.round(hechas / total * 100);
    return `<a class="sobre" href="#escuela-${e.id}">
      <div class="diente" style="background:${colores[e.color]}"></div>
      <div class="cab" style="background:${colores[e.color]}">
        <div><span class="grupo">${esc(e.grupo)}</span><span class="nombre">${esc(e.nombre)}</span></div>${icono.brote}
      </div>
      <div class="cuerpo">
        <p>${esc(e.texto)}</p>
        ${hechas ? `<div class="barra" aria-label="${pct}% de la escuela"><i style="width:${pct}%"></i></div><span class="nota">${hechas} de ${total} sesiones</span>` : ''}
        <span class="para">Para: ${esc(e.para)}</span>
      </div></a>`;
  }

  function canales() {
    const emis = (C.emisoras || []).length
      ? 'En ' + C.emisoras.map(x => esc(x.nombre) + (x.horario ? ' (' + esc(x.horario) + ')' : '')).join(', ') + '.'
      : 'Cada semana en las emisoras parroquiales y comunitarias que se unan, con repetición.';
    return `<div class="grid">
      <div class="tarjeta">${icono.radio}<h3>Por la radio</h3><p>${emis}</p></div>
      <div class="tarjeta">${icono.wa}<h3>Por WhatsApp</h3><p>La lección cabe en un mensaje: compártela con tu grupo con un toque.</p></div>
      <div class="tarjeta">${icono.grupo}<h3>En el encuentro</h3><p>Una vez al mes, con el tutor de tu zona: compartir, orar y celebrar lo aprendido.</p></div>
      <div class="tarjeta">${icono.pantalla}<h3>En el celular</h3><p>Aquí mismo: lees o el celular te lee la lección en voz alta, y llevas tu avance.</p></div>
    </div>`;
  }

  function camino() {
    return `<div class="camino">
      <div class="fila" style="justify-content:space-between;align-items:end">
        <div style="display:flex;flex-direction:column;gap:8px;max-width:36em"><span class="eyebrow">El camino · Escuela de Jesús</span>
        <h2>Nadie hace un curso suelto: todos caminan por la misma vereda.</h2>
        <p style="color:#D9CDB8">Es la Escuela Parroquial de Formación en Discipulado Misionero de la diócesis: unos tres años, a tu ritmo, con una sesión por semana, tu cuaderno y un encuentro al mes en tu parroquia o tu vereda.</p></div>
        <a href="#mi-camino" style="color:var(--oro-claro);font-weight:700">¿En qué etapa voy?</a>
      </div>
      <ol class="pasos">${PASOS.map(p => `<li><span class="num" style="background:${p.c}">${p.n}</span><h3>${p.t}</h3><span class="etapa-dato">${p.p} · ${p.dur}</span><p>${p.d}</p>${p.rito ? `<p class="etapa-rito">✝ ${p.rito}</p>` : ''}<a href="#${p.ir}">Ver</a></li>`).join('')}</ol>
    </div>`;
  }

  /* ---------- Vistas ---------- */
  function inicio() {
    const destacadas = E.filter(e => e.grupo !== 'Escuela de Jesús' && e.paso !== 0);
    const sacr = E.filter(e => e.paso === 0);
    return `<section class="hero"><div class="wrap">
      <div class="txt">
        <span class="eyebrow">Plataforma Diocesana de Formación</span>
        <h1>Formación que llega hasta la vereda.</h1>
        <p class="lead">Biblia, catequesis, liturgia, familia, jóvenes, escucha y formación del clero. Un mismo camino para laicos y presbíteros: en el celular, por la radio, por WhatsApp y en el encuentro de tu zona.</p>
        <div class="fila"><a class="btn" href="#escuela-kerigma">Empezar mi camino</a><a class="btn linea" href="#escuelas">Ver las escuelas</a></div>
        <p class="cita">«Salió el sembrador a sembrar» (Mt 13, 3)</p>
      </div>
      <div class="fig">${montana}</div>
    </div></section>
    <section class="band"><div class="wrap"><h2>Cada lección llega por cuatro caminos</h2><p class="sub">Sin señal, sin tiempo o sin computador, nadie se queda por fuera.</p>${canales()}</div></section>
    <section class="band" style="padding-top:0"><div class="wrap">${camino()}</div></section>
    <section class="band" style="padding-top:0"><div class="wrap">
      <div class="fila" style="justify-content:space-between;align-items:end;margin-bottom:22px"><div><span class="eyebrow">Nueve escuelas</span><h2>Escoge qué semilla vas a sembrar</h2></div><a class="btn linea peq" href="#escuelas">Todas las escuelas</a></div>
      <div class="sobres">${destacadas.map(sobre).join('')}</div>
    </div></section>
    ${sacr.length ? `<section class="band" style="padding-top:0"><div class="wrap"><div class="caja fila" style="justify-content:space-between;align-items:center;gap:18px">
      <div style="flex:1 1 380px"><span class="eyebrow">Para las familias</span><h2 style="font-size:28px;margin:4px 0 6px">¿Van a bautizar a su hijo?</h2><p style="color:var(--suave)">Papás, mamás, padrinos y madrinas: prepárense desde la casa para entender lo que van a pedir y lo que les toca después.</p></div>
      <div class="fila">${sacr.map(e => `<a class="btn" href="#escuela-${e.id}">${esc(e.nombre)}</a>`).join('')}</div></div></div></section>` : ''}
    <section class="band" style="padding-top:0"><div class="wrap fila" style="align-items:stretch">
      <div class="caja" style="flex:1 1 420px"><h2 style="font-size:28px;margin-bottom:10px">¿Cómo funciona?</h2>
        <ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:8px;color:var(--suave)">
          <li>Te inscribes con tu nombre y tu parroquia.</li>
          <li>Cada semana estudias una sesión y escribes tu compromiso en «Mi cuaderno».</li>
          <li>Una vez al mes te reúnes con tu grupo, el párroco y el subcomité de formación.</li>
          <li>Al terminar cada etapa entregas un resumen y la comunidad celebra el rito: la Cruz, los Mandamientos, la Biblia… hasta el envío.</li>
        </ol></div>
      <div class="caja oscura" style="flex:1 1 320px;display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Para párrocos</span>
        <h2 style="font-size:26px;color:#F6F1E7">Inscribe a tus agentes y acompaña su camino</h2>
        <p style="color:#D9CDB8">Cómo usar Sembradores en tu parroquia, la carta de aval y el rito de envío.</p>
        <a class="btn oro" style="align-self:start;margin-top:auto" href="#parrocos">Ver la guía</a></div>
    </div></section>`;
  }

  let filtro = 'Todas';
  function escuelas() {
    const lista = filtro === 'Todas' ? E : E.filter(e => e.grupo === filtro);
    return `<section class="band"><div class="wrap">
      <span class="eyebrow">Escuelas</span><h2>Todas las rutas de formación</h2>
      <p class="sub">La Escuela de Jesús es para todos. Después, cada quien sigue en la escuela de su servicio.</p>
      <div class="filtros" role="group" aria-label="Filtrar escuelas" style="margin-bottom:24px">
        ${['Todas'].concat(GRUPOS).map(g => `<button type="button" data-filtro="${g}" aria-pressed="${g === filtro}">${g}</button>`).join('')}
      </div>
      <div class="sobres">${lista.map(sobre).join('')}</div>
    </div></section>`;
  }

  function escuela(id) {
    const e = porId(id); if (!e) return noExiste();
    const P = plano(e), total = P.length, hechas = hechasE(e);
    const sig = P.find(x => !hechaE(e, x.m, x.n)) || P[0];
    return `<section class="cabecera" style="background:${colores[e.color]}"><div class="wrap">
      <div style="display:flex;flex-direction:column;gap:10px;max-width:42em">
        <nav class="migas" aria-label="Ruta"><a href="#escuelas">Escuelas</a> › ${esc(e.nombre)}</nav>
        <span class="eyebrow" style="color:var(--arcilla-osc)">${e.paso === 0 ? 'Preparación para los sacramentos' : esc(e.grupo) + ' · ' + esc(etapa(e).t)}</span>
        <h1>${esc(e.nombre)}</h1><p>${esc(e.descripcion || e.texto)}</p>
      </div>
      <div class="avance"><span class="nota">Tu avance</span>
        <div class="barra"><i style="width:${total ? Math.round(hechas / total * 100) : 0}%"></i></div>
        <b>${hechas} de ${total} sesiones</b>
        ${sig ? `<a class="btn peq" href="#${ruta(e.id, sig.m, sig.n)}">${hechas ? (hechas === total ? 'Repasar' : 'Seguir') : 'Empezar'}</a>` : ''}</div>
    </div></section>
    <div class="wrap cols">
      <main>
        ${MOD(e).map((mo, mi) => {
          const vr = REV().validacion['rito-' + e.id + '-m' + (mi + 1)];
          return `<div class="caja"><h2 style="font-size:28px;margin:0 0 14px">${esc(mo.titulo)}</h2>
          ${mo.descripcion ? `<p style="color:var(--suave);margin-bottom:10px">${esc(mo.descripcion)}</p>` : ''}
          <ol class="lista">${mo.lecciones.map((l, i) => {
            const h = hechaE(e, mi + 1, i + 1), cu = DATOS.entrada(clave(e.id, mi + 1, i + 1));
            return `<li><a href="#${ruta(e.id, mi + 1, i + 1)}"><span class="bola ${h ? 'hecha' : ''}">${h ? '✓' : numero(l, i)}</span><span><b>${esc(l.titulo)}</b><br><span class="nota">${esc(l.cita)}${(l.recursos || []).length ? ' · ' + l.recursos.length + ' recurso' + (l.recursos.length > 1 ? 's' : '') : ''}${cu ? ' · compromiso escrito' : ''}</span></span></a></li>`;
          }).join('')}${(mo.pendientes || []).map(p => `<li><div class="pendiente"><span class="bola">·</span><span>${esc(p)}<br><span class="nota">En preparación</span></span></div></li>`).join('')}</ol>
          ${!mo.lecciones.length && !(mo.pendientes || []).length ? '<p class="nota">El temario de este bloque está en preparación.</p>' : ''}
          ${mo.rito ? `<div class="rito"><span class="cruz" aria-hidden="true">✝</span><span>Al terminar: <b>${esc(mo.rito)}</b>${vr ? ` · <span class="hecho">celebrada el ${esc(vr)}</span>` : ', en la misa con tu comunidad'}</span></div>` : ''}
          </div>`;
        }).join('')}
        ${e.temarioOficial ? `<div class="caja"><p style="color:var(--suave)">${esc(e.temarioOficial)}</p></div>` : ''}
        ${e.proximos && e.proximos.length ? `<div class="caja"><h2 style="font-size:22px;margin-bottom:10px">En preparación</h2><ul style="margin:0;padding-left:20px;color:var(--suave)">${e.proximos.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="nota" style="margin-top:10px">Se abren a medida que el equipo de la escuela los prepara.</p></div>` : ''}
      </main>
      <aside>
        <div class="caja etapa-caja"><span class="eyebrow">${esc(etapa(e).t)}</span>
          <dl>${e.paso === 0 ? '' : `<dt>Te llamas</dt><dd>${esc(e.participante || etapa(e).p)}</dd>`}<dt>Duración</dt><dd>${esc(e.duracion || etapa(e).dur)}</dd><dt>Para</dt><dd>${esc(e.para)}</dd></dl>
          ${e.objetivo ? `<p style="color:var(--suave);margin-top:8px">${esc(e.objetivo)}</p>` : ''}
          ${e.requisito ? `<p class="nota" style="margin-top:8px">${esc(e.requisito)}</p>` : ''}</div>
        ${acreditacionDe(e) ? (() => {
          const a = DATOS.cuaderno().acreditacion[e.id], ok = REV().validacion['acred-' + e.id];
          return `<div class="caja"><h2 style="font-size:20px;margin-bottom:6px">Para acreditar la etapa</h2>
          <p style="color:var(--suave);font-size:16px">Un resumen de mínimo dos páginas sobre lo que viviste, con preguntas que te guían.</p>
          <p class="nota" style="margin:8px 0">${ok ? '✓ Etapa acreditada el ' + esc(ok) : a && a.entregado ? 'Entregado el ' + esc(a.entregado) + '. Tu parroquia lo está revisando.' : a ? 'Tienes un borrador guardado.' : 'Escríbelo cuando termines las sesiones.'}</p>
          <a class="btn peq linea" href="#acreditacion-${esc(e.id)}">${a ? 'Abrir mi resumen' : 'Escribir mi resumen'}</a></div>`;
        })() : ''}
        ${ritoFinalDe(e) ? `<div class="caja"><h2 style="font-size:20px;margin-bottom:6px">${e.paso === 0 ? 'La celebración' : 'Rito al terminar la etapa'}</h2><p style="color:var(--suave)">✝ ${esc(ritoFinalDe(e))}</p>${REV().validacion['rito-' + e.id] ? `<p class="nota" style="margin-top:6px">✓ Celebrado el ${esc(REV().validacion['rito-' + e.id])}</p>` : ''}</div>` : ''}
        ${e.fuentes && e.fuentes.length ? `<div class="caja"><h2 style="font-size:20px;margin-bottom:6px">Documentos de base</h2><ul style="margin:0;padding-left:20px;color:var(--suave);font-size:16px">${e.fuentes.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
        ${e.paso === 0 ? `<div class="caja oscura"><span class="eyebrow">Encuentro en la parroquia</span><p style="margin-top:6px;color:#D9CDB8">Antes de la fecha, papás y padrinos tienen un encuentro con el párroco o el catequista, en el templo o en la vereda. Lleven sus dudas y lo que escribieron en el cuaderno.</p></div>` : `<div class="caja oscura"><span class="eyebrow">Encuentro mensual</span><p style="margin-top:6px;color:#D9CDB8">Una vez al mes te reúnes con tu grupo, el párroco y el subcomité de formación, en el centro parroquial o en tu vereda. Lleva tu cuaderno. Pregunta la fecha en tu parroquia.</p><a href="#cuaderno" style="color:var(--oro-claro);font-weight:700;display:inline-block;margin-top:8px">Ver mi cuaderno</a></div>`}
      </aside>
    </div>`;
  }

  function leccion(id, m, n) {
    const e = porId(id); if (!e) return noExiste();
    const mo = MOD(e)[m - 1], l = mo && mo.lecciones[n - 1]; if (!l) return noExiste();
    const P = plano(e), idx = P.findIndex(x => x.m === m && x.n === n), ant = P[idx - 1], sig = P[idx + 1];
    const h = hechaE(e, m, n);
    return `<div class="wrap cols">
      <main><article class="caja leccion" id="ficha">
        <nav class="migas no-print" aria-label="Ruta"><a href="#escuela-${e.id}">${esc(e.nombre)}</a> › ${esc(mo.titulo)} › ${n} de ${mo.lecciones.length}</nav>
        <div><span class="eyebrow">${esc(e.nombre)} · ${esc(mo.titulo)}</span><h1>${esc(l.titulo)}</h1><p class="nota" style="margin-top:6px">${esc(l.cita)} · unos 25 minutos</p></div>
        <div class="reproductor"><button class="play" type="button" id="leer" aria-label="Escuchar la lección en voz alta">${icono.play}</button>
          <div style="flex:1 1 200px;display:flex;flex-direction:column;gap:4px"><b>Escuchar la lección</b><small id="estadoVoz">El celular te la lee en voz alta. También puedes leerla tranquilo.</small></div></div>
        <div class="canales">
          <a href="https://wa.me/?text=${encodeURIComponent(textoWhatsApp(e, l, m, n))}" target="_blank" rel="noopener">${icono.wa}Enviar por WhatsApp</a>
          <button type="button" id="imprimir">${icono.ficha}Imprimir la ficha</button>
        </div>
        ${l.ambientacion ? `<section><h2>Para empezar</h2><p style="margin-top:6px">${esc(l.ambientacion)}</p></section>` : ''}
        ${l.palabra ? `<div class="palabra"><b>La Palabra · ${esc(l.cita)}</b>${esc(l.palabra)}</div>` : ''}
        ${(l.contenido || []).length ? `<section class="texto"><h2>Para comprender</h2><div style="margin-top:8px">${l.contenido.map(p => `<p>${esc(p)}</p>`).join('')}</div></section>` : ''}
        ${recursos(l)}
        <div class="dos"><div><h3>Compromiso de la semana</h3><p>${esc(l.practica)}</p></div><div><h3>Para llevar al encuentro</h3><p>${esc(l.pregunta)}</p></div></div>
        ${l.oracion ? `<div class="oracion"><b style="font-style:normal;display:block;margin-bottom:4px">Oración y envío</b>${esc(l.oracion)}</div>` : ''}
        ${cuadernoLeccion(clave(e.id, m, n))}
        <div class="pie-leccion">
          ${ant ? `<a href="#${ruta(e.id, ant.m, ant.n)}" style="font-weight:700">‹ Anterior</a>` : `<a href="#escuela-${e.id}" style="font-weight:700">‹ La escuela</a>`}
          <div class="fila">
            <button class="btn ${h ? 'linea' : ''}" type="button" id="marcar">${h ? '✓ Sesión hecha' : 'Ya hice el compromiso'}</button>
            ${sig ? `<a class="btn oscuro" href="#${ruta(e.id, sig.m, sig.n)}">Siguiente ›</a>` : `<a class="btn oscuro" href="${acreditacionDe(e) ? '#acreditacion-' + e.id : '#escuela-' + e.id}">${acreditacionDe(e) ? 'Escribir mi resumen' : 'Terminar'}</a>`}
          </div>
        </div>
      </article></main>
      <aside><div class="caja"><h2 style="font-size:20px;margin-bottom:6px">${esc(mo.titulo)}</h2>
        <ol class="lista">${mo.lecciones.map((x, i) => { const hh = hechaE(e, m, i + 1); return `<li><a href="#${ruta(e.id, m, i + 1)}" ${i + 1 === n ? 'aria-current="page"' : ''}><span class="bola ${hh ? 'hecha' : ''}">${hh ? '✓' : numero(x, i)}</span><span style="${i + 1 === n ? 'font-weight:700' : ''}">${esc(x.titulo)}</span></a></li>`; }).join('')}</ol></div></aside>
    </div>`;
  }

  function textoWhatsApp(e, l, m, n) {
    return `*${C.nombre || 'Sembradores'} · ${e.nombre}*\n*${l.titulo}* (${l.cita})\n\n${l.ambientacion}\n\n*Compromiso de la semana:* ${l.practica}\n\n*Para el encuentro:* ${l.pregunta}\n\n${location.href.split('#')[0]}#${ruta(e.id, m, n)}`;
  }

  /* ---------- Mi cuaderno ---------- */
  function cuadernoLeccion(k) {
    const en = DATOS.entrada(k), nota = REV().revision[k], p = DATOS.perfil();
    return `<section class="cuaderno" id="cuaderno-leccion">
      <h2>Mi cuaderno</h2>
      <p class="nota">Escribe el compromiso que asumes esta semana y, después, cómo te fue. ${p && p.idNube ? 'Lo leen tu párroco y el equipo de formación de tu parroquia.' : 'Se guarda en este celular. <a href="#inscripcion">Inscríbete</a> para que tu parroquia pueda acompañarte.'}</p>
      <textarea id="cuadernoTexto" rows="5" aria-label="Mi compromiso de esta sesión" placeholder="Mi compromiso esta semana es…">${esc(en ? en.texto : '')}</textarea>
      <div class="fila no-print" style="align-items:center"><button class="btn peq oscuro" type="button" id="guardarCuaderno">Guardar en mi cuaderno</button><span class="nota" id="cuadernoEstado" role="status">${en ? 'Guardado el ' + esc(en.fecha) : ''}</span></div>
      ${nota ? `<div class="revision"><b>Nota del subcomité${nota.por ? ' · ' + esc(nota.por) : ''}</b>${esc(nota.nota)}</div>` : ''}
    </section>`;
  }

  function tituloClave(k) {
    const m = k.match(/^([a-z0-9]+)-(?:m(\d+)-)?(\d+)$/); if (!m) return null;
    const e = porId(m[1]); if (!e) return null;
    const mo = MOD(e)[(m[2] ? +m[2] : 1) - 1], l = mo && mo.lecciones[+m[3] - 1];
    return l ? { e, mo, l, ruta: ruta(e.id, m[2] ? +m[2] : 1, +m[3]) } : null;
  }

  function vistaCuaderno() {
    const c = DATOS.cuaderno(), R = REV(), p = DATOS.perfil();
    const claves = Object.keys(c.entradas);
    const porEscuela = {};
    claves.forEach(k => { const x = tituloClave(k); if (x) (porEscuela[x.e.id] = porEscuela[x.e.id] || []).push(Object.assign({ k }, x)); });
    const orden = E.filter(e => porEscuela[e.id]);
    const acred = Object.keys(c.acreditacion).filter(id => porId(id));
    return `<section class="band"><div class="wrap" style="display:flex;flex-direction:column;gap:22px">
      <div class="fila" style="justify-content:space-between;align-items:end"><div><span class="eyebrow">Mi cuaderno</span><h2>Mis compromisos</h2>
        <p class="sub" style="margin-bottom:0">Lo que escribes en cada sesión. Llévalo al encuentro mensual${p && p.idNube ? '; tu parroquia también lo ve aquí.' : '.'}</p></div>
        <div class="fila no-print">${p && p.idNube ? '<button class="btn peq linea" type="button" id="traerNotas">Ver notas de mi parroquia</button>' : '<a class="btn peq" href="#inscripcion">Inscribirme</a>'}<button class="btn peq oscuro" type="button" id="imprimir">Imprimir mi cuaderno</button></div></div>
      <span class="nota" id="notasEstado" role="status"></span>
      ${orden.length ? orden.map(e => `<div class="caja"><span class="eyebrow">${esc(etapa(e).t)}</span><h2 style="font-size:26px;margin-bottom:10px">${esc(e.nombre)}</h2>
        ${porEscuela[e.id].map(x => { const en = c.entradas[x.k], nota = R.revision[x.k]; return `<article class="entrada"><div class="fila" style="justify-content:space-between"><a href="#${x.ruta}"><b>${esc(x.l.titulo)}</b></a><span class="nota">${esc(en.fecha)}</span></div><p style="white-space:pre-line">${esc(en.texto)}</p>${nota ? `<div class="revision"><b>Nota del subcomité</b>${esc(nota.nota)}</div>` : ''}</article>`; }).join('')}</div>`).join('')
        : `<div class="caja"><p style="color:var(--suave)">Todavía no has escrito en tu cuaderno. Al final de cada sesión hay un espacio para tu compromiso.</p><a class="btn peq" style="margin-top:12px" href="#escuela-kerigma">Ir a la etapa inicial</a></div>`}
      ${acred.length ? `<div class="caja"><h2 style="font-size:24px;margin-bottom:10px">Mis resúmenes de etapa</h2><ul class="lista">${acred.map(id => { const a = c.acreditacion[id], ok = R.validacion['acred-' + id]; return `<li><a href="#acreditacion-${esc(id)}"><span class="bola ${ok ? 'hecha' : ''}">${ok ? '✓' : '·'}</span><span><b>${esc(porId(id).nombre)}</b><br><span class="nota">${ok ? 'Acreditada el ' + esc(ok) : a.entregado ? 'Entregado el ' + esc(a.entregado) : 'Borrador'}</span></span></a></li>`; }).join('')}</ul></div>` : ''}
    </div></section>`;
  }

  function vistaAcreditacion(id) {
    const e = porId(id), A = e && acreditacionDe(e); if (!A) return noExiste();
    const a = DATOS.cuaderno().acreditacion[id] || {}, ok = REV().validacion['acred-' + id], p = DATOS.perfil();
    const resp = a.respuestas || [];
    const total = resp.reduce((s, r) => s + palabras(r), 0);
    return `<div class="wrap cols"><main><div class="caja leccion" id="ficha">
      <nav class="migas no-print" aria-label="Ruta"><a href="#escuela-${esc(id)}">${esc(e.nombre)}</a> › Resumen de la etapa</nav>
      <div><span class="eyebrow">Para acreditar la etapa</span><h1>Mi resumen</h1><p style="color:var(--suave);margin-top:8px">${esc(A.texto)}</p></div>
      ${ok ? `<p class="ok">✓ Tu etapa quedó acreditada el ${esc(ok)}.</p>` : a.entregado ? `<p class="ok">Lo entregaste el ${esc(a.entregado)}. Puedes seguir mejorándolo hasta que tu parroquia lo revise.</p>` : ''}
      <form id="formAcred" novalidate style="max-width:none">
        ${A.preguntas.map((q, i) => `<label>${i + 1}. ${esc(q)}<textarea name="r${i}" rows="6" data-cuenta>${esc(resp[i] || '')}</textarea></label>`).join('')}
        <p class="nota" id="cuenta" role="status">${total} palabras escritas. Dos páginas a mano son unas ${MIN_PALABRAS} palabras.</p>
        <div class="fila no-print"><button class="btn linea" type="submit" name="modo" value="borrador">Guardar borrador</button><button class="btn" type="submit" name="modo" value="entregar">Entregar a mi parroquia</button><button class="btn oscuro" type="button" id="imprimir">Imprimir</button></div>
        <div id="msgAcred" role="status"></div>
      </form>
      ${p && p.idNube ? '' : '<p class="nota">Para entregarlo a tu parroquia desde aquí, primero <a href="#inscripcion">inscríbete</a>. También puedes imprimirlo y entregarlo en papel.</p>'}
    </div></main>
    <aside><div class="caja"><h2 style="font-size:20px;margin-bottom:6px">Consejos</h2><ul style="margin:0;padding-left:20px;color:var(--suave);display:flex;flex-direction:column;gap:6px;font-size:16px">
      <li>Escribe desde tu experiencia, con tus palabras. No hay respuestas buenas o malas.</li>
      <li>Vuelve a tu cuaderno: ahí están tus compromisos de cada semana.</li>
      <li>Puedes escribir un poco cada día y guardar el borrador.</li>
      <li>Si se te facilita más, escríbelo a mano y entrégalo en el encuentro.</li></ul></div></aside></div>`;
  }

  function miCamino() {
    const p = DATOS.perfil(), R = REV();
    const empezadas = E.filter(e => hechasE(e) > 0);
    const conAvance = PASOS.filter(s => E.some(e => e.paso === s.n && hechasE(e) > 0));
    const actual = conAvance.length ? conAvance[conAvance.length - 1] : PASOS[0];
    const ritos = [];
    E.forEach(e => {
      MOD(e).forEach((mo, mi) => { const f = R.validacion['rito-' + e.id + '-m' + (mi + 1)]; if (f && mo.rito) ritos.push([mo.rito, f]); });
      if (R.validacion['rito-' + e.id] && ritoFinalDe(e)) ritos.push([ritoFinalDe(e), R.validacion['rito-' + e.id]]);
      if (R.validacion['acred-' + e.id]) ritos.push(['Acreditación: ' + e.nombre, R.validacion['acred-' + e.id]]);
    });
    return `<section class="band"><div class="wrap" style="display:flex;flex-direction:column;gap:22px">
      <div><span class="eyebrow">Mi camino</span><h2>${p ? 'Hola, ' + esc(p.nombre.split(' ')[0]) : 'Tu camino de formación'}</h2>
      <p class="sub" style="margin-bottom:0">${p ? esc(p.parroquia) + ' · ' + esc(p.rol) + ' · ' : ''}En la Escuela eres <b>${esc(actual.p)}</b> (${esc(actual.t.toLowerCase())}).</p></div>
      ${p ? '' : '<a class="btn" style="align-self:start" href="#inscripcion">Inscribirme</a>'}
      <div class="caja"><ol class="lista">${PASOS.map(s => {
        const rutas = s.n === 3 ? E.filter(e => e.paso === 3).map(e => e.id) : E.filter(e => e.paso === s.n).map(e => e.id);
        const hechas = rutas.reduce((a, id) => a + (porId(id) ? hechasE(porId(id)) : 0), 0);
        return `<li><a href="#${s.ir}"><span class="bola ${hechas ? 'hecha' : ''}" style="${hechas ? '' : 'background:' + s.c + ';color:#2B2118'}">${s.n}</span><span><b>${s.t}</b> · ${s.p}<br><span class="nota">${hechas ? hechas + ' sesiones hechas' : 'Sin empezar'}</span></span></a></li>`;
      }).join('')}</ol></div>
      ${ritos.length ? `<div class="caja"><h2 style="font-size:24px;margin-bottom:10px">Ritos y acreditaciones</h2><ul class="lista">${ritos.map(([t, f]) => `<li><div><span class="bola hecha">✝</span><span><b>${esc(t)}</b><br><span class="nota">${esc(f)}</span></span></div></li>`).join('')}</ul></div>` : ''}
      <div class="fila"><a class="btn oscuro" href="#cuaderno">Abrir mi cuaderno</a></div>
      ${empezadas.length ? `<h2 style="font-size:26px">Escuelas que llevas</h2><div class="sobres">${empezadas.map(sobre).join('')}</div>` : ''}
      <p class="nota">Tu avance y tu cuaderno se guardan en este dispositivo${p && p.idNube ? ' y en tu parroquia' : ''}. <button type="button" id="borrar" style="font:inherit;background:none;border:none;color:var(--arcilla);text-decoration:underline;cursor:pointer;min-height:44px">Borrar mis datos de este dispositivo</button></p>
    </div></section>`;
  }

  function inscripcion() {
    const p = DATOS.perfil() || {};
    return `<section class="band"><div class="wrap fila" style="gap:40px;align-items:start">
      <div style="flex:1 1 420px"><span class="eyebrow">Inscripción</span><h2>Empieza tu camino</h2>
        <p class="sub">Tus datos sirven para que tu parroquia y tu tutor te acompañen. No se usan para nada más.</p>
        <form id="formInscripcion" novalidate>
          <label>Nombre completo<input name="nombre" required autocomplete="name" value="${esc(p.nombre)}"></label>
          ${(C.parroquias || []).length
            ? `<label>Parroquia<select name="parroquia" required><option value="">Escoge tu parroquia</option>${C.parroquias.map(x => `<option ${p.parroquia === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`
            : `<label>Parroquia<input name="parroquia" required value="${esc(p.parroquia)}"></label>`}
          <label>Municipio y vereda<input name="municipio" value="${esc(p.municipio)}"></label>
          <label>Tu servicio
            <select name="rol">${['Todavía ninguno, quiero formarme', 'Catequista', 'Ministro de la Palabra', 'Ministro extraordinario de la Comunión', 'Animador de liturgia o música', 'Pastoral familiar', 'Pastoral juvenil', 'Acompañante de escucha', 'Docente de Educación Religiosa', 'Papá, mamá o padrino que se prepara para un bautizo', 'Religiosa o religioso', 'Diácono', 'Presbítero', 'Otro'].map(r => `<option ${p.rol === r ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
          <label>Celular o WhatsApp (opcional)<input name="celular" inputmode="tel" autocomplete="tel" value="${esc(p.celular)}"></label>
          <label style="flex-direction:row;align-items:start;gap:10px;font-weight:400"><input type="checkbox" name="acepto" required style="min-height:auto;width:22px;height:22px;margin-top:2px"> <span>Autorizo el tratamiento de mis datos para fines de formación pastoral, según la Ley 1581 de 2012.</span></label>
          <button class="btn" type="submit">Inscribirme</button>
          <div id="msg" role="status"></div>
        </form></div>
      <div class="caja" style="flex:1 1 300px"><h2 style="font-size:22px;margin-bottom:8px">Antes de inscribirte</h2>
        <ul style="margin:0;padding-left:20px;color:var(--suave);display:flex;flex-direction:column;gap:6px">
          <li>La etapa inicial es para todos, sin requisitos: basta con pedirlo con sinceridad.</li>
          <li>Te comprometes a estudiar una sesión por semana, escribir tu cuaderno y asistir al encuentro mensual.</li>
          <li>Para la etapa específica (la escuela de tu servicio), tu párroco firma una carta de aval.</li>
          <li>Si ya hiciste etapas de la Escuela en tu parroquia, díselo a tu párroco: no tienes que repetirlas.</li>
          <li>La inscripción no tiene costo.</li>
        </ul></div>
    </div></section>`;
  }

  function parrocos() {
    const fila = (s, r) => `<tr><td><b>${s.t}</b><br><span class="nota">${s.p} · ${s.dur}</span></td><td>${r}</td></tr>`;
    return `<section class="band"><div class="wrap" style="display:flex;flex-direction:column;gap:22px">
      <div><span class="eyebrow">Para párrocos</span><h2>La Escuela de Jesús en tu parroquia</h2>
      <p class="sub">Sembradores es la versión digital de la Escuela Parroquial de Formación en Discipulado Misionero de la diócesis: formación abierta y a distancia, con acompañamiento en la base. No reemplaza tu acompañamiento: lo apoya.</p></div>
      <div class="grid">
        <div class="tarjeta"><h3>1. Convoca e inscribe</h3><p>Anuncia la Escuela en la misa y por WhatsApp. Cada persona se inscribe desde su celular; a quien no tenga, la secretaría la inscribe en el despacho y le entrega las fichas impresas.</p></div>
        <div class="tarjeta"><h3>2. Una sesión por semana</h3><p>Cada quien estudia en su casa, sola o en familia, y escribe su compromiso en «Mi cuaderno». También puede oír la sesión por la emisora.</p></div>
        <div class="tarjeta"><h3>3. Encuentro mensual</h3><p>Una vez al mes, en el centro parroquial, la vereda o el sector: compartir los compromisos, orar, resolver dudas y evaluar. El subcomité lleva la asistencia desde el panel.</p></div>
        <div class="tarjeta"><h3>4. Acredita y celebra</h3><p>Al final de cada etapa, cada participante entrega su resumen. Tú celebras los ritos con la comunidad y los registras en el panel.</p></div>
      </div>
      <div class="caja"><h2 style="font-size:24px;margin-bottom:10px">Quién hace qué</h2>
        <div class="grid">
          <div><h3 style="font-size:18px">Párroco</h3><p style="color:var(--suave);font-size:16px">Dirige la Escuela en la parroquia, invita y discierne quién está listo, acompaña la vida espiritual de los participantes y los presenta al Obispo para el ministerio.</p></div>
          <div><h3 style="font-size:18px">Subcomité de formación</h3><p style="color:var(--suave);font-size:16px">Prepara con el párroco los encuentros mensuales, lleva la asistencia de las etapas inicial y básica, y lee y comenta los cuadernos.</p></div>
          <div><h3 style="font-size:18px">Secretaría parroquial</h3><p style="color:var(--suave);font-size:16px">Inscribe a quienes no tienen celular, entrega las fichas impresas y envía a la Delegación las planillas de asistencia.</p></div>
          <div><h3 style="font-size:18px">Delegación de Ministerios Laicales</h3><p style="color:var(--suave);font-size:16px">Prepara el material de las etapas inicial y básica, forma a los subcomités, lleva el registro diocesano y recibe los resúmenes de acreditación.</p></div>
        </div>
        <p class="nota" style="margin-top:12px">Cada uno entra con su correo al <a href="admin.html">panel del equipo</a>. La coordinación diocesana les da el acceso.</p></div>
      <div class="caja"><h2 style="font-size:24px;margin-bottom:10px">Los ritos de cada etapa</h2>
        <div class="tabla-caja" style="border:none"><table><tbody>
          ${fila(PASOS[0], 'Entrega del signo de la Cruz')}
          ${fila(PASOS[1], 'Al terminar cada bloque: entrega de los Mandamientos, de la Biblia, de las Bienaventuranzas, del Rosario misionero, de la Oración (el Padre nuestro) y del Símbolo (el Credo)')}
          ${fila(PASOS[2], 'Petición del ministerio, escrutinio, retiro, celebración de la recepción del ministerio y envío')}
          ${fila(PASOS[3], 'Diplomados presenciales en el Instituto Diocesano para ministros laicos')}
        </tbody></table></div>
        <h3 style="font-size:18px;margin-top:16px">Esquema sencillo para las entregas</h3>
        <ol style="margin:6px 0 0;padding-left:22px;color:var(--suave);display:flex;flex-direction:column;gap:6px">
          <li>Después de la homilía, el párroco llama por su nombre a quienes terminaron la etapa o el bloque.</li>
          <li>Les pregunta ante la comunidad si quieren seguir el camino de Jesús. Responden: «Sí, quiero».</li>
          <li>El párroco bendice el signo (la cruz, la Biblia, el rosario…) y lo entrega a cada uno con una palabra breve, por ejemplo: «Recibe la Palabra de Dios: escúchala, vívela y anúnciala».</li>
          <li>La comunidad los acoge con un aplauso y los encomienda en la oración de los fieles.</li>
        </ol>
        <p class="nota" style="margin-top:10px">Usa el Bendicional para la bendición de cada signo. Para la recepción de los ministerios se siguen las indicaciones del Obispo y de la Delegación.</p></div>
      ${C.whatsappCoordinacion ? `<div class="caja"><h2 style="font-size:22px;margin-bottom:6px">Coordinación</h2><p style="color:var(--suave)">Escríbenos por WhatsApp al ${esc(C.whatsappCoordinacion)}. <a href="https://wa.me/${esc(String(C.whatsappCoordinacion).replace(/\D/g, ''))}" target="_blank" rel="noopener">Abrir WhatsApp</a></p></div>` : ''}
      <div class="caja" id="carta"><h2 style="font-size:24px;margin-bottom:10px">Carta de aval del párroco</h2>
        <p style="color:var(--suave);margin-bottom:12px">Para entrar a la etapa específica. Cópiala, complétala y entrégala al subcomité de formación.</p>
        <div style="background:var(--bg);border:1px dashed var(--linea);border-radius:14px;padding:18px;white-space:pre-line" id="textoCarta">${esc(cartaAval())}</div>
        <div class="fila" style="margin-top:12px"><button class="btn peq oscuro" type="button" id="copiarCarta">Copiar la carta</button><span class="nota" id="copiado" role="status"></span></div></div>
    </div></section>`;
  }

  function cartaAval() {
    return `[Municipio], [fecha]\n\nSeñores\nDelegación de Ministerios Laicales\n${C.diocesis || 'Diócesis de Socorro y San Gil'}\n\nYo, Pbro. [nombre del párroco], párroco de [parroquia], presento a [nombre del agente], quien sirve en nuestra comunidad como [servicio] y ya realizó las etapas inicial y básica de la Escuela de Jesús.\n\nLo considero apto para iniciar la etapa específica en [nombre de la escuela] y me comprometo a acompañar su formación y su práctica en la parroquia.\n\nAtentamente,\n\n_______________________\nPbro. [nombre]\nPárroco`;
  }

  function noExiste() {
    return `<section class="band"><div class="wrap"><h2>No encontramos esa página</h2><p class="sub">Puede que el enlace esté incompleto.</p><a class="btn" href="#inicio">Volver al inicio</a></div></section>`;
  }

  /* ---------- Voz ---------- */
  let hablando = false;
  function leerEnVoz(e, l) {
    const est = $('#estadoVoz'), b = $('#leer');
    if (!('speechSynthesis' in window)) { est.textContent = 'Este celular no tiene lectura en voz alta. Puedes leerla aquí.'; return; }
    if (hablando) { speechSynthesis.cancel(); hablando = false; b.innerHTML = icono.play; est.textContent = 'Lectura detenida.'; return; }
    const t = [l.titulo, 'Para empezar. ' + l.ambientacion, 'La Palabra. ' + l.cita + '. ' + l.palabra, 'Para comprender. ' + (l.contenido || []).join(' '), 'Compromiso de la semana. ' + l.practica, 'Para llevar al encuentro. ' + l.pregunta, 'Oración. ' + l.oracion].join('\n\n');
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'es-CO'; u.rate = 0.95;
    const v = speechSynthesis.getVoices().find(x => /^es/i.test(x.lang)); if (v) u.voice = v;
    u.onend = () => { hablando = false; b.innerHTML = icono.play; est.textContent = 'Terminó la lectura.'; };
    try { speechSynthesis.cancel(); speechSynthesis.speak(u); hablando = true; b.innerHTML = icono.stop; est.textContent = 'Leyendo… toca de nuevo para detener.'; }
    catch (err) { est.textContent = 'No se pudo leer en voz alta en este dispositivo.'; }
  }

  /* ---------- Enrutador ---------- */
  function aviso() {
    const a = C.aviso, el = $('#aviso');
    if (!a || !a.titulo) { el.style.display = 'none'; return; }
    el.innerHTML = `<div class="wrap"><b style="display:inline-flex;align-items:center;gap:8px"><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="${esc(a.color)}"/></svg>${esc(a.titulo)}</b><span>${esc(a.texto)}</span>${a.enlace ? `<a href="${esc(a.enlace)}">${esc(a.textoEnlace || 'Ver')}</a>` : ''}</div>`;
  }

  function mostrar() {
    if ('speechSynthesis' in window && hablando) { speechSynthesis.cancel(); hablando = false; }
    const h = (location.hash || '#inicio').slice(1);
    let html, m;
    if (h === 'inicio' || h === '') html = inicio();
    else if (h === 'escuelas') html = escuelas();
    else if (h === 'camino') html = `<section class="band"><div class="wrap">${camino()}</div></section><section class="band" style="padding-top:0"><div class="wrap"><h2>Las etapas comunes a todos</h2><p class="sub">Las etapas inicial y básica las hacen todos los que quieren servir. Después, cada quien sigue en la escuela de su servicio.</p><div class="sobres">${E.filter(e => e.grupo === 'Escuela de Jesús').map(sobre).join('')}</div></div></section>`;
    else if (h === 'mi-camino') html = miCamino();
    else if (h === 'inscripcion') html = inscripcion();
    else if (h === 'parrocos') html = parrocos();
    else if (h === 'cuaderno') html = vistaCuaderno();
    else if ((m = h.match(/^acreditacion-([a-z0-9]+)$/))) html = vistaAcreditacion(m[1]);
    else if ((m = h.match(/^escuela-([a-z0-9]+)$/))) html = escuela(m[1]);
    else if ((m = h.match(/^leccion-([a-z0-9]+)-(\d+)(?:-(\d+))?$/))) html = m[3] ? leccion(m[1], +m[2], +m[3]) : leccion(m[1], 1, +m[2]);
    else html = noExiste();
    $('#vista').innerHTML = html;
    document.querySelectorAll('.nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + h));
    window.scrollTo(0, 0);
    enlazar(h, m);
  }

  function enlazar(h, m) {
    document.querySelectorAll('[data-filtro]').forEach(b => b.addEventListener('click', () => { filtro = b.dataset.filtro; mostrar(); }));
    if (h.startsWith('leccion-') && m) {
      const e = porId(m[1]), mm = m[3] ? +m[2] : 1, n = m[3] ? +m[3] : +m[2];
      const mo = e && MOD(e)[mm - 1], l = mo && mo.lecciones[n - 1];
      if (!l) return;
      const k = clave(e.id, mm, n);
      $('#leer').addEventListener('click', () => leerEnVoz(e, l));
      $('#marcar').addEventListener('click', () => { DATOS.hechaK(k) ? DATOS.desmarcarK(k) : DATOS.marcarK(k); mostrar(); });
      $('#guardarCuaderno').addEventListener('click', async () => {
        const st = $('#cuadernoEstado'); st.textContent = 'Guardando…';
        const nube = await DATOS.guardarEntrada(k, $('#cuadernoTexto').value);
        if ($('#cuadernoTexto').value.trim() && !DATOS.hechaK(k)) { DATOS.marcarK(k); $('#marcar').textContent = '✓ Sesión hecha'; $('#marcar').classList.add('linea'); }
        st.textContent = nube ? 'Guardado y enviado a tu parroquia.' : 'Guardado en este celular.';
      });
    }
    const imp = $('#imprimir');
    if (imp) imp.addEventListener('click', () => { try { window.print(); } catch (err) { /* sin impresión */ } });
    const tn = $('#traerNotas');
    if (tn) tn.addEventListener('click', async () => {
      $('#notasEstado').textContent = 'Buscando…';
      const c = await DATOS.traerRevision();
      if (c) mostrar(); else $('#notasEstado').textContent = 'No hay notas nuevas.';
    });
    const fa = $('#formAcred');
    if (fa && m) {
      const id = m[1], A = acreditacionDe(porId(id));
      const leerR = () => A.preguntas.map((_, i) => fa['r' + i].value);
      fa.addEventListener('input', () => { $('#cuenta').textContent = leerR().reduce((s, r) => s + palabras(r), 0) + ' palabras escritas. Dos páginas a mano son unas ' + MIN_PALABRAS + ' palabras.'; });
      fa.addEventListener('submit', async ev => {
        ev.preventDefault();
        const R = leerR(), n = R.reduce((s, r) => s + palabras(r), 0), entregar = ev.submitter && ev.submitter.value === 'entregar', msg = $('#msgAcred');
        if (entregar && n < MIN_PALABRAS) { msg.innerHTML = `<p class="ok" style="background:var(--barro)">Llevas ${n} palabras. Para entregarlo escribe al menos ${MIN_PALABRAS}. Mientras tanto puedes guardar el borrador.</p>`; return; }
        const p = DATOS.perfil();
        if (entregar && !(p && p.idNube)) { msg.innerHTML = '<p class="ok" style="background:var(--barro)">Para entregarlo desde aquí, primero <a href="#inscripcion">inscríbete</a>. Tu texto ya quedó guardado.</p>'; await DATOS.guardarAcreditacion(id, R, false); return; }
        msg.textContent = 'Guardando…';
        const nube = await DATOS.guardarAcreditacion(id, R, entregar);
        msg.innerHTML = `<p class="ok">${entregar ? (nube ? 'Entregado a tu parroquia. ¡Gracias por tu camino!' : 'Quedó marcado como entregado en este celular; se enviará cuando haya conexión.') : 'Borrador guardado.'}</p>`;
      });
    }
    const f = $('#formInscripcion');
    if (f) f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(f).entries()), msg = $('#msg');
      if (!d.nombre.trim() || !d.parroquia.trim() || !d.acepto) { msg.innerHTML = '<p class="ok" style="background:var(--barro)">Escribe tu nombre, tu parroquia y marca la autorización de datos.</p>'; return; }
      delete d.acepto;
      msg.textContent = 'Guardando…';
      const r = await DATOS.inscribir(d);
      msg.innerHTML = `<p class="ok">¡Bienvenido, ${esc(d.nombre.split(' ')[0])}! ${r.nube ? 'Tu inscripción quedó registrada.' : 'Tu inscripción quedó guardada en este celular.'} <a href="#escuela-kerigma">Empieza por la Escuela de Jesús</a>.</p>`;
    });
    const b = $('#borrar'); if (b) b.addEventListener('click', () => { DATOS.borrarTodo(); mostrar(); });
    const cc = $('#copiarCarta');
    if (cc) cc.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(cartaAval()); $('#copiado').textContent = 'Copiada.'; }
      catch (err) { $('#copiado').textContent = 'Selecciona el texto y cópialo.'; }
    });
  }

  window.addEventListener('hashchange', mostrar);
  DATOS.cargarRemoto().finally(() => {
    aviso(); mostrar();
    DATOS.traerRevision().then(c => { if (c && !document.activeElement.matches('textarea,input')) mostrar(); });
    DATOS.subirCuaderno();
  });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* sin modo sin conexión */ }
  }
}
