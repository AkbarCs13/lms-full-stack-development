import { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
  updateProfile: (data: Partial<User>) => void;
  updateAvatar: (avatarUrl: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<UserRole, User> = {
  admin: {
    id: '1',
    name: 'Akbar Ali',
    email: 'akberr44@gmail.com',
    role: 'admin',
    avatar: 'AA',
    avatarUrl: '',
    department: 'Administration',
    phone: '03100477555',
    address: 'Hyderabad, Sindh, Pakistan'
  },
  teacher: {
    id: '2',
    name: 'Prof. Fatima Shah',
    email: 'fatima.shah@usindh.edu.pk',
    role: 'teacher',
    avatar: 'FS',
    avatarUrl: '',
    department: 'Computer Science',
    phone: '03001234567',
    address: 'Jamshoro, Sindh, Pakistan'
  },
  student: {
    id: '3',
    name: 'Ahmed Khan',
    email: 'ahmed.khan@students.usindh.edu.pk',
    role: 'student',
    avatar: 'AK',
    avatarUrl: '',
    department: 'Computer Science',
    phone: '03009876543',
    address: 'Hyderabad, Sindh, Pakistan'
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    // Check if there's a saved avatar in localStorage
    const savedAvatar = localStorage.getItem(`avatar_${role}`);
    const userData = { ...mockUsers[role] };
    if (savedAvatar) {
      userData.avatarUrl = savedAvatar;
    }
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const updateAvatar = (avatarUrl: string) => {
    if (user) {
      // Save to localStorage for persistence
      localStorage.setItem(`avatar_${user.role}`, avatarUrl);
      setUser({ ...user, avatarUrl });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, updateProfile, updateAvatar }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
