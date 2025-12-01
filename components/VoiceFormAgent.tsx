import { useLanguage } from '@/context/LanguageContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Modal,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { ThemedText } from './themed-text';

interface VoiceFormAgentProps {
  visible: boolean;
  onClose: () => void;
  onFieldUpdate: (field: string, value: string) => void;
  fields: { key: string; label: string; question: string }[];
}

export default function VoiceFormAgent({ visible, onClose, onFieldUpdate, fields }: VoiceFormAgentProps) {
  const { t } = useLanguage();
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [status, setStatus] = useState<'idle' | 'speaking' | 'listening' | 'processing'>('idle');
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    if (visible) {
      startInteraction();
    } else {
        reset();
    }
  }, [visible]);

  const reset = () => {
    setCurrentFieldIndex(0);
    setStatus('idle');
    setTranscript('');
  };

  const startInteraction = () => {
    // Agent "speaks" first question
    setStatus('speaking');
    setTimeout(() => {
      setStatus('idle'); // Waiting for user to press mic
    }, 1500);
  };

  const handleMicPress = () => {
    if (status === 'speaking' || status === 'processing') return;

    setStatus('listening');
    setTranscript('');

    // Simulate listening duration
    setTimeout(() => {
      setStatus('processing');
      // Simulate processing/transcription
      setTimeout(() => {
        const mockValue = generateMockValue(fields[currentFieldIndex].key);
        setTranscript(mockValue);
        
        // Fill field
        onFieldUpdate(fields[currentFieldIndex].key, mockValue);

        // Move to next field or finish
        setTimeout(() => {
          if (currentFieldIndex < fields.length - 1) {
            setCurrentFieldIndex((prev) => prev + 1);
            setStatus('speaking');
            setTranscript('');
            setTimeout(() => {
                setStatus('idle');
            }, 1500);
          } else {
            // Done
            setStatus('idle');
            onClose();
          }
        }, 1500);

      }, 1000);
    }, 2000);
  };

  const generateMockValue = (key: string) => {
    switch (key) {
      case 'name': return 'Alice Smith';
      case 'age': return '28';
      case 'gender': return 'Female';
      case 'phone': return '555-0123';
      case 'address': return '123 Maple Street';
      case 'symptoms': return 'Headache and fever for 2 days';
      default: return 'Sample Input';
    }
  };

  const currentQuestion = fields[currentFieldIndex]?.question || "All done!";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Animated.View entering={ZoomIn} exiting={ZoomOut} style={styles.container}>
          
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <MaterialCommunityIcons name="close" size={24} color="#aaa" />
          </TouchableOpacity>

          <View style={styles.agentContainer}>
            <View style={[styles.avatarRing, status === 'speaking' && styles.speakingRing]}>
                <MaterialCommunityIcons name="robot" size={40} color="#fff" />
            </View>
          </View>

          <View style={styles.textContainer}>
            {status === 'speaking' && (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <ThemedText style={styles.agentText}>{currentQuestion}</ThemedText>
                </Animated.View>
            )}
            {status === 'listening' && (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <ThemedText style={styles.statusText}>{t('voice.listening')}</ThemedText>
                </Animated.View>
            )}
            {status === 'processing' && (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <ActivityIndicator color="#0077b6" />
                    <ThemedText style={styles.statusText}>{t('voice.processing')}</ThemedText>
                </Animated.View>
            )}
            {status === 'idle' && transcript === '' && (
                 <ThemedText style={styles.hintText}>{t('voice.tapToSpeak')}</ThemedText>
            )}
             {transcript !== '' && (
                 <ThemedText style={styles.transcriptText}>"{transcript}"</ThemedText>
            )}
          </View>

          <TouchableOpacity
            style={[styles.micBtn, status === 'listening' && styles.micBtnActive]}
            onPress={handleMicPress}
            disabled={status === 'speaking' || status === 'processing'}
          >
            <MaterialCommunityIcons 
                name={status === 'listening' ? "microphone-off" : "microphone"} 
                size={32} 
                color="white" 
            />
          </TouchableOpacity>

        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: '#1A1A1A',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    elevation: 10,
  },
  closeBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    padding: 5,
  },
  agentContainer: {
    marginBottom: 25,
  },
  avatarRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#0077b6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#1A1A1A',
  },
  speakingRing: {
    borderColor: '#4CAF50',
  },
  textContainer: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
  },
  agentText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#fff',
  },
  statusText: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 10,
  },
  hintText: {
    fontSize: 14,
    color: '#666',
  },
  transcriptText: {
    fontSize: 16,
    color: '#4ECDC4',
    fontStyle: 'italic',
  },
  micBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  micBtnActive: {
    backgroundColor: '#FF6B6B',
  },
});
