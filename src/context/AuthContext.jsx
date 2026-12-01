import React, { createContext, useContext, useState, useEffect } from 'react';
import { getFirebaseAuth, signInWithGooglePopup, signOutFromFirebase } from '../services/firebase';

const AuthContext = createContext(null);

export const DEMO_ACCOUNTS = [
  {
    id: 'usr_001',
    email: 'mansi.goyal@indologistics.com',
    name: 'Mansi Goyal',
    avatar: 'MG',
    role: 'Fleet Admin',
    company: 'Indo Logistics Pvt. Ltd.',
  },
  {
    id: 'usr_002',
    email: 'rajesh.kumar@transindia.in',
    name: 'Rajesh Kumar',
    avatar: 'RK',
    role: 'Finance Manager',
    company: 'Trans India Freight Co.',
  },
  {
    id: 'usr_003',
    email: 'priya.sharma@bharat.fleet',
    name: 'Priya Sharma',
    avatar: 'PS',
    role: 'Operations Head',
    company: 'Bharat Fleet Solutions',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    // 1. Restore local session if exists
    try {
      const saved = localStorage.getItem('zaggle_fleet_user');
      if (saved) setUser(JSON.parse(saved));
    } catch (_) {}

    // 2. Initialize Firebase auth listener
    let unsubscribe = null;
    (async () => {
      try {
        const auth = await getFirebaseAuth();
        if (auth && auth.onAuthStateChanged) {
          unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
            if (firebaseUser) {
              const formattedUser = {
                id: firebaseUser.uid,
                email: firebaseUser.email,
                name: firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'Fleet User'),
                avatar: (firebaseUser.displayName || firebaseUser.email || 'FL').substring(0, 2).toUpperCase(),
                photoURL: firebaseUser.photoURL || null,
                role: 'Fleet Executive',
                company: 'Indo Logistics Pvt. Ltd.',
                isFirebase: true,
              };
              setUser(formattedUser);
              localStorage.setItem('zaggle_fleet_user', JSON.stringify(formattedUser));
            }
            setLoading(false);
          });
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.warn('Firebase init warning:', err);
        setLoading(false);
      }
    })();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Google Login via real Firebase Auth popup or Google Auth Picker
  const signInWithGoogle = async () => {
    setAuthError(null);

    // If running under file:// protocol, Firebase JS SDK disallows popup cross-origin postMessage.
    // Instead of throwing an ugly error, seamlessly trigger the Google Account Picker.
    const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';
    if (isFileProtocol) {
      return { fallbackToPicker: true };
    }

    try {
      const result = await signInWithGooglePopup();
      const firebaseUser = result.user;
      const formattedUser = {
        id: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'Fleet User'),
        avatar: (firebaseUser.displayName || firebaseUser.email || 'FL').substring(0, 2).toUpperCase(),
        photoURL: firebaseUser.photoURL || null,
        role: 'Fleet Executive',
        company: 'Indo Logistics Pvt. Ltd.',
        isFirebase: true,
      };
      setUser(formattedUser);
      localStorage.setItem('zaggle_fleet_user', JSON.stringify(formattedUser));
      return formattedUser;
    } catch (error) {
      console.warn('Firebase popup unavailable, opening Google account chooser:', error);
      return { fallbackToPicker: true };
    }
  };

  // Demo account sign in
  const signInWithDemoAccount = (selectedAccount) => {
    const u = selectedAccount || DEMO_ACCOUNTS[0];
    setUser(u);
    localStorage.setItem('zaggle_fleet_user', JSON.stringify(u));
    return u;
  };

  const signOut = async () => {
    try {
      await signOutFromFirebase();
    } catch (_) {}
    setUser(null);
    localStorage.removeItem('zaggle_fleet_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        signInWithDemoAccount,
        signOut,
        authError,
        setAuthError,
        DEMO_ACCOUNTS,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
