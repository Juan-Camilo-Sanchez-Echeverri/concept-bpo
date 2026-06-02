import { pool } from '@config/db.config';
import { Tenant } from './interfaces/tenants.interfaces';

class TenantService {
  async findById(id: string): Promise<Tenant | null> {
    const { rows } = await pool.query<Tenant>(
      'SELECT id, slug, name, created_at FROM tenants WHERE id = $1',
      [id],
    );
    return rows[0] ?? null;
  }

  async findBySlug(slug: string): Promise<Tenant | null> {
    const { rows } = await pool.query<Tenant>(
      'SELECT id, slug, name, created_at FROM tenants WHERE slug = $1',
      [slug],
    );

    return rows[0] ?? null;
  }
}

export const tenantService = new TenantService();
