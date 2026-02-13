import React, { createContext, useState, useContext, useEffect } from 'react';
import { User, UserRole, AuthContextType, Entrepreneur, Investor } from '../types';
import { users } from '../data/users';
import toast from 'react-hot-toast';
import { USER_STORAGE_KEY, RESET_TOKEN_KEY } from '../constants/auth';

// Create Auth Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider Component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | Entrepreneur | Investor | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  // Login function
  const login = async (email: string, _password: string, role: UserRole): Promise<void> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const foundUser = users.find(u => u.email === email && u.role === role);

      if (!foundUser) throw new Error('Invalid credentials or user not found');

      setUser(foundUser);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(foundUser));
      toast.success('Successfully logged in!');
    } catch (error) {
      toast.error((error as Error).message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Register function
  const register = async (
    name: string,
    email: string,
    _password: string,
    role: UserRole
  ): Promise<void> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (users.some(u => u.email === email)) throw new Error('Email already in use');

      // Base user object
      const baseUser = {
        id: `${role[0]}${users.length + 1}`,
        name,
        email,
        role: role as 'entrepreneur' | 'investor',
        avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        bio: '',
        isOnline: true,
        createdAt: new Date().toISOString()
      };

      // Extend for Entrepreneur or Investor
      const newUser: Entrepreneur | Investor =
        role === 'entrepreneur'
          ? {
              ...baseUser,
              role: 'entrepreneur' as const,
              startupName: '',
              pitchSummary: '',
              fundingNeeded: '',
              industry: '',
              location: '',
              foundedYear: new Date().getFullYear(),
              teamSize: 1
            }
          : {
              ...baseUser,
              role: 'investor' as const,
              investmentInterests: [],
              investmentStage: [],
              portfolioCompanies: [],
              totalInvestments: 0,
              minimumInvestment: '',
              maximumInvestment: ''
            };

      users.push(newUser);
      setUser(newUser);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
      toast.success('Account created successfully!');
    } catch (error) {
      toast.error((error as Error).message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Forgot password
  const forgotPassword = async (email: string): Promise<void> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const user = users.find(u => u.email === email);
      if (!user) throw new Error('No account found with this email');

      const resetToken = Math.random().toString(36).substring(2, 15);
      localStorage.setItem(RESET_TOKEN_KEY, resetToken);

      toast.success('Password reset instructions sent to your email');
    } catch (error) {
      toast.error((error as Error).message);
      throw error;
    }
  };

  // Reset password
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const resetPassword = async (token: string, _newPassword: string): Promise<void> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const storedToken = localStorage.getItem(RESET_TOKEN_KEY);
      if (token !== storedToken) throw new Error('Invalid or expired reset token');

      localStorage.removeItem(RESET_TOKEN_KEY);
      toast.success('Password reset successfully');
    } catch (error) {
      toast.error((error as Error).message);
      throw error;
    }
  };

  // Logout
  const logout = (): void => {
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
    toast.success('Logged out successfully');
  };

  // Update profile
  const updateProfile = async (
    userId: string,
    updates: Partial<User | Entrepreneur | Investor>
  ): Promise<void> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const userIndex = users.findIndex(u => u.id === userId);
      if (userIndex === -1) throw new Error('User not found');

      const updatedUser = { ...users[userIndex], ...updates } as Entrepreneur | Investor;
      users[userIndex] = updatedUser;

      if (user?.id === userId) {
        setUser(updatedUser);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
      }

      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error((error as Error).message);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    updateProfile,
    isAuthenticated: !!user,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
