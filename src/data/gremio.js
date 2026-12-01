// Información institucional de ATEP Tucumán que se muestra en el Inicio.
// Fuente: https://campus.atep.ar/ (inicio, "Nosotros", "Campus" y "Contacto"), consultado el 2026-12-01.
// Los textos están redactados a partir del sitio; si algo cambia (autoridades, teléfonos), se edita acá.

export const PRESENTACION = {
  titulo: 'El sindicato de los docentes tucumanos',
  parrafos: [
    'ATEP es el sindicato docente más representativo de Tucumán: reúne a maestras, maestros y profesores de todos los niveles y modalidades del sistema educativo.',
    'Trabajamos por mejores salarios y condiciones de trabajo, por la dignidad del rol docente y por una formación permanente de calidad para quienes enseñan.',
  ],
};

export const AUTORIDADES = [
  { nombre: 'Hugo Brito', cargo: 'Secretario General', foto: '/atep/hugo-brito.png' },
  { nombre: 'Nora Yenad', cargo: 'Secretaria Adjunta', foto: '/atep/nora-yenad.png' },
  { nombre: 'Leonardo Sánchez', cargo: 'Secretario Gremial', foto: '/atep/leonardo-sanchez.png' },
  { nombre: 'Fernando Olivera', cargo: 'Secretario de Cultura', foto: '/atep/fernando-olivera.png' },
];

export const BENEFICIOS = [
  {
    icon: 'graduation',
    titulo: 'Cursos y capacitaciones',
    texto: 'Oferta amplia de cursos híbridos (presenciales y virtuales) en el Campus de ATEP, aprobados por el Ministerio de Educación.',
  },
  {
    icon: 'bed',
    titulo: 'Hoteles para tus vacaciones',
    texto: 'Hosterías de ATEP en Tafí del Valle y en San Pedro de Colalao.',
  },
  {
    icon: 'trophy',
    titulo: 'Complejo deportivo y recreativo',
    texto: 'Un espacio para el deporte y el encuentro en San Miguel de Tucumán.',
  },
  {
    icon: 'users',
    titulo: 'Más fuerza para todos',
    texto: 'Tu afiliación sostiene la lucha por mejores salarios y condiciones de trabajo.',
  },
];

export const AFILIACION = {
  requisitos: [
    'Ser docente de nivel inicial, primario, secundario o superior, de cualquier modalidad, en la Provincia de Tucumán.',
    'Copia del DNI.',
    'Recibo de sueldo.',
  ],
  email: 'afiliaciones@atep.ar',
  telefono: '(0381) 421-3090',
};

export const CONTACTO = {
  direccion: 'San Lorenzo 434, San Miguel de Tucumán',
  mapa: 'https://www.google.com/maps/search/?api=1&query=San+Lorenzo+434+San+Miguel+de+Tucum%C3%A1n',
  telefonos: ['(0381) 421-3090', '(0381) 422-7126', '(0381) 430-1003'],
  facebook: 'https://www.facebook.com/profile.php?id=100088243245687',
};

/** "(0381) 421-3090" → "tel:+543814213090" */
export const telHref = (t) => `tel:+54${t.replace(/\D/g, '').replace(/^0/, '')}`;

/** Mail de afiliación con la plantilla que usa ATEP, completada con "Mis datos" si los hay. */
export function mailAfiliacion(datos = {}) {
  const nombre = [datos.nombre, datos.apellido].filter(Boolean).join(' ');
  const cuerpo = [
    'Hola, quiero afiliarme a ATEP.',
    '',
    `Nombre y apellido: ${nombre}`,
    `DNI: ${datos.dni ?? ''}`,
    `Teléfono: ${datos.telefono ?? ''}`,
    `Departamento / localidad: ${datos.localidad ?? ''}`,
    `Escuela: ${datos.escuela ?? ''}`,
    '',
    'Adjunto copia del DNI y recibo de sueldo.',
  ].join('\n');
  const q = new URLSearchParams({ subject: 'Quiero afiliarme a ATEP', body: cuerpo });
  return `mailto:${AFILIACION.email}?${q.toString().replace(/\+/g, '%20')}`;
}
