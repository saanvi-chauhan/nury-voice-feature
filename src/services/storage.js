import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  USER_PREFERENCES: '@nury_user_preferences',
  CONVERSATION_HISTORY: '@nury_conversation_history',
  OFFLINE_DATA: '@nury_offline_data',
  LANGUAGE: '@nury_language',
  THEME: '@nury_theme',
  CACHE: '@nury_cache',
};

// Generic storage operations
export const setItem = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error('Error setting item:', error);
    return false;
  }
};

export const getItem = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error getting item:', error);
    return null;
  }
};

export const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing item:', error);
    return false;
  }
};

export const clear = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

// User preferences
export const saveUserPreferences = async (preferences) => {
  return await setItem(STORAGE_KEYS.USER_PREFERENCES, preferences);
};

export const getUserPreferences = async () => {
  return await getItem(STORAGE_KEYS.USER_PREFERENCES);
};

// Conversation history (for offline access)
export const saveConversationHistory = async (conversations) => {
  return await setItem(STORAGE_KEYS.CONVERSATION_HISTORY, conversations);
};

export const getConversationHistory = async () => {
  return await getItem(STORAGE_KEYS.CONVERSATION_HISTORY);
};

export const addConversationMessage = async (message) => {
  try {
    const history = await getConversationHistory() || [];
    history.push(message);
    
    // Keep only last 100 messages
    const trimmedHistory = history.slice(-100);
    
    return await saveConversationHistory(trimmedHistory);
  } catch (error) {
    console.error('Error adding conversation message:', error);
    return false;
  }
};

// Offline data queue
export const queueOfflineData = async (data) => {
  try {
    const queue = await getItem(STORAGE_KEYS.OFFLINE_DATA) || [];
    queue.push({
      ...data,
      timestamp: new Date().toISOString(),
    });
    return await setItem(STORAGE_KEYS.OFFLINE_DATA, queue);
  } catch (error) {
    console.error('Error queuing offline data:', error);
    return false;
  }
};

export const getOfflineQueue = async () => {
  return await getItem(STORAGE_KEYS.OFFLINE_DATA) || [];
};

export const clearOfflineQueue = async () => {
  return await removeItem(STORAGE_KEYS.OFFLINE_DATA);
};

// Language preference
export const saveLanguage = async (languageCode) => {
  return await setItem(STORAGE_KEYS.LANGUAGE, languageCode);
};

export const getLanguage = async () => {
  return await getItem(STORAGE_KEYS.LANGUAGE) || 'en';
};

// Theme preference
export const saveTheme = async (theme) => {
  return await setItem(STORAGE_KEYS.THEME, theme);
};

export const getTheme = async () => {
  return await getItem(STORAGE_KEYS.THEME) || 'light';
};

// Cache management
export const saveToCache = async (key, data, expirationMinutes = 60) => {
  try {
    const cache = await getItem(STORAGE_KEYS.CACHE) || {};
    cache[key] = {
      data,
      timestamp: new Date().toISOString(),
      expiresAt: new Date(Date.now() + expirationMinutes * 60 * 1000).toISOString(),
    };
    return await setItem(STORAGE_KEYS.CACHE, cache);
  } catch (error) {
    console.error('Error saving to cache:', error);
    return false;
  }
};

export const getFromCache = async (key) => {
  try {
    const cache = await getItem(STORAGE_KEYS.CACHE) || {};
    const item = cache[key];
    
    if (!item) return null;
    
    // Check if expired
    if (new Date(item.expiresAt) < new Date()) {
      delete cache[key];
      await setItem(STORAGE_KEYS.CACHE, cache);
      return null;
    }
    
    return item.data;
  } catch (error) {
    console.error('Error getting from cache:', error);
    return null;
  }
};

export const clearCache = async () => {
  return await removeItem(STORAGE_KEYS.CACHE);
};

// Clear expired cache items
export const clearExpiredCache = async () => {
  try {
    const cache = await getItem(STORAGE_KEYS.CACHE) || {};
    const now = new Date();
    
    Object.keys(cache).forEach(key => {
      if (new Date(cache[key].expiresAt) < now) {
        delete cache[key];
      }
    });
    
    return await setItem(STORAGE_KEYS.CACHE, cache);
  } catch (error) {
    console.error('Error clearing expired cache:', error);
    return false;
  }
};