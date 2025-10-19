import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { account, databases, appwriteConfig, ID } from '../lib/appwrite';
import { Models } from 'appwrite';

interface User extends Models.User<Models.Preferences> {
  userId?: string;
  name?: string;
  phone?: string;
  licenseNumber?: string;
  address?: string;
  userDocumentId?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, phone: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const currentUser = await account.get();
      await loadUserData(currentUser);
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserData = async (accountUser: Models.User<Models.Preferences>) => {
    try {
      const userDocs = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.usersCollectionId,
        [
          // Query by email since that's what we have from account
        ]
      );

      let userData = null;
      if (userDocs.documents.length > 0) {
        // Find user by email
        const foundUser = userDocs.documents.find((doc: any) => doc.email === accountUser.email);
        if (foundUser) {
          userData = foundUser;
        }
      }

      setUser({
        ...accountUser,
        userId: userData?.user_Id || accountUser.$id,
        name: userData?.name || accountUser.name,
        phone: userData?.phone || '',
        licenseNumber: userData?.licenseNumber || '',
        address: userData?.address || '',
        userDocumentId: userData?.$id,
      });
    } catch (error) {
      console.error('Error loading user data:', error);
      setUser(accountUser as User);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      await account.createEmailPasswordSession(email, password);
      const currentUser = await account.get();
      await loadUserData(currentUser);
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (email: string, password: string, name: string, phone: string) => {
    try {
      // Create account
      const newAccount = await account.create(ID.unique(), email, password, name);
      
      // Create session
      await account.createEmailPasswordSession(email, password);
      
      // Create user document
      const userDoc = await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.usersCollectionId,
        ID.unique(),
        {
          user_Id: newAccount.$id,
          name: name,
          email: email,
          phone: phone,
          licenseNumber: '',
          address: '',
          account: 'user',
        }
      );

      const currentUser = await account.get();
      await loadUserData(currentUser);
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  };

  const logout = async () => {
    try {
      await account.deleteSession('current');
      setUser(null);
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed');
    }
  };

  const refreshUser = async () => {
    try {
      const currentUser = await account.get();
      await loadUserData(currentUser);
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
