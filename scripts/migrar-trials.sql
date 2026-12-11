-- ============================================
-- MIGRACIÓN: Trials, Códigos Beta y Límites IA
-- Fecha: 2026-12-12
-- ============================================

-- 1. Modificar tabla abogados: agregar campos de trial y límites
ALTER TABLE abogados ADD COLUMN plan_trial INTEGER DEFAULT 0;
ALTER TABLE abogados ADD COLUMN trial_ends_at TEXT NULL;
ALTER TABLE abogados ADD COLUMN beta_code TEXT NULL;
ALTER TABLE abogados ADD COLUMN beta_expires_at TEXT NULL;
ALTER TABLE abogados ADD COLUMN consultas_ia_usadas INTEGER DEFAULT 0;
ALTER TABLE abogados ADD COLUMN consultas_ia_limite INTEGER DEFAULT 5;
ALTER TABLE abogados ADD COLUMN creditos_disponibles INTEGER DEFAULT 0;
ALTER TABLE abogados ADD COLUMN periodo_inicio TEXT NULL;

-- 2. Crear tabla de códigos beta
CREATE TABLE IF NOT EXISTS codigos_beta (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo TEXT UNIQUE NOT NULL,
  dias_acceso INTEGER DEFAULT 90,
  usos_maximos INTEGER DEFAULT 1,
  usos_actuales INTEGER DEFAULT 0,
  creado_en TEXT DEFAULT (datetime('now'))
);

-- 3. Crear tabla de packs de créditos comprados
CREATE TABLE IF NOT EXISTS packs_creditos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  abogado_id INTEGER NOT NULL,
  cantidad INTEGER NOT NULL,
  precio_pagado INTEGER NOT NULL,
  fecha_compra TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (abogado_id) REFERENCES abogados(id)
);

-- 4. Crear tabla de auditoría de consultas IA
CREATE TABLE IF NOT EXISTS consultas_ia (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  abogado_id INTEGER NOT NULL,
  tipo TEXT NOT NULL,
  tokens_usados INTEGER DEFAULT 0,
  costo_cop INTEGER DEFAULT 0,
  fecha TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (abogado_id) REFERENCES abogados(id)
);

-- 5. Insertar 10 códigos beta iniciales para testers
INSERT INTO codigos_beta (codigo, dias_acceso, usos_maximos) VALUES 
  ('BETA-2026-ABOG01', 90, 1),
  ('BETA-2026-ABOG02', 90, 1),
  ('BETA-2026-ABOG03', 90, 1),
  ('BETA-2026-ABOG04', 90, 1),
  ('BETA-2026-ABOG05', 90, 1),
  ('BETA-2026-ABOG06', 90, 1),
  ('BETA-2026-ABOG07', 90, 1),
  ('BETA-2026-ABOG08', 90, 1),
  ('BETA-2026-ABOG09', 90, 1),
  ('BETA-2026-ABOG10', 90, 1);