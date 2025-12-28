import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import { useUser } from '../contexts/UserContext';
import { generateNuryResponse } from '../services/recommendations';

export default function VoiceScreen({ onNavigate }) {
  const { userProfile } = useUser();
  const [conversation, setConversation] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef();

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = {
      role: 'user',
      text: text.trim(),
      timestamp: Date.now(),
    };
    setConversation(prev => [...prev, userMsg]);
    setInputText('');

    setIsListening(true);

    setTimeout(async () => {
      const response = await generateNuryResponse(text, userProfile);
      const nuryMsg = {
        role: 'nury',
        text: response,
        timestamp: Date.now(),
      };
      setConversation(prev => [...prev, nuryMsg]);
      setIsListening(false);

      Speech.speak(response, {
        language: userProfile?.language || 'en',
        pitch: 1.0,
        rate: 0.9,
      });
    }, 1500);
  };

  const startVoiceRecognition = () => {
    // Simulate voice input for demo
    // In production, integrate actual speech recognition
    setIsListening(true);
    setTimeout(() => {
      handleSendMessage("I want to make rice and dal for dinner");
      setIsListening(false);
    }, 2000);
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
          </View>
        ) : (
          conversation.map((msg, idx) => (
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
          ))
        )}
        {isListening && (
          <View style={[styles.messageContainer, styles.nuryMessage]}>
            <View style={[styles.messageBubble, styles.nuryBubble]}>
              <Text style={styles.thinkingText}>NURY is thinking...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <TextInput
          style={styles.input}
          placeholder="Type or tap mic to speak..."
          placeholderTextColor="#9ca3af"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => handleSendMessage(inputText)}
          returnKeyType="send"
        />

        <TouchableOpacity
          style={[
            styles.micButton,
            isListening && styles.micButtonActive,
          ]}
          onPress={startVoiceRecognition}
          disabled={isListening}
        >
          <Text style={styles.micIcon}>
            {isListening ? '🔴' : '🎤'}
          </Text>
        </TouchableOpacity>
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
  thinkingText: {
    fontSize: 16,
    color: '#fff',
    fontStyle: 'italic',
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
  micButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  micButtonActive: {
    backgroundColor: '#ef4444',
  },
  micIcon: {
    fontSize: 24,
  },
});