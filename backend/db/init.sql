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
  ('11111111-1111-1111-1111-111111111111', 'acme',   'ACME Corporation'),
  ('22222222-2222-2222-2222-222222222222', 'globex', 'Globex Inc')
ON CONFLICT DO NOTHING;

-- Usuarios creados por src/seed.ts (hashes bcrypt en runtime)

INSERT INTO records (tenant_id, name, description) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Contrato Alpha',    'Contrato marco con proveedor principal'),
  ('11111111-1111-1111-1111-111111111111', 'Proyecto Beta',     'Desarrollo de plataforma interna'),
  ('11111111-1111-1111-1111-111111111111', 'Factura #001',      'Pago servicios de hosting Q1'),
  ('11111111-1111-1111-1111-111111111111', 'Reunión Directiva', 'Acta reunión enero 2025'),
  ('11111111-1111-1111-1111-111111111111', 'Soporte Técnico',   'Incidente crítico servidor producción'),
  ('22222222-2222-2222-2222-222222222222', 'Plan de Expansión', 'Estrategia mercado LATAM 2025'),
  ('22222222-2222-2222-2222-222222222222', 'Presupuesto Q2',    'Aprobación de gastos Q2'),
  ('22222222-2222-2222-2222-222222222222', 'Convenio Globex',   'Acuerdo con socio estratégico')
ON CONFLICT DO NOTHING;
