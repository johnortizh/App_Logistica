import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import clientes from './rutas/clientes.js';
import productos from './rutas/productos.js';
import pedidos from './rutas/pedidos.js';
import envios from './rutas/envios.js';

const app = express();

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/api/salud', (_req, res) => {
  res.json({ ok: true, mensaje: 'API de TechLogistics en marcha 🚚' });
});

// Rutas
app.use('/api/clientes', clientes);
app.use('/api/productos', productos);
app.use('/api/pedidos', pedidos);
app.use('/api/envios', envios);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
