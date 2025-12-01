import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import VoiceFormAgent from '@/components/VoiceFormAgent';
import { useLanguage } from '@/context/LanguageContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function FillForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    address: '',
    symptoms: '',
  });
  const [voiceAgentVisible, setVoiceAgentVisible] = useState(false);

  const fields = [
    { key: 'name', label: t('patientName'), question: t('chat.initial') },
    { key: 'age', label: t('age'), question: t('chat.askAge', { name: '' }) },
    { key: 'gender', label: t('gender'), question: t('gender') + '?' }, 
    { key: 'phone', label: t('phoneNumber'), question: t('phoneNumber') + '?' }, 
    { key: 'address', label: t('address'), question: t('address') + '?' }, 
    { key: 'symptoms', label: t('symptoms'), question: t('describeSymptoms') }, 
  ];

  const handleFieldUpdate = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          <Animated.View entering={FadeInDown.delay(100).duration(600)}>
            <View style={styles.header}>
                <ThemedText style={styles.title}>{t('patientIntake')}</ThemedText>
                <ThemedText style={styles.subtitle}>Please fill in your details below.</ThemedText>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(600)}>
            <TouchableOpacity style={styles.voiceCard} onPress={() => setVoiceAgentVisible(true)}>
                <View style={styles.voiceIconContainer}>
                    <MaterialCommunityIcons name="microphone" size={30} color="white" />
                </View>
                <View style={{flex: 1}}>
                    <ThemedText style={styles.voiceTitle}>{t('fillWithVoice')}</ThemedText>
                    <ThemedText style={styles.voiceSubtitle}>Let our AI assistant help you fill this form.</ThemedText>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={24} color="#aaa" />
            </TouchableOpacity>
          </Animated.View>

          <View style={styles.formContainer}>
            {fields.map((field, index) => (
              <Animated.View 
                key={field.key} 
                entering={FadeInDown.delay(300 + index * 50).duration(500)}
                style={styles.inputGroup}
              >
                <ThemedText style={styles.label}>{field.label}</ThemedText>
                <TextInput
                  style={[styles.input, field.key === 'symptoms' && styles.textArea]}
                  placeholder={`Enter ${field.label}`}
                  placeholderTextColor="#666"
                  value={formData[field.key as keyof typeof formData]}
                  onChangeText={(text) => handleFieldUpdate(field.key, text)}
                  multiline={field.key === 'symptoms'}
                />
              </Animated.View>
            ))}

            <Animated.View entering={FadeInDown.delay(600).duration(600)}>
                <TouchableOpacity style={styles.submitBtn}>
                    <ThemedText style={styles.submitBtnText}>{t('submitForm')}</ThemedText>
                </TouchableOpacity>
            </Animated.View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      <VoiceFormAgent
        visible={voiceAgentVisible}
        onClose={() => setVoiceAgentVisible(false)}
        onFieldUpdate={handleFieldUpdate}
        fields={fields}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  voiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e292f',
    padding: 20,
    borderRadius: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#333',
  },
  voiceIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0077b6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  voiceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  voiceSubtitle: {
    fontSize: 13,
    opacity: 0.7,
  },
  formContainer: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 4,
    color: '#ccc',
  },
  input: {
    backgroundColor: '#1e292f50',
    borderRadius: 15,
    padding: 16,
    fontSize: 16,
    color: 'white',
    borderWidth: 1,
    borderColor: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#0077b6',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: "#0077b6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitBtnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
