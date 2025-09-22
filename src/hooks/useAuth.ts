"use client";

import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "../store";
import { logout, updateUser, User } from "../store/slices/authSlice";
import { useLogout } from "../services/authService";

export function useAuth() {
  const dispatch = useDispatch();
  const router = useRouter();
  const logoutMutation = useLogout();

  const { user, token, refreshToken, isAuthenticated, isLoading, error } =
    useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      // Even if the API call fails, we should clear local state
      console.error("Logout API call failed:", error);
    } finally {
      // Clear local state regardless of API response
      dispatch(logout());
      router.push("/auth/login");
    }
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (user) {
      dispatch(updateUser(updates));
    }
  };

  const clearError = () => {
    // This would need to be implemented in the auth slice
    // For now, we'll just dispatch a generic action
  };

  return {
    user,
    token,
    refreshToken,
    isAuthenticated,
    isLoading,
    error,
    logout: handleLogout,
    updateUser: updateUserProfile,
    clearError,
    isAdmin: user?.role === "admin",
    isAccountant: user?.role === "accountant",
    isUser: user?.role === "user",
    hasPermission: (permission: string) => {
      return user?.permissions?.includes(permission) || user?.role === "admin";
    },
  };
}

export function useRequireAuth(requiredRole?: "admin" | "accountant" | "user") {
  const { isAuthenticated, user, isLoading } = useAuth();
  const router = useRouter();

  // Redirect if not authenticated
  if (!isLoading && !isAuthenticated) {
    router.push("/auth/login");
    return { isAllowed: false, isLoading };
  }

  // Check role-based access
  if (requiredRole && user?.role !== requiredRole && user?.role !== "admin") {
    router.push("/dashboard");
    return { isAllowed: false, isLoading };
  }

  return { isAllowed: true, isLoading };
}

export function useAuthGuard() {
  const { isAuthenticated, isLoading } = useAuth();

  return {
    isAuthenticated,
    isLoading,
    isGuest: !isAuthenticated && !isLoading,
  };
}
