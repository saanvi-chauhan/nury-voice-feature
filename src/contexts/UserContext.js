import React, { createContext, useState, useEffect, useContext } from 'react';
import { doc, getDoc, setDoc, updateDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase.config';
import { useAuth } from './AuthContext';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const { user } = useAuth();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setUserProfile(null);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      doc(db, 'users', user.uid),
      (doc) => {
        if (doc.exists()) {
          setUserProfile({ id: doc.id, ...doc.data() });
        } else {
          createUserProfile(user);
        }
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching user profile:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const createUserProfile = async (authUser) => {
    try {
      const newProfile = {
        uid: authUser.uid,
        email: authUser.email,
        displayName: authUser.displayName || 'User',
        photoURL: authUser.photoURL || null,
        createdAt: new Date().toISOString(),
        goal: 'weight_loss',
        healthConditions: [],
        dietaryPreferences: 'vegetarian',
        language: 'en',
        progress: {
          currentWeight: 0,
          targetWeight: 0,
          startDate: new Date().toISOString(),
        },
        settings: {
          notifications: true,
          voiceEnabled: true,
        }
      };

      await setDoc(doc(db, 'users', authUser.uid), newProfile);
      setUserProfile(newProfile);
    } catch (error) {
      console.error('Error creating user profile:', error);
    }
  };

  const updateUserProfile = async (updates) => {
    if (!user) return;

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        ...updates,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  };

  const value = {
    userProfile,
    loading,
    updateUserProfile,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};