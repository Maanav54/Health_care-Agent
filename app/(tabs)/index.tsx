import ChatModal from "@/components/ChatModal";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Language } from "@/constants/translations";
import { useLanguage } from "@/context/LanguageContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useState } from "react";
import { Dimensions, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
    Extrapolation,
    FadeInUp,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function Home() {
  const [chatVisible, setChatVisible] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const headerStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollY.value, [0, 100], [1, 0], Extrapolation.CLAMP),
      transform: [
        { translateY: interpolate(scrollY.value, [0, 100], [0, -50], Extrapolation.CLAMP) },
      ],
    };
  });

  const fabStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: withSpring(1) },
      ],
    };
  });

  return (
    <ThemedView style={{ flex: 1 }}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <ThemedView style={styles.container}>
          
          {/* Header Section */}
          <Animated.View style={[styles.headerContainer, headerStyle]}>
            <View>
                <ThemedText style={styles.greeting}>{t('greeting')}</ThemedText>
                <ThemedText style={styles.userName}>John Doe</ThemedText>
                <View style={styles.langContainer}>
                    {(['en', 'hi', 'te'] as Language[]).map((lang) => (
                        <TouchableOpacity 
                            key={lang} 
                            onPress={() => setLanguage(lang)}
                            style={[styles.langBtn, language === lang && styles.langBtnActive]}
                        >
                            <Text style={[styles.langText, language === lang && styles.langTextActive]}>
                                {lang.toUpperCase()}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
            <TouchableOpacity style={styles.profileBtn}>
                <Image source={require("@/assets/images/doc1.jpg")} style={styles.profileImg} />
            </TouchableOpacity>
          </Animated.View>

          {/* Hero Section */}
          <Animated.View entering={FadeInUp.delay(100).duration(600)}>
            <View style={styles.heroCard}>
                <Image
                    source={require("@/assets/images/hospital.jpg")}
                    style={styles.heroImage}
                    contentFit="cover"
                />
                <View style={styles.heroOverlay}>
                    <ThemedText style={styles.heroTitle}>XYZ Medical Center</ThemedText>
                    <ThemedText style={styles.heroSubtitle}>Advanced Care for You</ThemedText>
                </View>
            </View>
          </Animated.View>

          {/* Quick Actions */}
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">{t('departments')}</ThemedText>
            <TouchableOpacity><ThemedText style={styles.seeAll}>{t('seeAll')}</ThemedText></TouchableOpacity>
          </View>

          <View style={styles.gridContainer}>
            {[
              { name: "Cardiology", icon: "heart-pulse", color: "#FF6B6B" },
              { name: "Neurology", icon: "brain", color: "#4ECDC4" },
              { name: "Orthopaedics", icon: "bone", color: "#FFE66D" },
              { name: "Gynecology", icon: "mother-heart", color: "#FF87C3" },
              { name: "Dental", icon: "tooth", color: "#45B7D1" },
              { name: "Eye Care", icon: "eye", color: "#96CEB4" },
            ].map((d, i) => (
              <Animated.View
                key={i}
                entering={FadeInUp.duration(600).delay(i * 100 + 200)}
                style={styles.gridItem}
              >
                <TouchableOpacity style={[styles.deptCard, { backgroundColor: d.color + '20' }]}>
                  <View style={[styles.iconBox, { backgroundColor: d.color + '40' }]}>
                    <MaterialCommunityIcons name={d.icon as any} size={28} color={d.color} />
                  </View>
                  <ThemedText style={styles.deptText}>{d.name}</ThemedText>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* Top Doctors */}
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">{t('topDoctors')}</ThemedText>
            <TouchableOpacity><ThemedText style={styles.seeAll}>{t('seeAll')}</ThemedText></TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 5 }}>
            {[
              { name: "Dr. Ananya", spec: "Cardiologist", img: require("@/assets/images/doc1.jpg"), rating: 4.8 },
              { name: "Dr. Rishi", spec: "Neurologist", img: require("@/assets/images/doc2.jpg"), rating: 4.9 },
              { name: "Dr. Kavya", spec: "Gynaecologist", img: require("@/assets/images/doc3.jpg"), rating: 4.7 },
            ].map((d, i) => (
              <Animated.View 
                key={i} 
                entering={FadeInUp.duration(600).delay(i * 150 + 400)}
                style={styles.docCardWrapper}
              >
                <TouchableOpacity style={styles.docCard}>
                  <Image source={d.img} style={styles.docImage} />
                  <View style={styles.docInfo}>
                    <ThemedText style={styles.docName}>{d.name}</ThemedText>
                    <ThemedText style={styles.docSpec}>{d.spec}</ThemedText>
                    <View style={styles.ratingContainer}>
                        <MaterialCommunityIcons name="star" size={14} color="#FFD700" />
                        <ThemedText style={styles.ratingText}>{d.rating}</ThemedText>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>

        </ThemedView>
      </Animated.ScrollView>

      {/* FAB */}
      <Animated.View style={[styles.fabContainer, fabStyle]}>
        <TouchableOpacity 
            style={styles.fab} 
            onPress={() => setChatVisible(true)}
            activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="robot" size={32} color="#fff" />
        </TouchableOpacity>
      </Animated.View>

      {/* Chat Modal */}
      <ChatModal visible={chatVisible} onClose={() => setChatVisible(false)} />

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: Platform.OS === 'ios' ? 60 : 40 },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 16,
    opacity: 0.7,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  langContainer: {
    flexDirection: 'row',
    marginTop: 5,
    gap: 8,
  },
  langBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#1e292f',
    borderWidth: 1,
    borderColor: '#333',
  },
  langBtnActive: {
    backgroundColor: '#0077b6',
    borderColor: '#0077b6',
  },
  langText: {
    fontSize: 10,
    color: '#aaa',
    fontWeight: 'bold',
  },
  langTextActive: {
    color: 'white',
  },
  profileBtn: {
    padding: 2,
    borderWidth: 2,
    borderColor: '#0077b6',
    borderRadius: 25,
  },
  profileImg: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
  },
  heroCard: {
    width: '100%',
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 30,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 10,
  },
  seeAll: {
    color: '#0077b6',
    fontSize: 14,
    fontWeight: '600',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  gridItem: {
    width: (width - 55) / 2, // 2 columns with padding
  },
  deptCard: {
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 110,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  deptText: {
    fontSize: 14,
    fontWeight: '600',
  },
  docCardWrapper: {
    marginRight: 15,
  },
  docCard: {
    width: 160,
    padding: 12,
    borderRadius: 20,
    backgroundColor: '#1e292f50', // slightly lighter than bg
    alignItems: 'center',
  },
  docImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  docInfo: {
    alignItems: 'center',
  },
  docName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  docSpec: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,215,0,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  fabContainer: {
    position: "absolute",
    bottom: 30,
    right: 20,
    zIndex: 100,
  },
  fab: {
    backgroundColor: "#0077b6",
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#0077b6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
