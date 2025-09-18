import { useState } from 'react';
import api from '../api';

export default function Seguimiento() {
  const [codigo, setCodigo] = useState('');
  const [estadoActual, setEstadoActual] = useState(null);
  const [historial, setHistorial] = useState([]);

  const consultarEstado = async () => {
    try {
      const res = await api.get(`/envios/seguimiento/${codigo}/estado-actual`);
      setEstadoActual(res.data);
    } catch (err) {
      console.error(err);
      alert('No se pudo obtener el estado actual');
    }
  };

  const consultarHistorial = async () => {
    try {
      const res = await api.get(`/envios/seguimiento/${codigo}`);
      setHistorial(res.data);
    } catch (err) {
      console.error(err);
      alert('No se pudo obtener el historial');
    }
  };

  return (
    <div className="container">
      <h2>Seguimiento de Envíos</h2>

      {/* Formulario */}
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          placeholder="Código de seguimiento (ej: ENVABC123)"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />
        <button type="button" onClick={consultarEstado}>
          Ver estado actual
        </button>
        <button type="button" onClick={consultarHistorial}>
          Ver historial
        </button>
      </form>

      {/* Estado actual */}
      {estadoActual && (
        <div>
          <h3>Estado Actual</h3>
          <p>
            Código: <strong>{estadoActual.codigo}</strong> <br />
            Estado: <strong>{estadoActual.estado}</strong>
          </p>
        </div>
      )}

      {/* Historial */}
      {historial.length > 0 && (
        <div>
          <h3>Historial</h3>
          <ul>
            {historial.map((h) => (
              <li key={h.id_rastreo}>
                <strong>{h.estado}</strong> – {h.ubicacion || 'N/A'} (
                {h.descripcion || 'Sin descripción'}) [
                {new Date(h.registrado_en).toLocaleString()}]
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
