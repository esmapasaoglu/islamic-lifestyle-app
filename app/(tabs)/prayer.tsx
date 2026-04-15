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
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import { useUserStore } from '@/store/user-store';
import {
  fetchPrayerTimes,
  getPrayerIcon,
  getPrayerNameTr,
  getNextPrayer,
  formatRemainingTime,
  getCurrentPrayerIndex,
  PrayerTimesResponse,
} from '@/lib/prayer-times';

const PRAYER_ORDER = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

// Mock prayer completion for calendar
const MOCK_CALENDAR_DATA = [
  5,5,4,3,5,5,5,  // week 1
  4,5,3,5,5,2,5,  // week 2
  5,5,5,4,5,5,3,  // week 3
  5,4,5,5,0,0,0,  // week 4 (future days = 0)
];

// Mock prayer check-in state
const INITIAL_PRAYER_STATE: Record<string, boolean> = {
  Fajr: false,
  Sunrise: false,
  Dhuhr: false,
  Asr: false,
  Maghrib: false,
  Isha: false,
};

export default function PrayerScreen() {
  const { latitude, longitude, madhab, city } = useUserStore();
  const [times, setTimes] = useState<PrayerTimesResponse | null>(null);
  const [next, setNext] = useState<{ name: string; time: string; remainingMinutes: number } | null>(null);
  const [checkedPrayers, setCheckedPrayers] = useState(INITIAL_PRAYER_STATE);
  const completedPrayers = Object.values(checkedPrayers).filter(Boolean).length;

  useEffect(() => {
    loadTimes();
  }, [latitude, longitude, madhab]);

  useEffect(() => {
    if (times) {
      setNext(getNextPrayer(times));
      const interval = setInterval(() => {
        setNext(getNextPrayer(times));
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [times]);

  async function loadTimes() {
    const data = await fetchPrayerTimes(latitude, longitude, madhab);
    setTimes(data);
  }

  function togglePrayer(prayer: string) {
    setCheckedPrayers((prev) => ({ ...prev, [prayer]: !prev[prayer] }));
  }

  const madhapLabel =
    madhab === 'hanafi'
      ? 'Hanefi'
      : madhab === 'shafii'
      ? 'Şafii'
      : madhab === 'maliki'
      ? 'Maliki'
      : madhab === 'hanbali'
      ? 'Hanbeli'
      : 'Genel';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cream} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Vakit & İbadet</Text>
          <Text style={styles.headerSubtitle}>
            📍 {city}, Türkiye · {madhapLabel}
          </Text>
        </View>

        {/* ===== NEXT PRAYER HERO ===== */}
        {next && (
          <Card style={styles.heroCard} variant="elevated">
            <View style={styles.heroContent}>
              <Text style={styles.heroLabel}>SONRAKİ VAKİT</Text>
              <Text style={styles.heroName}>{next.name}</Text>
              <Text style={styles.heroTime}>{next.time}</Text>
              <View style={styles.heroCountdown}>
                <Ionicons name="time-outline" size={16} color={Colors.goldAccent} />
                <Text style={styles.heroCountdownText}>
                  {formatRemainingTime(next.remainingMinutes)} kaldı
                </Text>
              </View>
            </View>
          </Card>
        )}

        {/* ===== TODAY'S TIMES ===== */}
        <Card style={styles.timesCard} variant="elevated">
          <Text style={styles.sectionTitle}>Bugünün Vakitleri</Text>
          {times &&
            PRAYER_ORDER.map((prayer) => {
              const isNext = next?.name === getPrayerNameTr(prayer);
              const isChecked = checkedPrayers[prayer];
              return (
                <TouchableOpacity
                  key={prayer}
                  style={[styles.prayerRow, isNext && styles.prayerRowActive]}
                  onPress={() => togglePrayer(prayer)}
                  activeOpacity={0.7}
                >
                  <View style={styles.prayerLeft}>
                    <Text style={styles.prayerIcon}>{getPrayerIcon(prayer)}</Text>
                    <Text style={[styles.prayerName, isNext && styles.prayerNameActive]}>
                      {getPrayerNameTr(prayer)}
                    </Text>
                    {isNext && (
                      <View style={styles.nowBadge}>
                        <Text style={styles.nowText}>ŞİMDİ</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.prayerRight}>
                    <Text style={[styles.prayerTime, isNext && styles.prayerTimeActive]}>
                      {times[prayer]}
                    </Text>
                    <View style={[styles.prayerCheck, isChecked && styles.prayerCheckDone]}>
                      {isChecked && (
                        <Ionicons name="checkmark" size={14} color={Colors.textInverse} />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          <View style={styles.completionRow}>
            <Text style={styles.completionText}>Bugün: {completedPrayers}/6 vakit</Text>
            <ProgressBar
              progress={completedPrayers / 6}
              color={Colors.sageGreen}
              style={{ marginTop: Spacing.sm }}
            />
          </View>
        </Card>

        {/* ===== MONTHLY CALENDAR ===== */}
        <Card style={styles.calendarCard} variant="elevated">
          <Text style={styles.sectionTitle}>Aylık Takvim</Text>
          <Text style={styles.calendarSubtitle}>Nisan 2026</Text>

          <View style={styles.calendarGrid}>
            {/* Day labels */}
            {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map((d) => (
              <Text key={d} style={styles.dayLabel}>{d}</Text>
            ))}
            {/* Calendar cells */}
            {MOCK_CALENDAR_DATA.map((completed, i) => {
              let color = Colors.softBeige;
              if (completed === 5) color = Colors.sageGreen;
              else if (completed >= 3) color = Colors.warmAmber;
              else if (completed >= 1) color = Colors.dustyRose;
              return (
                <View key={i} style={styles.calendarCell}>
                  <View style={[styles.calendarDot, { backgroundColor: color }]}>
                    <Text style={styles.calendarDay}>{i + 1}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.sageGreen }]} />
              <Text style={styles.legendText}>5/5</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.warmAmber }]} />
              <Text style={styles.legendText}>3-4/5</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.dustyRose }]} />
              <Text style={styles.legendText}>1-2/5</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.softBeige }]} />
              <Text style={styles.legendText}>0/5</Text>
            </View>
          </View>
        </Card>

        {/* ===== WEEKLY STATS ===== */}
        <Card style={styles.statsCard} variant="elevated">
          <Text style={styles.sectionTitle}>Bu Haftanın İstatistikleri</Text>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Toplam Namaz</Text>
            <Text style={styles.statValue}>28/35</Text>
          </View>
          <ProgressBar progress={28 / 35} color={Colors.sageGreen} />

          <View style={[styles.statRow, { marginTop: Spacing.base }]}>
            <Text style={styles.statLabel}>En Düzenli</Text>
            <Text style={styles.statValue}>Akşam (%95)</Text>
          </View>
          <ProgressBar progress={0.95} color={Colors.softTeal} />

          <View style={[styles.statRow, { marginTop: Spacing.base }]}>
            <Text style={styles.statLabel}>Geliştirilecek</Text>
            <Text style={styles.statValue}>İmsak (%40)</Text>
          </View>
          <ProgressBar progress={0.4} color={Colors.warmAmber} />

          <View style={[styles.statRow, { marginTop: Spacing.base }]}>
            <Text style={styles.statLabel}>Cami Namazı</Text>
            <Text style={styles.statValue}>12 vakit</Text>
          </View>
        </Card>

        <View style={{ height: Spacing['4xl'] }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  scrollContent: {
    paddingBottom: Spacing['4xl'],
  },
  header: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes['3xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  // Hero
  heroCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
    backgroundColor: Colors.inkBlack,
    alignItems: 'center',
    paddingVertical: Spacing['2xl'],
  },
  heroContent: {
    alignItems: 'center',
  },
  heroLabel: {
    fontSize: FontSizes.xs,
    color: Colors.goldAccent,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  heroName: {
    fontSize: FontSizes['4xl'],
    fontWeight: '700',
    color: Colors.textInverse,
    marginBottom: Spacing.xs,
  },
  heroTime: {
    fontSize: FontSizes['5xl'],
    fontWeight: '700',
    color: Colors.goldAccent,
    fontVariant: ['tabular-nums'],
    marginBottom: Spacing.md,
  },
  heroCountdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.goldAccent + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
  },
  heroCountdownText: {
    fontSize: FontSizes.sm,
    color: Colors.goldAccent,
    fontWeight: '600',
  },
  // Times Card
  timesCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.base,
  },
  prayerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.softBeige,
  },
  prayerRowActive: {
    backgroundColor: Colors.goldAccent + '08',
    marginHorizontal: -Spacing.base,
    paddingHorizontal: Spacing.base,
    borderRadius: BorderRadius.md,
    borderBottomColor: 'transparent',
  },
  prayerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  prayerIcon: {
    fontSize: 20,
  },
  prayerName: {
    fontSize: FontSizes.base,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  prayerNameActive: {
    fontWeight: '700',
    color: Colors.goldAccent,
  },
  nowBadge: {
    backgroundColor: Colors.goldAccent,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  nowText: {
    fontSize: 9,
    fontWeight: '800',
    color: Colors.textInverse,
    letterSpacing: 0.5,
  },
  prayerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  prayerTime: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  prayerTimeActive: {
    color: Colors.goldAccent,
    fontWeight: '700',
  },
  prayerCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.softBeige,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prayerCheckDone: {
    backgroundColor: Colors.sageGreen,
    borderColor: Colors.sageGreen,
  },
  completionRow: {
    marginTop: Spacing.base,
    paddingTop: Spacing.md,
  },
  completionText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 4,
  },
  // Calendar
  calendarCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  calendarSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    marginTop: -Spacing.sm,
    marginBottom: Spacing.md,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  calendarCell: {
    width: '14.28%',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  calendarDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarDay: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.textInverse,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.base,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.softBeige,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
  },
  // Stats
  statsCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  statValue: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});
