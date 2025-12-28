import { 
    collection, 
    doc, 
    getDoc, 
    getDocs, 
    setDoc, 
    updateDoc, 
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    onSnapshot
  } from 'firebase/firestore';
  import { db } from '../../firebase.config';
  
  // User Profile Operations
  export const getUserProfile = async (userId) => {
    try {
      const docRef = doc(db, 'users', userId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  };
  
  export const createUserProfile = async (userId, profileData) => {
    try {
      const docRef = doc(db, 'users', userId);
      await setDoc(docRef, {
        ...profileData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  };
  
  export const updateUserProfile = async (userId, updates) => {
    try {
      const docRef = doc(db, 'users', userId);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  };
  
  // Conversation Operations
  export const saveConversation = async (userId, messageData) => {
    try {
      const conversationRef = collection(db, 'users', userId, 'conversations');
      await setDoc(doc(conversationRef), {
        ...messageData,
        timestamp: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      console.error('Error saving conversation:', error);
      throw error;
    }
  };
  
  export const getConversations = async (userId, limitCount = 50) => {
    try {
      const conversationRef = collection(db, 'users', userId, 'conversations');
      const q = query(
        conversationRef,
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );
      
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting conversations:', error);
      throw error;
    }
  };
  
  // Events Operations
  export const getEvents = async () => {
    try {
      const eventsRef = collection(db, 'events');
      const snapshot = await getDocs(eventsRef);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting events:', error);
      throw error;
    }
  };
  
  export const joinEvent = async (eventId, userId) => {
    try {
      const participantRef = doc(db, 'eventParticipants', `${eventId}_${userId}`);
      await setDoc(participantRef, {
        eventId,
        userId,
        joinedAt: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      console.error('Error joining event:', error);
      throw error;
    }
  };
  
  export const leaveEvent = async (eventId, userId) => {
    try {
      const participantRef = doc(db, 'eventParticipants', `${eventId}_${userId}`);
      await deleteDoc(participantRef);
      return true;
    } catch (error) {
      console.error('Error leaving event:', error);
      throw error;
    }
  };
  
  // Progress Tracking
  export const saveProgress = async (userId, progressData) => {
    try {
      const progressRef = collection(db, 'users', userId, 'progress');
      await setDoc(doc(progressRef), {
        ...progressData,
        timestamp: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      console.error('Error saving progress:', error);
      throw error;
    }
  };
  
  export const getProgressHistory = async (userId, days = 30) => {
    try {
      const progressRef = collection(db, 'users', userId, 'progress');
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);
      
      const q = query(
        progressRef,
        where('timestamp', '>=', startDate.toISOString()),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting progress history:', error);
      throw error;
    }
  };
  
  // Real-time listeners
  export const subscribeToUserProfile = (userId, callback) => {
    const docRef = doc(db, 'users', userId);
    return onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() });
      } else {
        callback(null);
      }
    });
  };
  
  export const subscribeToEvents = (callback) => {
    const eventsRef = collection(db, 'events');
    return onSnapshot(eventsRef, (snapshot) => {
      const events = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(events);
    });
  };