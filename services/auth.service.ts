import { api } from "./api/api";
import type {
  AuthResponse,
  LoginPayload,
  OtpVerificationPayload,
  RegistrationResponse,
  RegisterPayload,
  User,
} from "@/types/auth.types";

export const authService = {
  register: async (payload: RegisterPayload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("email", payload.email);
    formData.append("password", payload.password);
    formData.append("phone", payload.phone);

    const { data } = await api.post<RegistrationResponse>(
      "/auth/register",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return data;
  },

  verifyOtp: async (payload: OtpVerificationPayload) => {
    const { data } = await api.post<RegistrationResponse>(
      "/auth/verify-otp",
      payload
    );

    return data;
  },

  login: async (payload: LoginPayload) => {
    const { data } = await api.post<AuthResponse>(
      "/auth/login",
      payload
    );

    return data;
  },

  forgotPassword: async (email: string) => {
    const { data } = await api.post("/auth/forgot-password", { email });

    return data;
  },

  resetPassword: async (payload: {
    email: string;
    token: string;
    password: string;
  }) => {
    const { data } = await api.post("/auth/reset-password", payload);

    return data;
  },

  getProfile: async () => {
    const { data } = await api.get<User>("/admin/me");

    return data;
  },

  logout: async () => {
    const { data } = await api.post("/v1/auth/logout");

    return data;
  },
};