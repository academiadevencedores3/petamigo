import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role: 'admin' | 'seller') => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Check LocalStorage for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('petamigo_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (username: string, pass: string, role: 'admin' | 'seller'): Promise<boolean> => {
    if (role === 'admin') {
      if (pass === '9999') {
        const adminUser: User = { id: 'admin', name: 'Administrador', role: 'admin' };
        setUser(adminUser);
        localStorage.setItem('petamigo_user', JSON.stringify(adminUser));
        return true;
      }
    } else if (role === 'seller') {
      const sellers = await api.getSellers();
      // Hardcoded check for the request specific passwords plus dynamic check
      const seller = sellers.find(s => 
        (s.username.toLowerCase() === username.toLowerCase() || s.name.toLowerCase() === username.toLowerCase())
      );
      
      if (seller) {
        // Simple password check based on request (Luciana/1234, Marcos/2222)
        // In a real app, passwords would be hashed and stored.
        // For dynamic sellers created via admin, we check the stored password.
        const validPass = 
            (seller.name === 'Luciana' && pass === '1234') ||
            (seller.name === 'Marcos' && pass === '2222') ||
            (seller.password === pass);

        if (validPass) {
          const sellerUser: User = { id: seller.id, name: seller.name, role: 'seller' };
          setUser(sellerUser);
          localStorage.setItem('petamigo_user', JSON.stringify(sellerUser));
          return true;
        }
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('petamigo_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};