import { apiClient, ApiResponse } from "../lib/api";

// User interface matching backend
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isEmailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Auth DTOs matching backend
export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  confirmPassword: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  newPassword: string;
}

// Auth response interfaces
export interface AuthResponse {
  user: User;
  token: string;
}

export type LoginResponse = AuthResponse;
export type RegisterResponse = AuthResponse;

class AuthService {
  private readonly baseUrl = "/auth";

  /**
   * Register a new user
   */
  async register(data: RegisterDto): Promise<ApiResponse<RegisterResponse>> {
    try {
      const response = await apiClient.post<RegisterResponse>(
        `${this.baseUrl}/register`,
        data
      );

      // Store token if registration successful
      if (response.success && response.data?.token) {
        apiClient.setAuthToken(response.data.token);
        this.setUser(response.data.user);
      }

      return response;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  }

  /**
   * Login user
   */
  async login(data: LoginDto): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await apiClient.post<LoginResponse>(
        `${this.baseUrl}/login`,
        data
      );

      // Store token if login successful
      if (response.success && response.data?.token) {
        apiClient.setAuthToken(response.data.token);
        this.setUser(response.data.user);
      }

      return response;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      // Clear token and user data
      apiClient.clearAuthToken();
      this.clearUser();

      // Redirect to login page
      if (typeof window !== "undefined") {
        window.location.href = "/auth/login";
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  /**
   * Get current user profile
   */
  async getProfile(): Promise<ApiResponse<User>> {
    try {
      const response = await apiClient.get<User>(`${this.baseUrl}/profile`);

      // Update stored user data
      if (response.success && response.data) {
        this.setUser(response.data);
      }

      return response;
    } catch (error) {
      console.error("Get profile error:", error);
      throw error;
    }
  }

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordDto): Promise<ApiResponse<any>> {
    try {
      return await apiClient.post(`${this.baseUrl}/forgot-password`, data);
    } catch (error) {
      console.error("Forgot password error:", error);
      throw error;
    }
  }

  /**
   * Reset password with token
   */
  async resetPassword(data: ResetPasswordDto): Promise<ApiResponse<any>> {
    try {
      return await apiClient.post(`${this.baseUrl}/reset-password`, data);
    } catch (error) {
      console.error("Reset password error:", error);
      throw error;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window === "undefined") return false;

    const token = localStorage.getItem("auth_token");
    const user = localStorage.getItem("user");

    return !!(token && user);
  }

  /**
   * Get current user from localStorage
   */
  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null;

    try {
      const userStr = localStorage.getItem("user");
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  }

  /**
   * Get auth token
   */
  getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("auth_token");
  }

  /**
   * Store user data in localStorage
   */
  private setUser(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }

  /**
   * Clear user data from localStorage
   */
  private clearUser(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
    }
  }

  /**
   * Refresh user profile
   */
  async refreshProfile(): Promise<User | null> {
    try {
      const response = await this.getProfile();
      return response.success ? response.data || null : null;
    } catch (error) {
      console.error("Error refreshing profile:", error);
      return null;
    }
  }

  /**
   * Validate token by making a profile request
   */
  async validateToken(): Promise<boolean> {
    try {
      const response = await this.getProfile();
      return response.success;
    } catch (error) {
      // Token is invalid, clear auth data
      this.logout();
      return false;
    }
  }
}

// Create and export singleton instance
export const authService = new AuthService();
