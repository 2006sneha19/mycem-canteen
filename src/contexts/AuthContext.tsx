// ============================================
// Auth Context for Smart Canteen System
// Simple admin authentication (no JWT, just session state)
// ============================================

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

/**
 * Hardcoded admin credentials.
 * In a real app, this would be validated against a backend.
 */
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
};

/**
 * Auth context interface.
 */
interface AuthContextType {
  isAdmin: boolean;
  adminUsername: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider wraps the app and provides authentication state.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    // Check localStorage for persisted login state
    return localStorage.getItem('canteen_admin_logged_in') === 'true';
  });
  
  const [adminUsername, setAdminUsername] = useState<string | null>(() => {
    return localStorage.getItem('canteen_admin_username');
  });

  /**
   * Attempt to log in with provided credentials.
   * Returns true if successful, false otherwise.
   */
  const login = useCallback((username: string, password: string): boolean => {
    if (
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      setIsAdmin(true);
      setAdminUsername(username);
      localStorage.setItem('canteen_admin_logged_in', 'true');
      localStorage.setItem('canteen_admin_username', username);
      return true;
    }
    return false;
  }, []);

  /**
   * Log out the admin user.
   */
  const logout = useCallback(() => {
    setIsAdmin(false);
    setAdminUsername(null);
    localStorage.removeItem('canteen_admin_logged_in');
    localStorage.removeItem('canteen_admin_username');
  }, []);

  const value: AuthContextType = {
    isAdmin,
    adminUsername,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Custom hook to access auth context.
 * Throws error if used outside AuthProvider.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
