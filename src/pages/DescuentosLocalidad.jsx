import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';
import { useTitle } from '../hooks/useTitle.js';
import { comerciosDemo, departamentoPorSlug } from '../data/localidades.js';
import NotFound from './NotFound.jsx';

/** Logo de ejemplo: inicial grande sobre el color del rubro, con el ícono del rubro en una esquina. */
function LogoComercio({ c }) {
  return (
    <span
      className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl font-extrabold text-white shadow-sm"
      style={{ backgroundColor: c.color }}
      aria-hidden="true"
    >
      {c.iniciales}
      <span
        className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white"
        style={{ color: c.color }}
      >
        <Icon name={c.icon} className="h-4 w-4" />
      </span>
    </span>
  );
}

function Comercio({ c }) {
  return (
    <li className="card flex gap-4 p-4 sm:p-5">
      <LogoComercio c={c} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-bold leading-tight">{c.nombre}</h2>
            <p className="text-sm text-ink/60">{c.rubro}</p>
          </div>
          <span className="shrink-0 rounded-xl bg-primary px-2.5 py-1 text-center font-extrabold leading-none text-ink">
            <span className="text-xl">{c.descuento}%</span>
            <span className="block text-[10px] font-bold uppercase tracking-wide">off</span>
          </span>
        </div>
        <p className="mt-2 text-sm text-ink/80">{c.condicion}</p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/55">
          <Icon name="mapPin" className="h-3.5 w-3.5" />
          {c.direccion}
        </p>
      </div>
    </li>
  );
}

export default function DescuentosLocalidad() {
  const { depto: slug } = useParams();
  const depto = departamentoPorSlug(slug);
  useTitle(depto ? `Descuentos en ${depto.nombre}` : 'Beneficios');
  const comercios = useMemo(() => (depto ? comerciosDemo(depto) : []), [depto]);
  const [rubro, setRubro] = useState('');

  if (!depto) return <NotFound mensaje="Ese departamento no existe." />;

  const rubros = [...new Set(comercios.map((c) => c.rubro))];
  const visibles = rubro ? comercios.filter((c) => c.rubro === rubro) : comercios;

  return (
    <div className="container-page max-w-4xl py-8 sm:py-12">
      <header className="mb-5 flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary-dark">
          <Icon name="tag" className="h-7 w-7" />
        </span>
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{depto.nombre}</h1>
          <p className="mt-1 text-ink/70">
            Descuentos para afiliados en {comercios.length} comercios adheridos. Mostrá tu carnet de ATEP al pagar.
          </p>
        </div>
      </header>

      <p className="mb-5 flex items-start gap-2 rounded-xl border border-primary/40 bg-primary-light/50 px-4 py-3 text-sm">
        <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" />
        Comercios y descuentos de ejemplo, para mostrar cómo va a quedar la sección.
      </p>

      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Filtrar por rubro">
        {['', ...rubros].map((r) => (
          <button
            key={r || 'todos'}
            type="button"
            onClick={() => setRubro(r)}
            aria-pressed={rubro === r}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              rubro === r ? 'border-primary bg-primary text-ink' : 'border-primary/40 bg-white text-ink/75 hover:bg-primary-light'
            }`}
          >
            {r || 'Todos'}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {visibles.map((c) => (
          <Comercio key={c.id} c={c} />
        ))}
      </ul>
    </div>
  );
}
