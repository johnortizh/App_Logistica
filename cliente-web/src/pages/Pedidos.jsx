import { useEffect, useState } from 'react';
import api from '../api';

export default function Pedidos() {
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [idCliente, setIdCliente] = useState('');
  const [items, setItems] = useState([]);
  const [resultado, setResultado] = useState(null);
  const [mostrarPopup, setMostrarPopup] = useState(false);

  useEffect(() => {
    api.get('/clientes').then((res) => setClientes(res.data));
    api.get('/productos').then((res) => setProductos(res.data));
  }, []);

  const agregarItem = () => {
    setItems([...items, { id_producto: '', cantidad: 1 }]);
  };

  const actualizarItem = (i, campo, valor) => {
    const nuevos = [...items];
    nuevos[i][campo] = valor;
    setItems(nuevos);
  };

  const crearPedido = async () => {
    if (!idCliente || items.length === 0) {
      alert('Selecciona un cliente y al menos un producto');
      return;
    }
    try {
      const res = await api.post('/pedidos', {
        id_cliente: parseInt(idCliente),
        items: items.map((it) => ({
          id_producto: parseInt(it.id_producto),
          cantidad: parseInt(it.cantidad),
        })),
      });
      setResultado(res.data);
      setMostrarPopup(true); // abrir popup
      setIdCliente('');
      setItems([]);
    } catch (err) {
      console.error(err);
      alert('Error al crear pedido');
    }
  };

  return (
    <div className="container">
      <h2>Pedidos</h2>

      {/* seleccionar cliente */}
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Cliente:</label>
        <select value={idCliente} onChange={(e) => setIdCliente(e.target.value)}>
          <option value="">-- Selecciona --</option>
          {clientes.map((c) => (
            <option key={c.id_cliente} value={c.id_cliente}>
              {c.nombre}
            </option>
          ))}
        </select>
      </form>

      {/* productos */}
      <div>
        <h3>Productos</h3>
        {items.map((it, i) => (
          <div key={i} className="form-row">
            <select
              value={it.id_producto}
              onChange={(e) => actualizarItem(i, 'id_producto', e.target.value)}
            >
              <option value="">-- Producto --</option>
              {productos.map((p) => (
                <option key={p.id_producto} value={p.id_producto}>
                  {p.nombre} (${p.precio})
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={it.cantidad}
              onChange={(e) => actualizarItem(i, 'cantidad', e.target.value)}
            />
          </div>
        ))}
        <button onClick={agregarItem}>+ Añadir producto</button>
      </div>

      {/* crear pedido */}
      <div style={{ marginTop: '1rem' }}>
        <button onClick={crearPedido}>Crear Pedido</button>
      </div>

      {/* Popup de confirmación */}
      {mostrarPopup && resultado && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Pedido creado con éxito 🎉</h3>
            <p>
              Número de pedido: <strong>{resultado.pedido.id_pedido}</strong>
            </p>
            <p>
              Total: <strong>${resultado.total}</strong>
            </p>
            <p>
              Código de seguimiento:{' '}
              <strong>{resultado.codigo_seguimiento}</strong>
            </p>
            <button onClick={() => setMostrarPopup(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
