/* Configuración general de Sembradores.
   Cambia aquí los datos sin tocar el resto del código. */
window.CONFIG = {
  nombre: 'Sembradores',
  diocesis: 'Diócesis de Socorro y San Gil',

  // Aviso de la franja azul (tiempo litúrgico, curso abierto, etc.). Déjalo en '' para ocultarlo.
  aviso: {
    color: '#8E7CC3',              // morado de Adviento
    titulo: 'Tiempo de Adviento',
    texto: 'Ya puedes empezar la Escuela de Jesús desde tu celular, a tu ritmo.',
    enlace: '#escuela-kerigma',
    textoEnlace: 'Empezar'
  },

  // Emisoras que transmiten las lecciones. Agrega las que se vayan sumando.
  emisoras: [
    // { nombre: 'Nombre de la emisora', municipio: 'Municipio', horario: 'Sábados 7:00 a. m.' }
  ],

  // Número de WhatsApp de la coordinación (con indicativo, sin +). Vacío = no se muestra.
  whatsappCoordinacion: '',

  // Firebase: pega aquí la configuración de tu proyecto para guardar inscripciones en la nube.
  // Mientras esté vacío, la inscripción y el avance se guardan solo en el dispositivo.
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    appId: ''
  }
};
