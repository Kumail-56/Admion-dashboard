import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, firebaseEnabled } from '../lib/firebase';
import { mockAuth } from '../lib/mockBackend';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (firebaseEnabled && auth) {
      const unsub = onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      });
      return unsub;
    }
    // Mock mode: hydrate from localStorage
    const timer = setTimeout(() => {
      setUser(mockAuth.currentUser());
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    async signUp(email, password, displayName) {
      if (firebaseEnabled && auth) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (displayName) await updateProfile(cred.user, { displayName });
        setUser(cred.user);
      } else {
        const u = await mockAuth.signUp(email, password, displayName);
        setUser(u);
      }
    },
    async signIn(email, password) {
      if (firebaseEnabled && auth) {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        setUser(cred.user);
      } else {
        const u = await mockAuth.signIn(email, password);
        setUser(u);
      }
    },
    async signInWithGoogle() {
      if (firebaseEnabled && auth) {
        const provider = new GoogleAuthProvider();
        const cred = await signInWithPopup(auth, provider);
        setUser(cred.user);
      } else {
        const u = await mockAuth.signInWithGoogle();
        setUser(u);
      }
    },
    async logout() {
      if (firebaseEnabled && auth) {
        await fbSignOut(auth);
      } else {
        await mockAuth.signOut();
      }
      setUser(null);
    },
    async resetPassword(email) {
      if (firebaseEnabled && auth) {
        await sendPasswordResetEmail(auth, email);
      } else {
        await mockAuth.sendPasswordReset(email);
      }
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
