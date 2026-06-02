import type { Tenant } from '../modules/tenants/interfaces/tenants.interfaces';
import type { JwtPayload } from '../modules/auth/interfaces/auth.interfaces';

declare global {
  namespace Express {
    interface Request {
      tenant?: Tenant;
      user?: JwtPayload;
    }
  }
}
