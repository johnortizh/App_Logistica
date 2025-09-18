import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Clientes from './pages/Clientes';
import Productos from './pages/Productos';
import Pedidos from './pages/Pedidos';
import Seguimiento from './pages/Seguimiento';
import Admin from './pages/Admin';


export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', background: '#eee' }}>
        <Link to="/clientes">Clientes</Link> |{' '}
        <Link to="/productos">Productos</Link> |{' '}
        <Link to="/pedidos">Pedidos</Link> |{' '}
        <Link to="/seguimiento">Seguimiento</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/clientes" />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/pedidos" element={<Pedidos />} />
        <Route path="/seguimiento" element={<Seguimiento />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
