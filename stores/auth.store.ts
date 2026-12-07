import axios from "axios";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { api } from "@/services/api/api";
import { authService } from "@/services/auth.service";
import type {
  LoginPayload,
  OtpVerificationPayload,
  RegisterPayload,
  User,
} from "@/types/auth.types";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  verifyOtp: (payload: OtpVerificationPayload) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

type PersistedAuthState = Pick<
  AuthState,
  "user" | "token" | "isAuthenticated"
>;

export const useAuthStore = create<AuthState>()(
  persist<AuthState, [], [], PersistedAuthState>(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      isInitialized: false,

      login: async (payload) => {
        set({ isLoading: true });

        try {
          const response = await authService.login(payload);
          const token =
            response.access_token ?? response.accessToken ?? response.token ?? null;

          set({
            user: response.user,
            token,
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
            const token =
              response.access_token ??
              response.accessToken ??
              response.token ??
              null;

            set({
              user: response.user,
              token,
              isAuthenticated: true,
            });
          }
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        set({ isLoading: true });

        try {
          await authService.logout();

          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        } finally {
          set({ isLoading: false });
        }
      },

      initialize: async () => {
        if (get().isInitialized || get().isLoading) return;

        set({ isLoading: true });

        try {
          const user = await authService.getProfile();

          set({
            user,
            isAuthenticated: true,
          });
        } catch (error: unknown) {
          if (axios.isAxiosError(error) && error.response?.status === 401) {
            set({
              user: null,
              token: null,
              isAuthenticated: false,
            });
          } else {
            console.error("Unable to restore the authentication session:", error);
          }
        } finally {
          set({
            isInitialized: true,
            isLoading: false,
          });
        }
      },
    }),
    {
      name: "2morrow-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});