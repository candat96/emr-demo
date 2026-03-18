import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TenantConfig } from '@/types/common';

interface TenantState {
  tenant: TenantConfig | null;
  isLoading: boolean;

  setTenant: (tenant: TenantConfig) => void;
  setLoading: (loading: boolean) => void;
  clearTenant: () => void;
}

export const useTenantStore = create<TenantState>()(
  persist(
    (set) => ({
      tenant: null,
      isLoading: false,

      setTenant: (tenant) => set({ tenant, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
      clearTenant: () => set({ tenant: null }),
    }),
    {
      name: 'emr-tenant-storage',
      partialize: (state) => ({
        tenant: state.tenant,
      }),
    },
  ),
);
