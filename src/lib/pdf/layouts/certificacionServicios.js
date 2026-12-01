// Diseño "certificacion-servicios": Certificación de Prestación de Servicios
// (Ministerio de Educación de Tucumán). Planilla anual de concepto y asistencia.
// El docente completa sus datos, los de la escuela y la información del interesado; las secciones
// "Apreciación del calificador", "Asistencia" y "Notificación" quedan con las líneas en blanco
// para que las completen y firmen el calificador y su superior.
import { fechaCorta } from '../../plantilla.js';
import logoMinisterio from '../assets/logo-ministerio-educacion-tucuman.jpg?inline';
import { formatearCuil } from '../../validators.js';

const s = (v) => (v === undefined || v === null ? '' : String(v).trim());
const fecha = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(s(v)) ? fechaCorta(v) : s(v));
const VERDE = '#1E7B34';

const NADA = [false, false, false, false];
const ABAJO = [false, false, false, true];

/** "Etiqueta ......valor......" en una línea: la línea punteada va solo debajo del valor. */
function linea(label, valor, { tam = 9.5, negrita = false, color = VERDE, margen = 5 } = {}) {
  return {
    margin: [0, margen, 0, 0],
    table: {
      widths: ['auto', '*'],
      body: [
        [
          { text: label, fontSize: tam, bold: negrita, color, border: NADA, margin: [0, 0, 3, 0] },
          { text: s(valor) || ' ', fontSize: tam, bold: true, border: ABAJO, margin: [2, 0, 0, 0] },
        ],
      ],
    },
    layout: {
      hLineWidth: () => 0.7,
      vLineWidth: () => 0,
      hLineStyle: () => ({ dash: { length: 1, space: 1.6 } }),
      paddingLeft: () => 0,
      paddingRight: () => 0,
      paddingTop: () => 0,
      paddingBottom: () => 1,
    },
  };
}

/** Dos campos en la misma fila. */
const par = (izq, der, anchoDer = 210) => ({ columns: [{ width: '*', stack: [izq] }, { width: 16, text: '' }, { width: anchoDer, stack: [der] }] });

/** Línea punteada vacía (para que escriba a mano el calificador). */
const enBlanco = (margen = 10) => ({
  margin: [0, margen, 0, 0],
  canvas: [{ type: 'line', x1: 0, y1: 0, x2: 230, y2: 0, lineWidth: 0.7, dash: { length: 1, space: 1.6 } }],
});
const enBlancoAncho = (margen = 12) => ({
  margin: [0, margen, 0, 0],
  canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.7, dash: { length: 1, space: 1.6 } }],
});

const seccion = (t, extra = {}) => ({ text: t, bold: true, fontSize: 12, color: VERDE, margin: [0, 14, 0, 2], ...extra });

export function definicionCertificacionServicios(v, { titulo: tituloDoc = 'Certificación de prestación de servicios' } = {}) {
  const apellidoNombre = [s(v.apellido), s(v.nombre)].filter(Boolean).join(', ');

  const encabezado = {
    columns: [
      {
        width: 200,
        stack: [
          { image: logoMinisterio, width: 170, margin: [0, 6, 0, 4] },
          { text: 'MINISTERIO DE EDUCACION\nPROVINCIA DE TUCUMAN', fontSize: 7.5, color: VERDE, margin: [34, 0, 0, 0] },
        ],
      },
      { width: '*', text: '' },
      {
        width: 200,
        stack: [
          linea('AÑO', v.anio, { margen: 0 }),
          linea('Legajo', v.legajo),
          linea('DNI', v.dni),
          linea('CUIL', formatearCuil(s(v.cuil))),
          linea('N° de Boleta', v.boleta),
        ],
      },
    ],
  };

  const titulo = {
    text: 'CERTIFICACION DE PRESTACION DE SERVICIOS',
    bold: true,
    fontSize: 15,
    color: VERDE,
    decoration: 'underline',
    margin: [0, 10, 0, 8],
  };

  const escuela = [
    par(linea('ESCUELA:', v.escuela), linea('CUE:', v.cue), 150),
    par(linea('Domicilio:', v.domicilio_escuela), linea('Localidad:', v.localidad_escuela)),
    par(linea('Categoría', v.categoria), linea('Modalidad', v.modalidad)),
    par(linea('Zona de Supervisión', v.zona_supervision), linea('Zona de Ubicación', v.zona_ubicacion)),
  ];

  const interesado = [
    seccion('INFORMACIÓN DEL INTERESADO', { decoration: 'underline' }),
    linea('Apellido y Nombre:', apellidoNombre, { tam: 11, negrita: true, margen: 6 }),
    par(linea('Cargo que desempeña:', v.cargo, { negrita: true }), linea('Carácter', v.caracter)),
    par(linea('Fecha de Toma de Posesión:', fecha(v.fecha_toma_posesion), { negrita: true }), linea('Fecha de Cese', fecha(v.fecha_cese))),
    linea('Servicios anteriores reconocidos', v.servicios_anteriores, { negrita: true }),
    linea('Otros cargos', v.otros_cargos, { negrita: true }),
  ];

  const sub = (t) => ({ text: t, bold: true, fontSize: 8.5, color: VERDE, margin: [0, 10, 0, 0] });
  const asistencia = (t) => linea(t, '', { tam: 8.5, negrita: true, margen: 8 });

  const calificador = [
    seccion('APRECIACIÓN DEL CALIFICADOR'),
    {
      columns: [
        {
          width: '*',
          stack: [
            { text: 'Aptitudes Docentes', bold: true, fontSize: 10, color: VERDE, margin: [40, 6, 0, 0] },
            sub('Condiciones profesionales y personales'),
            enBlanco(),
            sub('Organización de la labor en el grado'),
            enBlanco(),
            sub('Desempeño en la comunidad escolar'),
            enBlanco(),
          ],
        },
        { width: 20, text: '' },
        {
          width: 230,
          stack: [
            { text: 'Asistencia', bold: true, fontSize: 10, color: VERDE, margin: [0, 6, 0, 2] },
            asistencia('a) Total de días que debió concurrir'),
            asistencia('b) Total de inasistencias'),
            asistencia('c) Total de asistencias'),
            asistencia('d) Total de días de Licencias'),
            asistencia('e) Porcentaje de asistencia'),
          ],
        },
      ],
    },
    linea('Apreciación Sintética', '', { negrita: true, tam: 9, margen: 14 }),
    enBlancoAncho(14),
    linea('Lugar y Fecha:', '', { tam: 9, margen: 12 }),
  ];

  const notificacion = [
    {
      margin: [0, 22, 0, 0],
      columns: [
        { width: '*', text: 'NOTIFICACIÓN', fontSize: 11, color: VERDE, characterSpacing: 1, margin: [0, 6, 0, 0] },
        {
          width: 220,
          stack: [
            { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 220, y2: 0, lineWidth: 0.7, dash: { length: 1, space: 1.6 } }] },
            { text: 'Firma del Calificador', fontSize: 8, color: VERDE, alignment: 'center', margin: [0, 2, 0, 0] },
          ],
        },
      ],
    },
    linea('Fecha de Notificación', '', { tam: 10, margen: 14 }),
    linea('Firma del Notificado', '', { tam: 10, margen: 10 }),
    linea('Firma del Superior Jerárquico del Calificador', '', { tam: 10, margen: 10 }),
    { text: 'Fecha: ...... / ........... / ...........', fontSize: 10, color: VERDE, characterSpacing: 1, margin: [0, 16, 0, 0] },
    linea('Observaciones:', '', { tam: 10, margen: 14 }),
    enBlancoAncho(14),
    enBlancoAncho(14),
  ];

  return {
    pageSize: 'A4',
    pageMargins: [40, 30, 40, 30],
    info: { title: tituloDoc },
    defaultStyle: { font: 'Roboto', fontSize: 9.5, color: '#000000' },
    content: [encabezado, titulo, ...escuela, ...interesado, ...calificador, ...notificacion],
  };
}
