import { apiClient } from '@/lib/api';
import type { LoginRequest, LoginResponse } from '@/types/auth';
import type { ApiResponse } from '@/types/common';

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', data);
  return response.data.data;
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post('/auth/logout');
  } catch {
    // Logout should always succeed on client side
  }
}

export async function refreshToken(refreshToken: string): Promise<LoginResponse> {
  const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/refresh', {
    refreshToken,
  });
  return response.data.data;
}
