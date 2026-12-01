/* PaceLab Club — Temporada 2027
   DATOS COMPARTIDOS por la propuesta 1 (raíz) y la propuesta 2 (carpeta propuesta-2).
   Cambiar algo aquí actualiza las dos propuestas: carreras, fichas, cuenta regresiva y formulario. */
window.PACELAB_DATA = {
  /* =====================================================
     CONFIGURACIÓN: completar con los datos reales
     ===================================================== */
  CONFIG: {
    // INSCRIPCIONES: false = cerradas (botones muestran "Inscripciones pronto" y el formulario se oculta).
    // Cambiar a true para abrirlas de nuevo.
    inscripcionesAbiertas: false,
    textoInscripcionesCerradas: 'Inscripciones pronto',
    // Link externo de inscripción (sistema con base de corredores y cobro con Yappy).
    // Si se completa y las inscripciones están abiertas, todos los botones "Inscribirme" llevan a este link.
    // Vacío = se usa el formulario propio de inscripcion.html.
    linkInscripcion: '',
    whatsapp: '',   // Número con código de país, solo dígitos. Ej: '50761234567'
    email: 'info@pacelabpanama.com',
    // Dónde llegan las inscripciones del formulario. Vacío = se envían por WhatsApp (si hay número) o por correo.
    // Ej. con Formspree: 'https://formspree.io/f/xxxxxxx'
    endpoint: '',
    // Formas de pago que se muestran en el formulario (ajustar a las que acepte el club)
    metodosPago: ['Yappy', 'Transferencia bancaria'],
  },

  /* =====================================================
     TEXTO DE EJEMPLO para la ficha de cada carrera.
     Reemplazar por carrera en su campo "info" cuando el cliente envíe los datos.
     ===================================================== */
  INFO_EJEMPLO: {
    descripcion: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    lugar: 'Chiriquí · lugar exacto por confirmar',
    salida: 'Por confirmar',
    kits: 'Por confirmar',
    incluye: ['Lorem ipsum dolor', 'Sit amet consectetur', 'Adipiscing elit sed', 'Eiusmod tempor incididunt'],
  },

  /* =====================================================
     CARRERAS 2027
     circuito: 'summer' | 'hybrid' | 'adventure'
     tema: animación de la ficha — 'trail' | 'hybrid' | 'night' | 'mountain' | 'splash' | 'mud'
     hora (opcional): '06:00' — hora de salida; la usa la cuenta regresiva de la propuesta 2
     precios (opcional): { '5K': 25, '10K': 30 }
     info (opcional): { descripcion, lugar, salida, kits, incluye: [...] } — reemplaza el texto de ejemplo
     kit (opcional): imágenes del kit que se muestran en la ficha: [{ img, label }]
     estaciones (opcional): lista de estaciones funcionales (Hybrid Race): [{ nombre, meta, icono }]
     Rutas de imágenes: desde la raíz del sitio.
     Fuente de descripciones, lugares, kits y estaciones: "Propuesta PaceLab 2027" y "Propuesta Hybrid Race" (PDF del cliente).
     ===================================================== */
  CARRERAS: [
    {
      id: 'potrerillos-trail', nombre: 'Potrerillos Trail', fecha: '2027-03-07', hora: '', circuito: 'summer', distancias: ['5K', '10K'], precios: {},
      tema: 'trail', color: '#8cc63f', poster: 'assets/img/poster-potrerillos-trail.webp', mascota: 'assets/img/mascota-guepardo-sm.webp',
      info: {
        descripcion: 'Una experiencia de trail running que invita a desafiar tus límites en los senderos y paisajes naturales de Potrerillos. Para quienes disfrutan la aventura, el contacto con la naturaleza y el reto de conquistar cada kilómetro fuera del asfalto.',
        lugar: 'Potrerillos, Chiriquí',
        incluye: ['Camiseta oficial del evento', 'Medalla de la colección 2027', 'Cronometraje electrónico', 'Hidratación en ruta'],
      },
      kit: [{ img: 'assets/img/camiseta-potrerillos-trail.webp', label: 'Camiseta oficial' }, { img: 'assets/img/medalla-potrerillos-trail.webp', label: 'Medalla' }],
    },
    {
      id: 'hybrid-race', nombre: 'Hybrid Race', fecha: '2027-04-25', hora: '', circuito: 'hybrid', distancias: ['4K'], precios: {},
      tema: 'hybrid', color: '#e0365b', poster: 'assets/img/poster-hybrid-race.webp', mascota: '',
      info: {
        descripcion: 'Un desafío que combina carrera y ejercicios funcionales en una experiencia de fuerza, resistencia y determinación. Pone a prueba tu capacidad física y mental: alternas tramos de carrera con 8 estaciones funcionales. Organizan PaceLab y BlackBox.',
        lugar: 'Salón Don Ramón, Feria de David, Chiriquí',
        incluye: ['8 estaciones funcionales', 'Cronometraje electrónico', 'Hidratación y recuperación'],
      },
      // Categorías por parejas (en la ficha reemplazan al kit)
      categorias: ['2 mujeres', '2 hombres', '1 hombre y 1 mujer (mixto)'],
      estaciones: [
        { nombre: 'Row', icono: 'assets/img/estacion-row.webp' },
        { nombre: 'Sled push / pull', icono: 'assets/img/estacion-sled.webp' },
        { nombre: 'Sandbag lunges', icono: 'assets/img/estacion-lunges.webp' },
        { nombre: 'Farmers carry', icono: 'assets/img/estacion-farmers.webp' },
        { nombre: 'Burpee broad jump', icono: 'assets/img/estacion-burpee.webp' },
        { nombre: 'DB box step overs', icono: 'assets/img/estacion-stepover.webp' },
        { nombre: 'DB ground to overhead', icono: 'assets/img/estacion-overhead.webp' },
        { nombre: 'Wall balls', icono: 'assets/img/estacion-wallballs.webp' },
      ],
    },
    {
      id: 'night-running', nombre: 'Night Running', fecha: '2027-05-22', hora: '', circuito: 'summer', distancias: ['5K'], precios: {},
      tema: 'night', color: '#8f2bd6', poster: 'assets/img/poster-night-running.webp', mascota: 'assets/img/mascota-buho-sm.webp',
      info: {
        descripcion: 'La energía de correr al caer la noche transforma cada kilómetro en una experiencia especial. Night Running combina deporte, iluminación y ambiente nocturno en una carrera para disfrutar el movimiento, la música y la emoción de compartir el recorrido.',
        incluye: ['Camiseta oficial del evento', 'Medalla de la colección 2027', 'Cronometraje electrónico', 'Hidratación en ruta'],
      },
      kit: [{ img: 'assets/img/camiseta-night-running.webp', label: 'Camiseta oficial' }, { img: 'assets/img/medalla-night-running.webp', label: 'Medalla' }],
    },
    {
      id: 'cerro-san-cristobal', nombre: 'Reto Cerro San Cristóbal', fecha: '2027-07-04', hora: '', circuito: 'adventure', distancias: ['5K', '10K'], precios: {},
      tema: 'mountain', color: '#22a7dc', poster: 'assets/img/poster-san-cristobal.webp', mascota: 'assets/img/mascota-perezoso-sm.webp',
      info: {
        descripcion: 'Un reto de montaña para quienes buscan poner a prueba su resistencia, determinación y espíritu aventurero. Enfrenta las exigencias del terreno y disfruta los paisajes naturales de la región, convirtiendo cada paso en una conquista personal.',
        lugar: 'Cerro San Cristóbal, David, Chiriquí',
        incluye: ['Camiseta oficial del evento', 'Medalla de la colección 2027', 'Cronometraje electrónico', 'Hidratación en ruta'],
      },
      kit: [{ img: 'assets/img/camiseta-cerro-san-cristobal.webp', label: 'Camiseta oficial' }, { img: 'assets/img/medalla-cerro-san-cristobal.webp', label: 'Medalla' }],
    },
    {
      id: 'splash-color-run', nombre: 'Splash Color Run', fecha: '2027-09-05', hora: '', circuito: 'adventure', distancias: ['5K'], precios: {},
      tema: 'splash', color: '#ff3ea5', poster: 'assets/img/poster-splash.webp', mascota: 'assets/img/mascota-tiburon-sm.webp',
      info: {
        descripcion: 'Una celebración del deporte, la alegría y la integración. Combina actividad física y explosiones de color en una experiencia para disfrutar con amigos, familia y comunidad. Aquí lo importante es participar, compartir y llenar el recorrido de energía positiva.',
        incluye: ['Camiseta oficial del evento', 'Medalla de la colección 2027', 'Cronometraje electrónico', 'Hidratación en ruta'],
      },
      kit: [{ img: 'assets/img/camiseta-splash-color-run.webp', label: 'Camiseta oficial' }, { img: 'assets/img/medalla-splash-color-run.webp', label: 'Medalla' }],
    },
    {
      id: 'carrera-extrema', nombre: 'Carrera Extrema', fecha: '2027-10-17', hora: '', circuito: 'adventure', distancias: ['5K'], precios: {},
      tema: 'mud', color: '#e8b500', poster: 'assets/img/poster-carrera-extrema.webp', mascota: 'assets/img/mascota-mono-sm.webp',
      info: {
        descripcion: 'Una aventura cargada de adrenalina, obstáculos y desafíos físicos. Supera pruebas en un entorno de acción y aventura que pone a prueba tu agilidad, fuerza y perseverancia. Para quienes disfrutan los retos intensos y la satisfacción de llegar a la meta.',
        incluye: ['Camiseta oficial del evento', 'Medalla de la colección 2027', 'Cronometraje electrónico', 'Hidratación en ruta'],
      },
      kit: [{ img: 'assets/img/camiseta-carrera-extrema.webp', label: 'Camiseta oficial' }, { img: 'assets/img/medalla-carrera-extrema.webp', label: 'Medalla' }],
    },
  ],
};
