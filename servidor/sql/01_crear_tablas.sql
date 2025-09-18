-- ============================
--  Tablas principales
-- ============================

-- CLIENTES
CREATE TABLE IF NOT EXISTS clientes (
  id_cliente SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(120) UNIQUE,
  telefono VARCHAR(30),
  direccion TEXT,
  creado_en TIMESTAMP DEFAULT now()
);

-- PRODUCTOS
CREATE TABLE IF NOT EXISTS productos (
  id_producto SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio NUMERIC(12,2) NOT NULL CHECK (precio >= 0),
  activo BOOLEAN DEFAULT true
);

-- TRANSPORTISTAS
CREATE TABLE IF NOT EXISTS transportistas (
  id_transportista SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(30),
  email VARCHAR(120)
);

-- RUTAS
CREATE TABLE IF NOT EXISTS rutas (
  id_ruta SERIAL PRIMARY KEY,
  origen VARCHAR(100) NOT NULL,
  destino VARCHAR(100) NOT NULL,
  descripcion TEXT
);

-- PEDIDOS
CREATE TABLE IF NOT EXISTS pedidos (
  id_pedido SERIAL PRIMARY KEY,
  id_cliente INTEGER NOT NULL REFERENCES clientes(id_cliente) ON DELETE RESTRICT,
  fecha_pedido TIMESTAMP NOT NULL DEFAULT now(),
  estado_pedido VARCHAR(30) NOT NULL DEFAULT 'CREADO',
  total NUMERIC(12,2) NOT NULL DEFAULT 0
);

-- PEDIDO_DETALLES
CREATE TABLE IF NOT EXISTS pedido_detalles (
  id_detalle SERIAL PRIMARY KEY,
  id_pedido INTEGER NOT NULL REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
  id_producto INTEGER NOT NULL REFERENCES productos(id_producto),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(12,2) NOT NULL CHECK (precio_unitario >= 0),
  subtotal NUMERIC(12,2) GENERATED ALWAYS AS (cantidad * precio_unitario) STORED
);

-- ESTADOS_ENVIO
CREATE TABLE IF NOT EXISTS estados_envio (
  id_estado SERIAL PRIMARY KEY,
  nombre VARCHAR(40) UNIQUE NOT NULL
);

-- insertar estados iniciales
INSERT INTO estados_envio (nombre)
  VALUES ('Preparando'), ('Despachado'), ('En tránsito'),
         ('En centro de distribución'), ('Entregado'), ('Cancelado')
ON CONFLICT DO NOTHING;

-- ENVIOS
CREATE TABLE IF NOT EXISTS envios (
  id_envio SERIAL PRIMARY KEY,
  id_pedido INTEGER NOT NULL REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
  id_transportista INTEGER NOT NULL REFERENCES transportistas(id_transportista),
  id_ruta INTEGER REFERENCES rutas(id_ruta),
  codigo_seguimiento VARCHAR(20) UNIQUE NOT NULL,
  fecha_salida TIMESTAMP,
  fecha_estimada TIMESTAMP,
  id_estado_actual INTEGER REFERENCES estados_envio(id_estado)
);

-- RASTREO_ENVIO
CREATE TABLE IF NOT EXISTS rastreo_envio (
  id_rastreo SERIAL PRIMARY KEY,
  id_envio INTEGER NOT NULL REFERENCES envios(id_envio) ON DELETE CASCADE,
  id_estado INTEGER NOT NULL REFERENCES estados_envio(id_estado),
  ubicacion VARCHAR(120),
  descripcion TEXT,
  registrado_en TIMESTAMP NOT NULL DEFAULT now()
);

-- ============================
--  Trigger y función
-- ============================

CREATE OR REPLACE FUNCTION actualizar_estado_actual()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE envios SET id_estado_actual = NEW.id_estado WHERE id_envio = NEW.id_envio;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tg_actualiza_estado ON rastreo_envio;

CREATE TRIGGER tg_actualiza_estado
AFTER INSERT ON rastreo_envio
FOR EACH ROW EXECUTE FUNCTION actualizar_estado_actual();

-- ============================
--  Vista de consulta rápida
-- ============================

CREATE OR REPLACE VIEW v_estado_actual AS
SELECT e.id_envio,
       e.codigo_seguimiento,
       ee.nombre AS estado,
       e.id_estado_actual
FROM envios e
LEFT JOIN estados_envio ee ON e.id_estado_actual = ee.id_estado;
