import { create } from 'zustand';

export interface User {
  _id: string;
  name: string;
  surname: string;
  email: string;
  color?: string;
  image?: string;
  about?: string;
  boards?: string[];
}

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearAuth: () => set({ user: null }),
}));
