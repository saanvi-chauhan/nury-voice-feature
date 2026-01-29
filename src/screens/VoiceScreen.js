import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import { useUser } from '../contexts/UserContext';
import { generateNuryResponse } from '../services/recommendations';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { SpeechInput } from '../components/SpeechInput';

export default function VoiceScreen({ onNavigate }) {
  const { userProfile } = useUser();
  const [conversation, setConversation] = useState([]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef();

  // Handle what happens when speech ends (after 3s silence or manual stop)
  const handleSpeechEnd = (text) => {
    if (text && text.trim().length > 0) {
      handleSendMessage(text);
    }
  };

  const { isListening, transcript, startListening, stopListening, error } = useSpeechToText({
    onSpeechEnd: handleSpeechEnd
  });

  // Sync transcript to input box while speaking
  useEffect(() => {
    if (isListening) {
      setInputText(transcript);
    }
  }, [transcript, isListening]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // Add user message immediately
    const userMsg = {
      role: 'user',
      text: text.trim(),
      timestamp: Date.now(),
    };
    setConversation(prev => [...prev, userMsg]);
    setInputText(''); // Clear input

    // Simulate Nury thinking/responding
    // In a real app, this would be an API call
    setTimeout(async () => {
      try {
        const response = await generateNuryResponse(text, userProfile);
        const nuryMsg = {
          role: 'nury',
          text: response,
          timestamp: Date.now(),
        };
        setConversation(prev => [...prev, nuryMsg]);

        Speech.speak(response, {
          language: userProfile?.language || 'en',
          pitch: 1.0,
          rate: 0.9,
        });
      } catch (err) {
        console.error("Error generating response:", err);
      }
    }, 1000);
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [conversation]);

  return (
    <LinearGradient
      colors={['#10b981', '#3b82f6']}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => onNavigate('home')}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>NURY Voice Chat</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.conversation}
        contentContainerStyle={styles.conversationContent}
      >
        {conversation.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎤</Text>
            <Text style={styles.emptyTitle}>Start a conversation</Text>
            <Text style={styles.emptyText}>
              Ask me about nutrition, recipes, workouts, or your health goals!
            </Text>
            {error && <Text style={{ color: 'red', marginTop: 10 }}>Error: {error}</Text>}
          </View>
        ) : (
          <View>
            {conversation.map((msg, idx) => (
              <View
                key={idx}
                style={[
                  styles.messageContainer,
                  msg.role === 'user' ? styles.userMessage : styles.nuryMessage,
                ]}
              >
                <View
                  style={[
                    styles.messageBubble,
                    msg.role === 'user' ? styles.userBubble : styles.nuryBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      msg.role === 'user' ? styles.userText : styles.nuryText,
                    ]}
                  >
                    {msg.text}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Showing listening state within the chat flow if desired, or just updating status */}
        {isListening && (
          <Text style={styles.listeningStatus}>
            Thinking... ({transcript})
          </Text>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <TextInput
          style={styles.input}
          placeholder={isListening ? "Listening..." : "Type or tap mic to speak..."}
          placeholderTextColor="#9ca3af"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => handleSendMessage(inputText)}
          returnKeyType="send"
          editable={!isListening} // Disable typing while listening to avoid conflicts
        />

        <SpeechInput
          isListening={isListening}
          onStart={startListening}
          onStop={stopListening}
        />
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  placeholder: {
    width: 40,
  },
  conversation: {
    flex: 1,
  },
  conversationContent: {
    padding: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#d1fae5',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  nuryMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 16,
    padding: 16,
  },
  userBubble: {
    backgroundColor: '#fff',
  },
  nuryBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#1f2937',
  },
  nuryText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1f2937',
  },
  listeningStatus: {
    color: 'white',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 10
  }
});
