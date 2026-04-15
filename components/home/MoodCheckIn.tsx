import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import Card from '@/components/ui/Card';
import { Colors, MoodEmojis, MoodLabels, MoodColors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { MoodType } from '@/types';
import { useMoodStore } from '../../store/mood-store';

const MOODS: MoodType[] = ['great', 'good', 'okay', 'difficult', 'struggling'];

export default function MoodCheckIn() {
  const { currentMood, moodNote, isMoodCheckedIn, setMood, setMoodNote, requestGuidance } =
    useMoodStore();

  if (isMoodCheckedIn && currentMood) {
    return (
      <Card style={[styles.card, { borderLeftWidth: 4, borderLeftColor: MoodColors[currentMood] }]}>
        <View style={styles.checkedInRow}>
          <Text style={styles.checkedEmoji}>{MoodEmojis[currentMood]}</Text>
          <View style={styles.checkedInText}>
            <Text style={styles.checkedTitle}>Bugün: {MoodLabels[currentMood]}</Text>
            <Text style={styles.checkedSubtitle}>Bugün sana özel içerikler hazırladım ✨</Text>
          </View>
        </View>
        <TextInput
          style={styles.noteInput}
          value={moodNote}
          onChangeText={setMoodNote}
          placeholder="Istersen duygunu bir cumle ile not et..."
          placeholderTextColor={Colors.textTertiary}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />
        <TouchableOpacity style={styles.sendButton} onPress={requestGuidance} activeOpacity={0.8}>
          <Text style={styles.sendButtonText}>Notu Gonder ve Oneriyi Yenile</Text>
        </TouchableOpacity>
      </Card>
    );
  }

  return (
    <Card style={styles.card} variant="elevated">
      <Text style={styles.title}>Bugün nasıl hissediyorsun?</Text>
      <Text style={styles.subtitle}>Günlük içeriklerin ruh haline göre şekillensin</Text>
      <View style={styles.moodRow}>
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood}
            style={[
              styles.moodButton,
              currentMood === mood && {
                backgroundColor: MoodColors[mood] + '30',
                borderColor: MoodColors[mood],
              },
            ]}
            onPress={() => setMood(mood)}
            activeOpacity={0.7}
          >
            <Text style={styles.moodEmoji}>{MoodEmojis[mood]}</Text>
            <Text style={styles.moodLabel}>{MoodLabels[mood]}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {currentMood && (
        <View>
          <TextInput
            style={styles.noteInput}
            value={moodNote}
            onChangeText={setMoodNote}
            placeholder="Istersen bugun nasil hissettigini kisaca yaz..."
            placeholderTextColor={Colors.textTertiary}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
          <TouchableOpacity style={styles.sendButton} onPress={requestGuidance} activeOpacity={0.8}>
            <Text style={styles.sendButtonText}>Notu Gonder ve Oneriyi Yenile</Text>
          </TouchableOpacity>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.base,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  moodButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
    backgroundColor: Colors.cream,
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  moodLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  noteInput: {
    marginTop: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.softBeige,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    minHeight: 80,
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
    backgroundColor: Colors.warmWhite,
  },
  checkedInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  checkedEmoji: {
    fontSize: 32,
  },
  checkedInText: {
    flex: 1,
  },
  checkedTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  checkedSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sendButton: {
    marginTop: Spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: Colors.inkBlack,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  sendButtonText: {
    color: Colors.textInverse,
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
});
