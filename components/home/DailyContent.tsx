import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Alert } from 'react-native';
import Card from '@/components/ui/Card';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, Shadows } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { getDailyFocus } from '@/lib/daily-focus';

export default function DailyContent() {
  const dailyFocus = getDailyFocus();

  const typeLabel = 'Günün Odak Noktası';

  const handleShare = async () => {
    const shareText =
      `${typeLabel}\n` +
      `Tema: ${dailyFocus.theme}\n\n` +
      `${dailyFocus.ayahArabic}\n\n` +
      `${dailyFocus.ayahTurkish}\n` +
      `${dailyFocus.source}\n\n` +
      `Kısa Tefsir: ${dailyFocus.shortTafsir}`;

    try {
      await Share.share({ message: shareText });
    } catch {
      Alert.alert('Paylaşım Hatası', 'İçerik paylaşılırken bir sorun oluştu.');
    }
  };

  return (
    <Card style={styles.card} variant="elevated">
      {/* Decorative top bar */}
      <View style={styles.topBar}>
        <View style={styles.typeTag}>
          <Text style={styles.typeText}>{typeLabel}</Text>
        </View>
        <View style={styles.verifiedBadge}>
          <Ionicons name="checkmark-circle" size={14} color={Colors.sageGreen} />
          <Text style={styles.verifiedText}>Doğrulanmış</Text>
        </View>
      </View>

      {/* Theme */}
      <Text style={styles.themeText}>Tema: {dailyFocus.theme}</Text>

      {/* Arabic Text */}
      {dailyFocus.ayahArabic && (
        <View style={styles.arabicContainer}>
          <Text style={[styles.arabicText, { fontFamily: 'Amiri' }]}>{dailyFocus.ayahArabic}</Text>
        </View>
      )}

      {/* Divider */}
      <View style={styles.divider} />

      {/* Turkish Text */}
      <Text style={styles.turkishText}>{dailyFocus.ayahTurkish}</Text>

      {/* Source */}
      <Text style={styles.source}>{dailyFocus.source}</Text>

      {/* Short Tafsir */}
      <View style={styles.tafsirContainer}>
        <Text style={styles.tafsirTitle}>Kısa Tefsir</Text>
        <Text style={styles.tafsirText}>{dailyFocus.shortTafsir}</Text>
      </View>

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} activeOpacity={0.75} onPress={handleShare}>
          <Ionicons name="share-outline" size={18} color={Colors.textSecondary} />
          <Text style={styles.actionText}>Paylaş</Text>
        </TouchableOpacity>
        <View style={styles.actionButton}>
          <Ionicons name="bookmark-outline" size={18} color={Colors.textSecondary} />
          <Text style={styles.actionText}>Kaydet</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
    overflow: 'hidden',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.base,
  },
  typeTag: {
    backgroundColor: Colors.goldAccent + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
  },
  typeText: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.goldAccent,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  verifiedText: {
    fontSize: FontSizes.xs,
    color: Colors.sageGreen,
    fontWeight: '500',
  },
  themeText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  arabicContainer: {
    backgroundColor: Colors.cream,
    borderRadius: 12,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  arabicText: {
    fontSize: FontSizes['2xl'],
    color: Colors.inkBlack,
    textAlign: 'center',
    lineHeight: 42,
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.softBeige,
    marginVertical: Spacing.md,
  },
  turkishText: {
    fontSize: FontSizes.base,
    color: Colors.textPrimary,
    lineHeight: 26,
    fontWeight: '500',
    marginBottom: Spacing.md,
  },
  source: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    fontStyle: 'italic',
    marginBottom: Spacing.base,
  },
  tafsirContainer: {
    backgroundColor: Colors.cream,
    borderRadius: 10,
    padding: Spacing.md,
    marginBottom: Spacing.base,
  },
  tafsirTitle: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  tafsirText: {
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.softBeige,
    paddingTop: Spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  actionText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
