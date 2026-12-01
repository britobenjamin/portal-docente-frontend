import Icon from '../components/ui/Icon.jsx';
import { useTitle } from '../hooks/useTitle.js';
import { useMisDatos } from '../hooks/useMisDatos.js';
import {
  AFILIACION,
  AUTORIDADES,
  BENEFICIOS,
  CONTACTO,
  PRESENTACION,
  mailAfiliacion,
  telHref,
} from '../data/gremio.js';

function TituloSeccion({ etiqueta, children, id }) {
  return (
    <header className="mb-6">
      <p className="mb-1 text-sm font-bold uppercase tracking-wide text-primary-dark">{etiqueta}</p>
      <h2 id={id} className="text-2xl font-bold sm:text-3xl">
        {children}
      </h2>
    </header>
  );
}

export default function Inicio() {
  useTitle();
  const { datos } = useMisDatos();

  return (
    <>
      {/* Portada: presentación del gremio */}
      <section
        className="relative overflow-hidden bg-gradient-to-b from-primary-light/70 via-primary-light/20 to-white"
        aria-labelledby="t-nosotros"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-primary/10"
        />
        <div className="container-page relative py-12 sm:py-20">
          <p className="mb-3 inline-block rounded-full border border-primary/50 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
            ATEP Tucumán · Quiénes somos
          </p>
          <h1 id="t-nosotros" className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl sm:leading-tight">
            {PRESENTACION.titulo}
          </h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg text-ink/80">
            {PRESENTACION.parrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Autoridades */}
      <section className="container-page py-10" aria-labelledby="t-autoridades">
        <TituloSeccion etiqueta="Comisión Directiva" id="t-autoridades">
          Autoridades
        </TituloSeccion>
        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {AUTORIDADES.map((a) => (
            <li key={a.nombre} className="card flex flex-col items-center p-4 text-center sm:p-6">
              <img
                src={a.foto}
                alt={`Foto de ${a.nombre}`}
                width="256"
                height="256"
                loading="lazy"
                className="h-24 w-24 rounded-full object-cover ring-4 ring-primary/40 sm:h-32 sm:w-32"
              />
              <p className="mt-3 font-bold leading-tight sm:text-lg">{a.nombre}</p>
              <p className="mt-1 text-sm leading-snug text-ink/65">{a.cargo}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Afiliate */}
      <section className="bg-primary-light/50 py-12" aria-labelledby="t-afiliate">
        <div className="container-page">
          <TituloSeccion etiqueta="Afiliate a ATEP" id="t-afiliate">
            Sumate y accedé a todos los beneficios
          </TituloSeccion>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFICIOS.map((b) => (
              <li key={b.titulo} className="card flex gap-4 p-5 sm:flex-col">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-ink">
                  <Icon name={b.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-bold leading-tight">{b.titulo}</span>
                  <span className="mt-1 block text-ink/75">{b.texto}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="card mt-6 grid gap-6 p-5 sm:p-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold">¿Qué necesito?</h3>
              <ul className="mt-3 space-y-2">
                {AFILIACION.requisitos.map((r) => (
                  <li key={r} className="flex gap-3 text-ink/80">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <p className="text-ink/75">
                Mandá tus datos por mail y adjuntá la documentación, o llamanos y te ayudamos con el trámite.
              </p>
              <a href={mailAfiliacion(datos)} className="btn-primary justify-center">
                <Icon name="mail" className="h-5 w-5" />
                Quiero afiliarme
              </a>
              <a href={telHref(AFILIACION.telefono)} className="btn-outline justify-center">
                <Icon name="phone" className="h-5 w-5" />
                Llamar al {AFILIACION.telefono}
              </a>
              <p className="text-center text-sm text-ink/60">{AFILIACION.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="container-page py-12" aria-labelledby="t-contacto">
        <TituloSeccion etiqueta="Contacto" id="t-contacto">
          Estamos para ayudarte
        </TituloSeccion>
        <ul className="grid gap-4 md:grid-cols-3">
          <li>
            <a
              href={CONTACTO.mapa}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex h-full items-center gap-4 p-5 transition-shadow hover:shadow-card-hover"
            >
              <Icon name="mapPin" className="h-6 w-6 shrink-0 text-primary-dark" />
              <span>
                <span className="block font-bold">Sede central</span>
                <span className="text-ink/75">{CONTACTO.direccion}</span>
              </span>
            </a>
          </li>
          <li className="card flex items-center gap-4 p-5">
            <Icon name="phone" className="h-6 w-6 shrink-0 text-primary-dark" />
            <span>
              <span className="block font-bold">Teléfonos</span>
              {CONTACTO.telefonos.map((t) => (
                <a key={t} href={telHref(t)} className="link block w-fit">
                  {t}
                </a>
              ))}
            </span>
          </li>
          <li>
            <a
              href={CONTACTO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex h-full items-center gap-4 p-5 transition-shadow hover:shadow-card-hover"
            >
              <Icon name="facebook" className="h-6 w-6 shrink-0 text-primary-dark" />
              <span>
                <span className="block font-bold">Facebook</span>
                <span className="text-ink/75">Seguí las novedades de ATEP</span>
              </span>
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
