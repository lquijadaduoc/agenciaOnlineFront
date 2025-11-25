import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import {
  onAuthStateChanged,
  getIdToken,
  signOut as firebaseSignOut,
  signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup as firebaseSignInWithPopup
} from 'firebase/auth';
import { exchangeFirebaseToken as exchangeTokenWithBackend, getMe } from '../api/authService';
import { QueryClient } from '@tanstack/react-query';
import authManager from '../auth/authManager';

const AuthContext = createContext(null);

export const AuthProvider = ({ children, queryClient }) => {
  const [user, setUser] = useState(null); // Firebase user
  const [backendToken, setBackendToken] = useState(null);
  const [backendUser, setBackendUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const mounted = useRef(true);
  const FIREBASE_ENABLED = Boolean(import.meta.env.VITE_FIREBASE_API_KEY);

  useEffect(() => {
    mounted.current = true;
    // If Firebase isn't configured, skip initialization (landing / public mode)
    if (!FIREBASE_ENABLED) {
      setLoading(false);
      return () => {
        mounted.current = false;
      };
    }

    let unsub = () => {};
    // dynamic import to avoid initializing firebase when not needed
    import('../firebase')
      .then(({ auth }) => {
        unsub = onAuthStateChanged(auth, async (fbUser) => {
          setLoading(true);
      setUser(fbUser || null);
      if (fbUser) {
        try {
          const idToken = await getIdToken(fbUser);
          const data = await exchangeTokenWithBackend(idToken);
          if (mounted.current) {
            setBackendToken(data.token || null);
            setBackendUser(data.user || null);
          }
        } catch (err) {
          console.error('exchange token failed', err);
          if (mounted.current) {
            setBackendToken(null);
            setBackendUser(null);
          }
        }
      } else {
        setBackendToken(null);
        setBackendUser(null);
      }
      if (mounted.current) setLoading(false);
    });
      })
      .catch((err) => {
        console.error('firebase dynamic import failed', err);
        setLoading(false);
      });

    return () => {
      mounted.current = false;
      try {
        unsub();
      } catch (e) {}
    };
  }, []);

  // Attach backend token to apiClient on demand
  // register authManager getters/refresh/logout handlers so apiClient can use them
  useEffect(() => {
    // If firebase is not enabled, register basic handlers that return null/throw to avoid runtime errors
    if (!FIREBASE_ENABLED) {
      authManager.registerGetBackendToken(() => null);
      authManager.registerRefreshBackendToken(async () => {
        throw new Error('Firebase not configured');
      });
      authManager.registerOnLogout(() => {
        setBackendToken(null);
        setBackendUser(null);
      });
      return;
    }

    authManager.registerGetBackendToken(() => backendToken);
    authManager.registerRefreshBackendToken(async () => {
      const { auth } = await import('../firebase');
      if (!auth.currentUser) throw new Error('No firebase user');
      const idToken = await getIdToken(auth.currentUser, true);
      const data = await exchangeTokenWithBackend(idToken);
      setBackendToken(data.token || null);
      setBackendUser(data.user || null);
      return data.token || null;
    });
    authManager.registerOnLogout(async () => {
      // best-effort: sign out firebase and clear token
      try {
        const { auth } = await import('../firebase');
        await firebaseSignOut(auth);
      } catch (e) {}
      setBackendToken(null);
      setBackendUser(null);
    });
  }, [backendToken]);

  const loginEmailPassword = async (email, password) => {
    if (!FIREBASE_ENABLED) throw new Error('Firebase not configured');
    try {
      const { auth } = await import('../firebase');
      const cred = await firebaseSignInWithEmailAndPassword(auth, email, password);
      const fbUser = cred.user;
      setUser(fbUser);
      const idToken = await getIdToken(fbUser);
      const data = await exchangeTokenWithBackend(idToken);
      setBackendToken(data.token || null);
      setBackendUser(data.user || null);
      return data;
    } catch (err) {
      console.error('loginEmailPassword error', err);
      throw err;
    }
  };

  const loginGoogle = async () => {
    if (!FIREBASE_ENABLED) throw new Error('Firebase not configured');
    try {
      const { auth } = await import('../firebase');
      const provider = new GoogleAuthProvider();
      const result = await firebaseSignInWithPopup(auth, provider);
      const fbUser = result.user;
      setUser(fbUser);
      const idToken = await getIdToken(fbUser);
      const data = await exchangeTokenWithBackend(idToken);
      setBackendToken(data.token || null);
      setBackendUser(data.user || null);
      return data;
    } catch (err) {
      console.error('loginGoogle error', err);
      throw err;
    }
  };

  const getFirebaseIdToken = async (force = false) => {
    if (!FIREBASE_ENABLED) return null;
    const { auth } = await import('../firebase');
    if (!auth.currentUser) return null;
    return getIdToken(auth.currentUser, force);
  };

  const logout = async () => {
    if (FIREBASE_ENABLED) {
      try {
        const { auth } = await import('../firebase');
        await firebaseSignOut(auth);
      } catch (e) {}
    }
    setBackendToken(null);
    setBackendUser(null);
    // invalidate react query cache on logout
    if (queryClient instanceof QueryClient) queryClient.clear();
    authManager.callOnLogout();
  };

  // Refresh backend user profile from API when token changes
  useEffect(() => {
    let active = true;
    if (!backendToken) {
      setBackendUser(null);
      return () => {
        active = false;
      };
    }
    getMe()
      .then((data) => {
        if (active) setBackendUser(data);
      })
      .catch((err) => {
        console.warn('getMe failed', err);
      });
    return () => {
      active = false;
    };
  }, [backendToken]);

  return (
    <AuthContext.Provider
      value={{
        user,
        backendToken,
        backendUser,
        loading,
        loginEmailPassword,
        loginGoogle,
        getFirebaseIdToken,
        logout
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
