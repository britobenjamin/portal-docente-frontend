import { Link, useParams } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';
import { useTitle } from '../hooks/useTitle.js';
import { COMPLEJO, HOTELES, HOTELES_INTRO, LUGARES, RESERVAS, seccionBeneficio } from '../data/beneficios.js';
import { AFILIACION, CONTACTO, telHref } from '../data/gremio.js';
import NotFound from './NotFound.jsx';

function Consultas({ texto }) {
  return (
    <div className="card mt-8 p-5 sm:p-6">
      <h2 className="text-lg font-bold">Consultas y reservas</h2>
      <p className="mt-1 text-ink/75">{texto}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a href={telHref(AFILIACION.telefono)} className="btn-primary">
          <Icon name="phone" className="h-5 w-5" />
          Llamar al {AFILIACION.telefono}
        </a>
        <a href={CONTACTO.mapa} target="_blank" rel="noopener noreferrer" className="btn-outline">
          <Icon name="mapPin" className="h-5 w-5" />
          Cómo llegar a la sede
        </a>
      </div>
    </div>
  );
}

function Hotel({ h }) {
  return (
    <li className="card overflow-hidden">
      <div className="relative">
        <img
          src={h.foto}
          alt={`Frente de la ${h.nombre}`}
          loading="lazy"
          className={`aspect-[16/10] w-full object-cover ${h.proximamente ? 'grayscale-[40%]' : ''}`}
        />
        {h.proximamente && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
            Próximamente
          </span>
        )}
      </div>
      <div className="p-5">
        <h2 className="text-xl font-bold leading-tight">{h.nombre}</h2>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink/65">
          <Icon name="mapPin" className="h-4 w-4 text-primary-dark" />
          {h.lugar}
        </p>
        <ul className="mt-4 space-y-2">
          {h.caracteristicas.map((c) => (
            <li key={c} className="flex gap-2.5 text-ink/80">
              <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
              {c}
            </li>
          ))}
        </ul>
        {!h.proximamente && (
          <>
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-primary-light/60 px-3 py-2 text-sm">
              <Icon name="clock" className="h-4 w-4 shrink-0 text-primary-dark" />
              Check-in desde las {h.checkin} · Check-out hasta las {h.checkout}
            </p>
            {h.reserva && (
              <a href={h.reserva} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
                <Icon name="calendar" className="h-5 w-5" />
                Reservar
              </a>
            )}
            <a href={h.mapa} target="_blank" rel="noopener noreferrer" className="btn-outline mt-3 w-full">
              <Icon name="mapPin" className="h-5 w-5" />
              Ver en el mapa
            </a>
          </>
        )}
      </div>
    </li>
  );
}

function Lugar({ lugar }) {
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-5 sm:p-6">
          <p className="text-lg text-ink/80">{lugar.intro}</p>
          <ul className="mt-4 space-y-2">
            {lugar.puntos.map((t) => (
              <li key={t} className="flex gap-2.5 text-ink/80">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-start gap-2 font-semibold">
            <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
            <span>
              {COMPLEJO.nombre}
              <span className="block font-normal text-ink/70">{COMPLEJO.direccion}</span>
            </span>
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <a href={COMPLEJO.mapa} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Icon name="mapPin" className="h-5 w-5" />
              Cómo llegar
            </a>
            <Link to={`/beneficios/${lugar.relacionado.slug}`} className="btn-outline">
              {lugar.relacionado.texto}
              <Icon name="arrowRight" className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <iframe
          src={COMPLEJO.mapaEmbed}
          title={`Mapa del ${COMPLEJO.nombre}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="card h-72 w-full md:h-full md:min-h-80"
        />
      </div>
      <Consultas texto="Para conocer horarios, disponibilidad y cómo reservar, consultá en la Sede Central de ATEP." />
    </>
  );
}

export default function BeneficioDetalle() {
  const { slug } = useParams();
  const seccion = seccionBeneficio(slug);
  useTitle(seccion?.titulo ?? 'Beneficios');

  if (!seccion) return <NotFound mensaje="Ese beneficio no existe." />;

  return (
    <div className="container-page max-w-5xl py-8 sm:py-12">
      <header className="mb-6 flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary-dark">
          <Icon name={seccion.icon} className="h-7 w-7" />
        </span>
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{seccion.titulo}</h1>
          <p className="mt-1 text-ink/70">{slug === 'hoteles' ? HOTELES_INTRO : seccion.descripcion}</p>
        </div>
      </header>

      {slug === 'hoteles' ? (
        <>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HOTELES.map((h) => (
              <Hotel key={h.nombre} h={h} />
            ))}
          </ul>
          <Consultas texto={RESERVAS} />
        </>
      ) : LUGARES[slug] ? (
        <Lugar lugar={LUGARES[slug]} />
      ) : null}
    </div>
  );
}
