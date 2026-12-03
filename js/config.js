/* Configuración básica de Sembradores.
   Lo que se edita en el día a día (aviso, emisoras, parroquias, lecciones) se cambia desde el panel: admin.html
   Aquí solo van los datos de conexión y los valores iniciales. */
window.CONFIG = {
  nombre: 'Sembradores',
  diocesis: 'Diócesis de Socorro y San Gil',

  // Correos de los administradores principales (en minúscula). Deben coincidir con firestore.rules.
  administradores: ['herwin1840@gmail.com'],

  // Firebase: pega aquí la configuración de la app web de tu proyecto.
  // Mientras esté vacío, todo funciona solo en el dispositivo y el panel no se puede usar.
  firebase: {
    apiKey: 'AIzaSyBicOu1Mr-aTrsdNsOwDiCDH955ykzKgMc',
    authDomain: 'sembradores-ssg.firebaseapp.com',
    projectId: 'sembradores-ssg',
    storageBucket: 'sembradores-ssg.firebasestorage.app',
    messagingSenderId: '912501961371',
    appId: '1:912501961371:web:8142682043dda8d9320c3e'
  },

  /* ---- Valores iniciales (el panel los reemplaza) ---- */
  aviso: {
    color: '#8E7CC3',
    titulo: 'Tiempo de Adviento',
    texto: 'Ya puedes empezar la Escuela de Jesús desde tu celular, a tu ritmo.',
    enlace: '#escuela-kerigma',
    textoEnlace: 'Empezar'
  },
  emisoras: [],
  whatsappCoordinacion: '',
  parroquias: []
};
