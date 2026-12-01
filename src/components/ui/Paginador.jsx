import Icon from './Icon.jsx';

/** Páginas a mostrar en desktop: 1 … 4 5 6 … 10 (null = puntos suspensivos). */
function numeros(pagina, total) {
  const set = new Set([1, total, pagina - 1, pagina, pagina + 1].filter((n) => n >= 1 && n <= total));
  const lista = [...set].sort((a, b) => a - b);
  return lista.flatMap((n, i) => (i > 0 && n - lista[i - 1] > 1 ? [null, n] : [n]));
}

const flecha =
  'btn-outline h-12 min-h-0 gap-1.5 px-3 text-sm disabled:border-primary/30 disabled:bg-white disabled:text-ink/40';

/** Paginación: en celular "Anterior · Página X de Y · Siguiente"; en compu, además, los números. */
export default function Paginador({ pagina, total, onChange }) {
  if (total <= 1) return null;

  return (
    <nav aria-label="Paginación" className="mt-8 flex items-center justify-between gap-2 sm:justify-center">
      <button type="button" className={flecha} onClick={() => onChange(pagina - 1)} disabled={pagina === 1}>
        <Icon name="arrowLeft" className="h-[18px] w-[18px]" />
        Anterior
      </button>

      <p className="text-sm font-medium text-ink/70 sm:hidden" aria-live="polite">
        Página <span className="font-bold text-ink">{pagina}</span> de {total}
      </p>

      <ul className="hidden items-center gap-1 sm:flex">
        {numeros(pagina, total).map((n, i) =>
          n === null ? (
            <li key={`p${i}`} className="px-1 text-ink/50" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={n}>
              <button
                type="button"
                onClick={() => onChange(n)}
                aria-current={n === pagina ? 'page' : undefined}
                aria-label={`Página ${n}`}
                className={`h-11 w-11 rounded-xl text-sm font-semibold transition-colors ${
                  n === pagina ? 'bg-primary text-ink' : 'text-ink/80 hover:bg-primary-light'
                }`}
              >
                {n}
              </button>
            </li>
          ),
        )}
      </ul>

      <button type="button" className={flecha} onClick={() => onChange(pagina + 1)} disabled={pagina === total}>
        Siguiente
        <Icon name="arrowRight" className="h-[18px] w-[18px]" />
      </button>
    </nav>
  );
}
