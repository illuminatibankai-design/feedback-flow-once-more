
'use client';

import { createContext, useContext, ReactNode } from 'react';

type AuthContextType = {
  user: null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({ user: null, loading: false });


export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <AuthContext.Provider value={{ user: null, loading: false }}>
        {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
