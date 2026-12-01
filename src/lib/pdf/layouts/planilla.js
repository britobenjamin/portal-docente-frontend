// Diseño "planilla": formularios oficiales armados con bloques descritos en el JSON del formulario
// (clave "pdf"). Sirve para formularios con casilleros, renglones punteados y casillas para tildar
// (F-503, F-533, parte de licencias, afiliación ATEP...) sin escribir un diseño nuevo por cada uno.
//
// "pdf": {
//   "orientacion": "portrait" | "landscape",
//   "membrete": "ministerio" | "atep" | null,
//   "membreteLineas": ["..."],            // atep: líneas bajo el nombre (dirección, mail)
//   "subMembrete": "Dirección de Personal", // ministerio: texto bajo el logo
//   "derecha": ["FORMULARIO F-503", "Fecha: {{fecha|corta}}"], // texto arriba a la derecha
//   "bloques": [ ... ]                      // ver BLOQUES más abajo
// }
// En los textos, {{campo}} se reemplaza por el valor del formulario y **texto** va en negrita.
import { rellenar, segmentos } from '../../plantilla.js';
import logoMinisterio from '../assets/logo-ministerio-educacion-tucuman.jpg?inline';
import logoAtep from '../assets/logo-atep.png?inline';

const PUNTOS = '……………………';
const GRIS = '#D0D0D0';
const PUNTEADO = { dash: { length: 1, space: 1.6 } };

export function definicionPlanilla(form, valores) {
  const cfg = form.pdf ?? {};
  const apaisada = cfg.orientacion === 'landscape';
  const anchoUtil = (apaisada ? 842 : 595) - 2 * 40;

  /** Texto con {{campos}} y **negritas** → segmentos de pdfmake. */
  const t = (texto, vacio = PUNTOS) => segmentos(rellenar(String(texto ?? ''), valores, vacio));
  /** Valor de un renglón o casillero: vacío = nada (la línea o el recuadro ya marcan el lugar). */
  const v = (texto) => rellenar(String(texto ?? ''), valores, '').trim();

  // ── Membrete ──────────────────────────────────────────────
  function membrete() {
    const derecha = (cfg.derecha ?? []).map((l, i) => ({
      text: t(l, '____'),
      alignment: 'right',
      bold: i === 0,
      fontSize: i === 0 ? 12 : 9,
      margin: [0, i === 0 ? 0 : 3, 0, 0],
    }));

    if (cfg.membrete === 'atep') {
      return [
        {
          columns: [
            { image: logoAtep, width: 52, margin: [0, 0, 10, 0] },
            {
              width: '*',
              stack: [
                { text: 'AGREMIACIÓN TUCUMANA DE EDUCADORES PROVINCIALES', bold: true, fontSize: 13 },
                ...(cfg.membreteLineas ?? []).map((l) => ({ text: l, fontSize: 9, margin: [0, 1, 0, 0] })),
              ],
            },
            ...(derecha.length ? [{ width: 'auto', stack: derecha }] : []),
          ],
        },
        { canvas: [{ type: 'line', x1: 0, y1: 0, x2: anchoUtil, y2: 0, lineWidth: 1.4 }], margin: [0, 6, 0, 8] },
      ];
    }
    if (cfg.membrete === 'ministerio') {
      return [
        {
          margin: [0, 0, 0, 10],
          columns: [
            {
              width: 175,
              stack: [
                { image: logoMinisterio, width: 165 },
                ...(cfg.subMembrete ? [{ text: cfg.subMembrete, fontSize: 7.5, color: '#2B5B8A', margin: [52, 1, 0, 0] }] : []),
              ],
            },
            { width: '*', stack: derecha, margin: [0, 6, 0, 0] },
          ],
        },
      ];
    }
    return derecha.length ? [{ stack: derecha, margin: [0, 0, 0, 10] }] : [];
  }

  // ── Bloques ───────────────────────────────────────────────
  const casilla = (marcada) => ({
    width: 11,
    table: { widths: [7], heights: [7], body: [[{ text: marcada ? 'X' : '', bold: true, fontSize: 7, alignment: 'center', margin: [0, -1.5, 0, 0] }]] },
    layout: { hLineWidth: () => 0.8, vLineWidth: () => 0.8, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
  });

  /** Renglón "Etiqueta ........valor........" (línea punteada solo debajo del valor). */
  const renglon = (c, b) => ({
    width: c.ancho ?? '*',
    table: {
      widths: ['auto', '*'],
      body: [
        [
          { text: c.label, noWrap: true, bold: b.negrita ?? true, fontSize: b.tam ?? 9.5, border: [false, false, false, false], margin: [0, 0, 3, 0] },
          { text: v(c.valor) || ' ', fontSize: b.tam ?? 9.5, border: [false, false, false, true], margin: [2, 0, 0, 0] },
        ],
      ],
    },
    layout: {
      hLineWidth: () => 0.7,
      vLineWidth: () => 0,
      hLineStyle: () => PUNTEADO,
      paddingLeft: () => 0,
      paddingRight: () => 0,
      paddingTop: () => 0,
      paddingBottom: () => 1,
    },
  });

  /** Casillero con la etiqueta arriba y el valor en un recuadro. */
  const casillero = (c) => ({
    width: c.ancho ?? '*',
    stack: [
      { text: c.label, bold: true, fontSize: 7, margin: [0, 0, 0, 1] },
      {
        table: { widths: ['*'], body: [[{ text: v(c.valor) || ' ', fontSize: 9, margin: [2, 1, 2, 0] }]] },
        layout: { hLineWidth: () => 0.9, vLineWidth: () => 0.9, paddingTop: () => 1, paddingBottom: () => 1 },
      },
    ],
  });

  const BLOQUES = {
    titulo: (b) => ({ text: t(b.texto), bold: true, fontSize: b.tam ?? 13, decoration: 'underline', alignment: 'center', margin: b.margen ?? [0, 4, 0, 12] }),

    texto: (b) => ({
      text: t(b.texto, b.vacio ?? PUNTOS),
      alignment: b.alinear ?? 'justify',
      bold: b.negrita,
      italics: b.cursiva,
      fontSize: b.tam ?? 10,
      lineHeight: b.interlineado ?? 1.3,
      leadingIndent: b.sangria ? 40 : 0,
      margin: b.margen ?? [0, 0, 0, 6],
    }),

    seccion: (b) => ({
      margin: [0, 8, 0, 5],
      table: { widths: ['*'], body: [[{ text: t(b.texto), bold: true, fontSize: 9, fillColor: GRIS, margin: [3, 1, 3, 0] }]] },
      layout: 'noBorders',
    }),

    lineas: (b) => ({
      stack: b.filas.map((fila) => ({ columns: fila.map((c) => renglon(c, b)), columnGap: 14, margin: [0, b.separacion ?? 6, 0, 0] })),
      margin: b.margen ?? [0, 0, 0, 4],
    }),

    // Bloques lado a lado: { "tipo": "columnas", "columnas": [[bloques...], [bloques...]] }
    columnas: (b) => ({
      columns: b.columnas.map((bloques) => ({ width: '*', stack: bloques.flatMap((x) => BLOQUES[x.tipo](x)) })),
      columnGap: 20,
      margin: b.margen ?? [0, 0, 0, 0],
    }),

    // Tabla con los items de un campo "lista" (y renglones vacíos hasta "filas").
    // "porFila": 2 pone dos items por renglón (ej: plazas 1-8 a la izquierda, 9-16 a la derecha).
    tabla_lista: (b) => {
      const items = Array.isArray(valores[b.campo]) ? valores[b.campo] : [];
      const porFila = b.porFila ?? 1;
      const total = Math.max(b.filas ?? items.length, items.length);
      const renglones = Math.ceil(total / porFila);
      const celdas = (it = {}, n) => [
        ...(b.numerar ? [{ text: `${b.numerar} ${n}`, fontSize: 7.5, bold: true }] : []),
        ...b.columnas.map((c) => ({ text: String(it[c.sub] ?? ''), fontSize: 8.5, alignment: c.alinear ?? 'left' })),
      ];
      // Función (y no un array reutilizado): pdfmake modifica los objetos al dibujarlos.
      const cabecera = () => [...(b.numerar ? [{ text: '', fillColor: GRIS }] : []), ...b.columnas.map((c) => ({ text: c.label, bold: true, fontSize: 7.5, alignment: 'center', fillColor: GRIS }))];
      const anchos = [...(b.numerar ? [52] : []), ...b.columnas.map((c) => c.ancho ?? '*')];
      return {
        margin: [0, 2, 0, 6],
        table: {
          widths: Array.from({ length: porFila }, () => anchos).flat(),
          body: [
            Array.from({ length: porFila }, cabecera).flat(),
            ...Array.from({ length: renglones }, (_, r) =>
              Array.from({ length: porFila }, (_, c) => {
                const i = c * renglones + r;
                return celdas(items[i], i + 1);
              }).flat(),
            ),
          ],
        },
        layout: { hLineWidth: () => 0.6, vLineWidth: () => 0.6, paddingTop: () => 2, paddingBottom: () => 1 },
      };
    },

    casillas: (b) => ({
      stack: b.filas.map((fila) => ({ columns: fila.map(casillero), columnGap: 8, margin: [0, 0, 0, 5] })),
    }),

    tildes: (b) => {
      const marcadas = new Set(Array.isArray(valores[b.campo]) ? valores[b.campo] : [valores[b.campo]].filter(Boolean));
      const items = b.opciones.map((o) => ({ columns: [casilla(marcadas.has(o)), { text: o, fontSize: b.tam ?? 9.5, margin: [4, 0, 0, 0] }], margin: [0, 0, 0, 4] }));
      const cols = b.columnas ?? 1;
      if (cols === 1) return { stack: items, margin: b.margen ?? [0, 2, 0, 6] };
      const porCol = Math.ceil(items.length / cols);
      return {
        columns: Array.from({ length: cols }, (_, i) => ({ width: '*', stack: items.slice(i * porCol, (i + 1) * porCol) })),
        margin: b.margen ?? [0, 2, 0, 6],
      };
    },

    tabla_tildes: (b) => {
      const marcadas = new Set(Array.isArray(valores[b.campo]) ? valores[b.campo] : []);
      return {
        margin: [0, 2, 0, 6],
        table: {
          widths: ['*', 50],
          body: [
            [
              { text: b.encabezado ?? 'Detalle', bold: true, fontSize: 8.5, fillColor: GRIS },
              { text: b.encabezadoMarca ?? 'Presenta', bold: true, fontSize: 8.5, alignment: 'center', fillColor: GRIS },
            ],
            ...b.opciones.map((o) => [
              { text: o, fontSize: 8.5 },
              { text: marcadas.has(o) ? 'X' : '', bold: true, fontSize: 9, alignment: 'center' },
            ]),
          ],
        },
        layout: { hLineWidth: () => 0.6, vLineWidth: () => 0.6, paddingTop: () => 2, paddingBottom: () => 1 },
      };
    },

    lista: (b) => ({
      stack: b.items.map((it) => ({ text: t(it), fontSize: b.tam ?? 9.5, alignment: 'justify', lineHeight: 1.2, margin: [b.sangria ?? 10, 0, 0, 4] })),
      margin: [0, 0, 0, 6],
    }),

    firmas: (b) => ({
      margin: [0, b.alto ?? 40, 0, 8],
      unbreakable: true,
      columns: [...(b.alinear === 'right' ? [{ width: '*', text: '' }] : []), ...b.firmas.map((f) => ({
        width: '*',
        stack: [
          {
            margin: [14, 0, 14, 0],
            table: { widths: ['*'], body: [[{ text: '', border: [false, false, false, true] }]] },
            layout: { hLineWidth: () => 0.7, vLineWidth: () => 0, hLineStyle: () => PUNTEADO, paddingTop: () => 0, paddingBottom: () => 0 },
          },
          { text: t(f), fontSize: 8.5, alignment: 'center', margin: [0, 2, 0, 0] },
        ],
      }))],
    }),

    corte: () => ({
      margin: [0, 10, 0, 10],
      canvas: [{ type: 'line', x1: 0, y1: 0, x2: anchoUtil, y2: 0, lineWidth: 1, dash: { length: 4, space: 3 } }],
    }),

    espacio: (b) => ({ text: '', margin: [0, b.alto ?? 10, 0, 0] }),

    membrete: () => membrete(),
  };

  const content = [
    ...membrete(),
    ...(cfg.bloques ?? []).flatMap((b) => {
      const fn = BLOQUES[b.tipo];
      if (!fn) throw new Error(`Bloque de planilla desconocido: ${b.tipo}`);
      return fn(b);
    }),
  ];

  return {
    pageSize: 'A4',
    pageOrientation: apaisada ? 'landscape' : 'portrait',
    pageMargins: cfg.margenes ?? [40, 30, 40, 30],
    info: { title: form.titulo },
    defaultStyle: { font: 'Roboto', fontSize: 10, color: '#000000' },
    content,
  };
}
