import * as Speech from 'expo-speech';
import { getVoiceCode } from '../constants/languages';

// Voice synthesis settings
const DEFAULT_VOICE_OPTIONS = {
  pitch: 1.0,
  rate: 0.9,
  volume: 1.0,
};

// Text-to-Speech
export const speak = async (text, languageCode = 'en', options = {}) => {
  try {
    const voiceCode = getVoiceCode(languageCode);
    
    const speechOptions = {
      ...DEFAULT_VOICE_OPTIONS,
      ...options,
      language: voiceCode,
    };
    
    await Speech.speak(text, speechOptions);
    return true;
  } catch (error) {
    console.error('Error speaking:', error);
    return false;
  }
};

// Stop speaking
export const stopSpeaking = async () => {
  try {
    await Speech.stop();
    return true;
  } catch (error) {
    console.error('Error stopping speech:', error);
    return false;
  }
};

// Pause speaking
export const pauseSpeaking = async () => {
  try {
    await Speech.pause();
    return true;
  } catch (error) {
    console.error('Error pausing speech:', error);
    return false;
  }
};

// Resume speaking
export const resumeSpeaking = async () => {
  try {
    await Speech.resume();
    return true;
  } catch (error) {
    console.error('Error resuming speech:', error);
    return false;
  }
};

// Check if speaking
export const isSpeaking = async () => {
  try {
    return await Speech.isSpeakingAsync();
  } catch (error) {
    console.error('Error checking if speaking:', error);
    return false;
  }
};

// Get available voices
export const getAvailableVoices = async () => {
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    return voices;
  } catch (error) {
    console.error('Error getting available voices:', error);
    return [];
  }
};

// Speak with events
export const speakWithEvents = async (text, languageCode = 'en', callbacks = {}) => {
  try {
    const voiceCode = getVoiceCode(languageCode);
    
    const speechOptions = {
      ...DEFAULT_VOICE_OPTIONS,
      language: voiceCode,
      onStart: callbacks.onStart || (() => {}),
      onDone: callbacks.onDone || (() => {}),
      onStopped: callbacks.onStopped || (() => {}),
      onError: callbacks.onError || (() => {}),
    };
    
    await Speech.speak(text, speechOptions);
    return true;
  } catch (error) {
    console.error('Error speaking with events:', error);
    if (callbacks.onError) {
      callbacks.onError(error);
    }
    return false;
  }
};

// Speech recognition (placeholder for future implementation)
// Note: Expo doesn't have built-in speech recognition
// You would need to use expo-speech-recognition or a third-party service
export const startListening = async (languageCode = 'en', callbacks = {}) => {
  // TODO: Implement with expo-speech-recognition or cloud service
  console.log('Speech recognition not implemented yet');
  
  // Simulate for development
  if (callbacks.onStart) callbacks.onStart();
  
  // Simulate recognition after 2 seconds
  setTimeout(() => {
    if (callbacks.onResult) {
      callbacks.onResult('I want to make rice and dal');
    }
  }, 2000);
  
  return true;
};

export const stopListening = async () => {
  // TODO: Implement with expo-speech-recognition
  console.log('Stop listening not implemented yet');
  return true;
};

// Utility: Break long text into chunks for better speech
export const breakTextIntoChunks = (text, maxLength = 200) => {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks = [];
  let currentChunk = '';
  
  sentences.forEach(sentence => {
    if ((currentChunk + sentence).length > maxLength) {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = sentence;
    } else {
      currentChunk += sentence;
    }
  });
  
  if (currentChunk) chunks.push(currentChunk.trim());
  
  return chunks;
};

// Speak long text in chunks
export const speakLongText = async (text, languageCode = 'en', options = {}) => {
  try {
    const chunks = breakTextIntoChunks(text);
    
    for (const chunk of chunks) {
      await speak(chunk, languageCode, options);
      // Wait for speech to complete before next chunk
      await new Promise(resolve => {
        const checkInterval = setInterval(async () => {
          const speaking = await isSpeaking();
          if (!speaking) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 100);
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error speaking long text:', error);
    return false;
  }
};