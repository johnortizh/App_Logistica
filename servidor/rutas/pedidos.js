import { Router } from 'express';
import db from '../db.js';

const router = Router();

function generarCodigoSeguimiento() {
  return 'ENV' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

// Crear pedido y su envío
router.post('/', async (req, res) => {
  const { id_cliente, items } = req.body;

  try {
    // 1) Crear pedido
    const pedido = await db.query(
      'INSERT INTO pedidos (id_cliente) VALUES ($1) RETURNING *',
      [id_cliente]
    );
    const pedidoId = pedido.rows[0].id_pedido;

    // 2) Detalles + total con precio_unitario desde productos
    let total = 0;
    for (const it of items) {
      const prod = await db.query(
        'SELECT precio FROM productos WHERE id_producto=$1',
        [it.id_producto]
      );
      if (!prod.rows[0]) throw new Error(`Producto ${it.id_producto} no existe`);
      const precio_unitario = Number(prod.rows[0].precio);
      const cantidad = Number(it.cantidad);
      total += precio_unitario * cantidad;

      await db.query(
        'INSERT INTO pedido_detalles (id_pedido,id_producto,cantidad,precio_unitario) VALUES ($1,$2,$3,$4)',
        [pedidoId, it.id_producto, cantidad, precio_unitario]
      );
    }
    await db.query('UPDATE pedidos SET total=$1 WHERE id_pedido=$2', [total, pedidoId]);

    // 3) Crear envío + primer rastreo
    const codigo = generarCodigoSeguimiento();
    const est = await db.query('SELECT id_estado FROM estados_envio WHERE nombre=$1', ['Preparando']);
    const idEstado = est.rows[0].id_estado;

    const envio = await db.query(
      `INSERT INTO envios (id_pedido,id_transportista,id_ruta,codigo_seguimiento,fecha_estimada,id_estado_actual)
       VALUES ($1,NULL,NULL,$2,NULL,$3) RETURNING *`,
      [pedidoId, codigo, idEstado]
    );

    await db.query(
      `INSERT INTO rastreo_envio (id_envio,id_estado,ubicacion,descripcion)
       VALUES ($1,$2,$3,$4)`,
      [envio.rows[0].id_envio, idEstado, 'Bodega', 'Pedido en preparación']
    );

    // 4) Respuesta
    res.json({
      ok: true,
      pedido: pedido.rows[0],
      total,
      codigo_seguimiento: codigo
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Error creando pedido' });
  }
});

export default router;
