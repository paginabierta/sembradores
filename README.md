# Sembradores · Plataforma Diocesana de Formación

Plataforma web de formación de la Diócesis de Socorro y San Gil. Funciona en celular, tablet y computador, se instala como app y abre sin señal una vez cargada.

## Qué trae

- **11 rutas de formación**, cada una con su módulo 1 de 4 lecciones (44 lecciones en total):
  - Escuela de Jesús: *Encuentro con Jesús* (paso 1) y *La fe de la Iglesia* (paso 2).
  - Fundamentos: Escuela Bíblica, Teología y Magisterio, Pastoral Digital.
  - Ministerios: Catequesis, Liturgia y Ministerios, Escuela de Escucha.
  - Sectores: Familia, Jóvenes, Presbíteros y Diáconos.
- Cada lección: para empezar, la Palabra, para comprender, práctica de la semana, pregunta para el encuentro y oración.
- Lectura en voz alta (el celular lee la lección), envío por WhatsApp e impresión de la ficha.
- Mi camino: avance por pasos y escuelas.
- Inscripción con autorización de datos (Ley 1581 de 2012).
- Guía para párrocos, carta de aval para copiar y rito sencillo de envío.

## Cómo publicarla en GitHub Pages

1. En GitHub (cuenta *paginabierta*), crea un repositorio nuevo, por ejemplo `sembradores`.
2. Sube **todo el contenido** de esta carpeta respetando las subcarpetas (`css`, `js`, `js/contenido`, `img`).
   Ojo: si arrastras archivos sueltos, GitHub aplana las carpetas. Arrastra la carpeta completa o usa GitHub Desktop.
3. En *Settings → Pages*, escoge la rama `main` y la carpeta `/ (root)`.
4. Queda en `https://paginabierta.github.io/sembradores/`.

## La Escuela de Jesús (estructura oficial)

Sembradores sigue el manual diocesano «Escuela Parroquial de Formación en Discipulado Misionero» (Delegación de Ministerios Laicales):

| Etapa | Participante | Duración | Rito |
|---|---|---|---|
| Inicial kerigmática (`js/contenido/escuela-de-jesus.js`, 18 sesiones) | Aspirante | 5 meses | Entrega del signo de la Cruz |
| Básica (`js/contenido/etapa-basica.js`, 6 bloques) | Catecúmeno | 18 meses | Una entrega por bloque |
| Específica (las escuelas de Ministerios y Sectores) | Fiel cristiano | 1 año | Petición, escrutinio, retiro, recepción y envío |
| Superior | Ministro | Diplomados | Instituto Diocesano |

- **Mi cuaderno:** cada sesión tiene un espacio para el compromiso. Se guarda en el celular y, si la persona está inscrita, en la colección `cuadernos` (mismo id de su inscripción).
- **Acreditación:** al final de cada etapa, resumen de mínimo 400 palabras (unas dos páginas a mano) con preguntas guía.
- **Panel:** pestañas «Cuadernos y ritos» (notas del subcomité, ritos celebrados, etapas acreditadas) y «Encuentros mensuales» (asistencia y planilla en CSV para la Delegación).
- **Roles:** administrador, Delegación de Ministerios Laicales (toda la diócesis), párroco, subcomité de formación y secretaría parroquial (solo su parroquia).
- Cada vez que cambies `firestore.rules`, cópialo en Firebase › Firestore › Reglas y publica.

## Panel de administración (admin.html)

Entra en `https://paginabierta.github.io/sembradores/admin.html` (también hay un enlace «Ingreso del equipo» al pie de la página).

- **Administradores:** ven todo.
  - *Resumen:* inscritos, quiénes ya empezaron, lecciones hechas, por parroquia, por escuela y por servicio.
  - *Inscritos:* búsqueda, filtro por parroquia, WhatsApp de cada persona, avance por escuela, descarga a Excel (CSV) y borrar.
  - *Escuelas y lecciones:* editar cada escuela y cada lección, agregar, quitar y reordenar lecciones, crear escuelas nuevas, ocultarlas o volver al contenido original.
  - *Ajustes:* aviso de la franja (con color litúrgico), lista de parroquias, emisoras y WhatsApp de la coordinación.
  - *Equipo:* dar acceso a párrocos, tutores y otros administradores con su correo.
- **Párrocos y tutores:** ven solo a los inscritos de su parroquia y su avance.

## Conectar Firebase (una sola vez)

1. En console.firebase.google.com crea un proyecto, por ejemplo `sembradores-ssg`.
2. **Firestore Database:** créala (modo producción, ubicación `southamerica-east1` o la más cercana).
3. **Authentication:** activa los proveedores *Correo electrónico/contraseña* y *Google*.
   En *Configuración › Dominios autorizados*, agrega `paginabierta.github.io`.
4. **Configuración del proyecto › Tus apps › Web (</>):** registra la app y copia los datos (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`) en `js/config.js`.
5. En `js/config.js`, cambia `TU_CORREO@gmail.com` por tu correo, en minúscula.
6. **Firestore › Reglas:** pega el contenido de `firestore.rules`, cambia ahí también `TU_CORREO@gmail.com` por tu correo y toca *Publicar*.
7. Sube a GitHub los archivos cambiados (`js/config.js`).
8. Entra a `admin.html`, ingresa con Google (o crea tu cuenta y confirma el correo) y en *Ajustes* escribe la lista de parroquias.

Si al entrar con Google aparece un error de «acción no válida», activa también **Hosting** en Firebase (*Compilación › Hosting › Comenzar*). Mientras tanto, entra con correo y contraseña.

### Cómo se cuidan los datos

- Cualquiera puede inscribirse, pero nadie puede leer las inscripciones sin una cuenta con rol.
- Cada celular solo puede actualizar su propio avance.
- Solo las cuentas con correo confirmado tienen acceso al panel.
- La inscripción pide autorización de datos según la Ley 1581 de 2012.

## Módulos, lecciones y archivos

- **Módulos:** en el panel, *Escuelas y lecciones* › escoge la escuela › «Agregar módulo». Cada módulo tiene su título, una descripción opcional y sus lecciones. Se pueden subir, bajar o quitar, y una lección se puede mover de un módulo a otro.
- **Lecciones:** «Agregar lección a este módulo», «Subir», «Bajar», «Quitar lección».
- **Archivos (audios, PDF, imágenes):** se guardan en la carpeta `recursos/` de este repositorio.
  1. En GitHub entra a `recursos` › *Add file › Upload files* › arrastra el archivo › *Commit changes*.
  2. Usa nombres cortos, sin espacios ni tildes: `biblica-m1-l3.mp3`.
  3. En el panel, en la lección, escribe en «Recursos» una línea por archivo: `Audio de la lección | recursos/biblica-m1-l3.mp3`.
  4. Los audios se ven con reproductor, los PDF con botón para abrir, las imágenes directamente. También sirven enlaces completos (YouTube, Drive).
- **Dónde queda cada cosa:** el contenido que editas en el panel, las inscripciones y el equipo están en Firestore (proyecto `sembradores-ssg`); los archivos, en `recursos/`; el contenido original, en `js/contenido/`.

## Cómo cambiar cosas sin programar

- **Lo normal es usar el panel.** Lo que se edita en el panel reemplaza lo de los archivos.
- **Contenido original:** cada escuela tiene su archivo en `js/contenido/`. Cambia el texto entre comillas simples; si el texto lleva un apóstrofo, escríbelo como ’.
- **Agregar una lección:** copia un bloque `{ titulo: … }` completo dentro de `lecciones: [ … ]`, separado por una coma.
- Al subir cambios de archivos, sube el número de `VERSION` en `sw.js` (por ejemplo `sembradores-v3`) para que los celulares descarguen lo nuevo. Lo que cambias en el panel no necesita esto.

## Pendiente para próximas versiones

- Audios grabados de cada lección para emisoras y WhatsApp.
- Módulos 2 en adelante de cada escuela.
- Certificados de cada escuela.
