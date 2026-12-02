/* Datos del participante: avance y perfil.
   Se guardan en el dispositivo; si hay Firebase configurado, la inscripción también va a la nube. */
(function () {
  const K_AVANCE = 'sembradores-avance';
  const K_PERFIL = 'sembradores-perfil';
  const memoria = {};

  function leer(k) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; }
    catch (e) { return memoria[k] || null; }
  }
  function guardar(k, v) {
    memoria[k] = v;
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ }
  }

  let db = null;
  async function conectarFirebase() {
    const c = window.CONFIG && window.CONFIG.firebase;
    if (!c || !c.apiKey || db) return db;
    const cargar = src => new Promise((ok, mal) => {
      const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
    try {
      await cargar('https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-app-compat.min.js');
      await cargar('https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-firestore-compat.min.js');
      firebase.initializeApp(c);
      db = firebase.firestore();
    } catch (e) { db = null; }
    return db;
  }

  window.DATOS = {
    avance() { return leer(K_AVANCE) || {}; },
    marcar(escuela, n) {
      const a = this.avance(); a[escuela + '-' + n] = new Date().toLocaleDateString('es-CO'); guardar(K_AVANCE, a);
    },
    desmarcar(escuela, n) {
      const a = this.avance(); delete a[escuela + '-' + n]; guardar(K_AVANCE, a);
    },
    hecha(escuela, n) { return !!this.avance()[escuela + '-' + n]; },
    hechasDe(escuela, total) {
      let c = 0; for (let i = 1; i <= total; i++) if (this.hecha(escuela, i)) c++; return c;
    },
    perfil() { return leer(K_PERFIL); },
    async inscribir(p) {
      p.fecha = new Date().toLocaleDateString('es-CO');
      guardar(K_PERFIL, p);
      const base = await conectarFirebase();
      if (!base) return { nube: false };
      try { await base.collection('inscripciones').add(Object.assign({}, p, { creado: new Date() })); return { nube: true }; }
      catch (e) { return { nube: false }; }
    },
    borrarTodo() { guardar(K_AVANCE, {}); guardar(K_PERFIL, null); }
  };
})();
