import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'admin' | 'worker' | 'client' | null;

interface User {
  id: string;
  name: string;
  phone?: string;
  role: UserRole;
  login?: string;
}

interface AuthContextType {
  user: User | null;
  role: UserRole;
  login: (credentials: { login?: string, password?: string, phone?: string, name?: string }) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (credentials: { login?: string, password?: string, phone?: string, name?: string }) => {
    setIsLoading(true);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        if (credentials.login === 'admin' && credentials.password === 'admin') {
          const adminUser: User = { id: '1', name: 'Admin', role: 'admin', login: 'admin' };
          setUser(adminUser);
          setRole('admin');
        } else if (credentials.login && credentials.password) {
          const workerUser: User = { id: 'w1', name: 'Ishchi User', role: 'worker', login: credentials.login };
          setUser(workerUser);
          setRole('worker');
        } else if (credentials.phone && credentials.name) {
          const clientUser: User = { id: 'c1', name: credentials.name, phone: credentials.phone, role: 'client' };
          setUser(clientUser);
          setRole('client');
        }
        setIsLoading(false);
        resolve();
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
