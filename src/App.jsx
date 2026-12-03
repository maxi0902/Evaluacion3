import { Container } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavbarApp from './components/NavbarApp';
import ClientesPage from './pages/ClientesPage';
import DestinosPage from './pages/DestinosPage';
import InicioPage from './pages/InicioPage';
import PaquetesPage from './pages/PaquetesPage';
import ReservasPage from './pages/ReservasPage';

// ─────────────────────────────────────────────────────────────
// RUTAS DE LA SPA (archivo de P1)
// BrowserRouter escucha la URL del navegador y <Routes> muestra
// la página que corresponde, SIN recargar (todo es un solo index.html).
// ─────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      {/* El menú queda fijo arriba; solo cambia lo que está dentro de <Routes> */}
      <NavbarApp titulo="Nómada Austral" />
      <Container>
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/destinos" element={<DestinosPage />} /> {/* CU-01 · P2 */}
          <Route path="/clientes" element={<ClientesPage />} /> {/* CU-02 · P2 */}
          <Route path="/paquetes" element={<PaquetesPage />} /> {/* CU-03 · P3 */}
          <Route path="/reservas" element={<ReservasPage />} /> {/* CU-04 · P3 */}
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
