import { Router } from 'express';
import db from '../db.js';

const router = Router();

// Listar productos
router.get('/', async (_req, res) => {
  const { rows } = await db.query('SELECT * FROM productos ORDER BY id_producto DESC');
  res.json(rows);
});

// Crear producto
router.post('/', async (req, res) => {
  const { nombre, descripcion, precio } = req.body;
  const { rows } = await db.query(
    'INSERT INTO productos (nombre, descripcion, precio) VALUES ($1,$2,$3) RETURNING *',
    [nombre, descripcion, precio]
  );
  res.json(rows[0]);
});

export default router;
