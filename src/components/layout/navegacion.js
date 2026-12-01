import { seccionPorTipo } from '../../lib/format.js';

// Secciones principales: las usan la barra inferior (celular) y el menú superior (compu).
// "activa" decide cuándo se marca la pestaña (Info abarca la normativa y los formularios).
export const SECCIONES = [
  { to: '/', label: 'Inicio', icon: 'home', activa: (p) => p === '/' },
  {
    to: '/info',
    label: 'Info',
    icon: 'grid',
    activa: (p) => ['/info', '/leyes', '/formularios'].some((r) => p === r || p.startsWith(`${r}/`)),
  },
  { to: '/mis-datos', label: 'Mis datos', icon: 'user', activa: (p) => p.startsWith('/mis-datos') },
];

// Sección de una norma a partir de su slug ("decreto-acuerdo-83-1" → acuerdo).
const PREFIJOS = [
  ['decreto-acuerdo-', 'acuerdo'],
  ['decreto-', 'decreto'],
  ['resolucion-', 'resolucion'],
  ['ley-', 'ley'],
];

/**
 * Pantallas internas: en el celular muestran "atrás" en la barra superior en lugar del logo.
 * Devuelve { volverA, titulo } o null si es una pantalla principal.
 */
export function pantallaInterna(pathname, search) {
  if (pathname === '/leyes' || pathname === '/formularios') return { volverA: '/info', titulo: 'Info' };

  if (pathname.startsWith('/leyes/')) {
    const slug = decodeURIComponent(pathname.slice('/leyes/'.length));
    const tipo = PREFIJOS.find(([p]) => slug.startsWith(p))?.[1];
    const seccion = seccionPorTipo(tipo);
    return seccion
      ? { volverA: `/leyes?tipo=${seccion.tipo}`, titulo: seccion.titulo }
      : { volverA: '/info', titulo: 'Info' };
  }
  if (pathname.startsWith('/formularios/')) return { volverA: '/formularios', titulo: 'Formularios' };
  return null;
}

