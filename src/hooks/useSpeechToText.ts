import { useState, useEffect, useRef, useCallback } from 'react';
import Voice, { SpeechResultsEvent, SpeechErrorEvent } from '@react-native-voice/voice';

// Log the Voice object availability
console.log('Voice Module:', Voice);
if (!Voice) {
  console.error('Voice module is null! Native module not linked.');
}

interface UseSpeechToTextProps {
  onSpeechEnd?: (text: string) => void;
}

export const useSpeechToText = ({ onSpeechEnd }: UseSpeechToTextProps = {}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Timer reference for silence detection
  const silenceTimer = useRef<NodeJS.Timeout | null>(null);

  const resetSilenceTimer = useCallback(() => {
    if (silenceTimer.current) {
      clearTimeout(silenceTimer.current);
    }

    // Auto-stop after 3 seconds of silence
    silenceTimer.current = setTimeout(async () => {
      console.log('Silence detected, stopping listening...');
      await stopListening();
    }, 3000);
  }, []);

  const onSpeechStart = (e: any) => {
    console.log('onSpeechStart: ', e);
    setIsListening(true);
    setError(null);
    resetSilenceTimer();
  };

  const onSpeechEndHandler = (e: any) => {
    console.log('onSpeechEnd: ', e);
    setIsListening(false);
    if (silenceTimer.current) {
      clearTimeout(silenceTimer.current);
    }
  };

  const onSpeechError = (e: SpeechErrorEvent) => {
    console.log('onSpeechError: ', e);
    setError(JSON.stringify(e.error));
    setIsListening(false);
    if (silenceTimer.current) {
      clearTimeout(silenceTimer.current);
    }
  };

  const onSpeechResults = (e: SpeechResultsEvent) => {
    console.log('onSpeechResults: ', e);
    if (e.value && e.value[0]) {
      setTranscript(e.value[0]);
      resetSilenceTimer(); // Reset timer on new results
    }
  };

  const onSpeechPartialResults = (e: SpeechResultsEvent) => {
    console.log('onSpeechPartialResults: ', e);
    if (e.value && e.value[0]) {
      setTranscript(e.value[0]);
      resetSilenceTimer(); // Reset timer on new partial results
    }
  };

  const startListening = async () => {
    try {
      if (!Voice) {
        setError('Voice module not available');
        return;
      }
      setTranscript('');
      setError(null);
      await Voice.start('en-US');
    } catch (e) {
      console.error(e);
      setError('Failed to start listening');
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
      setIsListening(false);
      // If we have a transcript, trigger the completion callback
      // We use a ref or check state, but verify if we have content
      // Note: transcript state might not be immediately updated here if relying on closure
      // but usually Voice.stop() triggers onSpeechEnd which is where final logic sits.
      // However, for silence functionality, we might want to manually trigger.
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = onSpeechEndHandler;
    Voice.onSpeechError = onSpeechError;
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechPartialResults = onSpeechPartialResults;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
      if (silenceTimer.current) {
        clearTimeout(silenceTimer.current);
      }
    };
  }, []);

  // Trigger onSpeechEnd callback when listening stops and we have text
  useEffect(() => {
    if (!isListening && transcript && onSpeechEnd) {
      onSpeechEnd(transcript);
    }
  }, [isListening, transcript]);

  return {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    hasPermission: true // Simplified for now, permissions are handled by OS dialogs usually
  };
};
