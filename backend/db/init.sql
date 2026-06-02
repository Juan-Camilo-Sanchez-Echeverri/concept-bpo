-- ============================================================
-- Schema multi-tenant
-- ============================================================

CREATE TABLE IF NOT EXISTS tenants (
  id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        VARCHAR(100) UNIQUE NOT NULL,
  name        VARCHAR(255) NOT NULL,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id     UUID         NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  email         VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'USER' CHECK (role IN ('ADMIN', 'USER')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  UNIQUE (tenant_id, email)
);

CREATE TABLE IF NOT EXISTS records (
  id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   UUID         NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_tenant   ON users(tenant_id);
CREATE INDEX IF NOT EXISTS idx_records_tenant ON records(tenant_id);

-- ── Seed ─────────────────────────────────────────────────────

INSERT INTO tenants (id, slug, name) VALUES
  ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'acme',   'ACME Corporation'),
  ('c7e2d4f1-8b3a-4c6e-9f0d-2a5e7b1c3d8f', 'globex', 'Globex Inc')
ON CONFLICT DO NOTHING;

-- Usuarios creados por src/seed.ts (hashes bcrypt en runtime)

INSERT INTO records (tenant_id, name, description) VALUES
  ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'Contrato Alpha',    'Contrato marco con proveedor principal'),
  ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'Proyecto Beta',     'Desarrollo de plataforma interna'),
  ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'Factura #001',      'Pago servicios de hosting Q1'),
  ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'Reunión Directiva', 'Acta reunión enero 2025'),
  ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'Soporte Técnico',   'Incidente crítico servidor producción'),
  ('c7e2d4f1-8b3a-4c6e-9f0d-2a5e7b1c3d8f', 'Plan de Expansión', 'Estrategia mercado LATAM 2025'),
  ('c7e2d4f1-8b3a-4c6e-9f0d-2a5e7b1c3d8f', 'Presupuesto Q2',    'Aprobación de gastos Q2'),
  ('c7e2d4f1-8b3a-4c6e-9f0d-2a5e7b1c3d8f', 'Convenio Globex',   'Acuerdo con socio estratégico')
ON CONFLICT DO NOTHING;
