/* Sembradores · Panel del equipo (administradores y párrocos) */
{
  const $ = s => document.querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = window.CONFIG;
  const BASE = JSON.parse(JSON.stringify(window.SEM.escuelas)); // contenido de los archivos
  const GRUPOS = ['Escuela de Jesús', 'Fundamentos', 'Ministerios', 'Sectores', 'Sacramentos'];
  const COLORES = { trigo: 'Trigo', barro: 'Barro', cafetal: 'Cafetal', cielo: 'Cielo', oro: 'Oro' };
  const LITURGICOS = { '#8E7CC3': 'Morado (Adviento, Cuaresma)', '#C99A2E': 'Blanco y dorado (Navidad, Pascua)', '#B23A2E': 'Rojo (Pentecostés, mártires)', '#5E8C4A': 'Verde (Tiempo Ordinario)', '#D88BA5': 'Rosado (Gaudete, Laetare)' };
  const SERVICIOS = ['Todavía ninguno, quiero formarme', 'Catequista', 'Ministro de la Palabra', 'Ministro extraordinario de la Comunión', 'Animador de liturgia o música', 'Pastoral familiar', 'Pastoral juvenil', 'Acompañante de escucha', 'Docente de Educación Religiosa', 'Religiosa o religioso', 'Diácono', 'Presbítero', 'Otro'];
  const ERRORES = {
    'auth/invalid-credential': 'Correo o contraseña incorrectos.', 'auth/wrong-password': 'Contraseña incorrecta.',
    'auth/user-not-found': 'No hay una cuenta con ese correo.', 'auth/email-already-in-use': 'Ya existe una cuenta con ese correo. Usa «Entrar».',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.', 'auth/invalid-email': 'El correo no es válido.',
    'auth/popup-closed-by-user': 'Se cerró la ventana de Google antes de terminar.', 'auth/internal-error': 'El ingreso con Google todavía no está listo. Entra con tu correo y contraseña.', 'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase (Authentication › Configuración › Dominios autorizados).',
    'permission-denied': 'No tienes permiso para esto. Revisa las reglas de Firestore y tu rol.'
  };
  const msgError = e => ERRORES[e && e.code] || (e && e.message) || 'Ocurrió un error.';

  let db, auth, usuario = null, rol = null, pestana = 'resumen';
  let inscritos = [], remotas = {}, ajustes = {}, equipo = [], seleccion = null, borrador = null, cuadernos = [], encuentros = [];
  const ROLES = {
    admin: 'Administrador', delegacion: 'Delegación de Ministerios Laicales', parroco: 'Párroco (director de la Escuela)',
    subcomite: 'Subcomité de formación', secretaria: 'Secretaría parroquial', tutor: 'Tutor de zona'
  };
  const esAdmin = () => rol && rol.rol === 'admin';
  const esDiocesano = () => rol && (rol.rol === 'admin' || rol.rol === 'delegacion');
  const acompana = () => rol && ['parroco', 'subcomite', 'tutor'].includes(rol.rol);
  const puedeValidar = () => rol && ['admin', 'delegacion', 'parroco'].includes(rol.rol);
  const puedeNotas = () => esDiocesano() || acompana();
  const puedeEncuentros = () => esDiocesano() || acompana() || (rol && rol.rol === 'secretaria');

  function estado(t, ms) {
    let el = $('#estado'); if (!el) return;
    el.textContent = t; if (ms) setTimeout(() => { if (el.textContent === t) el.textContent = ''; }, ms);
  }

  /* ---------- Inicio y sesión ---------- */
  async function iniciar() {
    if (!DATOS.configurado()) return pintar(sinFirebase());
    db = await DATOS.conectar(true);
    if (!db || !window.firebase || !firebase.auth) return pintar(`<section class="band"><div class="wrap"><h2>No se pudo conectar</h2><p class="sub">Revisa tu conexión a internet y la configuración de Firebase en js/config.js.</p></div></section>`);
    auth = firebase.auth();
    auth.onAuthStateChanged(async u => { usuario = u; await entrar(); });
  }

  async function entrar() {
    pintarSesion();
    if (!usuario) return pintar(pantallaIngreso());
    const correo = (usuario.email || '').toLowerCase();
    const conClave = usuario.providerData.some(p => p.providerId === 'password');
    if (conClave && !usuario.emailVerified) return pintar(pantallaVerificar());
    rol = null;
    if ((C.administradores || []).map(x => x.toLowerCase()).includes(correo)) rol = { rol: 'admin', nombre: usuario.displayName || correo };
    else {
      try { const d = await db.collection('roles').doc(correo).get(); if (d.exists) rol = d.data(); } catch (e) { /* sin rol */ }
    }
    if (!rol) return pintar(`<section class="band"><div class="wrap entrar"><h2>Tu cuenta todavía no tiene acceso</h2><p class="sub">Entraste como <b>${esc(correo)}</b>. Pídele a la coordinación que te agregue en la pestaña «Equipo» del panel con este mismo correo.</p></div></section>`);
    pestana = 'resumen';
    await cargarTodo();
    pintarPanel();
  }

  function pintar(html) { $('#panel').innerHTML = html; enlazarFormularios(); }
  function pintarSesion() {
    $('#sesion').innerHTML = usuario ? `<span class="nota">${esc(usuario.email)}${rol ? ' · ' + esc((ROLES[rol.rol] || rol.rol) + (esDiocesano() ? '' : ' · ' + (rol.parroquia || ''))) : ''}</span><button class="btn chico linea" type="button" data-accion="salir">Salir</button>` : '<a class="btn chico linea" href="index.html">Ir a la plataforma</a>';
  }

  function sinFirebase() {
    return `<section class="band"><div class="wrap" style="max-width:760px;display:flex;flex-direction:column;gap:16px">
      <span class="eyebrow">Panel del equipo</span><h2>Falta conectar Firebase</h2>
      <p class="sub" style="margin:0">El panel guarda las inscripciones, el contenido y los ajustes en Firebase. Mientras no esté conectado, la plataforma funciona solo en cada celular.</p>
      <ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:6px;color:var(--suave)">
        <li>Crea un proyecto en console.firebase.google.com (por ejemplo <b>sembradores-ssg</b>).</li>
        <li>Activa <b>Firestore Database</b> y <b>Authentication</b> (Correo/contraseña y Google).</li>
        <li>En Authentication › Configuración › Dominios autorizados, agrega <b>paginabierta.github.io</b>.</li>
        <li>Agrega una app web y copia sus datos en <b>js/config.js</b>, junto con tu correo en <b>administradores</b>.</li>
        <li>Copia el contenido de <b>firestore.rules</b> en Firestore › Reglas, cambia el correo y publica.</li>
      </ol>
      <p class="nota">Los pasos completos están en el README.</p></div></section>`;
  }

  function pantallaIngreso() {
    return `<section class="band"><div class="wrap entrar">
      <span class="eyebrow">Panel del equipo</span><h2>Ingresa con tu cuenta</h2>
      <p class="sub" style="margin:0">Para la Delegación, los párrocos, los subcomités de formación y las secretarías parroquiales.</p>
      <button class="btn oscuro" type="button" data-accion="google">Entrar con Google</button>
      <p class="nota" style="text-align:center">o con tu correo</p>
      <form id="formIngreso" novalidate style="max-width:none">
        <label>Correo<input name="correo" type="email" autocomplete="email" required></label>
        <label>Contraseña<input name="clave" type="password" autocomplete="current-password" required></label>
        <div class="fila"><button class="btn" type="submit" name="modo" value="entrar">Entrar</button><button class="btn linea" type="submit" name="modo" value="crear">Crear cuenta</button></div>
        <button type="button" data-accion="olvide" style="align-self:start;background:none;border:none;color:var(--arcilla);font:inherit;text-decoration:underline;cursor:pointer;min-height:44px">Olvidé mi contraseña</button>
        <div id="msgIngreso" role="status"></div>
      </form></div></section>`;
  }

  function pantallaVerificar() {
    return `<section class="band"><div class="wrap entrar">
      <h2>Confirma tu correo</h2>
      <p class="sub" style="margin:0">Te enviamos un enlace a <b>${esc(usuario.email)}</b>. Ábrelo (revisa también la carpeta de spam) y luego toca «Ya lo confirmé».</p>
      <div class="fila"><button class="btn" type="button" data-accion="verificado">Ya lo confirmé</button><button class="btn linea" type="button" data-accion="reenviar">Reenviar el correo</button></div>
      <div id="msgIngreso" role="status"></div></div></section>`;
  }

  /* ---------- Datos ---------- */
  async function cargarTodo() {
    estado('Cargando…');
    try {
      const filtro = q => esDiocesano() ? q : q.where('parroquia', '==', rol.parroquia || '—');
      const [r, cu, en] = await Promise.all([
        filtro(db.collection('inscripciones')).get(),
        filtro(db.collection('cuadernos')).get().catch(() => ({ docs: [] })),
        filtro(db.collection('encuentros')).get().catch(() => ({ docs: [] }))
      ]);
      inscritos = r.docs.map(d => Object.assign({ id: d.id }, d.data()))
        .sort((a, b) => ((b.creado && b.creado.seconds) || 0) - ((a.creado && a.creado.seconds) || 0));
      cuadernos = cu.docs.map(d => Object.assign({ id: d.id }, d.data()));
      encuentros = en.docs.map(d => Object.assign({ id: d.id }, d.data())).sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    } catch (e) { inscritos = []; estado(msgError(e)); }
    if (esAdmin()) {
      try {
        const [esc_, cfg, rs] = await Promise.all([db.collection('escuelas').get(), db.collection('config').doc('general').get(), db.collection('roles').get()]);
        remotas = {}; esc_.docs.forEach(d => { remotas[d.id] = d.data(); });
        ajustes = cfg.exists ? cfg.data() : {};
        equipo = rs.docs.map(d => Object.assign({ correo: d.id }, d.data()));
      } catch (e) { estado(msgError(e)); return; }
    }
    estado('');
  }

  function escuelasActuales() {
    const lista = BASE.map(b => remotas[b.id] ? Object.assign({}, remotas[b.id], { _origen: remotas[b.id].oculta ? 'oculta' : 'editada' }) : Object.assign({}, b, { _origen: 'original' }));
    Object.keys(remotas).forEach(id => { if (!BASE.some(b => b.id === id)) lista.push(Object.assign({}, remotas[id], { _origen: remotas[id].oculta ? 'oculta' : 'nueva' })); });
    return lista;
  }
  const nombreEscuela = id => { const e = escuelasActuales().find(x => x.id === id); return e && e.nombre ? e.nombre : id; };
  function resumenAvance(av) {
    const por = {};
    Object.keys(av || {}).forEach(k => { const id = k.replace(/-(m\d+-)?\d+$/, ''); por[id] = (por[id] || 0) + 1; });
    return por;
  }
  const totalLecciones = av => Object.keys(av || {}).length;

  /* ---------- Panel ---------- */
  function pintarPanel() {
    pintarSesion();
    const tabs = [['resumen', 'Resumen'], ['inscritos', esDiocesano() ? 'Inscritos' : 'Mi parroquia']];
    if (rol.rol !== 'secretaria') tabs.push(['cuadernos', 'Cuadernos y ritos']);
    tabs.push(['encuentros', 'Encuentros mensuales']);
    if (esAdmin()) tabs.push(['contenido', 'Escuelas y lecciones'], ['ajustes', 'Ajustes'], ['equipo', 'Equipo']);
    if (!tabs.some(x => x[0] === pestana)) pestana = 'resumen';
    const cuerpo = { resumen, inscritos: vistaInscritos, cuadernos: vistaCuadernos, encuentros: vistaEncuentros, contenido: vistaContenido, ajustes: vistaAjustes, equipo: vistaEquipo }[pestana]();
    pintar(`<section class="band" style="padding-top:28px"><div class="wrap">
      <div class="pestanas" role="tablist">${tabs.map(([k, t]) => `<button role="tab" type="button" data-pestana="${k}" aria-selected="${k === pestana}">${t}</button>`).join('')}</div>
      ${cuerpo}<div class="estado" id="estado" role="status"></div></div></section>`);
  }

  function resumen() {
    const parroquias = {}, servicios = {}, escuelas = {};
    let lecciones = 0;
    inscritos.forEach(i => {
      parroquias[i.parroquia] = (parroquias[i.parroquia] || 0) + 1;
      servicios[i.rol] = (servicios[i.rol] || 0) + 1;
      const r = resumenAvance(i.avance); Object.keys(r).forEach(id => { escuelas[id] = (escuelas[id] || 0) + 1; });
      lecciones += totalLecciones(i.avance);
    });
    const activos = inscritos.filter(i => totalLecciones(i.avance) > 0).length;
    const entregados = cuadernos.reduce((s, c) => s + Object.values(c.acreditacion || {}).filter(a => a.entregado).length, 0);
    const porRevisar = cuadernos.reduce((s, c) => s + Object.keys(c.acreditacion || {}).filter(id => (c.acreditacion[id] || {}).entregado && !(c.validacion || {})['acred-' + id]).length, 0);
    const compromisos = cuadernos.reduce((s, c) => s + Object.keys(c.entradas || {}).length, 0);
    const filas = (obj, titulo, nom) => {
      const ent = Object.entries(obj).sort((a, b) => b[1] - a[1]); const max = Math.max(1, ...ent.map(x => x[1]));
      return `<div class="caja" style="flex:1 1 320px"><h2 style="font-size:20px;margin-bottom:10px">${titulo}</h2>${ent.length ? `<table><tbody>${ent.map(([k, v]) => `<tr><td>${esc(nom ? nom(k) : k || 'Sin dato')}</td><td style="width:45%"><div class="barrita"><div class="barra"><i style="width:${v / max * 100}%"></i></div><span class="num">${v}</span></div></td></tr>`).join('')}</tbody></table>` : '<p class="nota">Todavía no hay datos.</p>'}</div>`;
    };
    return `<div class="cifras">
      <div class="cifra"><b>${inscritos.length}</b><span>inscritos${esDiocesano() ? '' : ' en ' + esc(rol.parroquia)}</span></div>
      <div class="cifra"><b>${activos}</b><span>ya empezaron alguna lección</span></div>
      <div class="cifra"><b>${lecciones}</b><span>lecciones hechas en total</span></div>
      <div class="cifra"><b>${compromisos}</b><span>compromisos escritos en los cuadernos</span></div>
      <div class="cifra"><b>${porRevisar}</b><span>resúmenes de etapa por acreditar (${entregados} entregados)</span></div>
      <div class="cifra"><b>${encuentros.length}</b><span>encuentros mensuales registrados</span></div>
      ${esDiocesano() ? `<div class="cifra"><b>${Object.keys(parroquias).length}</b><span>parroquias con inscritos</span></div>` : ''}
    </div>
    <div class="fila" style="align-items:stretch">${esDiocesano() ? filas(parroquias, 'Por parroquia') : ''}${filas(escuelas, 'Personas por escuela', nombreEscuela)}${filas(servicios, 'Por servicio')}</div>
    <p class="nota" style="margin-top:14px">El avance se actualiza cuando cada persona marca sus lecciones con conexión.</p>`;
  }

  let filtroParroquia = '', busqueda = '';
  function filtrados() {
    const b = busqueda.trim().toLowerCase();
    return inscritos.filter(i => (!filtroParroquia || i.parroquia === filtroParroquia) && (!b || (i.nombre + ' ' + i.municipio + ' ' + i.rol).toLowerCase().includes(b)));
  }
  function vistaInscritos() {
    const parroquias = [...new Set(inscritos.map(i => i.parroquia))].sort();
    const lista = filtrados();
    return `<div class="herramientas">
      <label>Buscar<input id="busqueda" value="${esc(busqueda)}" placeholder="Nombre, vereda o servicio"></label>
      ${esDiocesano() ? `<label>Parroquia<select id="filtroParroquia"><option value="">Todas</option>${parroquias.map(p => `<option ${p === filtroParroquia ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label>` : ''}
      <button class="btn chico oscuro" type="button" data-accion="csv">Descargar en Excel (CSV)</button>
      <button class="btn chico linea" type="button" data-accion="recargar">Actualizar</button>
      <span class="nota">${lista.length} de ${inscritos.length}</span></div>
    <div class="tabla-caja"><table><thead><tr><th>Nombre</th>${esDiocesano() ? '<th>Parroquia</th>' : ''}<th>Municipio y vereda</th><th>Servicio</th><th>Celular</th><th>Escuelas y lecciones</th><th>Inscrito</th>${esAdmin() ? '<th></th>' : ''}</tr></thead><tbody>
    ${lista.length ? lista.map(i => {
      const r = resumenAvance(i.avance);
      return `<tr><td><b>${esc(i.nombre)}</b></td>${esDiocesano() ? `<td>${esc(i.parroquia)}</td>` : ''}<td>${esc(i.municipio)}</td><td>${esc(i.rol)}</td>
        <td>${i.celular ? `<a href="https://wa.me/57${esc(String(i.celular).replace(/\D/g, '').replace(/^57/, ''))}" target="_blank" rel="noopener">${esc(i.celular)}</a>` : ''}</td>
        <td>${Object.keys(r).length ? Object.entries(r).map(([id, n]) => `<span class="etiqueta">${esc(nombreEscuela(id))} · ${n}</span>`).join(' ') : '<span class="nota">Sin empezar</span>'}</td>
        <td style="white-space:nowrap">${esc(i.fecha)}</td>
        ${esAdmin() ? `<td><button class="btn chico peligro" type="button" data-accion="borrarInscrito" data-id="${esc(i.id)}">Borrar</button></td>` : ''}</tr>`;
    }).join('') : `<tr><td colspan="8" class="nota">No hay inscritos con ese filtro.</td></tr>`}
    </tbody></table></div>`;
  }

  /* ---------- Cuadernos, ritos y acreditaciones ---------- */
  const MODS = e => (e.modulos && e.modulos.length ? e.modulos : (e.modulo ? [e.modulo] : []));
  const ritoFinal = e => e.ritoFinal || (e.paso === 3 ? 'Recepción del ministerio y envío' : '');
  function sesionDe(k) {
    const m = k.match(/^([a-z0-9]+)-(?:m(\d+)-)?(\d+)$/); if (!m) return { escuela: '', titulo: k };
    const e = escuelasActuales().find(x => x.id === m[1]); if (!e) return { escuela: m[1], titulo: k };
    const mo = MODS(e)[(m[2] ? +m[2] : 1) - 1], l = mo && mo.lecciones[+m[3] - 1];
    return { escuela: e.nombre, titulo: l ? l.titulo : 'Sesión ' + m[3] };
  }
  function marcasDe(persona, cu) {
    const val = (cu && cu.validacion) || {}, ids = new Set(['kerigma', 'fe']);
    Object.keys((persona && persona.avance) || {}).forEach(k => ids.add(k.replace(/-(m\d+-)?\d+$/, '')));
    Object.keys((cu && cu.acreditacion) || {}).forEach(id => ids.add(id));
    const out = [];
    escuelasActuales().filter(e => ids.has(e.id) && !e.oculta).forEach(e => {
      MODS(e).forEach((mo, mi) => { if (mo.rito) out.push({ k: 'rito-' + e.id + '-m' + (mi + 1), t: mo.rito, e: e.nombre }); });
      if (ritoFinal(e)) out.push({ k: 'rito-' + e.id, t: ritoFinal(e), e: e.nombre });
      if (e.acreditacion || e.paso === 3 || (cu && cu.acreditacion && cu.acreditacion[e.id])) out.push({ k: 'acred-' + e.id, t: 'Acreditada: ' + String(e.nombre).split(':')[0], e: e.nombre });
    });
    return out.map(x => Object.assign(x, { f: val[x.k] || '' }));
  }
  let filtroCuaderno = 'todos', abiertaPersona = '';
  function vistaCuadernos() {
    const porId = {}; cuadernos.forEach(c => { porId[c.id] = c; });
    const b = busqueda.trim().toLowerCase();
    let lista = inscritos.map(i => ({ i, c: porId[i.id] || null }));
    cuadernos.forEach(c => { if (!inscritos.some(i => i.id === c.id)) lista.push({ i: { id: c.id, nombre: c.nombre, parroquia: c.parroquia }, c }); });
    lista = lista.filter(x => (!filtroParroquia || x.i.parroquia === filtroParroquia) && (!b || String(x.i.nombre).toLowerCase().includes(b)));
    if (filtroCuaderno === 'compromisos') lista = lista.filter(x => x.c && Object.keys(x.c.entradas || {}).length);
    if (filtroCuaderno === 'resumen') lista = lista.filter(x => x.c && Object.values(x.c.acreditacion || {}).some(a => a.entregado));
    const parroquias = [...new Set(inscritos.map(i => i.parroquia))].sort();
    return `<p class="sub" style="margin-bottom:16px">Aquí el subcomité de formación lee los compromisos de cada sesión y deja una nota, y el párroco o la Delegación registran los ritos celebrados y las etapas acreditadas. Cada participante ve en su celular las notas y los ritos registrados.</p>
    <div class="herramientas">
      <label>Buscar<input id="busqueda" value="${esc(busqueda)}" placeholder="Nombre"></label>
      ${esDiocesano() ? `<label>Parroquia<select id="filtroParroquia"><option value="">Todas</option>${parroquias.map(p => `<option ${p === filtroParroquia ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label>` : ''}
      <label>Mostrar<select id="filtroCuaderno">${[['todos', 'Todos los inscritos'], ['compromisos', 'Con compromisos escritos'], ['resumen', 'Con resumen de etapa entregado']].map(([v, t]) => `<option value="${v}" ${v === filtroCuaderno ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <button class="btn chico linea" type="button" data-accion="recargar">Actualizar</button>
      <span class="nota">${lista.length} personas</span></div>
    ${lista.length ? lista.map(({ i, c }) => {
      const ent = Object.entries((c && c.entradas) || {}).sort((a, b) => String(b[1].fecha).localeCompare(String(a[1].fecha)));
      const acr = Object.entries((c && c.acreditacion) || {});
      const rev = (c && c.revision) || {};
      const marcas = marcasDe(i, c);
      const pendientes = acr.filter(([id, a]) => a.entregado && !((c.validacion || {})['acred-' + id])).length;
      return `<details class="persona" ${abiertaPersona === i.id ? 'open' : ''} data-persona="${esc(i.id)}"><summary><b>${esc(i.nombre)}</b>${esDiocesano() ? `<span class="nota">${esc(i.parroquia)}</span>` : ''}
        <span class="etiqueta">${ent.length} compromisos</span>${pendientes ? `<span class="etiqueta" style="background:var(--barro)">${pendientes} resumen por acreditar</span>` : ''}${marcas.filter(m => m.f).length ? `<span class="etiqueta" style="background:var(--cafetal)">${marcas.filter(m => m.f).length} ritos o acreditaciones</span>` : ''}</summary>
        <div class="cuerpo">
          <div><h3 style="font-size:17px;margin-bottom:8px">Ritos y acreditaciones</h3>
            <div class="marcas">${marcas.map(m => puedeValidar()
              ? `<button type="button" class="marca-rito ${m.f ? 'si' : ''}" data-accion="validar" data-id="${esc(i.id)}" data-k="${esc(m.k)}" title="${esc(m.e)}">${m.f ? '✓' : '○'} ${esc(m.t)}${m.f ? ' · ' + esc(m.f) : ''}</button>`
              : `<span class="marca-rito ${m.f ? 'si' : ''}">${m.f ? '✓' : '○'} ${esc(m.t)}${m.f ? ' · ' + esc(m.f) : ''}</span>`).join('')}</div>
            ${puedeValidar() ? '<p class="nota" style="margin-top:6px">Toca para registrar con la fecha de hoy; toca otra vez para quitarlo.</p>' : ''}</div>
          ${acr.length ? `<div><h3 style="font-size:17px;margin-bottom:8px">Resúmenes de etapa</h3>${acr.map(([id, a]) => {
            const e = escuelasActuales().find(x => x.id === id) || { nombre: id }, P = (e.acreditacion && e.acreditacion.preguntas) || [];
            const n = (a.respuestas || []).reduce((s, r) => s + ((String(r).match(/\S+/g) || []).length), 0);
            return `<details class="leccion-ed" style="margin-bottom:8px"><summary>${esc(e.nombre)} <span class="nota" style="font-weight:400">${a.entregado ? 'Entregado el ' + esc(a.entregado) : 'Borrador'} · ${n} palabras</span></summary>
              <div style="display:flex;flex-direction:column;gap:12px;padding-bottom:16px">${(a.respuestas || []).map((r, k) => `<div class="entrada-ad"><b>${esc(P[k] || 'Respuesta ' + (k + 1))}</b><p>${esc(r) || '<span class="nota">Sin responder</span>'}</p></div>`).join('')}</div></details>`;
          }).join('')}</div>` : ''}
          <div><h3 style="font-size:17px;margin-bottom:8px">Compromisos del cuaderno</h3>
          ${ent.length ? ent.map(([k, en]) => { const s = sesionDe(k), nota = rev[k]; return `<div class="entrada-ad" style="margin-bottom:12px"><span class="nota">${esc(s.escuela)} · ${esc(en.fecha)}</span><b>${esc(s.titulo)}</b><p>${esc(en.texto)}</p>
            ${puedeNotas() ? `<div class="fila-nota"><input data-nota="${esc(i.id)}|${esc(k)}" value="${esc(nota ? nota.nota : '')}" placeholder="Nota del subcomité para esta persona" aria-label="Nota del subcomité"><button class="btn chico" type="button" data-accion="guardarNota" data-id="${esc(i.id)}" data-k="${esc(k)}">Guardar nota</button></div>` : (nota ? `<p class="nota">Nota: ${esc(nota.nota)}</p>` : '')}</div>`; }).join('') : '<p class="nota">Todavía no ha escrito compromisos en la plataforma.</p>'}</div>
        </div></details>`;
    }).join('') : '<p class="nota">No hay personas con ese filtro.</p>'}`;
  }

  /* ---------- Encuentros mensuales y asistencia ---------- */
  let parroquiaEncuentro = '';
  function vistaEncuentros() {
    const parroquias = esDiocesano() ? (ajustes.parroquias && ajustes.parroquias.length ? ajustes.parroquias : (C.parroquias && C.parroquias.length ? C.parroquias : [...new Set(inscritos.map(i => i.parroquia))].sort())) : [rol.parroquia];
    const par = esDiocesano() ? (parroquiaEncuentro || parroquias[0] || '') : rol.parroquia;
    const gente = inscritos.filter(i => i.parroquia === par).sort((a, b) => String(a.nombre).localeCompare(String(b.nombre)));
    const etapas = ['Etapa inicial kerigmática', 'Etapa básica', 'Etapa específica', 'Varias etapas'];
    return `${puedeEncuentros() ? `<form id="formEncuentro" class="caja" novalidate style="max-width:none;margin-bottom:22px">
      <h2 style="font-size:22px">Registrar un encuentro mensual</h2>
      <p class="nota" style="margin-top:-6px">Tutoría del mes en el centro parroquial, la vereda o el sector. La lista de asistencia sirve de planilla para la Delegación.</p>
      <div class="form">
        <label>Fecha<input type="date" name="fecha" required value="${new Date().toISOString().slice(0, 10)}"></label>
        ${esDiocesano() ? `<label>Parroquia<select name="parroquia" id="parroquiaEncuentro">${parroquias.map(p => `<option ${p === par ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label>` : `<label>Parroquia<input name="parroquia" value="${esc(par)}" readonly></label>`}
        <label>Lugar (centro parroquial, vereda o sector)<input name="lugar" placeholder="Vereda …"></label>
        <label>Etapa<select name="etapa">${etapas.map(x => `<option>${x}</option>`).join('')}</select></label>
        <label class="ancho">Tema o sesiones que se compartieron<input name="tema"></label>
        <div class="ancho"><b style="font-size:15px">Asistentes (${gente.length} inscritos en ${esc(par || '—')})</b>
          <div class="asistentes" style="margin-top:6px">${gente.length ? gente.map(i => `<label><input type="checkbox" name="asistente" value="${esc(i.id)}"> ${esc(i.nombre)}</label>`).join('') : '<span class="nota">No hay inscritos en esta parroquia.</span>'}</div></div>
        <label class="ancho">Otros asistentes sin inscripción (uno por línea)<textarea name="otros" rows="2"></textarea></label>
        <label class="ancho">Notas del encuentro (opcional)<textarea name="notas" rows="2"></textarea></label>
      </div>
      <button class="btn" type="submit" style="align-self:start">Guardar el encuentro</button>
    </form>` : ''}
    <div class="tabla-caja"><table><thead><tr><th>Fecha</th>${esDiocesano() ? '<th>Parroquia</th>' : ''}<th>Lugar</th><th>Etapa y tema</th><th>Asistentes</th><th></th></tr></thead><tbody>
      ${encuentros.length ? encuentros.map(x => `<tr><td style="white-space:nowrap">${esc(x.fecha)}</td>${esDiocesano() ? `<td>${esc(x.parroquia)}</td>` : ''}<td>${esc(x.lugar)}</td><td><b>${esc(x.etapa)}</b><br>${esc(x.tema)}</td><td class="num">${(x.nombres || []).length}</td>
        <td><div class="acciones"><button class="btn chico linea" type="button" data-accion="planilla" data-id="${esc(x.id)}">Planilla</button>${puedeEncuentros() ? `<button class="btn chico peligro" type="button" data-accion="borrarEncuentro" data-id="${esc(x.id)}">Borrar</button>` : ''}</div></td></tr>`).join('')
        : `<tr><td colspan="6" class="nota">Todavía no hay encuentros registrados.</td></tr>`}
    </tbody></table></div>`;
  }
  function descargar(nombre, filas) {
    const csv = '﻿' + filas.map(f => f.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = nombre;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  /* ---------- Editor de contenido ---------- */
  function vistaContenido() {
    const lista = escuelasActuales();
    if (!seleccion) seleccion = lista[0] && lista[0].id;
    const actual = lista.find(e => e.id === seleccion);
    if (actual && (!borrador || borrador.id !== actual.id)) {
      borrador = JSON.parse(JSON.stringify(actual));
      if (!borrador.modulos || !borrador.modulos.length) borrador.modulos = borrador.modulo ? [borrador.modulo] : [{ titulo: 'Módulo 1', lecciones: [] }];
      delete borrador.modulo;
    }
    const grupos = GRUPOS.map(g => [g, lista.filter(e => e.grupo === g)]).concat([['Otras', lista.filter(e => !GRUPOS.includes(e.grupo))]]);
    return `<details class="caja" style="margin-bottom:20px"><summary style="cursor:pointer;font-weight:700;min-height:32px">Cómo subir archivos (audios, PDF, imágenes)</summary>
      <ol style="margin:12px 0 0;padding-left:22px;color:var(--suave);display:flex;flex-direction:column;gap:6px">
        <li>En GitHub, abre el repositorio <b>sembradores</b> y entra a la carpeta <b>recursos</b>.</li>
        <li>Toca <b>Add file › Upload files</b>, arrastra el archivo y toca <b>Commit changes</b>. Usa nombres cortos, sin espacios ni tildes (ej. <code>biblica-m1-l3.mp3</code>).</li>
        <li>Aquí, en la lección, escribe en «Recursos» una línea así: <code>Audio de la lección | recursos/biblica-m1-l3.mp3</code></li>
        <li>Guarda y publica. Los audios salen con reproductor, los PDF con botón para abrir y las imágenes se ven directamente.</li>
      </ol>
      <p class="nota" style="margin-top:10px">También sirven enlaces completos (https://…) de YouTube, Drive u otra página. Desde el navegador, cada archivo puede pesar hasta 25 MB; para audios, mejor MP3 de calidad media (64–96 kbps).</p>
    </details>
    <div class="editor"><nav aria-label="Escuelas">
      ${grupos.filter(g => g[1].length).map(([g, es]) => `<p class="nota" style="padding:8px 12px 2px;font-weight:700">${esc(g)}</p>${es.map(e => `<button type="button" data-escuela="${esc(e.id)}" aria-current="${e.id === seleccion}"><span>${esc(e.nombre || e.id)}</span><small>${e._origen === 'original' ? '' : e._origen}</small></button>`).join('')}`).join('')}
      <form id="formNueva" style="padding:12px;gap:8px;max-width:none" novalidate><label style="font-size:14px">Nueva escuela (identificador corto, sin espacios)<input name="id" placeholder="ej. misiones" pattern="[a-z0-9]+"></label><button class="btn chico" type="submit">Crear escuela</button></form>
    </nav><section>${borrador ? editorEscuela(borrador) : '<p class="nota">Escoge una escuela.</p>'}</section></div>`;
  }

  function campo(etq, nombre, valor, tipo, extra) {
    if (tipo === 'area') return `<label class="${extra || ''}">${etq}<textarea data-campo="${nombre}" rows="${extra === 'ancho' ? 4 : 3}">${esc(valor)}</textarea></label>`;
    return `<label class="${extra || ''}">${etq}<input data-campo="${nombre}" value="${esc(valor)}"></label>`;
  }
  function selector(etq, nombre, valor, opciones) {
    return `<label>${etq}<select data-campo="${nombre}">${Object.entries(opciones).map(([v, t]) => `<option value="${esc(v)}" ${String(valor) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  }

  function editorEscuela(e) {
    const origen = e._origen;
    const M = e.modulos || [];
    const nLec = M.reduce((a, m) => a + m.lecciones.length, 0);
    return `<div class="caja" style="display:flex;flex-direction:column;gap:14px">
      <div class="fila" style="justify-content:space-between;align-items:center"><div><span class="eyebrow">Escuela · ${esc(e.id)}</span><h2 style="font-size:28px">${esc(e.nombre || 'Sin nombre')}</h2><span class="nota">${M.length} ${M.length === 1 ? 'módulo' : 'módulos'} · ${nLec} lecciones</span></div>
        <span class="etiqueta">${origen === 'original' ? 'Contenido original' : origen === 'editada' ? 'Editada en el panel' : origen === 'nueva' ? 'Creada en el panel' : 'Oculta en la plataforma'}</span></div>
      <div class="form">
        ${campo('Nombre', 'nombre', e.nombre)}
        ${selector('Grupo', 'grupo', e.grupo, Object.fromEntries(GRUPOS.map(g => [g, g])))}
        ${selector('Etapa del camino', 'paso', e.paso, { 0: 'Preparación para un sacramento (fuera de las etapas)', 1: '1 · Etapa inicial kerigmática', 2: '2 · Etapa básica', 3: '3 · Etapa específica', 4: '4 · Formación superior y permanente' })}
        ${selector('Color del sobre', 'color', e.color, COLORES)}
        ${campo('Frase corta (tarjeta)', 'texto', e.texto, 'area', 'ancho')}
        ${campo('Descripción', 'descripcion', e.descripcion, 'area', 'ancho')}
        ${campo('Para quién', 'para', e.para)}
        ${campo('Requisito', 'requisito', e.requisito)}
        ${campo('Nombre del participante (ej. Aspirante)', 'participante', e.participante)}
        ${campo('Duración (ej. 5 meses)', 'duracion', e.duracion)}
        ${campo('Objetivo de la etapa', 'objetivo', e.objetivo, 'area', 'ancho')}
        ${campo('Rito al terminar la escuela (opcional)', 'ritoFinal', e.ritoFinal, null, 'ancho')}
        ${campo('Acreditación: instrucción para el resumen', 'acr.texto', (e.acreditacion || {}).texto, 'area', 'ancho')}
        ${campo('Acreditación: preguntas guía (una por línea; vacío = sin resumen)', 'acr.preguntas', ((e.acreditacion || {}).preguntas || []).join('\n'), 'area', 'ancho')}
        ${campo('Documentos de base (uno por línea)', 'fuentes', (e.fuentes || []).join('\n'), 'area')}
        ${campo('En preparación (temas futuros, uno por línea)', 'proximos', (e.proximos || []).join('\n'), 'area')}
      </div></div>
    ${M.map((mo, m) => `<div class="caja modulo-ed" style="display:flex;flex-direction:column;gap:12px">
      <div class="fila" style="justify-content:space-between;align-items:center"><span class="eyebrow">Módulo ${m + 1} · ${mo.lecciones.length} lecciones</span>
        <div class="acciones"><button class="btn chico linea" type="button" data-accion="subirModulo" data-m="${m}" ${m ? '' : 'disabled'}>Subir módulo</button><button class="btn chico linea" type="button" data-accion="bajarModulo" data-m="${m}" ${m < M.length - 1 ? '' : 'disabled'}>Bajar módulo</button><button class="btn chico peligro" type="button" data-accion="quitarModulo" data-m="${m}">Quitar módulo</button></div></div>
      <div class="form">${campo('Título del módulo o bloque', 'M.' + m + '.titulo', mo.titulo, null, 'ancho')}${campo('Descripción (opcional)', 'M.' + m + '.descripcion', mo.descripcion, 'area', 'ancho')}
        ${campo('Rito o entrega al terminar (opcional)', 'M.' + m + '.rito', mo.rito)}${campo('Sesiones en preparación (una por línea)', 'M.' + m + '.pendientes', (mo.pendientes || []).join('\n'), 'area')}</div>
      ${mo.lecciones.map((l, i) => `<details class="leccion-ed" ${(m + '-' + i) === abierta ? 'open' : ''}><summary><span style="width:30px;height:30px;border-radius:50%;background:var(--linea);display:inline-flex;align-items:center;justify-content:center;font-size:14px">${i + 1}</span>${esc(l.titulo || 'Lección sin título')}<span class="nota" style="font-weight:400">${esc(l.cita || '')}${(l.recursos || []).length ? ' · ' + l.recursos.length + ' recursos' : ''}</span></summary>
        <div class="form">
          ${campo('Título', 'L.' + m + '.' + i + '.titulo', l.titulo)}${campo('Cita bíblica (ej. Mt 13, 3)', 'L.' + m + '.' + i + '.cita', l.cita)}
          ${campo('Para empezar (ambientación)', 'L.' + m + '.' + i + '.ambientacion', l.ambientacion, 'area', 'ancho')}
          ${campo('La Palabra (resumen del pasaje)', 'L.' + m + '.' + i + '.palabra', l.palabra, 'area', 'ancho')}
          ${campo('Para comprender (deja una línea en blanco entre párrafos)', 'L.' + m + '.' + i + '.contenido', (l.contenido || []).join('\n\n'), 'area', 'ancho')}
          ${campo('Recursos: uno por línea, «Título | enlace» (ej. Audio | recursos/biblica-m1-l3.mp3)', 'L.' + m + '.' + i + '.recursos', (l.recursos || []).map(r => (r.titulo || '') + ' | ' + (r.url || '')).join('\n'), 'area', 'ancho')}
          ${campo('Compromiso de la semana', 'L.' + m + '.' + i + '.practica', l.practica, 'area')}${campo('Para llevar al encuentro', 'L.' + m + '.' + i + '.pregunta', l.pregunta, 'area')}
          ${campo('Oración y envío', 'L.' + m + '.' + i + '.oracion', l.oracion, 'area', 'ancho')}
          <div class="acciones ancho"><button class="btn chico linea" type="button" data-accion="subir" data-m="${m}" data-i="${i}" ${i ? '' : 'disabled'}>Subir</button><button class="btn chico linea" type="button" data-accion="bajar" data-m="${m}" data-i="${i}" ${i < mo.lecciones.length - 1 ? '' : 'disabled'}>Bajar</button>
            ${M.length > 1 ? `<label style="flex-direction:row;align-items:center;gap:6px;font-size:14px">Mover al módulo<select data-mover="${m}-${i}" style="min-height:40px;padding:4px 8px;font-size:14px"><option value="">—</option>${M.map((x, k) => k === m ? '' : `<option value="${k}">${k + 1}. ${esc(x.titulo || '')}</option>`).join('')}</select></label>` : ''}
            <button class="btn chico peligro" type="button" data-accion="quitarLeccion" data-m="${m}" data-i="${i}">Quitar lección</button></div>
        </div></details>`).join('')}
      <div class="acciones"><button class="btn chico linea" type="button" data-accion="agregarLeccion" data-m="${m}">Agregar lección a este módulo</button></div>
    </div>`).join('')}
    <div class="acciones"><button class="btn linea" type="button" data-accion="agregarModulo">Agregar módulo</button></div>
    <div class="caja acciones" style="justify-content:space-between;align-items:center">
      <div class="acciones"><button class="btn" type="button" data-accion="guardarEscuela">Guardar y publicar</button>
      ${origen === 'oculta' ? '<button class="btn linea" type="button" data-accion="mostrarEscuela">Volver a mostrar</button>' : '<button class="btn linea" type="button" data-accion="ocultarEscuela">Ocultar de la plataforma</button>'}</div>
      ${origen === 'editada' || origen === 'oculta' ? (BASE.some(b => b.id === e.id) ? '<button class="btn chico peligro" type="button" data-accion="restaurar">Volver al contenido original</button>' : '') : ''}
      ${origen === 'nueva' ? '<button class="btn chico peligro" type="button" data-accion="borrarEscuela">Borrar esta escuela</button>' : ''}
    </div>
    <p class="nota">Nada se publica hasta que tocas «Guardar y publicar». Los cambios se ven en la plataforma al recargarla.</p>`;
  }
  let abierta = '';

  function leerEditor() {
    if (!borrador) return;
    document.querySelectorAll('[data-campo]').forEach(el => {
      const k = el.dataset.campo, v = el.value;
      if (k.startsWith('L.')) {
        const [, m, i, f] = k.split('.'); const l = borrador.modulos[+m].lecciones[+i];
        if (f === 'contenido') l.contenido = v.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
        else if (f === 'recursos') l.recursos = v.split('\n').map(x => x.trim()).filter(Boolean).map(x => { const p = x.split('|'); return p.length > 1 ? { titulo: p[0].trim(), url: p.slice(1).join('|').trim() } : { titulo: 'Recurso', url: x }; });
        else l[f] = v.trim();
      } else if (k.startsWith('M.')) { const [, m, f] = k.split('.'); borrador.modulos[+m][f] = f === 'pendientes' ? v.split('\n').map(x => x.trim()).filter(Boolean) : v.trim(); }
      else if (k.startsWith('acr.')) {
        const f = k.slice(4); borrador.acreditacion = borrador.acreditacion || { texto: '', preguntas: [] };
        borrador.acreditacion[f] = f === 'preguntas' ? v.split('\n').map(x => x.trim()).filter(Boolean) : v.trim();
      }
      else if (k === 'fuentes' || k === 'proximos') borrador[k] = v.split('\n').map(x => x.trim()).filter(Boolean);
      else if (k === 'paso') borrador.paso = +v;
      else borrador[k] = v.trim();
    });
  }
  function limpio(e) {
    const c = JSON.parse(JSON.stringify(e)); delete c._origen;
    if (c.acreditacion && !(c.acreditacion.preguntas || []).length) delete c.acreditacion;
    return c;
  }

  /* ---------- Ajustes ---------- */
  function vistaAjustes() {
    const a = Object.assign({}, { aviso: C.aviso, emisoras: C.emisoras, whatsappCoordinacion: C.whatsappCoordinacion, parroquias: C.parroquias }, ajustes);
    const av = a.aviso || {};
    const emis = (a.emisoras && a.emisoras.length) ? a.emisoras : [{}];
    return `<form id="formAjustes" novalidate style="max-width:880px;gap:20px">
      <div class="caja"><h2 style="font-size:22px;margin-bottom:12px">Aviso de la franja superior</h2><div class="form">
        <label style="flex-direction:row;align-items:center;gap:10px" class="ancho"><input type="checkbox" name="avisoActivo" ${av.titulo ? 'checked' : ''} style="width:22px;height:22px;min-height:auto"> Mostrar el aviso</label>
        <label>Título<input name="avisoTitulo" value="${esc(av.titulo)}" placeholder="Tiempo de Adviento"></label>
        <label>Color litúrgico<select name="avisoColor">${Object.entries(LITURGICOS).map(([v, t]) => `<option value="${v}" ${av.color === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label class="ancho">Texto<input name="avisoTexto" value="${esc(av.texto)}"></label>
        <label>Enlace (ej. #escuela-biblica)<input name="avisoEnlace" value="${esc(av.enlace)}"></label>
        <label>Texto del enlace<input name="avisoTextoEnlace" value="${esc(av.textoEnlace)}"></label>
      </div></div>
      <div class="caja"><h2 style="font-size:22px;margin-bottom:6px">Parroquias</h2><p class="nota" style="margin-bottom:10px">Una por línea. Aparecen como lista en la inscripción y sirven para que cada párroco vea a su gente.</p>
        <textarea name="parroquias" rows="8">${esc((a.parroquias || []).join('\n'))}</textarea></div>
      <div class="caja"><h2 style="font-size:22px;margin-bottom:10px">Emisoras que transmiten las lecciones</h2>
        <div id="emisoras">${emis.map(e => filaEmisora(e)).join('')}</div>
        <button class="btn chico linea" type="button" data-accion="agregarEmisora">Agregar emisora</button></div>
      <div class="caja"><h2 style="font-size:22px;margin-bottom:10px">WhatsApp de la coordinación</h2>
        <label>Número con indicativo (ej. 573001234567)<input name="whatsapp" inputmode="tel" value="${esc(a.whatsappCoordinacion)}"></label></div>
      <button class="btn" type="submit" style="align-self:start">Guardar ajustes</button>
    </form>`;
  }
  function filaEmisora(e) {
    return `<div class="fila-ed"><label>Nombre<input data-em="nombre" value="${esc(e.nombre)}"></label><label>Municipio<input data-em="municipio" value="${esc(e.municipio)}"></label><label>Horario<input data-em="horario" value="${esc(e.horario)}" placeholder="Sábados 7:00 a. m."></label><button class="btn chico peligro" type="button" data-accion="quitarEmisora" aria-label="Quitar emisora">Quitar</button></div>`;
  }

  /* ---------- Equipo ---------- */
  function vistaEquipo() {
    const parroquias = ajustes.parroquias || C.parroquias || [];
    return `<div class="caja" style="margin-bottom:20px"><h2 style="font-size:22px;margin-bottom:6px">Dar acceso al panel</h2>
      <p class="nota" style="margin-bottom:12px">La persona entra a admin.html con ese mismo correo creando su cuenta. La Delegación ve toda la diócesis; los demás roles, solo su parroquia.</p>
      <ul class="nota" style="margin:0 0 12px;padding-left:20px"><li><b>Delegación:</b> ve inscritos, cuadernos y encuentros de todas las parroquias, y acredita etapas.</li><li><b>Párroco:</b> dirige la Escuela en su parroquia, registra ritos y acreditaciones.</li><li><b>Subcomité de formación:</b> lee los cuadernos, deja notas y lleva la asistencia.</li><li><b>Secretaría parroquial:</b> ve los inscritos y lleva la asistencia de los encuentros.</li></ul>
      <form id="formEquipo" class="form" novalidate>
        <label>Correo<input name="correo" type="email" required></label>
        <label>Nombre<input name="nombre"></label>
        <label>Rol<select name="rol">${['parroco', 'subcomite', 'secretaria', 'delegacion', 'admin'].map(r => `<option value="${r}">${ROLES[r]}</option>`).join('')}</select></label>
        <label>Parroquia${parroquias.length ? `<select name="parroquia"><option value="">—</option>${parroquias.map(p => `<option>${esc(p)}</option>`).join('')}</select>` : '<input name="parroquia" placeholder="Agrega primero las parroquias en Ajustes">'}</label>
        <div class="ancho"><button class="btn" type="submit">Dar acceso</button></div>
      </form></div>
    <div class="tabla-caja"><table><thead><tr><th>Correo</th><th>Nombre</th><th>Rol</th><th>Parroquia</th><th></th></tr></thead><tbody>
      ${(C.administradores || []).map(c => `<tr><td>${esc(c)}</td><td></td><td>Administrador principal</td><td></td><td class="nota">En config.js</td></tr>`).join('')}
      ${equipo.map(m => `<tr><td>${esc(m.correo)}</td><td>${esc(m.nombre)}</td><td>${esc(ROLES[m.rol] || m.rol)}</td><td>${esc(m.parroquia)}</td><td><button class="btn chico peligro" type="button" data-accion="quitarMiembro" data-id="${esc(m.correo)}">Quitar</button></td></tr>`).join('')}
    </tbody></table></div>`;
  }

  /* ---------- Acciones ---------- */
  const confirmar = {};
  function doble(btn, clave) {
    if (confirmar[clave]) { delete confirmar[clave]; return true; }
    confirmar[clave] = true; const t = btn.textContent; btn.textContent = '¿Seguro? Toca otra vez';
    setTimeout(() => { delete confirmar[clave]; if (btn.isConnected) btn.textContent = t; }, 4000);
    return false;
  }

  document.addEventListener('click', async ev => {
    const t = ev.target.closest('[data-accion],[data-pestana],[data-escuela]'); if (!t) return;
    if (t.dataset.pestana) { if (pestana === 'contenido' && borrador) leerEditor(); pestana = t.dataset.pestana; return pintarPanel(); }
    if (t.dataset.escuela) { leerEditor(); seleccion = t.dataset.escuela; borrador = null; abierta = ''; return pintarPanel(); }
    const a = t.dataset.accion;
    try {
      if (a === 'salir') { await auth.signOut(); rol = null; return; }
      if (a === 'google') { await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); return; }
      if (a === 'olvide') {
        const correo = $('#formIngreso [name=correo]').value.trim();
        if (!correo) return ($('#msgIngreso').innerHTML = '<p class="ok" style="background:var(--barro)">Escribe tu correo arriba y vuelve a tocar «Olvidé mi contraseña».</p>');
        await auth.sendPasswordResetEmail(correo); $('#msgIngreso').innerHTML = '<p class="ok">Te enviamos un correo para cambiar la contraseña.</p>'; return;
      }
      if (a === 'reenviar') { await usuario.sendEmailVerification(); $('#msgIngreso').innerHTML = '<p class="ok">Correo reenviado.</p>'; return; }
      if (a === 'verificado') { await usuario.reload(); usuario = auth.currentUser; return entrar(); }
      if (a === 'recargar') { await cargarTodo(); return pintarPanel(); }
      if (a === 'csv') return descargarCSV();
      if (a === 'validar') {
        const id = t.dataset.id, k = t.dataset.k, cu = cuadernos.find(c => c.id === id), ins = inscritos.find(i => i.id === id) || {};
        const ya = cu && cu.validacion && cu.validacion[k], ref = db.collection('cuadernos').doc(id), fecha = new Date().toLocaleDateString('es-CO');
        abiertaPersona = id;
        if (ya) await ref.update({ ['validacion.' + k]: firebase.firestore.FieldValue.delete() });
        else if (cu) await ref.update({ ['validacion.' + k]: fecha });
        else await ref.set({ nombre: ins.nombre || '', parroquia: ins.parroquia || '', validacion: { [k]: fecha } });
        if (cu) { cu.validacion = cu.validacion || {}; if (ya) delete cu.validacion[k]; else cu.validacion[k] = fecha; }
        else cuadernos.push({ id, nombre: ins.nombre, parroquia: ins.parroquia, validacion: { [k]: fecha } });
        pintarPanel(); return estado(ya ? 'Registro quitado.' : 'Registrado con fecha de hoy.', 3000);
      }
      if (a === 'guardarNota') {
        const id = t.dataset.id, k = t.dataset.k, cu = cuadernos.find(c => c.id === id);
        const inp = [...document.querySelectorAll('[data-nota]')].find(x => x.dataset.nota === id + '|' + k);
        const nota = inp ? inp.value.trim().slice(0, 1000) : '';
        const valor = nota ? { nota, por: rol.nombre || usuario.email, fecha: new Date().toLocaleDateString('es-CO') } : firebase.firestore.FieldValue.delete();
        await db.collection('cuadernos').doc(id).update({ ['revision.' + k]: valor });
        if (cu) { cu.revision = cu.revision || {}; if (nota) cu.revision[k] = valor; else delete cu.revision[k]; }
        return estado(nota ? 'Nota guardada. La persona la verá en su cuaderno.' : 'Nota borrada.', 3000);
      }
      if (a === 'planilla') {
        const x = encuentros.find(e => e.id === t.dataset.id); if (!x) return;
        const filas = [['Parroquia', x.parroquia], ['Fecha', x.fecha], ['Lugar', x.lugar], ['Etapa', x.etapa], ['Tema', x.tema], [], ['N.º', 'Asistente']].concat((x.nombres || []).map((n, k) => [k + 1, n]));
        return descargar('asistencia-' + String(x.parroquia).replace(/\W+/g, '-').toLowerCase() + '-' + x.fecha + '.csv', filas);
      }
      if (a === 'borrarEncuentro') { if (!doble(t, a + t.dataset.id)) return; await db.collection('encuentros').doc(t.dataset.id).delete(); encuentros = encuentros.filter(x => x.id !== t.dataset.id); pintarPanel(); return estado('Encuentro borrado.', 3000); }
      if (a === 'borrarInscrito') { if (!doble(t, a + t.dataset.id)) return; await db.collection('inscripciones').doc(t.dataset.id).delete(); inscritos = inscritos.filter(i => i.id !== t.dataset.id); pintarPanel(); return estado('Inscripción borrada.', 3000); }
      if (['subir', 'bajar', 'quitarLeccion', 'agregarLeccion', 'agregarModulo', 'quitarModulo', 'subirModulo', 'bajarModulo'].includes(a)) {
        leerEditor(); const MM = borrador.modulos, m = +t.dataset.m, i = +t.dataset.i;
        const L = MM[m] && MM[m].lecciones;
        if (a === 'subir') { [L[i - 1], L[i]] = [L[i], L[i - 1]]; abierta = m + '-' + (i - 1); }
        if (a === 'bajar') { [L[i + 1], L[i]] = [L[i], L[i + 1]]; abierta = m + '-' + (i + 1); }
        if (a === 'quitarLeccion') { if (!doble(t, a + m + '-' + i)) return; L.splice(i, 1); abierta = ''; }
        if (a === 'agregarLeccion') { L.push({ titulo: 'Nueva lección', cita: '', ambientacion: '', palabra: '', contenido: [], recursos: [], practica: '', pregunta: '', oracion: '' }); abierta = m + '-' + (L.length - 1); }
        if (a === 'agregarModulo') { MM.push({ titulo: 'Módulo ' + (MM.length + 1), descripcion: '', lecciones: [] }); abierta = ''; }
        if (a === 'quitarModulo') { if (!doble(t, a + m)) return; MM.splice(m, 1); abierta = ''; }
        if (a === 'subirModulo') [MM[m - 1], MM[m]] = [MM[m], MM[m - 1]];
        if (a === 'bajarModulo') [MM[m + 1], MM[m]] = [MM[m], MM[m + 1]];
        return pintarPanel();
      }
      if (a === 'guardarEscuela' || a === 'ocultarEscuela' || a === 'mostrarEscuela') {
        leerEditor(); const datos = limpio(borrador);
        if (a === 'ocultarEscuela') datos.oculta = true; else delete datos.oculta;
        await db.collection('escuelas').doc(datos.id).set(datos);
        remotas[datos.id] = datos; borrador = null; pintarPanel();
        return estado(a === 'ocultarEscuela' ? 'La escuela quedó oculta.' : 'Guardado y publicado.', 3000);
      }
      if (a === 'restaurar') { if (!doble(t, a)) return; await db.collection('escuelas').doc(seleccion).delete(); delete remotas[seleccion]; borrador = null; pintarPanel(); return estado('Se restauró el contenido original.', 3000); }
      if (a === 'borrarEscuela') { if (!doble(t, a)) return; await db.collection('escuelas').doc(seleccion).delete(); delete remotas[seleccion]; seleccion = null; borrador = null; pintarPanel(); return estado('Escuela borrada.', 3000); }
      if (a === 'agregarEmisora') { $('#emisoras').insertAdjacentHTML('beforeend', filaEmisora({})); return; }
      if (a === 'quitarEmisora') { t.closest('.fila-ed').remove(); return; }
      if (a === 'quitarMiembro') { if (!doble(t, a + t.dataset.id)) return; await db.collection('roles').doc(t.dataset.id).delete(); equipo = equipo.filter(m => m.correo !== t.dataset.id); pintarPanel(); return estado('Acceso quitado.', 3000); }
    } catch (e) {
      const m = msgError(e);
      if ($('#msgIngreso')) $('#msgIngreso').innerHTML = `<p class="ok" style="background:var(--barro)">${esc(m)}</p>`; else estado(m, 6000);
    }
  });

  document.addEventListener('toggle', ev => { const d = ev.target; if (d.dataset && d.dataset.persona) abiertaPersona = d.open ? d.dataset.persona : (abiertaPersona === d.dataset.persona ? '' : abiertaPersona); }, true);
  document.addEventListener('input', ev => {
    if (ev.target.id === 'busqueda') { busqueda = ev.target.value; const pos = ev.target.selectionStart; pintarPanel(); const b = $('#busqueda'); b.focus(); b.setSelectionRange(pos, pos); }
  });
  document.addEventListener('change', ev => {
    if (ev.target.id === 'filtroParroquia') { filtroParroquia = ev.target.value; pintarPanel(); }
    if (ev.target.id === 'filtroCuaderno') { filtroCuaderno = ev.target.value; pintarPanel(); }
    if (ev.target.id === 'parroquiaEncuentro') { parroquiaEncuentro = ev.target.value; pintarPanel(); }
    if (ev.target.dataset && ev.target.dataset.mover && ev.target.value !== '') {
      leerEditor(); const [m, i] = ev.target.dataset.mover.split('-').map(Number), d = +ev.target.value;
      const [l] = borrador.modulos[m].lecciones.splice(i, 1); borrador.modulos[d].lecciones.push(l);
      abierta = d + '-' + (borrador.modulos[d].lecciones.length - 1); pintarPanel(); estado('Lección movida. Recuerda guardar.', 3000);
    }
  });

  function enlazarFormularios() {
    const fi = $('#formIngreso');
    if (fi) fi.addEventListener('submit', async ev => {
      ev.preventDefault();
      const correo = fi.correo.value.trim(), clave = fi.clave.value, modo = ev.submitter && ev.submitter.value;
      try {
        if (modo === 'crear') { const r = await auth.createUserWithEmailAndPassword(correo, clave); await r.user.sendEmailVerification(); }
        else await auth.signInWithEmailAndPassword(correo, clave);
      } catch (e) { $('#msgIngreso').innerHTML = `<p class="ok" style="background:var(--barro)">${esc(msgError(e))}</p>`; }
    });
    const fn = $('#formNueva');
    if (fn) fn.addEventListener('submit', ev => {
      ev.preventDefault();
      const id = fn.id.value.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!id) return estado('Escribe un identificador con letras y números, sin espacios.', 4000);
      if (escuelasActuales().some(e => e.id === id)) return estado('Ya existe una escuela con ese identificador.', 4000);
      leerEditor();
      remotas[id] = { id, nombre: 'Nueva escuela', grupo: 'Ministerios', paso: 3, color: 'trigo', texto: '', descripcion: '', para: '', requisito: '', fuentes: [], proximos: [], modulos: [{ titulo: 'Módulo 1', lecciones: [] }] };
      seleccion = id; borrador = null; pintarPanel(); estado('Escuela creada en borrador. Completa y toca «Guardar y publicar».', 5000);
    });
    const fa = $('#formAjustes');
    if (fa) fa.addEventListener('submit', async ev => {
      ev.preventDefault();
      const d = {
        aviso: fa.avisoActivo.checked ? { titulo: fa.avisoTitulo.value.trim(), color: fa.avisoColor.value, texto: fa.avisoTexto.value.trim(), enlace: fa.avisoEnlace.value.trim(), textoEnlace: fa.avisoTextoEnlace.value.trim() } : { titulo: '' },
        parroquias: fa.parroquias.value.split('\n').map(x => x.trim()).filter(Boolean),
        emisoras: [...document.querySelectorAll('#emisoras .fila-ed')].map(f => ({ nombre: f.querySelector('[data-em=nombre]').value.trim(), municipio: f.querySelector('[data-em=municipio]').value.trim(), horario: f.querySelector('[data-em=horario]').value.trim() })).filter(e => e.nombre),
        whatsappCoordinacion: fa.whatsapp.value.replace(/\D/g, '')
      };
      try { await db.collection('config').doc('general').set(d); ajustes = d; estado('Ajustes guardados.', 3000); }
      catch (e) { estado(msgError(e), 6000); }
    });
    const fen = $('#formEncuentro');
    if (fen) fen.addEventListener('submit', async ev => {
      ev.preventDefault();
      const ids = [...fen.querySelectorAll('[name=asistente]:checked')].map(x => x.value);
      const otros = fen.otros.value.split('\n').map(x => x.trim()).filter(Boolean);
      const nombres = ids.map(id => (inscritos.find(i => i.id === id) || {}).nombre || '').filter(Boolean).concat(otros.map(o => o + ' (sin inscripción)'));
      const d = { fecha: fen.fecha.value, parroquia: fen.parroquia.value.trim(), lugar: fen.lugar.value.trim(), etapa: fen.etapa.value, tema: fen.tema.value.trim(), asistentes: ids, nombres, notas: fen.notas.value.trim(), por: usuario.email, creado: firebase.firestore.FieldValue.serverTimestamp() };
      if (!d.fecha || !d.parroquia) return estado('Escribe la fecha y la parroquia.', 4000);
      if (!nombres.length) return estado('Marca al menos un asistente.', 4000);
      try { const r = await db.collection('encuentros').add(d); encuentros.unshift(Object.assign({ id: r.id }, d)); encuentros.sort((a, b) => String(b.fecha).localeCompare(String(a.fecha))); pintarPanel(); estado('Encuentro guardado con ' + nombres.length + ' asistentes.', 4000); }
      catch (e) { estado(msgError(e), 6000); }
    });
    const fe = $('#formEquipo');
    if (fe) fe.addEventListener('submit', async ev => {
      ev.preventDefault();
      const correo = fe.correo.value.trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) return estado('Escribe un correo válido.', 4000);
      const m = { nombre: fe.nombre.value.trim(), rol: fe.rol.value, parroquia: fe.parroquia.value.trim() };
      if (!['admin', 'delegacion'].includes(m.rol) && !m.parroquia) return estado('Este rol necesita una parroquia.', 4000);
      if (['admin', 'delegacion'].includes(m.rol)) m.parroquia = '';
      try { await db.collection('roles').doc(correo).set(m); equipo = equipo.filter(x => x.correo !== correo).concat([Object.assign({ correo }, m)]); pintarPanel(); estado('Acceso dado.', 3000); }
      catch (e) { estado(msgError(e), 6000); }
    });
  }

  function descargarCSV() {
    const lista = filtrados();
    const cab = ['Nombre', 'Parroquia', 'Municipio y vereda', 'Servicio', 'Celular', 'Inscrito', 'Lecciones hechas', 'Escuelas'];
    const filas = lista.map(i => { const r = resumenAvance(i.avance); return [i.nombre, i.parroquia, i.municipio, i.rol, i.celular, i.fecha, totalLecciones(i.avance), Object.entries(r).map(([id, n]) => nombreEscuela(id) + ' (' + n + ')').join('; ')]; });
    const csv = '﻿' + [cab].concat(filas).map(f => f.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'inscritos-sembradores-' + new Date().toLocaleDateString('es-CO').replace(/\//g, '-') + '.csv';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  iniciar();
}
