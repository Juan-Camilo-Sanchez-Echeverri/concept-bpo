import { Request, Response, NextFunction } from 'express';

import jwt from 'jsonwebtoken';

import { envs } from '@config/envs.config';

import { UserRole } from '@common/enums/user-role.enum';
import { JwtPayload } from '@modules/auth/interfaces/auth.interfaces';

export const checkAuth = (roles?: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = String(req.headers['authorization']);

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer') {
      res.status(401).json({ error: 'Token de autorización requerido.' });
      return;
    }

    try {
      const payload = jwt.verify(token, envs.jwtSecret) as JwtPayload;

      if (req.tenant && payload.tenantId !== req.tenant.id) {
        res.status(403).json({
          error: 'Acceso denegado: el token no corresponde a este tenant.',
        });
        return;
      }

      if (roles && !roles.includes(payload.role)) {
        res
          .status(403)
          .json({ error: 'Permisos insuficientes para esta operación.' });
        return;
      }

      req.user = payload;
      next();
    } catch {
      res.status(401).json({ error: 'Token inválido o expirado.' });
    }
  };
};
