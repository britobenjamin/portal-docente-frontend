import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

/** Fila de menú tipo app (ícono + título + descripción + contador opcional), usada en Trámites y Beneficios. */
export default function OpcionMenu({ to, icon, titulo, descripcion, cantidad }) {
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
