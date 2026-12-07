export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  avatar?: string | null;
  avatar_url?: string | null;
  profile_image?: string | null;
  profile_image_url?: string | null;
  profile_picture?: string | null;
  profile_picture_url?: string | null;
  profile_photo?: string | null;
  image?: string | null;
  picture?: string | null;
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
  token?: string;
  access_token?: string;
  accessToken?: string;
}

export interface AuthResponse {
  user: User;
  message?: string;
  token?: string;
  access_token?: string;
  accessToken?: string;
}