import React, { createContext, useState, useEffect, useContext } from 'react';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import {
  signInWithCredential,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from '../../firebase.config'; 

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initializing, setInitializing] = useState(true);

  // 🔑 Google OAuth Setup
  // 🔑 Updated Google OAuth Configuration
  // 🔑 Final Configuration: Matches Package Name + Scheme
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    // Use the Android Client ID as the primary ID
    clientId: '23064626170-baulhob3b2foogm5ims0c9m5spkn0skl.apps.googleusercontent.com',
    
    // Keep Web ID for Firebase only
    webClientId: '23064626170-d2pu50gv6u372fkmbdbr397rvr72a3si.apps.googleusercontent.com',
    
    // 🔥 THE FIX: Use the 'Reverse Client ID' format from your docs
    redirectUri: AuthSession.makeRedirectUri({
      scheme: 'com.googleusercontent.apps.23064626170-baulhob3b2foogm5ims0c9m5spkn0skl',
      
    }),
  });

  // 🔄 Firebase auth listener with safety guard
  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setInitializing(false);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // 🔄 Handle Google login response
  useEffect(() => {
    if (response?.type === 'success' && auth) {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      
      signInWithCredential(auth, credential).catch((err) => {
        console.error('Firebase Google Sign-In Error:', err);
      });
    }
  }, [response]);

  const signInWithGoogle = async () => {
    try {
      setLoading(true);
      await promptAsync();
    } catch (err) {
      console.error('Google Sign-In failed:', err);
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      if (auth) await firebaseSignOut(auth);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const value = {
    user,
    loading,
    initializing,
    signInWithGoogle,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};