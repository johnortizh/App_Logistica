import { useEffect, useState } from 'react';
import api from '../api';

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nuevo, setNuevo] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
  });

  useEffect(() => {
    api.get('/clientes').then((res) => setClientes(res.data));
  }, []);

  const crearCliente = async () => {
    if (!nuevo.nombre || !nuevo.email) {
      alert('Nombre y Email son obligatorios');
      return;
    }
    try {
      const res = await api.post('/clientes', nuevo);
      setClientes([res.data, ...clientes]);
      setNuevo({ nombre: '', email: '', telefono: '', direccion: '' });
    } catch (err) {
      console.error(err);
      alert('Error al crear cliente');
    }
  };

  return (
    <div className="container">
      <h2>Clientes</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={nuevo.email}
          onChange={(e) => setNuevo({ ...nuevo, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={nuevo.telefono}
          onChange={(e) => setNuevo({ ...nuevo, telefono: e.target.value })}
        />
        <input
          type="text"
          placeholder="Dirección"
          value={nuevo.direccion}
          onChange={(e) => setNuevo({ ...nuevo, direccion: e.target.value })}
        />
        <button onClick={crearCliente}>Añadir</button>
      </form>
      <ul>
        {clientes.map((c) => (
          <li key={c.id_cliente}>
            <strong>{c.nombre}</strong> – {c.email} ({c.telefono}) [{c.direccion}]
          </li>
        ))}
      </ul>
    </div>
  );
}
