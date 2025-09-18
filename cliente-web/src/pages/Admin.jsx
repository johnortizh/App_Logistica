import { useEffect, useState } from 'react';
import api from '../api';

export default function Admin() {
  const [pedidos, setPedidos] = useState([]);
  const [estados] = useState(['Preparando', 'En tránsito', 'Entregado']);
  const [cambios, setCambios] = useState({});

  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    const res = await api.get('/envios/admin/pedidos');
    setPedidos(res.data);
  };

  const actualizarEstado = async (codigo) => {
    try {
      const nuevo_estado = cambios[codigo];
      await api.put(`/envios/admin/envios/${codigo}/estado`, { nuevo_estado });
      alert(`Estado de ${codigo} actualizado a ${nuevo_estado}`);
      cargarPedidos(); // refrescar lista
    } catch (err) {
      console.error(err);
      alert('Error actualizando estado');
    }
  };

  return (
    <div className="container">
      <h2>Administración de Pedidos</h2>
      <table>
        <thead>
          <tr>
            <th>ID Pedido</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Código Seguimiento</th>
            <th>Estado Actual</th>
            <th>Cambiar Estado</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id_pedido}>
              <td>{p.id_pedido}</td>
              <td>{p.cliente}</td>
              <td>${p.total}</td>
              <td>{p.codigo_seguimiento}</td>
              <td>{p.estado}</td>
              <td>
                <select
                  value={cambios[p.codigo_seguimiento] || ''}
                  onChange={(e) =>
                    setCambios({
                      ...cambios,
                      [p.codigo_seguimiento]: e.target.value,
                    })
                  }
                >
                  <option value="">--Selecciona--</option>
                  {estados.map((est) => (
                    <option key={est} value={est}>
                      {est}
                    </option>
                  ))}
                </select>
                <button
                  disabled={!cambios[p.codigo_seguimiento]}
                  onClick={() => actualizarEstado(p.codigo_seguimiento)}
                >
                  Actualizar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
