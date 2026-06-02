import { Request, Response, NextFunction } from 'express';
import { tenantService } from '@modules/tenants/tenants.service';

export const identifyTenant = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const tenantId = req.headers['x-tenant-id'];

  if (!tenantId || typeof tenantId !== 'string') {
    res.status(400).json({ error: 'La cabecera X-Tenant-ID es obligatoria.' });
    return;
  }

  const tenant = await tenantService.findById(tenantId);

  if (!tenant) {
    res.status(404).json({ error: 'Tenant no encontrado.' });
    return;
  }

  req.tenant = tenant;

  next();
};
