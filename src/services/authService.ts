import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import BaseMethods from "./baseMethods";
import { authUrls, userManagementUrls } from "./urls";

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: "admin" | "accountant" | "user";
}

interface AuthResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: "admin" | "accountant" | "user";
    businessId?: string;
    tenantId?: string;
    isActive: boolean;
    permissions: string[];
  };
  token: string;
  refreshToken: string;
}

// Static methods following cartevo pattern
export class AuthService {
  static login = (info: { email: string; password: string }) =>
    BaseMethods.postRequest(authUrls.LOGIN, info, false);

  static logout = (token?: string) =>
    BaseMethods.postRequest(authUrls.LOGOUT, {}, true, undefined, token);

  static register = (info: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: "admin" | "accountant" | "user";
  }) => BaseMethods.postRequest(authUrls.REGISTER, info, false);

  static refreshToken = (info: { refreshToken: string }) =>
    BaseMethods.postRequest(authUrls.REFRESH_TOKEN, info, false);

  static forgotPassword = (info: { email: string }) =>
    BaseMethods.postRequest(authUrls.FORGOT_PASSWORD, info, false);

  static resetPassword = (info: { token: string; password: string }) =>
    BaseMethods.postRequest(authUrls.RESET_PASSWORD, info, false);

  static verifyOtp = (info: any) =>
    BaseMethods.postRequest(authUrls.VERIFY_OTP, info, false);

  static createAccount = (info: any) =>
    BaseMethods.postRequest(authUrls.CREATE_ACCOUNT, info, false);

  static registerStep1 = (info: any) =>
    BaseMethods.postFileRequest(authUrls.REGISTER_STEP1, info, false);

  static registerStep2 = (info: any) =>
    BaseMethods.postFileRequest(authUrls.REGISTER_STEP2, info, false);

  static registerUser = (info: any) =>
    BaseMethods.postRequest(userManagementUrls.REGISTER_USER, info, false);

  static loginWithCompany = (info: any) =>
    BaseMethods.postRequest(authUrls.LOGIN_WITH_COMPANY, info, false);

  static acceptInvitation = (info: any) =>
    BaseMethods.postRequest(userManagementUrls.ACCEPT_INVITATION, info, false);
}

// API functions for React Query
const loginUser = async (credentials: LoginRequest): Promise<AuthResponse> => {
  const response = await AuthService.login(credentials);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }
  return response.json();
};

const registerUser = async (
  userData: RegisterRequest
): Promise<AuthResponse> => {
  const response = await AuthService.register(userData);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Registration failed");
  }
  return response.json();
};

const refreshTokenFn = async (
  refreshToken: string
): Promise<{ token: string; refreshToken: string }> => {
  const response = await AuthService.refreshToken({ refreshToken });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Token refresh failed");
  }
  return response.json();
};

const logoutUser = async (): Promise<void> => {
  const response = await AuthService.logout();
  if (!response.ok) {
    throw new Error("Logout failed");
  }
};

const forgotPasswordFn = async (
  email: string
): Promise<{ message: string }> => {
  const response = await AuthService.forgotPassword({ email });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Password reset request failed");
  }
  return response.json();
};

const resetPasswordFn = async (
  token: string,
  password: string
): Promise<{ message: string }> => {
  const response = await AuthService.resetPassword({ token, password });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Password reset failed");
  }
  return response.json();
};

// React Query hooks
export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log("[AuthService] Login successful for user:", data.user.email);
      console.log("[AuthService] Tokens received and stored");
      // Store tokens in localStorage or secure storage
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
      console.log("[AuthService] Authentication tokens stored in localStorage");
    },
    onError: (error) => {
      console.error("[AuthService] Login failed:", error);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      console.log(
        "[AuthService] Registration successful for user:",
        data.user.email
      );
      console.log("[AuthService] User registered with role:", data.user.role);
      console.log("[AuthService] Tokens received and stored");
      // Store tokens in localStorage or secure storage
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
      console.log("[AuthService] Authentication tokens stored in localStorage");
    },
    onError: (error) => {
      console.error("[AuthService] Registration failed:", error);
    },
  });
};

export const useRefreshToken = () => {
  return useMutation({
    mutationFn: (refreshTokenValue: string) =>
      refreshTokenFn(refreshTokenValue),
    onSuccess: (data: { token: string; refreshToken: string }) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      // Clear stored tokens
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      // Clear all cached data
      queryClient.clear();
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPasswordFn,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({ token, password }: { token: string; password: string }) =>
      resetPasswordFn(token, password),
  });
};

// Utility functions
export const getStoredToken = (): string | null => {
  return localStorage.getItem("token");
};

export const getStoredRefreshToken = (): string | null => {
  return localStorage.getItem("refreshToken");
};

export const clearStoredTokens = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
};
