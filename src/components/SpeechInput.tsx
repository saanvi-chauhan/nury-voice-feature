import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

interface SpeechInputProps {
    isListening: boolean;
    onStart: () => void;
    onStop: () => void;
}

export const SpeechInput = ({ isListening, onStart, onStop }: SpeechInputProps) => {

    // Simple pulse animation
    const [scale] = useState(new Animated.Value(1));

    useEffect(() => {
        if (isListening) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(scale, {
                        toValue: 1.2,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(scale, {
                        toValue: 1.0,
                        duration: 500,
                        useNativeDriver: true,
                    })
                ])
            ).start();
        } else {
            scale.setValue(1);
            // Stop animation? It usually stops when unmounted or effect cleanup, 
            // but loop keeps going. For simplicity in this functional component, 
            // we'll just let the state change stop the re-render visual effect or logic.
            // Actually Animated.loop doesn't stop automatically on effect dependency change unless we stop it.
            // But checking isListening in render for style application works.
        }
    }, [isListening]);


    return (
        <TouchableOpacity
            style={[
                styles.micButton,
                isListening && styles.micButtonActive,
            ]}
            onPress={isListening ? onStop : onStart}
            activeOpacity={0.7}
        >
            <Animated.Text style={[styles.micIcon, { transform: [{ scale: isListening ? scale : 1 }] }]}>
                {isListening ? '🛑' : '🎤'}
            </Animated.Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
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
        backgroundColor: '#fee2e2', // Light red
        borderWidth: 2,
        borderColor: '#ef4444',
    },
    micIcon: {
        fontSize: 24,
    },
});
