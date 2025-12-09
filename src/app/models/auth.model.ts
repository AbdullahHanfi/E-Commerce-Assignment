export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  userName: string;
}

export interface AuthResponse {
  userName: string;
  email: string;
  token: string;
  expiresOn: Date;
  refreshToken: string;
  refreshTokenExpiration: Date;
  isAuthenticated: boolean;
}

export interface ApiError {
  field: string;
  messages: string[];
}
