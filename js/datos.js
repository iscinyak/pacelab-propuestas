/* PaceLab Club — Temporada 2027
   DATOS COMPARTIDOS por la propuesta 1 (raíz) y la propuesta 2 (carpeta propuesta-2).
   Cambiar algo aquí actualiza las dos propuestas: carreras, fichas, cuenta regresiva y formulario. */
window.PACELAB_DATA = {
  /* =====================================================
     CONFIGURACIÓN: completar con los datos reales
     ===================================================== */
  CONFIG: {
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
    lugar: 'Lorem ipsum dolor sit',
    salida: 'Lorem ipsum',
    kits: 'Lorem ipsum dolor sit amet',
    incluye: ['Lorem ipsum dolor', 'Sit amet consectetur', 'Adipiscing elit sed', 'Eiusmod tempor incididunt'],
  },

  /* =====================================================
     CARRERAS 2027
     circuito: 'summer' | 'hybrid' | 'adventure'
     tema: animación de la ficha — 'trail' | 'hybrid' | 'night' | 'mountain' | 'splash' | 'mud'
     hora (opcional): '06:00' — hora de salida; la usa la cuenta regresiva de la propuesta 2
     precios (opcional): { '5K': 25, '10K': 30 }
     info (opcional): { descripcion, lugar, salida, kits, incluye: [...] } — reemplaza el texto de ejemplo
     Rutas de imágenes: desde la raíz del sitio.
     ===================================================== */
  CARRERAS: [
    { id: 'potrerillos-trail', nombre: 'Potrerillos Trail', fecha: '2027-03-07', hora: '', circuito: 'summer', distancias: ['5K', '10K'], precios: {}, tema: 'trail', color: '#8cc63f', poster: 'assets/img/poster-potrerillos-trail.webp', mascota: 'assets/img/mascota-guepardo-sm.webp', info: {} },
    { id: 'hybrid-race', nombre: 'Hybrid Race', fecha: '2027-04-25', hora: '', circuito: 'hybrid', distancias: ['5K'], precios: {}, tema: 'hybrid', color: '#e0365b', poster: 'assets/img/poster-hybrid-race.webp', mascota: '', info: {} },
    { id: 'night-running', nombre: 'Night Running', fecha: '2027-05-22', hora: '', circuito: 'summer', distancias: ['5K'], precios: {}, tema: 'night', color: '#8f2bd6', poster: 'assets/img/poster-night-running.webp', mascota: 'assets/img/mascota-buho-sm.webp', info: {} },
    { id: 'cerro-san-cristobal', nombre: 'Reto Cerro San Cristóbal', fecha: '2027-07-04', hora: '', circuito: 'adventure', distancias: ['5K', '10K'], precios: {}, tema: 'mountain', color: '#22a7dc', poster: 'assets/img/poster-san-cristobal.webp', mascota: 'assets/img/mascota-perezoso-sm.webp', info: {} },
    { id: 'splash-color-run', nombre: 'Splash Color Run', fecha: '2027-09-05', hora: '', circuito: 'adventure', distancias: ['5K'], precios: {}, tema: 'splash', color: '#ff3ea5', poster: 'assets/img/poster-splash.webp', mascota: 'assets/img/mascota-tiburon-sm.webp', info: {} },
    { id: 'carrera-extrema', nombre: 'Carrera Extrema', fecha: '2027-10-17', hora: '', circuito: 'adventure', distancias: ['5K'], precios: {}, tema: 'mud', color: '#e8b500', poster: 'assets/img/poster-carrera-extrema.webp', mascota: 'assets/img/mascota-mono-sm.webp', info: {} },
  ],
};
