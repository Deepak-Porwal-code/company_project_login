import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_USER = 'popx_user';
const STORAGE_USERS = 'popx_registered_users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_USER);
      if (stored) setUser(JSON.parse(stored));
    } catch {
      setUser(null);
    }
  }, []);

  const persistUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem(STORAGE_USER, JSON.stringify(userData));
    } else {
      localStorage.removeItem(STORAGE_USER);
    }
  };

  const getRegisteredUsers = () => {
    try {
      const stored = localStorage.getItem(STORAGE_USERS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const setRegisteredUsers = (users) => {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  };

  const register = ({ fullName, email, password, phone, companyName, isAgency }) => {
    const users = getRegisteredUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      phone: (phone || '').trim(),
      companyName: (companyName || '').trim(),
      isAgency: isAgency === 'yes',
    };
    users.push(newUser);
    setRegisteredUsers(users);
    const { password: _, ...safeUser } = newUser;
    persistUser({ ...safeUser, email: newUser.email });
    return { success: true };
  };

  const login = (email, password) => {
    const users = getRegisteredUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) {
      return { success: false, error: 'No account found with this email.' };
    }
    if (found.password !== password) {
      return { success: false, error: 'Incorrect password.' };
    }
    const { password: _, ...safeUser } = found;
    persistUser({ ...safeUser, email: found.email });
    return { success: true };
  };

  const logout = () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
