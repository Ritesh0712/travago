"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  profilePhoto: string;
  role: "traveller" | "creator" | "business" | "planner" | "admin" | string;
  city?: string | null;
  state?: string | null;
  address?: string | null;
  bio?: string | null;
  languages?: string | null;
  gender?: string | null;
  dateOfBirth?: string | null;
  emergencyContact?: string | null;
  instagramHandle?: string | null;
  website?: string | null;
  payoutDetails?: string | null;
  isVerified?: boolean;
  verificationDocType?: string | null;
  verificationDocNumber?: string | null;
  creatorProfileId: string | null;
  creatorSlug: string | null;
  businessProfileId: string | null;
}

export interface MyCreatorProfile {
  id: string;
  userId: string;
  slug: string;
  displayName: string;
  bio: string;
  primaryCategory: string;
  city: string;
  state: string;
  startingPrice: number;
  profileImage: string;
  coverImage: string;
  instagramHandle?: string | null;
  ratings: number;
}

export interface MyBusinessProfile {
  id: string;
  userId: string;
  companyName: string;
  brandType: string;
  city: string;
  state: string;
  logo: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  creatorProfile: MyCreatorProfile | null;
  businessProfile: MyBusinessProfile | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  creatorProfile: null,
  businessProfile: null,
  loading: true,
  refreshUser: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [creatorProfile, setCreatorProfile] = useState<MyCreatorProfile | null>(null);
  const [businessProfile, setBusinessProfile] = useState<MyBusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user ?? null);
        setCreatorProfile(data.creatorProfile ?? null);
        setBusinessProfile(data.businessProfile ?? null);
      } else {
        setUser(null);
        setCreatorProfile(null);
        setBusinessProfile(null);
      }
    } catch {
      setUser(null);
      setCreatorProfile(null);
      setBusinessProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setCreatorProfile(null);
    setBusinessProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        creatorProfile,
        businessProfile,
        loading,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
