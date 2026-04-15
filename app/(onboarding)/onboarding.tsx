// Sufi App — Onboarding Ekranı (6 adım)
// Adım 1: Karşılama / Adım 2: İsim & Cinsiyet / Adım 3: Mezhep
// Adım 4: Bildirim Tercihleri / Adım 5: Konum / Adım 6: Hesap Oluştur (Auth)

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import { useUserStore } from '@/store/user-store';
import { Store } from '@/lib/storage';
// Eski auth importları (yorum satırında):
// import { useAuthStore } from '@/store';
// import { signInWithApple, signInAsGuest, saveOnboardingData } from '@/lib/auth';
// import { useGoogleAuth } from '@/hooks/useGoogleAuth';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TOTAL_STEPS = 5; // Auth adımı kaldırıldı (eski: 6)

// ============ MEZHEP VERİSİ ============
const MADHABS = [
  { key: 'hanafi', label: 'Hanefi', desc: 'Türkiye\'de en yaygın' },
  { key: 'shafii', label: 'Şafii', desc: 'Güneydoğu Anadolu\'da yaygın' },
  { key: 'maliki', label: 'Maliki', desc: 'Kuzey Afrika\'da yaygın' },
  { key: 'hanbali', label: 'Hanbeli', desc: 'Arap yarımadasında yaygın' },
  { key: 'general', label: 'Genel', desc: 'Belirli bir mezhep tercihim yok' },
] as const;

export default function OnboardingScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const [currentStep, setCurrentStep] = useState(0);

  // Eski auth state (kaldırıldı):
  // const [isAuthLoading, setIsAuthLoading] = useState(false);
  // const { signInWithGoogle, isReady: isGoogleReady } = useGoogleAuth();

  // Form state
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [madhab, setMadhab] = useState<string>('hanafi');
  const [notifications, setNotifications] = useState({
    adhan: true,
    dailyTask: true,
    morningMotivation: true,
    eveningReflection: true,
  });
  const [locationChoice, setLocationChoice] = useState<'gps' | 'city' | null>(null);
  const [cityInput, setCityInput] = useState('');

  // Store actions
  const { setName: setStoreName, setGender: setStoreGender, setMadhab: setStoreMadhab, setOnboarded, setLocation } = useUserStore();
  // Eski auth store (yorum satırında):
  // const { setAuth, setGuest } = useAuthStore();

  // ============ NAVİGASYON ============
  function goNext() {
    if (currentStep < TOTAL_STEPS - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      scrollRef.current?.scrollTo({ x: next * SCREEN_WIDTH, animated: true });
    }
  }

  function goBack() {
    if (currentStep > 0) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      scrollRef.current?.scrollTo({ x: prev * SCREEN_WIDTH, animated: true });
    }
  }

  // ============ ONBOARDING TAMAMLA ============
  function completeOnboarding() {
    // Zustand store'a kaydet
    setStoreName(name || 'Kullanıcı');
    if (gender) setStoreGender(gender);
    setStoreMadhab(madhab);
    setOnboarded(true);

    if (locationChoice === 'city' && cityInput) {
      setLocation(cityInput, 41.0082, 28.9784);
    }

    // MMKV Store'a kullanıcı profilini kaydet
    Store.setUser({
      id: `user_${Date.now()}`,
      name: name || 'Kullanıcı',
      gender: gender || 'male',
      madhab: (madhab as any) || 'hanafi',
      contentLevel: 'beginner',
      city: cityInput || 'İstanbul',
      latitude: 41.0082,
      longitude: 28.9784,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      createdAt: new Date(),
    });

    // Onboarding tamamlandı flagi
    Store.setOnboardingDone();

    // Bildirim ayarlarını kaydet
    Store.setNotificationSettings({
      adhan: notifications.adhan,
      dailyTask: notifications.dailyTask,
      dailyTaskTime: '08:00',
      morningMotivation: notifications.morningMotivation,
      morningMotivationTime: '07:00',
      eveningReflection: notifications.eveningReflection,
      eveningReflectionTime: '21:00',
    });

    // Ana ekrana yönlendir
    router.replace('/(tabs)');
  }

  // Auth handler'ları tamamen kaldırıldı — kullanıcı girişi istenmiyor.
  // handleAppleSignIn, handleGoogleSignIn, handleSkipAuth fonksiyonları silindi.

  // ============ CAN PROCEED ============
  function canProceed(): boolean {
    switch (currentStep) {
      case 0: return true; // Karşılama
      case 1: return name.trim().length > 0 && gender !== null;
      case 2: return !!madhab;
      case 3: return true; // Bildirimler opsiyonel
      case 4: return locationChoice !== null && (locationChoice === 'gps' || cityInput.trim().length > 0);
      default: return false;
    }
  }

  // ============ RENDER ============
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cream} />

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        {currentStep > 0 && (
          <TouchableOpacity onPress={goBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        )}
        <View style={styles.progressTrack}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.progressDot,
                i <= currentStep && styles.progressDotActive,
              ]}
            />
          ))}
        </View>
        <Text style={styles.stepText}>{currentStep + 1}/{TOTAL_STEPS}</Text>
      </View>

      {/* Steps ScrollView */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
      >
        {/* ===== ADIM 1: KARŞILAMA ===== */}
        <View style={styles.step}>
          <View style={styles.stepContent}>
            <Text style={styles.welcomeEmoji}>🌙</Text>
            <Text style={styles.welcomeTitle}>Hoş Geldin</Text>
            <Text style={styles.welcomeSubtitle}>
              Günlük hayatının içinde manevi bir rehber.{'\n'}
              Sana özel, seninle büyüyen.
            </Text>
            <View style={styles.welcomeFeatures}>
              {[
                { icon: '📿', text: 'Kişiselleştirilmiş sünnet görevleri' },
                { icon: '🕌', text: 'Ezan vakitleri ve namaz takibi' },
                { icon: '✨', text: 'Ruh haline göre içerik önerileri' },
              ].map((item, i) => (
                <View key={i} style={styles.featureRow}>
                  <Text style={styles.featureIcon}>{item.icon}</Text>
                  <Text style={styles.featureText}>{item.text}</Text>
                </View>
              ))}
            </View>
          </View>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={goNext}
            activeOpacity={0.7}
          >
            <Text style={styles.primaryButtonText}>Başlayalım</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* ===== ADIM 2: İSİM & CİNSİYET ===== */}
        <View style={styles.step}>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Seni tanıyalım</Text>
            <Text style={styles.stepSubtitle}>İsmini ve cinsiyetini bilmemiz, içerikleri sana özel hale getirir.</Text>

            <Text style={styles.inputLabel}>Adın</Text>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
              placeholder="Adını gir..."
              placeholderTextColor={Colors.textTertiary}
              autoCapitalize="words"
            />

            <Text style={[styles.inputLabel, { marginTop: Spacing.xl }]}>Cinsiyet</Text>
            <View style={styles.genderRow}>
              <TouchableOpacity
                style={[styles.genderCard, gender === 'male' && styles.genderCardActive]}
                onPress={() => setGender('male')}
                activeOpacity={0.7}
              >
                <Text style={styles.genderEmoji}>👨</Text>
                <Text style={[styles.genderLabel, gender === 'male' && styles.genderLabelActive]}>Erkek</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.genderCard, gender === 'female' && styles.genderCardActive]}
                onPress={() => setGender('female')}
                activeOpacity={0.7}
              >
                <Text style={styles.genderEmoji}>👩</Text>
                <Text style={[styles.genderLabel, gender === 'female' && styles.genderLabelActive]}>Kadın</Text>
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.primaryButton, !canProceed() && styles.buttonDisabled]}
            onPress={goNext}
            disabled={!canProceed()}
            activeOpacity={0.7}
          >
            <Text style={styles.primaryButtonText}>Devam Et</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* ===== ADIM 3: MEZHEP ===== */}
        <View style={styles.step}>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Mezhebin</Text>
            <Text style={styles.stepSubtitle}>Bu tercihin namaz vakitleri ve içerik seçimini etkiler.</Text>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.madhabList}>
              {MADHABS.map((m) => (
                <TouchableOpacity
                  key={m.key}
                  style={[styles.madhabCard, madhab === m.key && styles.madhabCardActive]}
                  onPress={() => setMadhab(m.key)}
                  activeOpacity={0.7}
                >
                  <View style={styles.madhabContent}>
                    <Text style={[styles.madhabLabel, madhab === m.key && styles.madhabLabelActive]}>
                      {m.label}
                    </Text>
                    <Text style={styles.madhabDesc}>{m.desc}</Text>
                  </View>
                  {madhab === m.key && (
                    <Ionicons name="checkmark-circle" size={24} color={Colors.goldAccent} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={goNext}
            activeOpacity={0.7}
          >
            <Text style={styles.primaryButtonText}>Devam Et</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* ===== ADIM 4: BİLDİRİM TERCİHLERİ ===== */}
        <View style={styles.step}>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Bildirimler</Text>
            <Text style={styles.stepSubtitle}>Hangi hatırlatmaları almak istersin?</Text>

            {[
              { key: 'adhan', icon: '🕌', label: 'Ezan vakti bildirimleri', desc: 'Her vakit için hatırlatma' },
              { key: 'dailyTask', icon: '✅', label: 'Günlük görev hatırlatıcısı', desc: 'Her sabah 08:00' },
              { key: 'morningMotivation', icon: '🌅', label: 'Sabah motivasyon mesajı', desc: 'Her sabah 07:00' },
              { key: 'eveningReflection', icon: '🌙', label: 'Gece yansıma sorusu', desc: 'Her akşam 21:00' },
            ].map((item) => (
              <TouchableOpacity
                key={item.key}
                style={[
                  styles.notifCard,
                  notifications[item.key as keyof typeof notifications] && styles.notifCardActive,
                ]}
                onPress={() =>
                  setNotifications((prev) => ({
                    ...prev,
                    [item.key]: !prev[item.key as keyof typeof prev],
                  }))
                }
                activeOpacity={0.7}
              >
                <Text style={styles.notifIcon}>{item.icon}</Text>
                <View style={styles.notifContent}>
                  <Text style={styles.notifLabel}>{item.label}</Text>
                  <Text style={styles.notifDesc}>{item.desc}</Text>
                </View>
                <View
                  style={[
                    styles.toggle,
                    notifications[item.key as keyof typeof notifications] && styles.toggleActive,
                  ]}
                >
                  <View
                    style={[
                      styles.toggleDot,
                      notifications[item.key as keyof typeof notifications] && styles.toggleDotActive,
                    ]}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={goNext}
            activeOpacity={0.7}
          >
            <Text style={styles.primaryButtonText}>Devam Et</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* ===== ADIM 5: KONUM ===== */}
        <View style={styles.step}>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Konumun</Text>
            <Text style={styles.stepSubtitle}>Ezan vakitlerin için konumuna ihtiyacımız var.</Text>

            <TouchableOpacity
              style={[styles.locationCard, locationChoice === 'gps' && styles.locationCardActive]}
              onPress={() => setLocationChoice('gps')}
              activeOpacity={0.7}
            >
              <View style={[styles.locationIcon, { backgroundColor: Colors.softTeal + '18' }]}>
                <Ionicons name="navigate" size={24} color={Colors.softTeal} />
              </View>
              <View style={styles.locationContent}>
                <Text style={styles.locationLabel}>Konumu Paylaş</Text>
                <Text style={styles.locationDesc}>GPS ile otomatik tespit</Text>
              </View>
              {locationChoice === 'gps' && (
                <Ionicons name="checkmark-circle" size={24} color={Colors.goldAccent} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.locationCard, locationChoice === 'city' && styles.locationCardActive]}
              onPress={() => setLocationChoice('city')}
              activeOpacity={0.7}
            >
              <View style={[styles.locationIcon, { backgroundColor: Colors.lavender + '18' }]}>
                <Ionicons name="business" size={24} color={Colors.lavender} />
              </View>
              <View style={styles.locationContent}>
                <Text style={styles.locationLabel}>Şehir Seç</Text>
                <Text style={styles.locationDesc}>Manuel olarak şehrini gir</Text>
              </View>
              {locationChoice === 'city' && (
                <Ionicons name="checkmark-circle" size={24} color={Colors.goldAccent} />
              )}
            </TouchableOpacity>

            {locationChoice === 'city' && (
              <TextInput
                style={[styles.textInput, { marginTop: Spacing.base }]}
                value={cityInput}
                onChangeText={setCityInput}
                placeholder="Şehir adı gir... (ör: İstanbul)"
                placeholderTextColor={Colors.textTertiary}
              />
            )}
          </View>
          <TouchableOpacity
            style={[styles.primaryButton, !canProceed() && styles.buttonDisabled]}
            onPress={completeOnboarding}
            disabled={!canProceed()}
            activeOpacity={0.7}
          >
            <Text style={styles.primaryButtonText}>Başla</Text>
            <Ionicons name="checkmark" size={20} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* Adım 6 (Auth) tamamen kaldırıldı — kullanıcı girişi istenmiyor */}
      </ScrollView>
    </SafeAreaView>
  );
}

// ============ STYLES ============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  // Progress
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.warmWhite,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
  },
  progressTrack: {
    flex: 1,
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  progressDot: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.softBeige,
  },
  progressDotActive: {
    backgroundColor: Colors.goldAccent,
  },
  stepText: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    fontWeight: '600',
  },
  // ScrollView
  scrollView: {
    flex: 1,
  },
  step: {
    width: SCREEN_WIDTH,
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['2xl'],
  },
  stepContent: {
    flex: 1,
    paddingTop: Spacing.lg,
  },
  // Welcome (Step 1)
  welcomeEmoji: {
    fontSize: 56,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  welcomeTitle: {
    fontSize: FontSizes['4xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  welcomeSubtitle: {
    fontSize: FontSizes.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing['2xl'],
  },
  welcomeFeatures: {
    gap: Spacing.base,
    marginTop: Spacing.xl,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.warmWhite,
    padding: Spacing.base,
    borderRadius: BorderRadius.card,
    ...Shadows.small,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureText: {
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    fontWeight: '500',
    flex: 1,
  },
  // Step title/subtitle
  stepTitle: {
    fontSize: FontSizes['3xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  stepSubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  // Inputs
  inputLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textInput: {
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    fontSize: FontSizes.base,
    color: Colors.textPrimary,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
  },
  // Gender
  genderRow: {
    flexDirection: 'row',
    gap: Spacing.base,
  },
  genderCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
    backgroundColor: Colors.warmWhite,
  },
  genderCardActive: {
    borderColor: Colors.goldAccent,
    backgroundColor: Colors.goldAccent + '08',
  },
  genderEmoji: {
    fontSize: 36,
    marginBottom: Spacing.sm,
  },
  genderLabel: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  genderLabelActive: {
    color: Colors.goldAccent,
    fontWeight: '700',
  },
  // Madhab
  madhabList: {
    flex: 1,
  },
  madhabCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
    backgroundColor: Colors.warmWhite,
  },
  madhabCardActive: {
    borderColor: Colors.goldAccent,
    backgroundColor: Colors.goldAccent + '08',
  },
  madhabContent: {
    flex: 1,
  },
  madhabLabel: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  madhabLabelActive: {
    color: Colors.goldAccent,
  },
  madhabDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
  },
  // Notifications
  notifCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
    backgroundColor: Colors.warmWhite,
    gap: Spacing.md,
  },
  notifCardActive: {
    borderColor: Colors.sageGreen + '60',
    backgroundColor: Colors.sageGreen + '08',
  },
  notifIcon: {
    fontSize: 24,
  },
  notifContent: {
    flex: 1,
  },
  notifLabel: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  notifDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
  },
  toggle: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.softBeige,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: Colors.sageGreen,
  },
  toggleDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.warmWhite,
    alignSelf: 'flex-start',
  },
  toggleDotActive: {
    alignSelf: 'flex-end',
  },
  // Location
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
    backgroundColor: Colors.warmWhite,
    gap: Spacing.md,
  },
  locationCardActive: {
    borderColor: Colors.goldAccent,
    backgroundColor: Colors.goldAccent + '08',
  },
  locationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationContent: {
    flex: 1,
  },
  locationLabel: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  locationDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
  },
  // Auth Step (Step 6)
  authHeader: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  authEmoji: {
    fontSize: 48,
    marginBottom: Spacing.base,
  },
  authButtons: {
    gap: Spacing.md,
    marginBottom: Spacing['2xl'],
  },
  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.inkBlack,
    paddingVertical: Spacing.base,
    borderRadius: BorderRadius.card,
    ...Shadows.medium,
  },
  appleButtonText: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textInverse,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.warmWhite,
    paddingVertical: Spacing.base,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
    ...Shadows.small,
  },
  googleButtonText: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  authBenefits: {
    gap: Spacing.md,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  benefitText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    flex: 1,
  },
  // Buttons
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.goldAccent,
    paddingVertical: Spacing.base,
    borderRadius: BorderRadius.card,
    ...Shadows.medium,
  },
  primaryButtonText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textInverse,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  skipButtonText: {
    fontSize: FontSizes.md,
    color: Colors.textTertiary,
    fontWeight: '500',
  },
});
