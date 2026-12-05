import { create } from "zustand";
import { authService } from "@/services/auth.service";
import type {
  LoginPayload,
  OtpVerificationPayload,
  RegisterPayload,
  User,
} from "@/types/auth.types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  verifyOtp: (payload: OtpVerificationPayload) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,

  login: async (payload) => {
    set({ isLoading: true });

    try {
      const response = await authService.login(payload);

      set({
        user: response.user,
        isAuthenticated: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (payload) => {
    set({ isLoading: true });

    try {
      await authService.register(payload);
    } finally {
      set({ isLoading: false });
    }
  },

  verifyOtp: async (payload) => {
    set({ isLoading: true });

    try {
      const response = await authService.verifyOtp(payload);

      if (response.user) {
        set({
          user: response.user,
          isAuthenticated: true,
        });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } finally {
      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },

  initialize: async () => {
    try {
      const user = await authService.getProfile();

      set({
        user,
        isAuthenticated: true,
      });
    } catch {
      set({
        user: null,
        isAuthenticated: false,
      });
    } finally {
      set({ isInitialized: true });
    }
  },
}));