'use client';

import { useTenantStore } from '@/stores/tenantStore';

export function useTenant() {
  const { tenant, isLoading } = useTenantStore();

  return {
    tenant,
    isLoading,
    tenantId: tenant?.id ?? null,
    tenantName: tenant?.name ?? '',
    tenantSlug: tenant?.slug ?? '',
    logoUrl: tenant?.logoUrl ?? null,
    primaryColor: tenant?.primaryColor ?? '#1677ff',
    enabledModules: tenant?.modules ?? [],
    locale: tenant?.locale ?? 'vi',
    timezone: tenant?.timezone ?? 'Asia/Ho_Chi_Minh',
    isModuleEnabled: (module: string) => tenant?.modules.includes(module) ?? false,
  };
}
