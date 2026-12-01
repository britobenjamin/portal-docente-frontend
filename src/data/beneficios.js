// Beneficios para afiliados: hoteles, salones de fiesta y complejo deportivo.
// Hoteles: datos tomados del sitio de Hosterías ATEP (proyecto Hosteria-atep-frontend), solo lo confirmado.
// Complejo ATEP (calle Adolfo de la Vega, San Miguel de Tucumán): ubicación de Google Maps que pasó el usuario.
// El salón de fiestas está dentro del complejo. Falta: qué instalaciones tiene, capacidad, horarios, cómo reservar, fotos.

export const SECCIONES_BENEFICIOS = [
  {
    slug: 'hoteles',
    titulo: 'Hoteles',
    icon: 'bed',
    descripcion: 'Hosterías de turismo social en Tafí del Valle, San Pedro de Colalao y Amaicha del Valle',
  },
  {
    slug: 'salones',
    titulo: 'Salones de fiesta',
    icon: 'party',
    descripcion: 'Salón para tus celebraciones, dentro del Complejo ATEP',
  },
  {
    slug: 'complejo-deportivo',
    titulo: 'Complejo deportivo',
    icon: 'trophy',
    descripcion: 'Deporte y recreación en San Miguel de Tucumán',
  },
];

export const seccionBeneficio = (slug) => SECCIONES_BENEFICIOS.find((s) => s.slug === slug);

// Sitio de reservas de Hosterías ATEP (Netlify). Cada hostería abre directo en su formulario (#reserva).
export const SITIO_HOSTERIAS = 'https://jovial-croissant-f40f97.netlify.app/';
const reserva = (pagina) => `${SITIO_HOSTERIAS}${pagina}.html#reserva`;

const mapa = (lat, lng) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const HOTELES_INTRO =
  'Un lugar de descanso para afiliados y sus familias, rodeado de montaña y naturaleza tucumana, con tarifas accesibles y habitaciones climatizadas con baño privado, TV y WiFi.';

export const HOTELES = [
  {
    nombre: 'Hostería Tafí del Valle',
    lugar: 'Tafí del Valle',
    foto: '/atep/hotel-tafi.jpg',
    caracteristicas: [
      'Desayuno incluido',
      'Habitaciones con baño privado, TV y WiFi',
      'Departamento equipado para hasta 6 personas, ideal para familias',
    ],
    checkin: '12:00',
    checkout: '11:00',
    mapa: mapa(-26.8517358, -65.7086879),
    reserva: reserva('tafi-del-valle'),
  },
  {
    nombre: 'Hostería San Pedro de Colalao',
    lugar: 'San Pedro de Colalao, Trancas',
    foto: '/atep/hotel-san-pedro.jpg',
    caracteristicas: ['Opción de media pensión', 'Habitaciones con baño privado, TV y WiFi'],
    checkin: '12:00',
    checkout: '11:00',
    mapa: mapa(-26.2353046, -65.494502),
    reserva: reserva('san-pedro-de-colalao'),
  },
  {
    nombre: 'Hostería Amaicha del Valle',
    lugar: 'Amaicha del Valle',
    foto: '/atep/hotel-amaicha.jpg',
    proximamente: true,
    caracteristicas: ['Estamos terminando los últimos detalles para su inauguración.'],
  },
];

export const RESERVAS =
  'Reservá online con el botón de cada hostería: la consulta llega directo al gremio, que te confirma disponibilidad y tarifa por mail o WhatsApp. También podés consultar en la Sede Central.';

// Complejo ATEP: lo comparten "Complejo deportivo" y "Salones de fiesta".
const COMPLEJO_LAT = -26.8247741;
const COMPLEJO_LNG = -65.2523553;
export const COMPLEJO = {
  nombre: 'Complejo ATEP',
  direccion: 'Adolfo de la Vega, San Miguel de Tucumán',
  // cid = id del lugar "Complejo De ATEP" en Google Maps (0x672e98b9d06797fb del link original)
  mapa: 'https://www.google.com/maps?cid=7435047958668089339',
  mapaEmbed: `https://www.google.com/maps?q=${COMPLEJO_LAT},${COMPLEJO_LNG}&z=16&output=embed`,
};

/** Contenido de las secciones que están en el Complejo ATEP. */
export const LUGARES = {
  'complejo-deportivo': {
    intro:
      'El Complejo ATEP es el espacio deportivo y recreativo del gremio en San Miguel de Tucumán, para que afiliadas, afiliados y sus familias disfruten del deporte y el encuentro.',
    puntos: ['Espacios para el deporte y la recreación', 'Salón de fiestas dentro del complejo'],
    relacionado: { slug: 'salones', texto: 'Ver el salón de fiestas' },
  },
  salones: {
    intro:
      'El salón de fiestas de ATEP está dentro del Complejo ATEP: un espacio para cumpleaños, aniversarios y todas tus celebraciones.',
    puntos: ['Ubicado dentro del Complejo ATEP', 'Para celebraciones de afiliados y sus familias'],
    relacionado: { slug: 'complejo-deportivo', texto: 'Ver el complejo deportivo' },
  },
};
