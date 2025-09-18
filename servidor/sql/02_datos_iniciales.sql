-- =========================
-- Datos iniciales de prueba
-- =========================

-- CLIENTES
INSERT INTO clientes (nombre, email, telefono, direccion) VALUES
('Acme S.A.', 'ventas@acme.com', '3001112233', 'Calle 123, Bogotá'),
('Distribuciones Andinas', 'contacto@andinas.co', '3114445566', 'Cra 45 #10-20, Medellín'),
('Juan Pérez', 'juanperez@mail.com', '3207778899', 'Av. Siempre Viva 742, Cali')
ON CONFLICT DO NOTHING;

-- PRODUCTOS
INSERT INTO productos (nombre, descripcion, precio) VALUES
('Caja pequeña', 'Caja de cartón 30x20x15 cm', 5.00),
('Caja mediana', 'Caja de cartón 50x40x30 cm', 12.50),
('Caja grande', 'Caja de cartón 100x80x60 cm', 25.00),
('Pallet estándar', 'Pallet de madera 1x1.2 m', 50.00)
ON CONFLICT DO NOTHING;

-- TRANSPORTISTAS
INSERT INTO transportistas (nombre, telefono, email) VALUES
('Rápidos S.A.', '3100000000', 'contacto@rapidos.com'),
('LogiExpress', '3201234567', 'info@logiexpress.co')
ON CONFLICT DO NOTHING;

-- RUTAS
INSERT INTO rutas (origen, destino, descripcion) VALUES
('Bogotá', 'Medellín', 'Ruta principal entre capital y Antioquia'),
('Cali', 'Barranquilla', 'Ruta de sur a costa atlántica'),
('Cartagena', 'Santa Marta', 'Ruta costera')
ON CONFLICT DO NOTHING;
