import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Card from '@/components/ui/Card';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import {
  fetchPrayerTimes,
  getPrayerIcon,
  getPrayerNameTr,
  getNextPrayer,
  formatRemainingTime,
  PrayerTimesResponse,
} from '@/lib/prayer-times';
import { useUserStore } from '@/store/user-store';

const PRAYER_ORDER = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

export default function PrayerStrip() {
  const { latitude, longitude, madhab } = useUserStore();
  const [times, setTimes] = useState<PrayerTimesResponse | null>(null);
  const [next, setNext] = useState<{ name: string; time: string; remainingMinutes: number } | null>(null);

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

  if (!times) {
    return (
      <Card style={styles.container}>
        <Text style={styles.loadingText}>Ezan vakitleri yükleniyor...</Text>
      </Card>
    );
  }

  return (
    <View style={styles.container}>
      {/* Next Prayer Hero */}
      {next && (
        <Card style={styles.nextPrayerCard} variant="elevated">
          <View style={styles.nextPrayerRow}>
            <View>
              <Text style={styles.nextLabel}>Sonraki Vakit</Text>
              <Text style={styles.nextPrayerName}>{next.name}</Text>
            </View>
            <View style={styles.nextTimeContainer}>
              <Text style={styles.nextTime}>{next.time}</Text>
              <Text style={styles.nextCountdown}>{formatRemainingTime(next.remainingMinutes)} kaldı</Text>
            </View>
          </View>
        </Card>
      )}

      {/* All Prayer Times Strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.stripContainer}
      >
        {PRAYER_ORDER.map((prayer) => {
          const isNext = next?.name === getPrayerNameTr(prayer);
          return (
            <View
              key={prayer}
              style={[
                styles.prayerItem,
                isNext && styles.prayerItemActive,
              ]}
            >
              <Text style={styles.prayerIcon}>{getPrayerIcon(prayer)}</Text>
              <Text style={[styles.prayerName, isNext && styles.prayerNameActive]}>
                {getPrayerNameTr(prayer)}
              </Text>
              <Text style={[styles.prayerTime, isNext && styles.prayerTimeActive]}>
                {times[prayer]}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.base,
  },
  loadingText: {
    color: Colors.textTertiary,
    textAlign: 'center',
    padding: Spacing.xl,
    fontSize: FontSizes.md,
  },
  nextPrayerCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.md,
    backgroundColor: Colors.inkBlack,
  },
  nextPrayerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextLabel: {
    fontSize: FontSizes.xs,
    color: Colors.goldAccent,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  nextPrayerName: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.textInverse,
  },
  nextTimeContainer: {
    alignItems: 'flex-end',
  },
  nextTime: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.goldAccent,
    fontVariant: ['tabular-nums'],
  },
  nextCountdown: {
    fontSize: FontSizes.sm,
    color: Colors.textInverse,
    opacity: 0.7,
    marginTop: 2,
  },
  stripContainer: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
  },
  prayerItem: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    borderRadius: BorderRadius.card,
    backgroundColor: Colors.warmWhite,
    minWidth: 72,
    ...Shadows.small,
  },
  prayerItemActive: {
    backgroundColor: Colors.goldAccent + '15',
    borderWidth: 1.5,
    borderColor: Colors.goldAccent,
  },
  prayerIcon: {
    fontSize: 20,
    marginBottom: Spacing.xs,
  },
  prayerName: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 2,
  },
  prayerNameActive: {
    color: Colors.goldAccent,
    fontWeight: '700',
  },
  prayerTime: {
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  prayerTimeActive: {
    color: Colors.goldAccent,
  },
});
