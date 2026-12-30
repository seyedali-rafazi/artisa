"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useUserProfile, useLogout } from "@/features/auth/hooks/useAuth";
import { refreshAccessToken } from "@/core/api/client";
import { queryKeys } from "@/core/api/query-keys";
import type { User } from "@/shared/types";

interface AuthContextType {
  user: User | null;
  isAuthLoading: boolean;
  showLogin: boolean;
  setShowLogin: (show: boolean) => void;
  logout: () => void;
}

const defaultAuthContext: AuthContextType = {
  user: null,
  isAuthLoading: false,
  showLogin: false,
  setShowLogin: () => {},
  logout: () => {},
};

const AuthContext = createContext<AuthContextType>(defaultAuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const queryClient = useQueryClient();

  // Bootstrap Auth on initial page load: attempt silent refresh via HttpOnly cookie
  useEffect(() => {
    let isMounted = true;
    refreshAccessToken()
      .then((token) => {
        if (isMounted && token) {
          queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsAuthLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, [queryClient]);

  const { data: userProfileData } = useUserProfile();
  const logoutMutation = useLogout();

  const user: User | null = useMemo(() => {
    if (!userProfileData) return null;
    return {
      id: userProfileData.id,
      name: userProfileData.name,
      email: userProfileData.email,
      phone: userProfileData.phone,
      createdAt: userProfileData.createdAt,
      role: userProfileData.role,
    };
  }, [userProfileData]);

  const logout = useCallback(() => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: queryKeys.favorites.all });
        queryClient.setQueryData(queryKeys.favorites.ids, []);
        queryClient.setQueryData(queryKeys.favorites.list, []);
      },
    });
  }, [logoutMutation, queryClient]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isAuthLoading,
      showLogin,
      setShowLogin,
      logout,
    }),
    [user, isAuthLoading, showLogin, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}
