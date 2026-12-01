import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Fuse from 'fuse.js';
import { useApi } from './useApi.js';
import { seccionDeNorma } from '../lib/format.js';

export const FILTROS = ['jurisdiccion', 'tipo', 'categoria', 'nivel', 'anio'];
export const POR_PAGINA = 10;

const quitarPuntos = (s) => String(s).replace(/[.\s]/g, '');

/**
 * Carga todas las leyes vigentes una vez y busca/filtra/ordena en el navegador.
 * El estado de los filtros vive en la URL (?q=&jurisdiccion=...) para poder compartir el link.
 */
export function useLeyes() {
  const { data, error, loading, despertando, reintentar } = useApi('/leyes');
  const [params, setParams] = useSearchParams();

  const q = params.get('q') ?? '';
  const orden = params.get('orden') ?? 'recientes';
  const filtros = Object.fromEntries(FILTROS.map((k) => [k, params.get(k) ?? '']));

  const leyes = useMemo(
    () =>
      (data?.leyes ?? []).map((l) => ({
        ...l,
        _numeroPlano: quitarPuntos(l.numero),
        _categorias: l.categorias.map((c) => c.nombre).join(' '),
      })),
    [data],
  );

  const fuse = useMemo(
    () =>
      new Fuse(leyes, {
        keys: [
          { name: 'numero', weight: 3 },
          { name: '_numeroPlano', weight: 3 },
          { name: 'titulo', weight: 3 },
          { name: 'palabras_clave', weight: 2 },
          { name: '_categorias', weight: 1.5 },
          { name: 'resumen', weight: 1 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
        ignoreDiacritics: true, // "jubilacion" encuentra "jubilación"
        minMatchCharLength: 2,
      }),
    [leyes],
  );

  const resultados = useMemo(() => {
    const texto = q.trim();
    let lista = texto ? fuse.search(texto).map((r) => r.item) : [...leyes];

    lista = lista.filter(
      (l) =>
        (!filtros.jurisdiccion || l.jurisdiccion === filtros.jurisdiccion) &&
        (!filtros.tipo || seccionDeNorma(l) === filtros.tipo) &&
        (!filtros.anio || String(l.anio) === filtros.anio) &&
        (!filtros.categoria || l.categorias.some((c) => String(c.id) === filtros.categoria)) &&
        (!filtros.nivel || l.niveles.some((n) => String(n.id) === filtros.nivel)),
    );

    // Con texto de búsqueda y orden por defecto, se respeta la relevancia de Fuse.
    if (!(texto && orden === 'recientes')) {
      const cmp = {
        recientes: (a, b) => b.anio - a.anio || a.titulo.localeCompare(b.titulo, 'es'),
        numero: (a, b) => a._numeroPlano.localeCompare(b._numeroPlano, 'es', { numeric: true }),
        alfabetico: (a, b) => a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' }),
      }[orden];
      if (cmp) lista.sort(cmp);
    }
    return lista;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fuse, leyes, q, orden, ...FILTROS.map((k) => filtros[k])]);

  const anios = useMemo(() => [...new Set(leyes.map((l) => l.anio))].sort((a, b) => b - a), [leyes]);

  // Paginación: POR_PAGINA normas por página, la página actual vive en la URL (?pagina=2).
  const totalPaginas = Math.max(1, Math.ceil(resultados.length / POR_PAGINA));
  const pagina = Math.min(Math.max(1, Number(params.get('pagina')) || 1), totalPaginas);
  const desde = (pagina - 1) * POR_PAGINA;
  const visibles = resultados.slice(desde, desde + POR_PAGINA);

  // Cualquier cambio de búsqueda, filtro u orden vuelve a la página 1.
  const setParam = (key, value) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        next.delete('pagina');
        return next;
      },
      { replace: true },
    );
  };

  /** Cambiar de página sí queda en el historial: "atrás" vuelve a la página anterior. */
  const irAPagina = (n) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (n > 1) next.set('pagina', String(n));
      else next.delete('pagina');
      return next;
    });

  const limpiarFiltros = () =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        [...FILTROS, 'pagina'].forEach((k) => next.delete(k));
        return next;
      },
      { replace: true },
    );

  /** Saca filtros y texto de búsqueda (conserva el orden). */
  const limpiarTodo = () =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        [...FILTROS, 'q', 'pagina'].forEach((k) => next.delete(k));
        return next;
      },
      { replace: true },
    );

  const filtrosActivos = FILTROS.filter((k) => filtros[k]).length;

  return {
    loading,
    error,
    despertando,
    reintentar,
    // Dentro de una sección (Leyes, Decretos...) el total es el de esa sección.
    total: filtros.tipo ? leyes.filter((l) => seccionDeNorma(l) === filtros.tipo).length : leyes.length,
    resultados,
    visibles,
    pagina,
    totalPaginas,
    desde,
    irAPagina,
    anios,
    q,
    orden,
    filtros,
    filtrosActivos,
    setParam,
    limpiarFiltros,
    limpiarTodo,
  };
}
