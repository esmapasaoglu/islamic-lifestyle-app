import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import MoodCheckIn from '../../components/home/MoodCheckIn';
import PrayerStrip from '../../components/home/PrayerStrip';
import DailyContent from '../../components/home/DailyContent';
import DailyTaskCard from '../../components/home/DailyTaskCard';
import AuthNudgeSheet from '../../components/auth/AuthNudgeSheet';
import { useRouter } from 'expo-router';

// Strict Direct Store Imports
import { useAuthStore } from '../../store/authStore';
import { useMoodStore } from '../../store/mood-store';
import { getTurkishDate, getHijriDate } from '../../lib/date-helpers';
import { generateMoodGuidance } from '../../lib/mood-guidance';
import HatArtBackground from '../../components/ui/HatArtBackground';
import { Colors } from '../../constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '../../constants/theme';
import Card from '../../components/ui/Card';

// Quick action buttons data
const QUICK_ACTIONS = [
  { 
    icon: 'calculator-outline' as const, 
    label: 'Zekat\nHesapla', 
    color: Colors.goldAccent,
    route: '/(modals)/zakat-calc' 
  },
  { 
    icon: 'compass-outline' as const, 
    label: 'Kıble\nBul', 
    color: Colors.softTeal,
    route: '/(modals)/qibla' 
  },
  { 
    icon: 'book-outline' as const, 
    label: 'Dua\nArşivi', 
    color: Colors.lavender,
    route: '/(modals)/duas' 
  },
  { 
    icon: 'library-outline' as const,
    label: "Kur'an\nModülü",
    color: Colors.softTeal,
    route: '/(modals)/quran'
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { currentMood, moodNote, guidanceRequestVersion } = useMoodStore();
  const { isGuest } = useAuthStore();
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadSuggestion() {
      if (!currentMood) {
        setAiSuggestion('');
        return;
      }

      setIsLoadingSuggestion(true);
      const suggestion = await generateMoodGuidance({
        mood: currentMood,
        moodNote,
      });

      if (isMounted) {
        setAiSuggestion(suggestion);
        setIsLoadingSuggestion(false);
      }
    }

    loadSuggestion();

    return () => {
      isMounted = false;
    };
  }, [currentMood, guidanceRequestVersion]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cream} />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <HatArtBackground />
          <Text style={styles.bismillah}>بِسْمِ اللَّهِ</Text>
          <Text style={styles.date}>{getHijriDate()} · {getTurkishDate()}</Text>
        </View>

        {/* ===== MOOD CHECK-IN ===== */}
        <MoodCheckIn />

        {/* ===== PRAYER STRIP ===== */}
        <PrayerStrip />

        {/* ===== DAILY CONTENT ===== */}
        <DailyContent />

        {/* ===== DAILY TASK ===== */}
        <DailyTaskCard />

        {/* ===== QUICK ACTIONS ===== */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Hızlı Eylemler</Text>
          <View style={styles.quickActionsGrid}>
            {QUICK_ACTIONS.map((action, i) => (
              <TouchableOpacity 
                key={i} 
                style={styles.quickAction} 
                activeOpacity={0.7}
                onPress={() => router.push(action.route as any)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color + '18' }]}>  
                  <Ionicons name={action.icon} size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ===== AI SUGGESTION ===== */}
        {currentMood && (
          <Card style={styles.aiCard} variant="elevated">
            <View style={styles.aiHeader}>
              <Text style={styles.aiIcon}>🤲</Text>
              <Text style={styles.aiTitle}>Bugün İçin Bir Öneri</Text>
            </View>
            <Text style={styles.aiText}>
              {isLoadingSuggestion ? 'Sana uygun rehberlik hazırlanıyor...' : aiSuggestion}
            </Text>
          </Card>
        )}

        {/* Bottom Spacer */}
        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>

      {/* Auth Nudge — misafir kullanıcılar için */}
      {isGuest && <AuthNudgeSheet badgeCount={0} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing['4xl'],
  },
  header: {
    paddingTop: 48,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bismillah: {
    fontFamily: 'Amiri',
    fontSize: 28,
    color: '#1A1A2E',
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  date: {
    fontFamily: 'DMSans',
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  quickActionsContainer: {
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.sm,
    ...Shadows.small,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  quickActionLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 16,
  },
  aiCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
    backgroundColor: Colors.lavender + '15',
    borderLeftWidth: 4,
    borderLeftColor: Colors.lavender,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  aiIcon: {
    fontSize: 20,
  },
  aiTitle: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  aiText: {
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    lineHeight: 24,
    fontWeight: '400',
  },
});
