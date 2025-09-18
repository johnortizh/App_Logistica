import { useEffect, useState } from 'react';
import api from '../api';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [nuevo, setNuevo] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
  });

  useEffect(() => {
    api.get('/productos').then((res) => setProductos(res.data));
  }, []);

  const crearProducto = async () => {
    if (!nuevo.nombre || !nuevo.precio) {
      alert('Nombre y Precio son obligatorios');
      return;
    }
    try {
      const res = await api.post('/productos', {
        ...nuevo,
        precio: parseFloat(nuevo.precio),
      });
      setProductos([res.data, ...productos]);
      setNuevo({ nombre: '', descripcion: '', precio: '' });
    } catch (err) {
      console.error(err);
      alert('Error al crear producto');
    }
  };

  return (
    <div className="container">
      <h2>Productos</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
        />
        <input
          placeholder="Descripción"
          value={nuevo.descripcion}
          onChange={(e) => setNuevo({ ...nuevo, descripcion: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio"
          value={nuevo.precio}
          onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })}
        />
        <button onClick={crearProducto}>Añadir</button>
      </form>
      <ul>
        {productos.map((p) => (
          <li key={p.id_producto}>
            <strong>{p.nombre}</strong> – {p.descripcion} (${p.precio})
          </li>
        ))}
      </ul>
    </div>
  );
}
