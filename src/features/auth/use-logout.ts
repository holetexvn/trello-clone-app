import { tokenStore } from '@/lib/token';
import { useAuthStore } from './store';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authApi } from './api';

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const finish = () => {
    tokenStore.clear();
    useAuthStore.getState().clearAuth();
    queryClient.clear();
    navigate({ to: '/login' });
  };

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSettled: finish,
  });

  return {
    logout: () => logoutMutation.mutate(),
    isPending: logoutMutation.isPending,
  };
}
