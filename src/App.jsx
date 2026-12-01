import { Navigate, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout.jsx';
import Inicio from './pages/Inicio.jsx';
import Tramites from './pages/Tramites.jsx';
import Leyes from './pages/Leyes.jsx';
import LeyDetalle from './pages/LeyDetalle.jsx';
import Formularios from './pages/Formularios.jsx';
import FormularioCompletar from './pages/FormularioCompletar.jsx';
import Beneficios from './pages/Beneficios.jsx';
import BeneficioDetalle from './pages/BeneficioDetalle.jsx';
import DescuentosLocalidad from './pages/DescuentosLocalidad.jsx';
import MisDatos from './pages/MisDatos.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Inicio />} />
        <Route path="tramites" element={<Tramites />} />
        <Route path="info" element={<Navigate to="/tramites" replace />} />
        <Route path="leyes" element={<Leyes />} />
        <Route path="leyes/:slug" element={<LeyDetalle />} />
        <Route path="formularios" element={<Formularios />} />
        <Route path="formularios/:slug" element={<FormularioCompletar />} />
        <Route path="beneficios" element={<Beneficios />} />
        <Route path="beneficios/:slug" element={<BeneficioDetalle />} />
        <Route path="beneficios/localidad/:depto" element={<DescuentosLocalidad />} />
        <Route path="mis-datos" element={<MisDatos />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
