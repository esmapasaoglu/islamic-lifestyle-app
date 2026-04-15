import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Share } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSizes, Shadows, Spacing } from '@/constants/theme';
import { formatQuranInsightBlock, searchQuranInsights } from '@/lib/quran-module';

export default function QuranModalScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const results = useMemo(() => searchQuranInsights(query), [query]);

  const handleCopy = async (content: string, key: string) => {
    await Clipboard.setStringAsync(content);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(prev => (prev === key ? null : prev));
    }, 1200);
  };

  const handleShare = async (content: string) => {
    try {
      await Share.share({ message: content });
    } catch {
      Alert.alert('Paylasim hatasi', 'Icerik paylasilirken bir sorun olustu.');
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Kur'an-ı Kerim Modülü",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Sure veya konu ara</Text>
        <Text style={styles.subtitle}>
          Ornek: "Rızık hakkında ayetler", "Bakara 286", "Sabır"
        </Text>

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Aramak istediğin sure/konu"
          placeholderTextColor={Colors.textTertiary}
          style={styles.input}
        />

        {!query.trim() ? (
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Konu, sure veya ayet numarasi yaz. Konu sorgusunda en ilgili 3 ayet listelenir.
            </Text>
          </View>
        ) : results.length === 0 ? (
          <View style={styles.warningCard}>
            <Text style={styles.warningTitle}>Veri Durumu</Text>
            <Text style={styles.warningText}>Bu veriye şu an ulaşılamıyor.</Text>
          </View>
        ) : (
          results.map((item, index) => {
            const isPrimary = index === 0;
            return (
              <View
                key={`${item.surahName}-${item.ayahNo}-${index}`}
                style={[styles.resultCard, isPrimary && styles.primaryResultCard]}
              >
                <View style={styles.resultHeader}>
                  <Text style={[styles.resultBadge, isPrimary && styles.primaryResultBadge]}>
                    {isPrimary ? 'Ana Oneri' : `Alternatif ${index}`}
                  </Text>
                </View>

                <Text style={styles.blockText}>{formatQuranInsightBlock(item)}</Text>

                <Text style={styles.sourceText}>
                  Kaynak: {item.source} | Tefsir: {item.tafsirSource}
                </Text>

                <View style={styles.actionsRow}>
                  {(() => {
                    const cardKey = `${item.surahName}-${item.ayahNo}-${index}`;
                    const isCopied = copiedKey === cardKey;
                    return (
                  <TouchableOpacity
                    style={[styles.actionButton, isCopied && styles.actionButtonSuccess]}
                    activeOpacity={0.75}
                    onPress={() => handleCopy(formatQuranInsightBlock(item), cardKey)}
                  >
                    <Ionicons
                      name={isCopied ? 'checkmark-outline' : 'copy-outline'}
                      size={16}
                      color={Colors.textPrimary}
                    />
                    <Text style={styles.actionButtonText}>
                      {isCopied ? 'Kopyalandi ✓' : 'Kopyala'}
                    </Text>
                  </TouchableOpacity>
                    );
                  })()}

                  <TouchableOpacity
                    style={styles.actionButton}
                    activeOpacity={0.75}
                    onPress={() => handleShare(formatQuranInsightBlock(item))}
                  >
                    <Ionicons name="share-social-outline" size={16} color={Colors.textPrimary} />
                    <Text style={styles.actionButtonText}>Paylas</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  content: {
    padding: Spacing.xl,
    paddingBottom: Spacing['3xl'],
  },
  title: {
    fontSize: FontSizes.xl,
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
  },
  subtitle: {
    marginTop: 6,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.softBeige,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.warmWhite,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
    fontFamily: 'DMSans-Medium',
    marginBottom: Spacing.md,
  },
  infoCard: {
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.softBeige,
  },
  infoText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    lineHeight: 20,
  },
  warningCard: {
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.error,
    marginBottom: Spacing.md,
  },
  warningTitle: {
    color: Colors.error,
    fontSize: FontSizes.sm,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  warningText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.sm,
  },
  resultCard: {
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  primaryResultCard: {
    borderWidth: 1,
    borderColor: Colors.goldAccent,
    shadowOpacity: 0.12,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: Spacing.sm,
  },
  resultBadge: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    backgroundColor: Colors.softBeige,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    fontFamily: 'DMSans-Bold',
  },
  primaryResultBadge: {
    color: Colors.warmWhite,
    backgroundColor: Colors.goldAccent,
  },
  blockText: {
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
    lineHeight: 23,
  },
  sourceText: {
    marginTop: Spacing.sm,
    fontSize: 11,
    color: Colors.textTertiary,
  },
  actionsRow: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.softBeige,
  },
  actionButtonSuccess: {
    backgroundColor: Colors.sageGreen + '40',
  },
  actionButtonText: {
    fontSize: FontSizes.xs,
    color: Colors.textPrimary,
    fontFamily: 'DMSans-Bold',
  },
});
