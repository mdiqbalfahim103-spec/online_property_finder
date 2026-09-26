import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('op_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // Sync profile on load if logged in
  useEffect(() => {
    if (user?.username) {
      api.getProfile()
        .then((profile) => {
          const updated = { ...user, ...profile };
          setUser(updated);
          localStorage.setItem('op_user', JSON.stringify(updated));
        })
        .catch(() => {
          // If session invalid, keep cached user or clear if needed
        });
    }
  }, []);

  const loginUser = async (username, password) => {
    setLoading(true);
    try {
      const res = await api.login({ username, password });
      const userData = {
        username: res.username,
        role: res.role,
      };
      // Fetch full profile details
      try {
        const profile = await api.getProfile();
        Object.assign(userData, profile);
      } catch {
        // use basic
      }
      setUser(userData);
      localStorage.setItem('op_user', JSON.stringify(userData));
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (formData) => {
    setLoading(true);
    try {
      await api.register(formData);
      // Auto login after register
      return await loginUser(formData.username, formData.password);
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    try {
      await api.logout();
    } catch {
      // ignore
    } finally {
      setUser(null);
      localStorage.removeItem('op_user');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, registerUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
