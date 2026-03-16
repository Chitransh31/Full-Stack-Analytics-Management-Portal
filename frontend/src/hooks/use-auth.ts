'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import apiClient from '@/lib/api-client';
import { useAuthStore } from '@/stores/auth-store';
import { LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth';

export function useLogin() {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      const { data } = await apiClient.post('/auth/login', credentials);
      return (data.data || data) as AuthResponse;
    },
    onSuccess: (data) => {
      setAuth(data.accessToken, data.user);
      toast.success('Logged in successfully');
      router.push('/dashboard');
    },
    onError: () => {
      toast.error('Invalid email or password');
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const { data: res } = await apiClient.post('/auth/register', data);
      return (res.data || res) as AuthResponse;
    },
    onSuccess: (data) => {
      setAuth(data.accessToken, data.user);
      toast.success('Account created successfully');
      router.push('/dashboard');
    },
    onError: (error: { response?: { data?: { message?: string | string[] } } }) => {
      const msg = error.response?.data?.message;
      toast.error(Array.isArray(msg) ? msg[0] : msg || 'Registration failed');
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const { clearAuth } = useAuthStore();

  return useMutation({
    mutationFn: () => apiClient.post('/auth/logout'),
    onSettled: () => {
      clearAuth();
      router.push('/login');
    },
  });
}
