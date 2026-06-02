import { hash } from 'bcryptjs';

import { pool } from '@config/db.config';

const seed = async (): Promise<void> => {
  const { rows } = await pool.query<{ one: number }>(
    'SELECT 1 AS one FROM users LIMIT 1',
  );

  if (rows.length > 0) {
    console.log('Seed omitido: ya existen usuarios.');
    await pool.end();
    return;
  }

  const pwdHash = await hash('concept123', 10);

  await pool.query(
    `INSERT INTO users (tenant_id, email, password_hash, role) VALUES
      ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'admin@acme.com',   $1, 'ADMIN'),
      ('a3f5b2c1-4e7d-4f9a-b8e2-1c6d3f7a9b0e', 'user@acme.com',    $1, 'USER'),
      ('c7e2d4f1-8b3a-4c6e-9f0d-2a5e7b1c3d8f', 'admin@globex.com', $1, 'ADMIN'),
      ('c7e2d4f1-8b3a-4c6e-9f0d-2a5e7b1c3d8f', 'user@globex.com',  $1, 'USER')`,
    [pwdHash],
  );

  console.log('✓ Seed completado. Contraseña de todos: concept123');
  await pool.end();
};

seed().catch((err) => {
  console.error('✗ Error en seed:', err);
  process.exit(1);
});
