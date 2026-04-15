import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import { DUA_ARCHIVE, DUA_CATEGORIES, getSmartMatchedDua } from '@/constants/duas';
import { DuaCategory } from '@/types';

export default function DuasScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<'hepsi' | DuaCategory>('hepsi');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [situationText, setSituationText] = useState('');

  const smartRecommendation = useMemo(
    () => getSmartMatchedDua(situationText),
    [situationText]
  );

  const filtered = activeCategory === 'hepsi'
    ? DUA_ARCHIVE
    : DUA_ARCHIVE.filter(d => d.category === activeCategory);

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: 'Dua Arşivi',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          )
        }} 
      />

      <View style={styles.header}>
        <Text style={styles.title}>Dualar ve Zikirler</Text>
        <Text style={styles.subtitle}>İhtiyacına göre organize edilmiş dua kütüphanesi</Text>
      </View>

      <View style={styles.smartBox}>
        <Text style={styles.smartTitle}>Durumunu yaz, dua önerelim</Text>
        <TextInput
          value={situationText}
          onChangeText={setSituationText}
          placeholder="Örn: Sınava gireceğim, çok kaygılıyım"
          placeholderTextColor={Colors.textTertiary}
          style={styles.smartInput}
        />
        {smartRecommendation ? (
          <View style={styles.recommendationCard}>
            <View style={styles.recommendationHeader}>
              <Ionicons name="sparkles-outline" size={16} color={Colors.goldAccent} />
              <Text style={styles.recommendationLabel}>Öne çıkan dua</Text>
            </View>
            <Text style={styles.recommendationTitle}>{smartRecommendation.title}</Text>
            <Text style={styles.recommendationMeaning}>{smartRecommendation.deepMeaning}</Text>
          </View>
        ) : (
          <Text style={styles.smartHint}>
            Sınav, hastalık, geçim, kaygı gibi bir durum yazdığında en uygun dua öne çıkar.
          </Text>
        )}
      </View>

      {/* Kategori filtresi */}
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categories}
          contentContainerStyle={styles.categoriesContent}
        >
          {DUA_CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.chip,
                activeCategory === cat.id && styles.chipActive
              ]}
              onPress={() => setActiveCategory(cat.id)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.chipText,
                activeCategory === cat.id && styles.chipTextActive
              ]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Dua listesi */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isExpanded = expandedId === item.id;
          return (
            <TouchableOpacity
              style={[styles.duaCard, isExpanded && styles.duaCardExpanded]}
              onPress={() => setExpandedId(isExpanded ? null : item.id)}
              activeOpacity={0.9}
            >
              <View style={styles.duaHeader}>
                <View style={styles.duaTitleContainer}>
                  <View style={styles.categoryDot} />
                  <Text style={styles.duaTitle}>{item.title}</Text>
                </View>
                <Ionicons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={Colors.textTertiary}
                />
              </View>

              {isExpanded && (
                <View style={styles.duaContent}>
                  <Text style={styles.arabic}>{item.arabicText}</Text>
                  <Text style={styles.label}>Okunuş</Text>
                  <Text style={styles.transcription}>{item.transcription}</Text>
                  <Text style={styles.label}>Derin Anlam</Text>
                  <Text style={styles.meaning}>{item.deepMeaning}</Text>
                  <View style={styles.sourceContainer}>
                    <Ionicons name="book-outline" size={12} color={Colors.goldAccent} />
                    <Text style={styles.source}>{item.source}</Text>
                  </View>
                </View>
              )}
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  header: {
    padding: Spacing.xl,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSizes['2xl'],
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  smartBox: {
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.softBeige,
  },
  smartTitle: {
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
    fontFamily: 'DMSans-Bold',
    marginBottom: Spacing.sm,
  },
  smartInput: {
    borderWidth: 1,
    borderColor: Colors.softBeige,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
    fontFamily: 'DMSans-Medium',
  },
  smartHint: {
    marginTop: Spacing.sm,
    color: Colors.textSecondary,
    fontSize: FontSizes.xs,
    lineHeight: 18,
  },
  recommendationCard: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.cream,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recommendationLabel: {
    fontSize: FontSizes.xs,
    color: Colors.goldAccent,
    fontFamily: 'DMSans-Bold',
  },
  recommendationTitle: {
    marginTop: 6,
    fontSize: FontSizes.base,
    color: Colors.textPrimary,
    fontFamily: 'DMSans-Bold',
  },
  recommendationMeaning: {
    marginTop: 6,
    fontSize: FontSizes.xs,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  categories: {
    maxHeight: 50,
    marginBottom: Spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.warmWhite,
    borderWidth: 1,
    borderColor: Colors.softBeige,
  },
  chipActive: {
    backgroundColor: Colors.inkBlack,
    borderColor: Colors.inkBlack,
  },
  chipText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontFamily: 'DMSans-Medium',
  },
  chipTextActive: {
    color: Colors.warmWhite,
  },
  listContent: {
    padding: Spacing.xl,
    paddingTop: Spacing.sm,
  },
  duaCard: {
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  duaCardExpanded: {
    ...Shadows.medium,
    borderColor: Colors.softBeige,
    borderWidth: 1,
  },
  duaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  duaTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.goldAccent,
  },
  duaTitle: {
    fontSize: FontSizes.base,
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
  },
  duaContent: {
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.softBeige,
  },
  arabic: {
    fontSize: 24,
    fontFamily: 'Amiri',
    color: Colors.textPrimary,
    textAlign: 'right',
    marginBottom: Spacing.md,
    lineHeight: 40,
  },
  label: {
    fontSize: FontSizes.xs,
    color: Colors.goldAccent,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  transcription: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.sm,
    fontFamily: 'DMSans-Medium',
  },
  meaning: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginBottom: Spacing.md,
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent: 'flex-end',
  },
  source: {
    fontSize: 11,
    color: Colors.goldAccent,
    fontFamily: 'DMSans-Medium',
  },
});
