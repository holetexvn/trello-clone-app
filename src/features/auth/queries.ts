import { tokenStore } from '@/lib/token';
import { useQuery } from '@tanstack/react-query';
import { authApi } from './api';
import { useAuthStore } from './store';

export const authKeys = { me: ['auth', 'me'] };

export function useBootstrapAuth() {
  const hasToken = !!tokenStore.getAccess();

  const query = useQuery({
    queryKey: authKeys.me,
    queryFn: async () => {
      const user = await authApi.me();
      useAuthStore.getState().setUser(user);
      return user;
    },
    enabled: hasToken,
    retry: false,
    staleTime: Infinity
  });

  return { isBootstrapping: hasToken && query.isLoading};
}
