import bcrypt from 'bcryptjs';

import jwt, { SignOptions } from 'jsonwebtoken';

import { pool } from '@config/db.config';
import { envs } from '@config/envs.config';

import { UserRole } from '@common/enums/user-role.enum';

import { JwtPayload, LoginResult } from './interfaces/auth.interfaces';

interface UserRow {
  id: string;
  tenant_id: string;
  email: string;
  role: UserRole;
  password_hash: string;
}

class AuthService {
  async login(
    tenantId: string,
    email: string,
    password: string,
  ): Promise<LoginResult> {
    const result = await pool.query<UserRow>(
      'SELECT id, tenant_id, email, role, password_hash FROM users WHERE tenant_id = $1 AND email = $2',
      [tenantId, email],
    );

    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      throw new Error('Credenciales inválidas.');
    }

    const payload: JwtPayload = {
      userId: user.id,
      tenantId: user.tenant_id,
      role: user.role,
      email: user.email,
    };

    const options: SignOptions = {
      expiresIn: envs.jwtExpiresIn as SignOptions['expiresIn'],
    };

    const token = jwt.sign(payload, envs.jwtSecret, options);

    return {
      token,
      user: { id: user.id, email: user.email, role: user.role },
    };
  }
}

export const authService = new AuthService();
