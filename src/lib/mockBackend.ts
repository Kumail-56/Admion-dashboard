/**
 * Mock Firebase backend — mirrors the subset of Firebase Auth + Firestore used
 * by this app. Persists to localStorage. Only used when real Firebase env vars
 * are not configured.
 */
import type { User } from 'firebase/auth';

const USERS_KEY = 'mock.users';
const SESSION_KEY = 'mock.session';

export interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  emailVerified: boolean;
  providerData: { providerId: string; uid: string; email?: string; displayName?: string; photoURL?: string }[];
  _password?: string;
  _lastLogin?: string;
}

function loadUsers(): MockUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}
function saveUsers(users: MockUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toFirebaseUser(u: MockUser): User {
  return {
    uid: u.uid,
    email: u.email,
    displayName: u.displayName,
    photoURL: u.photoURL,
    emailVerified: u.emailVerified,
    phoneNumber: null,
    isAnonymous: false,
    tenantId: null,
    providerData: u.providerData,
    metadata: {
      creationTime: u.uid,
      lastSignInTime: u._lastLogin || new Date().toISOString(),
    },
    refreshToken: '',
    stsTokenManager: { refreshToken: '', accessToken: '', expirationTime: 0 },
    toJSON: () => ({ uid: u.uid, email: u.email, displayName: u.displayName }),
  } as unknown as User;
}

function uid() {
  return 'mock-' + Math.random().toString(36).slice(2, 12);
}

export const mockAuth = {
  async signUp(email: string, password: string, displayName?: string): Promise<User> {
    const users = loadUsers();
    if (users.some((u) => u.email === email)) {
      throw new Error('auth/email-already-in-use');
    }
    const user: MockUser = {
      uid: uid(),
      email,
      displayName: displayName || email.split('@')[0],
      photoURL: null,
      emailVerified: false,
      providerData: [{ providerId: 'password', uid: email, email, displayName: displayName || email.split('@')[0] }],
      _password: password,
      _lastLogin: new Date().toISOString(),
    };
    users.push(user);
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, user.uid);
    return toFirebaseUser(user);
  },

  async signIn(email: string, password: string): Promise<User> {
    const users = loadUsers();
    const user = users.find((u) => u.email === email);
    if (!user || user._password !== password) {
      throw new Error('auth/invalid-credential');
    }
    user._lastLogin = new Date().toISOString();
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, user.uid);
    return toFirebaseUser(user);
  },

  async signInWithGoogle(): Promise<User> {
    const email = 'demo.user@gmail.com';
    const users = loadUsers();
    let user = users.find((u) => u.email === email);
    if (!user) {
      user = {
        uid: uid(),
        email,
        displayName: 'Demo User',
        photoURL: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
        emailVerified: true,
        providerData: [{ providerId: 'google.com', uid: email, email, displayName: 'Demo User' }],
        _lastLogin: new Date().toISOString(),
      };
      users.push(user);
      saveUsers(users);
    } else {
      user._lastLogin = new Date().toISOString();
      saveUsers(users);
    }
    localStorage.setItem(SESSION_KEY, user.uid);
    return toFirebaseUser(user);
  },

  async sendPasswordReset(email: string): Promise<void> {
    const users = loadUsers();
    if (!users.some((u) => u.email === email)) throw new Error('auth/user-not-found');
    // no-op in mock
  },

  async signOut(): Promise<void> {
    localStorage.removeItem(SESSION_KEY);
  },

  currentUser(): User | null {
    const sessionUid = localStorage.getItem(SESSION_KEY);
    if (!sessionUid) return null;
    const user = loadUsers().find((u) => u.uid === sessionUid);
    return user ? toFirebaseUser(user) : null;
  },
};
