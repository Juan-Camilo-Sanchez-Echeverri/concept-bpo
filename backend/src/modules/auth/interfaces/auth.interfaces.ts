import { UserRole } from '@common/enums/user-role.enum';

export interface JwtPayload {
  userId: string;
  tenantId: string;
  role: UserRole;
  email: string;
}

export interface LoginResult {
  token: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}
