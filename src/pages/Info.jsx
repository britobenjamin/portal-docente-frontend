import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi.js';
import { useTitle } from '../hooks/useTitle.js';
import { formularios } from '../data/formularios/index.js';
import Icon from '../components/ui/Icon.jsx';
import { SECCIONES_NORMAS, seccionDeNorma } from '../lib/format.js';

function Opcion({ to, icon, titulo, descripcion, cantidad }) {
  return (
    <li>
      <Link
        to={to}
        className="card flex items-center gap-4 p-4 transition-shadow hover:shadow-card-hover active:bg-primary-light/40 sm:p-5"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary-dark">
          <Icon name={icon} className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-tight">{titulo}</span>
          <span className="mt-0.5 block text-sm leading-snug text-ink/65">{descripcion}</span>
        </span>
        {cantidad != null && (
          <span className="shrink-0 rounded-full bg-primary-light px-2.5 py-0.5 text-sm font-semibold text-ink/80">
            {cantidad}
          </span>
        )}
        <Icon name="arrowRight" className="h-5 w-5 shrink-0 text-primary-dark" />
      </Link>
    </li>
  );
}

/** Sección "Info": las 4 secciones de normativa del digesto + formularios. */
export default function Info() {
  useTitle('Info');
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const { data } = useApi('/leyes');

  const cantidad = (tipo) => data?.leyes.filter((l) => seccionDeNorma(l) === tipo).length;

  const buscar = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/leyes?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="container-page max-w-3xl py-8 sm:py-12">
      <header className="mb-6">
        <h1 className="text-3xl font-bold sm:text-4xl">Info</h1>
        <p className="mt-2 text-ink/70">Normativa del Digesto del Sistema Educativo de Tucumán y formularios listos para completar.</p>
      </header>

      <form onSubmit={buscar} className="relative mb-8" role="search">
        <label htmlFor="buscar-info" className="sr-only">
          Buscar en toda la normativa
        </label>
        <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary-dark" />
        <input
          id="buscar-info"
          type="search"
          enterKeyHint="search"
          className="input pl-12"
          placeholder="Buscar en toda la normativa"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </form>

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-primary-dark">Normativa</h2>
      <ul className="mb-8 flex flex-col gap-3">
        {SECCIONES_NORMAS.map((s) => (
          <Opcion
            key={s.tipo}
            to={`/leyes?tipo=${s.tipo}`}
            icon={s.icon}
            titulo={s.titulo}
            descripcion={s.descripcion}
            cantidad={cantidad(s.tipo)}
          />
        ))}
      </ul>

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-primary-dark">Trámites</h2>
      <ul className="flex flex-col gap-3">
        <Opcion
          to="/formularios"
          icon="form"
          titulo="Formularios"
          descripcion="Notas y pedidos para completar y descargar en PDF"
          cantidad={formularios.length}
        />
      </ul>
    </div>
  );
}
