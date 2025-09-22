"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  authService,
  User,
  LoginDto,
  RegisterDto,
} from "../services/auth.service";
import { toast } from "react-hot-toast";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Initialize auth state on mount
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);

      // Check if user is already authenticated
      if (authService.isAuthenticated()) {
        const currentUser = authService.getCurrentUser();
        if (currentUser) {
          setUser(currentUser);

          // Validate token and refresh user data
          const isValid = await authService.validateToken();
          if (!isValid) {
            // Token is invalid, clear auth state
            setUser(null);
            router.push("/auth/login");
          }
        }
      }
    } catch (error) {
      console.error("Auth initialization error:", error);
      setError("Erreur d'initialisation de l'authentification");
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginDto) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.login(credentials);

      if (response.success && response.data) {
        setUser(response.data.user);
        toast.success("Connexion réussie !");
        router.push("/dashboard");
        return { success: true };
      } else {
        const errorMessage = response.message || "Erreur de connexion";
        setError(errorMessage);
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erreur de connexion";
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterDto) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.register(userData);

      if (response.success && response.data) {
        setUser(response.data.user);
        toast.success("Inscription réussie !");
        router.push("/dashboard");
        return { success: true };
      } else {
        const errorMessage = response.message || "Erreur d'inscription";
        setError(errorMessage);
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erreur d'inscription";
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      setUser(null);
      setError(null);
      toast.success("Déconnexion réussie");
    } catch (error) {
      console.error("Logout error:", error);
      // Even if logout fails, clear local state
      setUser(null);
      setError(null);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshProfile = async () => {
    try {
      const updatedUser = await authService.refreshProfile();
      if (updatedUser) {
        setUser(updatedUser);
      }
      return updatedUser;
    } catch (error) {
      console.error("Refresh profile error:", error);
      return null;
    }
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const forgotPassword = async (email: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.forgotPassword({ email });

      if (response.success) {
        toast.success("Email de réinitialisation envoyé !");
        return { success: true };
      } else {
        const errorMessage = response.message || "Erreur lors de l'envoi";
        setError(errorMessage);
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erreur lors de l'envoi";
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.resetPassword({ token, newPassword });

      if (response.success) {
        toast.success("Mot de passe réinitialisé avec succès !");
        router.push("/auth/login");
        return { success: true };
      } else {
        const errorMessage = response.message || "Erreur de réinitialisation";
        setError(errorMessage);
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erreur de réinitialisation";
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // State
    user,
    isLoading,
    error,
    isAuthenticated: !!user,
    token: authService.getToken(),

    // Actions
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    refreshProfile,
    updateUser: updateUserProfile,
    clearError,

    // Computed properties
    isAdmin: user?.role === "ADMIN",
    isUser: user?.role === "USER",
    hasPermission: (permission: string) => {
      // This would depend on your permission system
      return user?.role === "ADMIN" || user?.role === "USER";
    },
  };
}

export function useRequireAuth(requiredRole?: "ADMIN" | "USER") {
  const { isAuthenticated, user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Redirect if not authenticated
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    // Check role-based access
    if (requiredRole && user?.role !== requiredRole && user?.role !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
  }, [isAuthenticated, user, isLoading, requiredRole, router]);

  return {
    isAllowed:
      isAuthenticated &&
      (!requiredRole || user?.role === requiredRole || user?.role === "ADMIN"),
    isLoading,
  };
}

export function useAuthGuard() {
  const { isAuthenticated, isLoading } = useAuth();

  return {
    isAuthenticated,
    isLoading,
    isGuest: !isAuthenticated && !isLoading,
  };
}
