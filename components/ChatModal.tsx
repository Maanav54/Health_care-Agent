import { useAppointment } from '@/context/AppointmentContext';
import { useLanguage } from '@/context/LanguageContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface ChatModalProps {
  visible: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
}

export default function ChatModal({ visible, onClose }: ChatModalProps) {
  const { t } = useLanguage();
  const { setAppointment } = useAppointment();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [step, setStep] = useState(0); // 0: Name, 1: Age, 2: Dept, 3: Date, 4: Confirm
  const scrollViewRef = useRef<ScrollView>(null);
  const [bookingData, setBookingData] = useState({
    name: '',
    age: '',
    department: '',
    date: '',
  });

  useEffect(() => {
    if (visible) {
        setMessages([
            { id: '1', text: t('chat.initial'), sender: 'agent' },
        ]);
        setStep(0);
        setBookingData({ name: '', age: '', department: '', date: '' });
    }
  }, [visible]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Process input based on step
    setTimeout(() => {
      processInput(inputText, step);
    }, 600);
  };

  const processInput = (text: string, currentStep: number) => {
    let responseText = '';
    let nextStep = currentStep;

    switch (currentStep) {
      case 0: // Name
        setBookingData((prev) => ({ ...prev, name: text }));
        responseText = t('chat.askAge', { name: text });
        nextStep = 1;
        break;
      case 1: // Age
        setBookingData((prev) => ({ ...prev, age: text }));
        responseText = t('chat.askDept');
        nextStep = 2;
        break;
      case 2: // Dept
        setBookingData((prev) => ({ ...prev, department: text }));
        responseText = t('chat.askDate');
        nextStep = 3;
        break;
      case 3: // Date
        setBookingData((prev) => ({ ...prev, date: text }));
        responseText = t('chat.confirm', { 
            name: bookingData.name, 
            department: bookingData.department, 
            date: text 
        });
        nextStep = 4;
        break;
      case 4: // Confirm
        // Simple check for yes/no or haan/nahi or avunu/kadhu could be added, 
        // but for now we assume any positive-ish length response or just proceed.
        // Ideally we check for keywords in the selected language.
        if (text.length > 0) { 
          responseText = t('chat.confirmed');
          setAppointment({
              ...bookingData,
              date: bookingData.date, // ensure it's captured from step 3
              time: '10:00 AM', // Mock time
              symptoms: 'Routine Checkup', // Mock symptoms
              gender: 'Not Specified',
              status: 'confirmed'
          });
          nextStep = 5; // Done
        } else {
          responseText = t('chat.restart');
          nextStep = 0;
        }
        break;
      default:
        responseText = t('chat.done');
        break;
    }

    const agentMsg: Message = { id: (Date.now() + 1).toString(), text: responseText, sender: 'agent' };
    setMessages((prev) => [...prev, agentMsg]);
    setStep(nextStep);
  };

  // useEffect(() => {
  //   if (visible) {
  //       // Reset on open if needed, or keep history
  //   }
  // }, [visible]);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <ThemedView style={styles.modalContainer}>
            {/* Header */}
          <View style={styles.header}>
            <View style={{flexDirection:'row', alignItems:'center', gap: 10}}>
                <View style={styles.avatar}>
                    <MaterialCommunityIcons name="robot" size={24} color="white" />
                </View>
                <View>
                    <ThemedText style={styles.headerTitle}>Health Assistant</ThemedText>
                    <ThemedText style={styles.headerSubtitle}>Online</ThemedText>
                </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <MaterialCommunityIcons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={{ paddingBottom: 20, paddingTop: 10 }}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((msg, index) => (
              <Animated.View
                key={msg.id}
                entering={FadeInUp.duration(400).delay(index * 50)}
                style={[
                  styles.messageBubble,
                  msg.sender === 'user' ? styles.userBubble : styles.agentBubble,
                ]}
              >
                <ThemedText style={msg.sender === 'user' ? styles.userText : styles.agentText}>
                  {msg.text}
                </ThemedText>
              </Animated.View>
            ))}
          </ScrollView>

          {/* Input */}
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Type a message..."
                placeholderTextColor="#aaa"
                value={inputText}
                onChangeText={setInputText}
                onSubmitEditing={handleSend}
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                <MaterialCommunityIcons name="send" size={22} color="white" />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </ThemedView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    height: '85%',
    backgroundColor: '#1A1A1A', // Dark theme bg
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2C2C2C',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#4CAF50', // Green for online
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0077b6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtn: {
    padding: 5,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  agentBubble: {
    backgroundColor: '#333',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: '#0077b6',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  agentText: {
    color: '#eee',
  },
  userText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#2C2C2C',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#444',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    color: 'white',
    fontSize: 16,
  },
  sendBtn: {
    backgroundColor: '#0077b6',
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
