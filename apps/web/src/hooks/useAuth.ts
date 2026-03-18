'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { login as loginApi, logout as logoutApi } from '@/lib/auth';
import type { LoginRequest, UserRole } from '@/types/auth';

export function useAuth() {
  const router = useRouter();
  const { user, tokens, isAuthenticated, setAuth, logout: clearAuth } = useAuthStore();

  const login = useCallback(
    async (data: LoginRequest) => {
      const response = await loginApi(data);
      setAuth(response.user, response.tokens);
      router.push('/');
    },
    [setAuth, router],
  );

  const logout = useCallback(async () => {
    await logoutApi();
    clearAuth();
    router.push('/login');
  }, [clearAuth, router]);

  const hasRole = useCallback(
    (role: UserRole): boolean => {
      return user?.roles.includes(role) ?? false;
    },
    [user],
  );

  const hasAnyRole = useCallback(
    (...roles: UserRole[]): boolean => {
      return roles.some((r) => user?.roles.includes(r));
    },
    [user],
  );

  return {
    user,
    tokens,
    isAuthenticated,
    login,
    logout,
    hasRole,
    hasAnyRole,
    isDoctor: hasRole('doctor'),
    isNurse: hasRole('nurse'),
    isPharmacist: hasRole('pharmacist'),
    isAdmin: hasRole('admin'),
    isManager: hasRole('manager'),
    isDirector: hasRole('director'),
  };
}
