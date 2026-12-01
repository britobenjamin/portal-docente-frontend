import { seccionPorTipo } from '../../lib/format.js';

// Secciones principales: las usan la barra inferior (celular) y el menú superior (compu).
// "activa" decide cuándo se marca la pestaña (Trámites abarca la normativa y los formularios).
export const SECCIONES = [
  { to: '/', label: 'Inicio', icon: 'home', activa: (p) => p === '/' },
  {
    to: '/tramites',
    label: 'Trámites',
    icon: 'grid',
    activa: (p) => ['/tramites', '/leyes', '/formularios'].some((r) => p === r || p.startsWith(`${r}/`)),
  },
  { to: '/beneficios', label: 'Beneficios', icon: 'gift', activa: (p) => p.startsWith('/beneficios') },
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
  if (pathname === '/leyes' || pathname === '/formularios') return { volverA: '/tramites', titulo: 'Trámites' };

  if (pathname.startsWith('/leyes/')) {
    const slug = decodeURIComponent(pathname.slice('/leyes/'.length));
    const tipo = PREFIJOS.find(([p]) => slug.startsWith(p))?.[1];
    const seccion = seccionPorTipo(tipo);
    return seccion
      ? { volverA: `/leyes?tipo=${seccion.tipo}`, titulo: seccion.titulo }
      : { volverA: '/tramites', titulo: 'Trámites' };
  }
  if (pathname.startsWith('/beneficios/')) return { volverA: '/beneficios', titulo: 'Beneficios' };
  if (pathname.startsWith('/formularios/')) return { volverA: '/formularios', titulo: 'Formularios' };
  return null;
}

