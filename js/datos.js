/* Datos de Sembradores: conexión con Firebase, contenido editable, inscripción y avance.
   Sin Firebase configurado, todo funciona en el dispositivo con el contenido de js/contenido/. */
(function () {
  const K_AVANCE = 'sembradores-avance';
  const K_PERFIL = 'sembradores-perfil';
  const K_REMOTO = 'sembradores-remoto';
  const memoria = {};
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

  function leer(k) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; }
    catch (e) { return memoria[k] || null; }
  }
  function guardar(k, v) {
    memoria[k] = v;
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ }
  }
  function cargarScript(src) {
    return new Promise((ok, mal) => {
      if (document.querySelector('script[src="' + src + '"]')) return ok();
      const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
  }

  let db = null, intentado = false;
  async function conectar(conAuth) {
    const c = window.CONFIG && window.CONFIG.firebase;
    if (!c || !c.apiKey) return null;
    if (db && (!conAuth || window.firebase.auth)) return db;
    try {
      await cargarScript(SDK + 'firebase-app-compat.js');
      await cargarScript(SDK + 'firebase-firestore-compat.js');
      if (conAuth) await cargarScript(SDK + 'firebase-auth-compat.js');
      if (!firebase.apps.length) firebase.initializeApp(c);
      db = firebase.firestore();
    } catch (e) { db = null; }
    return db;
  }

  /* Mezcla el contenido y los ajustes guardados en la nube con los de los archivos. */
  function aplicarRemoto(r) {
    if (!r) return;
    if (r.config) Object.assign(window.CONFIG, r.config);
    if (Array.isArray(r.escuelas)) {
      const E = window.SEM.escuelas;
      r.escuelas.forEach(x => {
        if (!x || !x.id) return;
        const mods = x.modulos && x.modulos.length ? x.modulos : (x.modulo ? [x.modulo] : []);
        if (!x.oculta && !mods.some(m => m.lecciones && m.lecciones.length)) return;
        const i = E.findIndex(e => e.id === x.id);
        if (x.oculta) { if (i > -1) E.splice(i, 1); return; }
        if (i > -1) E[i] = x; else E.push(x);
      });
      const orden = { 'Escuela de Jesús': 0, 'Fundamentos': 1, 'Ministerios': 2, 'Sectores': 3 };
      E.sort((a, b) => (orden[a.grupo] ?? 9) - (orden[b.grupo] ?? 9) || (a.orden ?? 50) - (b.orden ?? 50));
    }
  }

  window.DATOS = {
    conectar,
    configurado() { const c = window.CONFIG && window.CONFIG.firebase; return !!(c && c.apiKey); },

    /* Carga lo editado desde el panel. Usa lo último guardado si no hay señal. */
    async cargarRemoto() {
      if (intentado) return; intentado = true;
      aplicarRemoto(leer(K_REMOTO));
      const base = await conectar(false);
      if (!base) return;
      try {
        const [cfg, esc] = await Promise.all([
          base.collection('config').doc('general').get(),
          base.collection('escuelas').get()
        ]);
        const r = { config: cfg.exists ? cfg.data() : null, escuelas: esc.docs.map(d => d.data()) };
        guardar(K_REMOTO, r);
        aplicarRemoto(r);
      } catch (e) { /* sin señal: queda lo guardado */ }
    },

    avance() { return leer(K_AVANCE) || {}; },
    marcar(escuela, n) {
      const a = this.avance(); a[escuela + '-' + n] = new Date().toLocaleDateString('es-CO'); guardar(K_AVANCE, a); this.subirAvance();
    },
    desmarcar(escuela, n) {
      const a = this.avance(); delete a[escuela + '-' + n]; guardar(K_AVANCE, a); this.subirAvance();
    },
    hecha(escuela, n) { return !!this.avance()[escuela + '-' + n]; },
    hechaK(k) { return !!this.avance()[k]; },
    marcarK(k) { const a = this.avance(); a[k] = new Date().toLocaleDateString('es-CO'); guardar(K_AVANCE, a); this.subirAvance(); },
    desmarcarK(k) { const a = this.avance(); delete a[k]; guardar(K_AVANCE, a); this.subirAvance(); },
    hechasDe(escuela, total) {
      let c = 0; for (let i = 1; i <= total; i++) if (this.hecha(escuela, i)) c++; return c;
    },
    async subirAvance() {
      const p = this.perfil(); if (!p || !p.idNube) return;
      const base = await conectar(false); if (!base) return;
      try { await base.collection('inscripciones').doc(p.idNube).update({ avance: this.avance() }); } catch (e) { /* se reintenta en la próxima */ }
    },

    perfil() { return leer(K_PERFIL); },
    async inscribir(p) {
      const previo = this.perfil() || {};
      p.fecha = new Date().toLocaleDateString('es-CO');
      if (previo.idNube) p.idNube = previo.idNube;
      guardar(K_PERFIL, p);
      const base = await conectar(false);
      if (!base) return { nube: false };
      try {
        const datos = { nombre: p.nombre, parroquia: p.parroquia, municipio: p.municipio || '', rol: p.rol, celular: p.celular || '', fecha: p.fecha, avance: this.avance(), creado: firebase.firestore.FieldValue.serverTimestamp() };
        if (p.idNube) {
          await base.collection('inscripciones').doc(p.idNube).update({ avance: this.avance() });
        } else {
          const ref = await base.collection('inscripciones').add(datos);
          p.idNube = ref.id; guardar(K_PERFIL, p);
        }
        return { nube: true };
      } catch (e) { return { nube: false }; }
    },
    borrarTodo() { guardar(K_AVANCE, {}); guardar(K_PERFIL, null); }
  };
})();
