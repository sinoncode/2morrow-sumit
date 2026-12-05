export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface OtpVerificationPayload {
  identifier: string;
  type: "email" | "phone";
  otp: string;
}

export interface RegistrationResponse {
  user?: User;
  message?: string;
}

export interface AuthResponse {
  user: User;
  message?: string;
}