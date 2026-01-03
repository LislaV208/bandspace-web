'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '@/services/auth.service';
import * as userService from '@/services/user.service';
import { useRouter, usePathname } from 'next/navigation';
import { User } from '@/types/user';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // 1. DATA SYNC EFFECT (Runs only once on mount)
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChange(async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // Firebase logged in -> Get our DB profile
          const dbUser = await userService.getUserProfile();
          setUser(dbUser);
        } else {
          // Firebase logged out
          setUser(null);
        }
      } catch (error) {
        console.error("Auth State Sync Error:", error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, []); // Empty dependency array = Run once

  // 2. REDIRECT EFFECT (Runs on state/route changes)
  useEffect(() => {
    // If user is logged in and tries to access login page -> Redirect to dashboard
    if (!isLoading && user && pathname === '/login') {
      router.replace('/');
    }
  }, [user, isLoading, pathname, router]);

  const loginWithGoogle = async () => {
    try {
      setIsLoading(true);
      await authService.loginWithGoogle();
      // Listener will handle the rest
    } catch (error) {
      console.error('Login failed:', error);
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      // Redirect happens immediately for better UX
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      // We manually set loading false in case redirect logic doesn't trigger fast enough
      // though usually the page unmounts.
      setIsLoading(false); 
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
