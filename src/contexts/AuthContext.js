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

  // 🔑 THE FIX: Use Web Client ID as the primary 'clientId' to bypass scheme blocks
  // 🔑 Hardcode the Redirect URI to match your documentation's single-slash format
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: '23064626170-d2pu50gv6u372fkmbdbr397rvr72a3si.apps.googleusercontent.com', // Web Client ID
    androidClientId: '23064626170-baulhob3b2foogm5ims0c9m5spkn0skl.apps.googleusercontent.com',
    redirectUri: 'com.googleusercontent.apps.23064626170-baulhob3b2foogm5ims0c9m5spkn0skl:/',
  });

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setInitializing(false);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (response?.type === 'success' && auth) {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      
      signInWithCredential(auth, credential)
        .then((user) => {
          console.log("Logged in successfully to Firebase!");
        })
        .catch((err) => {
          console.error("Firebase Auth Error:", err);
        });
    }
  }, [response]);

  const signInWithGoogle = async () => {
    setLoading(true);
    // 🔑 If promptAsync doesn't trigger the redirect back, we use result to handle it
    const result = await promptAsync();
    
    // Fallback if the useEffect doesn't catch it
    if (result?.type === 'success') {
      const credential = GoogleAuthProvider.credential(result.params.id_token);
      await signInWithCredential(auth, credential);
    }
    setLoading(false);
  };

  // ... rest of provider
  const signOut = async () => {
    try {
      if (auth) await firebaseSignOut(auth);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const value = { user, loading, initializing, signInWithGoogle, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};