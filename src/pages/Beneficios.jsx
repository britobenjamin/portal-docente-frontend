import { Link } from 'react-router-dom';
import { useTitle } from '../hooks/useTitle.js';
import Icon from '../components/ui/Icon.jsx';
import OpcionMenu from '../components/ui/OpcionMenu.jsx';
import { SECCIONES_BENEFICIOS } from '../data/beneficios.js';
import { DEPARTAMENTOS } from '../data/localidades.js';

/** Sección "Beneficios": hoteles, salones de fiesta y complejo deportivo para afiliados. */
export default function Beneficios() {
  useTitle('Beneficios');
  return (
    <div className="container-page max-w-3xl py-8 sm:py-12">
      <header className="mb-6">
        <h1 className="text-3xl font-bold sm:text-4xl">Beneficios</h1>
        <p className="mt-2 text-ink/70">Lo que ATEP ofrece a sus afiliadas y afiliados, y a sus familias.</p>
      </header>

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-primary-dark">Del gremio</h2>
      <ul className="mb-8 flex flex-col gap-3">
        {SECCIONES_BENEFICIOS.map((s) => (
          <OpcionMenu
            key={s.slug}
            to={`/beneficios/${s.slug}`}
            icon={s.icon}
            titulo={s.titulo}
            descripcion={s.descripcion}
          />
        ))}
      </ul>

      <h2 className="text-sm font-bold uppercase tracking-wide text-primary-dark">Localidad</h2>
      <p className="mb-3 mt-1 text-ink/70">Descuentos en comercios adheridos de tu departamento.</p>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {DEPARTAMENTOS.map((d) => (
          <li key={d.slug}>
            <Link
              to={`/beneficios/localidad/${d.slug}`}
              className="card flex h-full items-center gap-2.5 p-3 transition-shadow hover:shadow-card-hover active:bg-primary-light/40"
            >
              <Icon name="mapPin" className="h-5 w-5 shrink-0 text-primary-dark" />
              <span className="font-semibold leading-tight">{d.nombre}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
