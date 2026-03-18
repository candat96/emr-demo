// ============================================================
// Module 10: Administration — Type Definitions
// ============================================================

export type UserStatus = 'active' | 'inactive' | 'locked' | 'pending';

export type RoleType =
  | 'doctor'
  | 'nurse'
  | 'pharmacist'
  | 'lab_tech'
  | 'radiologist'
  | 'admin'
  | 'manager'
  | 'director';

export interface SystemUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatar?: string;
  roles: RoleType[];
  departmentId: string;
  departmentName: string;
  status: UserStatus;
  title?: string;
  licenseNumber?: string;
  lastLoginAt?: string;
  loginCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Permission {
  id: string;
  code: string;
  name: string;
  description: string;
  module: string;
  group: string;
}

export interface PermissionGroup {
  id: string;
  name: string;
  code: string;
  permissions: Permission[];
}

export interface RolePermissionMap {
  [roleType: string]: {
    [permissionCode: string]: boolean;
  };
}

export type DepartmentStatus = 'active' | 'inactive';

export interface Department {
  id: string;
  name: string;
  code: string;
  headOfDepartment?: string;
  headOfDepartmentId?: string;
  phone?: string;
  staffCount: number;
  status: DepartmentStatus;
  parentId?: string;
  children?: Department[];
  createdAt: string;
}

export type AuditAction =
  | 'login'
  | 'logout'
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'config'
  | 'export'
  | 'denied';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: RoleType;
  action: AuditAction;
  module: string;
  resource: string;
  resourceId?: string;
  description: string;
  ipAddress: string;
  result: 'success' | 'failure';
  details?: {
    before?: Record<string, unknown>;
    after?: Record<string, unknown>;
  };
}

export type SettingCategory =
  | 'general'
  | 'email'
  | 'notification'
  | 'security'
  | 'backup';

export interface SystemSetting {
  key: string;
  value: string;
  label: string;
  description: string;
  category: SettingCategory;
  type: 'text' | 'number' | 'boolean' | 'select' | 'color' | 'textarea';
  options?: { label: string; value: string }[];
}

export interface TenantBranding {
  name: string;
  logo?: string;
  primaryColor: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxCode?: string;
}

export interface TenantConfig {
  id: string;
  slug: string;
  branding: TenantBranding;
  enabledModules: string[];
  maxUsers: number;
  currentUsers: number;
  plan: 'basic' | 'standard' | 'premium';
  licenseExpiryDate: string;
  createdAt: string;
}

// Form input types
export interface UserFormInput {
  fullName: string;
  email: string;
  phone: string;
  roles: RoleType[];
  departmentId: string;
  title?: string;
  licenseNumber?: string;
  tempPassword?: string;
}

export interface DepartmentFormInput {
  name: string;
  code: string;
  headOfDepartmentId?: string;
  phone?: string;
  parentId?: string;
  status: DepartmentStatus;
}

// Dashboard stats
export interface AdminDashboardStats {
  totalUsers: number;
  activeUsers: number;
  lockedUsers: number;
  totalDepartments: number;
  loginToday: number;
  pendingAlerts: number;
}

export interface LoginActivityData {
  date: string;
  count: number;
}

export interface UsersByRoleData {
  role: RoleType;
  count: number;
}
