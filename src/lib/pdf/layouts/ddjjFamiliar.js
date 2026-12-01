// Diseño "ddjj-familiar": Declaración Jurada para Licencia por Familiar Enfermo
// (Ministerio de Educación de Tucumán — Dirección de Personal). Hoja A4 apaisada.
// Reproduce los bloques del formulario oficial: datos del agente, domicilio, tabla de familiares
// (12 renglones) y los espacios de firma. El recuadro "Recepción" queda en blanco para Personal.
import { fechaCorta } from '../../plantilla.js';
import logoMinisterio from '../assets/logo-ministerio-educacion-tucuman.jpg?inline';
import { formatearCuil } from '../../validators.js';

const s = (v) => (v === undefined || v === null ? '' : String(v).trim());
const GRIS = '#BFBFBF';
const RENGLONES_FAMILIARES = 12;

const SIN_BORDE = [false, false, false, false];
const CON_BORDE = [true, true, true, true];

/** Bloque de campos: fila de etiquetas (sin borde) y fila de valores en recuadros. */
function campos(columnas) {
  return {
    margin: [0, 0, 0, 3],
    table: {
      widths: columnas.map((c) => c.ancho),
      body: [
        columnas.map((c) => ({ text: c.label, bold: true, fontSize: 7.5, alignment: 'center', border: SIN_BORDE, margin: [0, 0, 0, -1] })),
        columnas.map((c) => ({
          text: s(c.valor) || ' ',
          fontSize: 9,
          border: c.separador ? SIN_BORDE : CON_BORDE,
          alignment: c.separador ? 'center' : 'left',
          margin: [2, 1, 2, 1],
        })),
      ],
    },
    layout: { hLineWidth: () => 1, vLineWidth: () => 1, paddingTop: () => 1, paddingBottom: () => 1 },
  };
}

const sep = (ancho = 6) => ({ ancho, label: '', valor: '', separador: true });

const banda = (titulo, detalle) => ({
  margin: [0, 4, 0, 2],
  table: {
    widths: ['*'],
    body: [
      [
        {
          text: [{ text: titulo, bold: true, fontSize: 9 }, detalle ? { text: ` ${detalle}`, fontSize: 7.5 } : ''],
          fillColor: GRIS,
          margin: [3, 1, 3, 0],
        },
      ],
    ],
  },
  layout: 'noBorders',
});

export function definicionDdjjFamiliar(v, { titulo: tituloDoc = 'Declaración jurada para licencia por familiar enfermo' } = {}) {
  const familiares = Array.isArray(v.familiares) ? v.familiares.filter((f) => s(f.apellido_nombre)) : [];
  const cuil = formatearCuil(s(v.cuil)).split('-');
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(s(v.fecha)) ? fechaCorta(v.fecha) : '__ / __ / ____';

  const encabezado = {
    margin: [0, 0, 0, 4],
    columns: [
      {
        width: '*',
        text: 'DECLARACIÓN JURADA PARA LICENCIA POR FAMILIAR ENFERMO',
        bold: true,
        fontSize: 13,
        decoration: 'underline',
        margin: [0, 34, 0, 0],
      },
      {
        width: 210,
        stack: [
          { image: logoMinisterio, width: 165, alignment: 'right' },
          { text: 'Dirección de Personal', fontSize: 7.5, color: '#2B5B8A', margin: [0, 0, 96, 3], alignment: 'right' },
          {
            alignment: 'right',
            columns: [
              { width: '*', text: '' },
              {
                width: 110,
                table: {
                  widths: ['*'],
                  body: [
                    [{ text: 'Fecha', bold: true, fontSize: 8.5, alignment: 'center' }],
                    [{ text: fecha, fontSize: 9.5, alignment: 'center', bold: true }],
                  ],
                },
                layout: { hLineWidth: () => 1, vLineWidth: () => 1 },
              },
            ],
          },
        ],
      },
    ],
  };

  const agente = [
    banda('DATOS DEL AGENTE'),
    campos([
      { label: 'Apellido', valor: v.apellido, ancho: 130 },
      sep(),
      { label: 'Nombres', valor: v.nombre, ancho: 120 },
      sep(),
      { label: '', valor: cuil[0], ancho: 18 },
      { label: 'CUIL', valor: cuil[1], ancho: 72 },
      { label: '', valor: cuil[2], ancho: 12 },
      sep(),
      { label: 'E-mail', valor: v.email, ancho: '*' },
      sep(10),
      { label: 'Teléfono', valor: v.telefono, ancho: 120 },
    ]),
    campos([
      { label: 'Cargo que desempeña', valor: v.cargo, ancho: 280 },
      sep(10),
      { label: 'Establecimiento / Organismo', valor: v.establecimiento, ancho: '*' },
      sep(140),
    ]),
  ];

  const domicilio = [
    banda('DATOS DE DOMICILIO'),
    campos([
      { label: 'Calle', valor: v.calle, ancho: '*' },
      sep(),
      { label: 'Número', valor: v.numero, ancho: 58 },
      sep(),
      { label: 'Piso', valor: v.piso, ancho: 28 },
      sep(),
      { label: 'Depto.', valor: v.depto, ancho: 28 },
      sep(),
      { label: 'Manzana', valor: v.manzana, ancho: 48 },
      sep(),
      { label: 'Casa', valor: v.casa, ancho: 28 },
      sep(10),
      { label: 'Localidad', valor: v.localidad, ancho: 140 },
      sep(10),
      { label: 'Departamento', valor: v.departamento, ancho: 95 },
      sep(10),
      { label: 'Cód. Postal', valor: v.codigo_postal, ancho: 50 },
    ]),
  ];

  const fila = (f = {}) => [
    { text: s(f.apellido_nombre), fontSize: 8.5 },
    { text: s(f.dni), fontSize: 8.5, alignment: 'center' },
    { text: s(f.edad), fontSize: 8.5, alignment: 'center' },
    { text: s(f.parentesco), fontSize: 8.5, alignment: 'center' },
    { text: s(f.domicilio), fontSize: 8.5 },
  ];
  const renglones = Array.from({ length: Math.max(RENGLONES_FAMILIARES, familiares.length) }, (_, i) => fila(familiares[i]));

  const tablaFamiliares = {
    margin: [0, 4, 0, 4],
    table: {
      headerRows: 1,
      widths: [190, 75, 25, 60, '*'],
      heights: 12,
      body: [
        ['Apellido y Nombre', 'DNI', 'Edad', 'Parentesco', 'Domicilio'].map((t) => ({ text: t, bold: true, fontSize: 9, alignment: 'center' })),
        ...renglones,
      ],
    },
    layout: {
      hLineWidth: (i, node) => (i === 0 || i === 1 || i === node.table.body.length ? 1.2 : 0.6),
      vLineWidth: (i, node) => (i === 0 || i === node.table.widths.length ? 1.2 : 0.8),
      paddingTop: () => 1,
      paddingBottom: () => 1,
    },
  };

  const firmas = {
    margin: [0, 6, 0, 0],
    columns: [
      {
        width: 200,
        margin: [20, 58, 0, 0],
        stack: [
          { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 170, y2: 0, lineWidth: 1 }] },
          { text: 'Firma y aclaración del agente', bold: true, fontSize: 8, margin: [6, 3, 0, 0] },
        ],
      },
      { width: '*', text: '' },
      {
        width: 200,
        table: {
          widths: ['*'],
          heights: (r) => (r === 1 ? 46 : 12),
          body: [
            [{ text: 'Recepción', bold: true, fontSize: 9, alignment: 'center' }],
            [{ text: ' ' }],
            [{ text: 'Firma y sello - Dirección de Personal', bold: true, fontSize: 8, alignment: 'center' }],
          ],
        },
        layout: {
          hLineWidth: (i, node) => (i === 0 || i === 1 || i === node.table.body.length ? 1 : 0),
          vLineWidth: () => 1,
        },
      },
    ],
  };

  return {
    pageSize: 'A4',
    pageOrientation: 'landscape',
    pageMargins: [36, 20, 36, 18],
    info: { title: tituloDoc },
    defaultStyle: { font: 'Roboto', fontSize: 9, color: '#000000' },
    content: [
      encabezado,
      ...agente,
      ...domicilio,
      banda('DATOS DE FAMILIARES', '(Núcleo familiar, Padres, Madres, Cónyuge, Hijos/as y Hermanos/as)'),
      tablaFamiliares,
      {
        text: 'Declaro bajo juramento, a los efectos de las licencias en caso de Familiar Enfermo, que los datos consignados son correctos al momento de la declaración.',
        fontSize: 7.5,
      },
      firmas,
    ],
  };
}
