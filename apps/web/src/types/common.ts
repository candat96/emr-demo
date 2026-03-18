export interface ApiResponse<T> {
  data: T;
  message?: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiError {
  statusCode: number;
  message: string;
  errorCode?: string;
  details?: Record<string, string[]>;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface TenantConfig {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  primaryColor?: string;
  modules: string[];
  locale: 'vi' | 'en';
  timezone: string;
}

export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: MenuItem[];
  roles?: string[];
  module?: string;
}
