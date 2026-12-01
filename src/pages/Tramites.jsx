import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi.js';
import { useTitle } from '../hooks/useTitle.js';
import { formularios } from '../data/formularios/index.js';
import Icon from '../components/ui/Icon.jsx';
import OpcionMenu from '../components/ui/OpcionMenu.jsx';
import { SECCIONES_NORMAS, seccionDeNorma } from '../lib/format.js';

/** Sección "Trámites": las 4 secciones de normativa del digesto + formularios. */
export default function Tramites() {
  useTitle('Trámites');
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
        <h1 className="text-3xl font-bold sm:text-4xl">Trámites</h1>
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
          <OpcionMenu
            key={s.tipo}
            to={`/leyes?tipo=${s.tipo}`}
            icon={s.icon}
            titulo={s.titulo}
            descripcion={s.descripcion}
            cantidad={cantidad(s.tipo)}
          />
        ))}
      </ul>

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-primary-dark">Formularios</h2>
      <ul className="flex flex-col gap-3">
        <OpcionMenu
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
