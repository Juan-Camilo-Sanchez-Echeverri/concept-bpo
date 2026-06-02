import { pool } from '@config/db.config';

import { Record, PaginatedResult } from './interfaces/records.interfaces';

class RecordsService {
  async findAllByTenant(
    tenantId: string,
    limit: number,
    offset: number,
  ): Promise<PaginatedResult> {
    const [dataResult, countResult] = await Promise.all([
      pool.query<Record>(
        `SELECT id, tenant_id, name, description, created_at
         FROM records
         WHERE tenant_id = $1
         ORDER BY created_at DESC
         LIMIT $2 OFFSET $3`,
        [tenantId, limit, offset],
      ),
      pool.query<{ count: string }>(
        'SELECT COUNT(*) AS count FROM records WHERE tenant_id = $1',
        [tenantId],
      ),
    ]);

    return {
      data: dataResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
      limit,
      offset,
    };
  }

  async create(
    tenantId: string,
    name: string,
    description: string,
  ): Promise<Record> {
    const { rows } = await pool.query<Record>(
      `INSERT INTO records (tenant_id, name, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [tenantId, name, description],
    );

    return rows[0];
  }
}

export const recordsService = new RecordsService();
