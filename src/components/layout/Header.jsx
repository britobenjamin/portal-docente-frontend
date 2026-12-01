import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { SECCIONES, pantallaInterna } from './navegacion.js';

export function Logo({ size = 'h-12 w-12' }) {
  return <img src="/logo-atep.png" alt="" className={`${size} shrink-0 object-contain`} />;
}

function Marca({ compacta = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Portal Docente ATEP Tucumán - Inicio">
      <Logo size={compacta ? 'h-9 w-9' : 'h-12 w-12'} />
      <span className="leading-tight">
        <span className={`block font-extrabold tracking-wide ${compacta ? 'text-xl' : 'text-2xl'}`}>ATEP</span>
        <span className="block text-xs font-semibold uppercase tracking-wider text-primary-dark">Portal Docente</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const { pathname, search, key } = useLocation();
  const navigate = useNavigate();
  const interna = pantallaInterna(pathname, search);

  // Si se llegó navegando dentro de la app, "atrás" vuelve al historial; si se abrió el link directo, va a la sección.
  const volver = () => (key !== 'default' ? navigate(-1) : navigate(interna.volverA));

  const linkClass = (isActive) =>
    `rounded-lg px-3 py-2 font-medium transition-colors ${
      isActive ? 'bg-primary-light text-ink' : 'text-ink/80 hover:bg-primary-light/60 hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b-2 border-primary bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      {/* Celular: barra de app compacta */}
      <div className="container-page flex h-14 items-center gap-2 md:hidden">
        {interna ? (
          <>
            <button type="button" onClick={volver} className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full active:bg-primary-light" aria-label={`Volver a ${interna.titulo.toLowerCase()}`}>
              <Icon name="arrowLeft" className="h-6 w-6" />
            </button>
            <span className="text-lg font-bold">{interna.titulo}</span>
          </>
        ) : (
          <Marca compacta />
        )}
      </div>

      {/* Compu: menú superior */}
      <div className="container-page hidden h-[72px] items-center justify-between gap-4 md:flex">
        <Marca />
        <nav className="flex items-center gap-1" aria-label="Principal">
          {SECCIONES.filter((s) => s.to !== '/').map((s) => (
            <Link key={s.to} to={s.to} className={linkClass(s.activa(pathname))} aria-current={s.activa(pathname) ? 'page' : undefined}>
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
