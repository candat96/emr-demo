export type UserRole =
  | 'doctor'
  | 'nurse'
  | 'pharmacist'
  | 'lab_tech'
  | 'radiologist'
  | 'admin'
  | 'manager'
  | 'director';

export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  roles: UserRole[];
  tenantId: string;
  avatarUrl?: string;
  department?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export interface LoginRequest {
  username: string;
  password: string;
  tenantId: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}
