export const JURISDICCIONES = [
  { value: 'provincial', label: 'Tucumán' },
  { value: 'nacional', label: 'Nacional' },
];

export const TIPOS = [
  { value: 'ley', label: 'Ley' },
  { value: 'decreto', label: 'Decreto' },
  { value: 'resolucion', label: 'Resolución' },
  { value: 'estatuto', label: 'Estatuto' },
];

/**
 * Las 4 secciones de normativa del digesto (pantalla Trámites y filtro "Tipo").
 * El Estatuto del Docente va dentro de Leyes y los decretos acuerdo tienen sección propia.
 */
export const SECCIONES_NORMAS = [
  { tipo: 'ley', titulo: 'Leyes', descripcion: 'Estatuto del Docente y leyes provinciales y nacionales', icon: 'book' },
  { tipo: 'decreto', titulo: 'Decretos', descripcion: 'Reglamentaciones del Poder Ejecutivo', icon: 'scroll' },
  { tipo: 'acuerdo', titulo: 'Decretos Acuerdo', descripcion: 'Decretos firmados en acuerdo de ministros', icon: 'stamp' },
  { tipo: 'resolucion', titulo: 'Resoluciones', descripcion: 'Resoluciones ministeriales y del Consejo de Educación', icon: 'file' },
];

/** Sección a la que pertenece una norma: 'ley' | 'decreto' | 'acuerdo' | 'resolucion' */
export const seccionDeNorma = (ley) => (ley.acuerdo ? 'acuerdo' : ley.tipo === 'estatuto' ? 'ley' : ley.tipo);
export const seccionPorTipo = (tipo) => SECCIONES_NORMAS.find((s) => s.tipo === tipo);

export const ORDENES = [
  { value: 'recientes', label: 'Más recientes' },
  { value: 'numero', label: 'Número' },
  { value: 'alfabetico', label: 'Alfabético (A-Z)' },
];

export const jurisdiccionLabel = (v) => JURISDICCIONES.find((j) => j.value === v)?.label ?? v;
export const tipoLabel = (v) => TIPOS.find((t) => t.value === v)?.label ?? v;

/** "2009-09-18" → "18/09/2009" (sin pasar por Date, para no correr el día por la zona horaria) */
export const fechaLarga = (iso) => iso.split('-').reverse().join('/');

/** "Ley N° 1002", "Decreto N° 2001/3", "Decreto Acuerdo N° 83/1" */
export const nombreNorma = (ley) => `${ley.acuerdo ? 'Decreto Acuerdo' : tipoLabel(ley.tipo)} N° ${ley.numero}`;
