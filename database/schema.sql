-- backend/database/schema.sql
-- Ejecuta este script completo en MySQL Workbench (o `mysql -u root -p < schema.sql`)
-- Crea la base de datos, las tablas y los datos de ejemplo (los mismos que ya usaba el frontend en memoria).

CREATE DATABASE IF NOT EXISTS intermodalflow
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE intermodalflow;

-- ── usuarios ────────────────────────────────────────────────────────────
CREATE TABLE usuarios (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  usuario       VARCHAR(120) NOT NULL UNIQUE,
  clave_hash    VARCHAR(60)  NOT NULL,
  nombre        VARCHAR(120) NOT NULL,
  rol           ENUM('cliente', 'admin') NOT NULL
);

-- Contraseñas: cliente123 / admin123 (ya hasheadas con bcrypt, 10 rounds)
INSERT INTO usuarios (usuario, clave_hash, nombre, rol) VALUES
  ('cliente@intermodalflow.com', '$2a$10$xeY9N.Ddqw3hK/hperEkOOY13JgztEPADBJFdmkyssKJ6YU5BemMW', 'Empresa Cliente SAC', 'cliente'),
  ('admin@intermodalflow.com',   '$2a$10$afGtvuoCf4s7jaC8sB25VOqC4lkhR9YoFCuDhgtzDhkILStKiedze', 'Administrador',        'admin');

-- ── despachos ───────────────────────────────────────────────────────────
CREATE TABLE despachos (
  codigo  VARCHAR(20) PRIMARY KEY,
  ruta    VARCHAR(160) NOT NULL,
  estado  ENUM('En tránsito', 'En almacén', 'Cargando', 'Entregado') NOT NULL
);

INSERT INTO despachos (codigo, ruta, estado) VALUES
  ('DSP-1001', 'Lima → Arequipa',   'En tránsito'),
  ('DSP-1002', 'Callao → Trujillo', 'En almacén'),
  ('DSP-1003', 'Lima → Cusco',      'Cargando'),
  ('DSP-1004', 'Piura → Lima',      'Entregado'),
  ('DSP-1005', 'Lima → Trujillo',   'Entregado');

-- ── incidencias ─────────────────────────────────────────────────────────
CREATE TABLE incidencias (
  codigo                VARCHAR(20) PRIMARY KEY,
  despacho_relacionado  VARCHAR(20) NOT NULL,
  tipo                  ENUM('Retraso', 'Daño en carga', 'Documentación', 'Otro') NOT NULL,
  descripcion           TEXT NOT NULL,
  estado                ENUM('Abierta', 'En proceso', 'Resuelta') NOT NULL DEFAULT 'Abierta',
  FOREIGN KEY (despacho_relacionado) REFERENCES despachos(codigo)
);

INSERT INTO incidencias (codigo, despacho_relacionado, tipo, descripcion, estado) VALUES
  ('INC-001', 'DSP-1001', 'Retraso',       'La carga salió 3 horas tarde del almacén de origen.', 'En proceso'),
  ('INC-002', 'DSP-1002', 'Documentación', 'Falta la guía de remisión firmada.',                    'Abierta'),
  ('INC-003', 'DSP-1004', 'Daño en carga', 'Se detectó humedad en dos cajas al momento de la entrega.', 'Resuelta');

-- ── alertas ─────────────────────────────────────────────────────────────
CREATE TABLE alertas (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  mensaje  VARCHAR(255) NOT NULL,
  tipo     ENUM('warning', 'info', 'success') NOT NULL,
  fecha    DATE NOT NULL
);

INSERT INTO alertas (mensaje, tipo, fecha) VALUES
  ('El despacho DSP-1001 presenta un retraso de 3 horas.', 'warning', '2026-07-01'),
  ('El despacho DSP-1004 fue entregado correctamente.',    'success', '2026-06-28'),
  ('Nueva ruta disponible: Lima → Piura.',                  'info',    '2026-06-25');

-- ── contenedores ────────────────────────────────────────────────────────
CREATE TABLE contenedores (
  codigo     VARCHAR(20) PRIMARY KEY,
  tipo       ENUM('Seco', 'Refrigerado', 'Cisterna') NOT NULL,
  estado     ENUM('Disponible', 'En uso', 'Mantenimiento') NOT NULL,
  ubicacion  VARCHAR(80) NOT NULL
);

INSERT INTO contenedores (codigo, tipo, estado, ubicacion) VALUES
  ('CNT-2001', 'Seco',        'En uso',        'Callao'),
  ('CNT-2002', 'Refrigerado', 'Disponible',    'Lima'),
  ('CNT-2003', 'Cisterna',    'Mantenimiento', 'Trujillo');

-- ── usuario de aplicación dedicado ──────────────────────────────────────
-- No uses 'root' desde el backend: crea un usuario con permisos solo sobre esta base.
CREATE USER IF NOT EXISTS 'if_app'@'localhost' IDENTIFIED BY 'CambiaEstaClave123!';
GRANT ALL PRIVILEGES ON intermodalflow.* TO 'if_app'@'localhost';
FLUSH PRIVILEGES;
