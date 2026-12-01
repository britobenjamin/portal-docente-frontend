import { Link, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { SECCIONES } from './navegacion.js';

// Barra de pestañas inferior, solo en celular/tablet (estilo app).
export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-primary/30 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-3">
        {SECCIONES.map((s) => {
          const activa = s.activa(pathname);
          return (
            <li key={s.to}>
              <Link
                to={s.to}
                aria-current={activa ? 'page' : undefined}
                className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                  activa ? 'text-ink' : 'text-ink/55 active:text-ink'
                }`}
              >
                <span
                  className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
                    activa ? 'bg-primary-light text-primary-dark' : ''
                  }`}
                >
                  <Icon name={s.icon} className="h-6 w-6" strokeWidth={activa ? 2.4 : 2} />
                </span>
                {s.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
