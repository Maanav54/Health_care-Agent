import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAppointment } from "@/context/AppointmentContext";
import { useLanguage } from "@/context/LanguageContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function AppointmentDetails() {
  const { appointment } = useAppointment();
  const { t } = useLanguage();

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(600)}>
          <View style={styles.header}>
            <ThemedText style={styles.title}>{t('appointmentDetails')}</ThemedText>
            <ThemedText style={styles.subtitle}>
              {appointment ? t('confirmed') : t('pending')}
            </ThemedText>
          </View>
        </Animated.View>

        {appointment ? (
            <View style={styles.detailsContainer}>
                {/* Appointment Card */}
                <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.card}>
                    <View style={styles.cardHeader}>
                        <MaterialCommunityIcons name="calendar-check" size={24} color="#0077b6" />
                        <ThemedText style={styles.cardTitle}>{t('status')}: {t('confirmed')}</ThemedText>
                    </View>
                    <View style={styles.divider} />
                    
                    <View style={styles.row}>
                        <View style={styles.infoItem}>
                            <ThemedText style={styles.label}>{t('patientName')}</ThemedText>
                            <ThemedText style={styles.value}>{appointment.name}</ThemedText>
                        </View>
                        <View style={styles.infoItem}>
                            <ThemedText style={styles.label}>{t('age')}</ThemedText>
                            <ThemedText style={styles.value}>{appointment.age}</ThemedText>
                        </View>
                    </View>

                    <View style={styles.row}>
                        <View style={styles.infoItem}>
                            <ThemedText style={styles.label}>{t('department')}</ThemedText>
                            <ThemedText style={styles.value}>{appointment.department}</ThemedText>
                        </View>
                        <View style={styles.infoItem}>
                            <ThemedText style={styles.label}>{t('date')}</ThemedText>
                            <ThemedText style={styles.value}>{appointment.date}</ThemedText>
                        </View>
                    </View>

                     <View style={styles.row}>
                        <View style={styles.infoItem}>
                            <ThemedText style={styles.label}>{t('time')}</ThemedText>
                            <ThemedText style={styles.value}>{appointment.time}</ThemedText>
                        </View>
                    </View>
                </Animated.View>

                {/* Health Report Mockup */}
                <Animated.View entering={FadeInDown.delay(300).duration(600)} style={styles.sectionHeader}>
                    <ThemedText style={styles.sectionTitle}>{t('healthReport')}</ThemedText>
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(400).duration(600)} style={styles.reportCard}>
                    <View style={styles.reportRow}>
                        <MaterialCommunityIcons name="heart-pulse" size={24} color="#FF6B6B" />
                        <View style={styles.reportInfo}>
                            <ThemedText style={styles.reportLabel}>Blood Pressure</ThemedText>
                            <ThemedText style={styles.reportValue}>120/80 mmHg</ThemedText>
                        </View>
                        <MaterialCommunityIcons name="check-circle" size={20} color="#4CAF50" />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.reportRow}>
                        <MaterialCommunityIcons name="water" size={24} color="#4ECDC4" />
                        <View style={styles.reportInfo}>
                            <ThemedText style={styles.reportLabel}>Sugar Level</ThemedText>
                            <ThemedText style={styles.reportValue}>95 mg/dL</ThemedText>
                        </View>
                        <MaterialCommunityIcons name="check-circle" size={20} color="#4CAF50" />
                    </View>
                     <View style={styles.divider} />
                    <View style={styles.reportRow}>
                        <MaterialCommunityIcons name="weight" size={24} color="#FFE66D" />
                        <View style={styles.reportInfo}>
                            <ThemedText style={styles.reportLabel}>Weight</ThemedText>
                            <ThemedText style={styles.reportValue}>70 kg</ThemedText>
                        </View>
                        <MaterialCommunityIcons name="minus-circle" size={20} color="#aaa" />
                    </View>
                </Animated.View>

            </View>
        ) : (
            <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.emptyState}>
                <MaterialCommunityIcons name="calendar-blank" size={64} color="#333" />
                <ThemedText style={styles.emptyText}>No appointment booked yet.</ThemedText>
                <ThemedText style={styles.emptySubText}>Use the chatbot on the home screen to book an appointment.</ThemedText>
            </Animated.View>
        )}

      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    color: '#0077b6',
    fontWeight: '600',
  },
  detailsContainer: {
    gap: 20,
  },
  card: {
    backgroundColor: "#1e292f50",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0077b6',
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginVertical: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  infoItem: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  sectionHeader: {
    marginTop: 10,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  reportCard: {
    backgroundColor: "#1e292f50",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  reportInfo: {
    flex: 1,
  },
  reportLabel: {
    fontSize: 14,
    color: '#ccc',
  },
  reportValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubText: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 20,
  },
});
