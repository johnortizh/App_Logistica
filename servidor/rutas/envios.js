import { Router } from 'express';
import db from '../db.js';

const router = Router();

// Estado actual por código
router.get('/seguimiento/:codigo/estado-actual', async (req, res) => {
  const { codigo } = req.params;
  try {
    const envio = await db.query(
      `SELECT e.codigo_seguimiento, es.nombre AS estado
       FROM envios e
       JOIN estados_envio es ON e.id_estado_actual = es.id_estado
       WHERE e.codigo_seguimiento = $1`,
      [codigo]
    );

    if (envio.rows.length === 0) {
      return res.status(404).json({ error: 'Código no encontrado' });
    }

    res.json({
      codigo: envio.rows[0].codigo_seguimiento,
      estado: envio.rows[0].estado,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando estado actual' });
  }
});

// Historial completo
router.get('/seguimiento/:codigo', async (req, res) => {
  const { codigo } = req.params;
  try {
    const historial = await db.query(
      `SELECT r.id_rastreo, es.nombre AS estado, r.ubicacion, r.descripcion, r.registrado_en
       FROM envios e
       JOIN rastreo_envio r ON e.id_envio = r.id_envio
       JOIN estados_envio es ON r.id_estado = es.id_estado
       WHERE e.codigo_seguimiento = $1
       ORDER BY r.registrado_en DESC`,
      [codigo]
    );

    res.json(historial.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error consultando historial' });
  }
});

export default router;

// Listar todos los pedidos con sus envíos
router.get('/admin/pedidos', async (_req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT p.id_pedido, p.total, c.nombre AS cliente, 
              e.codigo_seguimiento, es.nombre AS estado
       FROM pedidos p
       JOIN clientes c ON p.id_cliente = c.id_cliente
       JOIN envios e ON p.id_pedido = e.id_pedido
       JOIN estados_envio es ON e.id_estado_actual = es.id_estado
       ORDER BY p.id_pedido DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error listando pedidos' });
  }
});

// Actualizar estado de un envío
router.put('/admin/envios/:codigo/estado', async (req, res) => {
  const { codigo } = req.params;
  const { nuevo_estado } = req.body;

  try {
    // Buscar id_estado
    const estado = await db.query(
      'SELECT id_estado FROM estados_envio WHERE nombre = $1',
      [nuevo_estado]
    );
    if (estado.rows.length === 0) {
      return res.status(400).json({ error: 'Estado inválido' });
    }

    const idEstado = estado.rows[0].id_estado;

    // Actualizar estado en envios
    const envio = await db.query(
      'UPDATE envios SET id_estado_actual=$1 WHERE codigo_seguimiento=$2 RETURNING *',
      [idEstado, codigo]
    );

    if (envio.rows.length === 0) {
      return res.status(404).json({ error: 'Envío no encontrado' });
    }

    // Insertar en rastreo_envio
    await db.query(
      'INSERT INTO rastreo_envio (id_envio,id_estado,ubicacion,descripcion) VALUES ($1,$2,$3,$4)',
      [envio.rows[0].id_envio, idEstado, 'Centro de distribución', `Cambio de estado a ${nuevo_estado}`]
    );

    res.json({ ok: true, codigo, nuevo_estado });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error actualizando estado' });
  }
});
