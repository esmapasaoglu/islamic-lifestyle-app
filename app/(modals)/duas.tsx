import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';

const DUAS = [
  {
    id: '1',
    title: 'Sabah Duası',
    arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا',
    turkish: 'Allah\'ım! Seninle sabahladık, seninle akşamladık...',
    source: 'Ebu Davud',
    category: 'gunluk',
  },
  {
    id: '2',
    title: 'Akşam Duası',
    arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا',
    turkish: 'Allah\'ım! Seninle akşamladık, seninle sabahladık...',
    source: 'Ebu Davud',
    category: 'gunluk',
  },
  {
    id: '3',
    title: 'Yemek Duası',
    arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
    turkish: 'Allah\'ın adıyla ve Allah\'ın berekatiyle.',
    source: 'İbn Mace',
    category: 'yemek',
  },
  {
    id: '4',
    title: 'Uyku Duası',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    turkish: 'Allah\'ım! Senin adınla ölür ve dirilirim.',
    source: 'Buhari',
    category: 'uyku',
  },
  {
    id: '5',
    title: 'Evden Çıkış Duası',
    arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ',
    turkish: 'Allah\'ın adıyla, Allah\'a tevekkül ettim.',
    source: 'Ebu Davud',
    category: 'gunluk',
  },
  {
    id: '6',
    title: 'Tuvalet Girişi',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    turkish: 'Allah\'ım! Erkek ve dişi şeytanlardan sana sığınırım.',
    source: 'Buhari',
    category: 'gunluk',
  },
  {
    id: '7',
    title: 'Sıkıntı Anı Duası',
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    turkish: 'Allah bize yeter, O ne güzel vekildir.',
    source: 'Al-i İmran 173',
    category: 'genel',
  },
  {
    id: '8',
    title: 'Şifa Duası',
    arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ',
    turkish: 'Ey insanların Rabbi! Hastalığı gider, şifa ver.',
    source: 'Buhari',
    category: 'genel',
  },
];

const CATEGORIES = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'gunluk', label: 'Günlük' },
  { id: 'yemek', label: 'Yemek' },
  { id: 'uyku', label: 'Uyku' },
  { id: 'genel', label: 'Genel' },
];

export default function DuasScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('hepsi');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = activeCategory === 'hepsi'
    ? DUAS
    : DUAS.filter(d => d.category === activeCategory);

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
        <Text style={styles.subtitle}>Sünnete uygun günlük dualar</Text>
      </View>

      {/* Kategori filtresi */}
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categories}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map(cat => (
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
                  <Text style={styles.arabic}>{item.arabic}</Text>
                  <Text style={styles.turkish}>{item.turkish}</Text>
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
    paddingBottom: Spacing.md,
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
  turkish: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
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
