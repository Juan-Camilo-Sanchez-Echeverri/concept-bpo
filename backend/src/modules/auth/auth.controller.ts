import { Request, Response } from 'express';

import { tenantService } from '@modules/tenants/tenants.service';

import { authService } from './auth.service';

class AuthController {
  async login(req: Request, res: Response): Promise<void> {
    if (!req.tenant) {
      res.status(400).json({ error: 'Tenant no especificado.' });
      return;
    }

    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email y contraseña son obligatorios.' });
      return;
    }

    try {
      const result = await authService.login(req.tenant.id, email, password);
      res.json({
        token: result.token,
        user: result.user,
        tenant: {
          id: req.tenant.id,
          slug: req.tenant.slug,
          name: req.tenant.name,
        },
      });
    } catch {
      res.status(401).json({ error: 'Credenciales inválidas.' });
    }
  }

  async getTenantBySlug(req: Request, res: Response): Promise<void> {
    const { slug } = req.params;

    const tenant = await tenantService.findBySlug(slug);

    if (!tenant) {
      res.status(404).json({ error: 'Tenant no encontrado.' });
      return;
    }

    res.json({ id: tenant.id, slug: tenant.slug, name: tenant.name });
  }
}

export const authController = new AuthController();
