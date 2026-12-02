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

## Cómo cambiar cosas sin programar

- **Aviso de la franja azul, emisoras y WhatsApp de coordinación:** `js/config.js`.
- **Lecciones:** cada escuela tiene su archivo en `js/contenido/`. Cambia el texto entre comillas simples; si el texto lleva un apóstrofo, escríbelo como ’.
- **Agregar una lección:** copia un bloque `{ titulo: … }` completo dentro de `lecciones: [ … ]`, separado por una coma.
- Al publicar cambios, sube el número de `VERSION` en `sw.js` (por ejemplo `sembradores-v2`) para que los celulares descarguen lo nuevo.

## Inscripciones en la nube (Firebase)

Mientras `firebase` esté vacío en `js/config.js`, las inscripciones y el avance se guardan **solo en el celular de cada persona**.

Para que lleguen a la coordinación:

1. Crea un proyecto en Firebase (por ejemplo `sembradores-ssg`) y activa **Firestore**.
2. Agrega una app web y copia `apiKey`, `authDomain`, `projectId` y `appId` en `js/config.js`.
3. En las reglas de Firestore, permite crear documentos en `inscripciones` sin permitir leerlos desde la web:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /inscripciones/{id} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

4. Las inscripciones se ven en la consola de Firebase. El panel de coordinación con usuarios y roles es la siguiente etapa.

## Pendiente para próximas versiones

- Panel de coordinación y de párrocos (Firebase Authentication con roles).
- Audios grabados de cada lección para emisoras y WhatsApp.
- Módulos 2 en adelante de cada escuela.
- Certificados de cada escuela.
