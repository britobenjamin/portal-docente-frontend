// Diseño "nota": nota oficial con lugar/fecha, destinatario, título opcional, párrafos y firma. Sin logo.
const CM = 28.35; // puntos por centímetro

/** Párrafo según su estilo (ver armarNota en plantilla.js). k = interlineado (1.5 normal, menor en notas compactas). */
function parrafo({ segs, estilo }, k = 1.5) {
  switch (estilo) {
    case 'titulo':
      return { text: segs, bold: true, margin: [0, 8, 0, 6] };
    case 'cita':
      return { text: segs, italics: true, fontSize: k < 1.5 ? 10 : 11, alignment: 'justify', lineHeight: k - 0.2, margin: [1.2 * CM, 0, 0.6 * CM, 8] };
    case 'item':
      return { text: segs, alignment: 'justify', lineHeight: k - 0.15, margin: [0.6 * CM, 0, 0, 4] };
    case 'plano':
      return { text: segs, alignment: 'justify', lineHeight: k, margin: [0, 0, 0, 8] };
    default:
      return { text: segs, alignment: 'justify', leadingIndent: 2.5 * CM, lineHeight: k, margin: [0, 0, 0, 8] };
  }
}

/** nota = resultado de armarNota(): { lugarFecha, titulo, destinatario[], parrafos[], firma[], posFirma[] } */
// compacta: para notas largas (fundamentaciones de varias páginas): letra 11 y menos interlineado.
export function definicionNota(nota, { titulo = 'Nota', compacta = false } = {}) {
  const content = [];
  const k = compacta ? 1.25 : 1.5;
  const esp = compacta ? 0.55 : 1; // escala de los espacios grandes

  if (nota.lugarFecha) {
    content.push({ text: nota.lugarFecha, alignment: 'right', margin: [0, 0, 0, 2.2 * CM * esp] });
  }

  if (nota.destinatario.length) {
    content.push({
      stack: nota.destinatario.map((linea) => ({ text: linea, margin: [0, 0, 0, 6] })),
      margin: [0, 0, 0, 1.6 * CM * esp],
    });
  }

  if (nota.titulo) {
    content.push({ text: nota.titulo, bold: true, decoration: 'underline', alignment: 'center', margin: [0, 0, 0, 0.8 * CM * esp] });
  }

  nota.parrafos.forEach((p) => content.push(parrafo(p, k)));

  if (nota.firma.length) {
    content.push({
      margin: [0, 3 * CM * esp, 0, 0],
      unbreakable: true,
      columns: [
        { width: '*', text: '' },
        {
          width: 220,
          stack: [
            { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 220, y2: 0, lineWidth: 0.7 }], margin: [0, 0, 0, 6] },
            ...nota.firma.map((l) => ({ text: l, alignment: 'center', fontSize: 11 })),
          ],
        },
      ],
    });
  }

  if (nota.posFirma?.length) {
    content.push({ text: '', margin: [0, 0.8 * CM, 0, 0] });
    nota.posFirma.forEach((p) => content.push(parrafo(p, k)));
  }

  return {
    pageSize: 'A4',
    pageMargins: compacta ? [2.5 * CM, 2 * CM, 2 * CM, 2 * CM] : [3 * CM, 2.5 * CM, 2.5 * CM, 2.5 * CM],
    info: { title: titulo },
    defaultStyle: { font: 'Roboto', fontSize: compacta ? 11 : 12, color: '#000000' },
    content,
  };
}
