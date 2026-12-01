import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { users, User } from '../data/users';
import { saveSession, clearSession, getSessionUsername } from '../utils/session';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  userRegion: number | null;
  userMunicipio: string | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userRegion, setUserRegion] = useState<number | null>(null);
  const [userMunicipio, setUserMunicipio] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore the session from a previous page load, if any
  useEffect(() => {
    const username = getSessionUsername();
    if (username) {
      const fullUser = users.find(u => u.username === username);
      if (fullUser) {
        setUser(fullUser);
        setIsAuthenticated(true);
        setUserRegion(fullUser.region.id);
        setUserMunicipio(fullUser.municipio);
      } else {
        // User no longer exists in the demo data
        clearSession();
      }
    }
    setLoading(false);
  }, []);

  const login = (username: string, password: string): boolean => {
    const foundUser = users.find(
      user => user.username === username && user.password === password
    );

    if (foundUser) {
      saveSession(foundUser.username);

      // Update application state
      setUser(foundUser); // Keep the full user object in memory
      setIsAuthenticated(true);
      setUserRegion(foundUser.region.id);
      setUserMunicipio(foundUser.municipio);
      
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setUserRegion(null);
    setUserMunicipio(null);
    clearSession();
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, userRegion, userMunicipio, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
