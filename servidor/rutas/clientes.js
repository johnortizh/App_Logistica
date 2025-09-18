import { Router } from 'express';
import db from '../db.js';

const router = Router();

// Listar clientes
router.get('/', async (_req, res) => {
  const { rows } = await db.query('SELECT * FROM clientes ORDER BY id_cliente DESC');
  res.json(rows);
});

// Crear cliente
router.post('/', async (req, res) => {
  const { nombre, email, telefono, direccion } = req.body;
  const { rows } = await db.query(
    'INSERT INTO clientes (nombre, email, telefono, direccion) VALUES ($1,$2,$3,$4) RETURNING *',
    [nombre, email, telefono, direccion]
  );
  res.json(rows[0]);
});

export default router;
