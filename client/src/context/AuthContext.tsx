import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { authFetch, clearAuthToken, setAuthToken } from '../api';

export interface User {
  id: string;
  email: string;
  gender: string;
  age: number;
}

interface AuthContextValue {
  token: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, gender: string, age: number) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setTokenState] = useState<string | null>(() =>
    localStorage.getItem('moltdate_token')
  );
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMe = useCallback(async (authToken: string) => {
    const res = await authFetch('/me', { headers: { Authorization: `Bearer ${authToken}` } });
    if (!res.ok) {
      clearAuthToken();
      setTokenState(null);
      setUser(null);
      return;
    }
    const json = await res.json();
    if (json.success && json.data) {
      setUser({
        id: json.data.id,
        email: json.data.email,
        gender: json.data.gender,
        age: json.data.age,
      });
    }
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    fetchMe(token).finally(() => setLoading(false));
  }, [token, fetchMe]);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    const baseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
    if (!baseUrl) throw new Error('VITE_API_BASE_URL is not set');
    const res = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.message || 'Login failed');
      throw new Error(data.message || 'Login failed');
    }
    if (data.success && data.data) {
      setAuthToken(data.data.token);
      setTokenState(data.data.token);
      setUser(data.data.user);
    }
  }, []);

  const register = useCallback(
    async (email: string, password: string, gender: string, age: number) => {
      setError(null);
      const baseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
      if (!baseUrl) throw new Error('VITE_API_BASE_URL is not set');
      const res = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, gender, age }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Registration failed');
        throw new Error(data.message || 'Registration failed');
      }
      if (data.success && data.data) {
        setAuthToken(data.data.token);
        setTokenState(data.data.token);
        setUser(data.data.user);
      }
    },
    []
  );

  const logout = useCallback(() => {
    clearAuthToken();
    setTokenState(null);
    setUser(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value: AuthContextValue = {
    token,
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
