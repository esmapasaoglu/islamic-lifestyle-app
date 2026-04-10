import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { DONATION_ORGANIZATIONS } from '@/constants/mock-data';
import { Store } from '@/lib/storage';
// Eski Supabase importları (yorum satırında):
// import { supabase, IS_SUPABASE_CONFIGURED } from '@/lib/supabase';
// import { useAuthStore } from '@/store';

const CATEGORIES = ['Tümü', 'acil yardım', 'eğitim', 'sağlık', 'yetim', 'gıda', 'sosyal yardım'];

export default function DonateScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');

  const recordDonationVisit = () => {
    Store.addDonationVisit();
  };

  const filteredOrgs =
    selectedCategory === 'Tümü'
      ? DONATION_ORGANIZATIONS
      : DONATION_ORGANIZATIONS.filter((org) =>
          org.categories.includes(selectedCategory)
        );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cream} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Bağış</Text>
          <Text style={styles.headerSubtitle}>Hayırseverlik ve yardım</Text>
        </View>

        {/* ===== INSPIRATIONAL QUOTE ===== */}
        <Card style={styles.quoteCard} variant="elevated">
          <View style={styles.quoteHeader}>
            <Text style={styles.quoteIcon}>🤲</Text>
            <Text style={styles.quoteTag}>Günün Hadisi</Text>
          </View>
          <Text style={styles.quoteArabic}>
            مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ
          </Text>
          <Text style={styles.quoteText}>
            "Kim bir müminin dünya sıkıntılarından birini giderirse, Allah da onun kıyamet günü sıkıntılarından birini giderir."
          </Text>
          <Text style={styles.quoteSource}>Müslim, Birr 58</Text>
        </Card>

        {/* ===== ZEKAT & FITRE BUTTONS ===== */}
        <View style={styles.calculatorSection}>
          <TouchableOpacity style={styles.calcCard} activeOpacity={0.7}>
            <View style={[styles.calcIcon, { backgroundColor: Colors.goldAccent + '18' }]}>
              <Ionicons name="calculator-outline" size={28} color={Colors.goldAccent} />
            </View>
            <Text style={styles.calcTitle}>Zekat Hesapla</Text>
            <Text style={styles.calcSubtitle}>Malvarlığına göre zekat miktarını öğren</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.calcCard} activeOpacity={0.7}>
            <View style={[styles.calcIcon, { backgroundColor: Colors.sageGreen + '18' }]}>
              <Ionicons name="gift-outline" size={28} color={Colors.sageGreen} />
            </View>
            <Text style={styles.calcTitle}>Fitre & Fidye</Text>
            <Text style={styles.calcSubtitle}>Ramazan ayı fitre ve fidye hesapla</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* ===== MONEVI MOTIVASYON ===== */}
        <View style={styles.motivationCard}>
          <Text style={styles.ayah}>
            "Kim bir müminin dünya sıkıntılarından birini giderirse..."
          </Text>
          <Text style={styles.source}>Müslim, Birr 58</Text>
        </View>

        {/* ===== CATEGORY FILTER ===== */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                selectedCategory === cat && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryLabel,
                  selectedCategory === cat && styles.categoryLabelActive,
                ]}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ===== ORGANIZATIONS LIST ===== */}
        <View style={styles.orgsSection}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: Spacing.base }]}>
            Güvenilir Kurumlar
          </Text>
          {filteredOrgs.map((org) => (
            <Card key={org.id} style={styles.orgCard} variant="elevated">
              <View style={styles.orgHeader}>
                <View style={styles.orgAvatar}>
                  <Text style={styles.orgAvatarText}>{org.name.charAt(0)}</Text>
                </View>
                <View style={styles.orgInfo}>
                  <View style={styles.orgNameRow}>
                    <Text style={styles.orgName}>{org.name}</Text>
                    {org.isVerified && (
                      <Ionicons name="checkmark-circle" size={16} color={Colors.sageGreen} />
                    )}
                  </View>
                  <View style={styles.orgCategories}>
                    {org.categories.slice(0, 3).map((cat) => (
                      <Badge key={cat} label={cat} size="small" />
                    ))}
                  </View>
                </View>
              </View>
              <Text style={styles.orgDescription}>{org.description}</Text>
              <View style={styles.orgActions}>
                <Button
                  title="Web Sitesine Git"
                  variant="outline"
                  size="small"
                  onPress={() => {
                    recordDonationVisit();
                    Linking.openURL(org.websiteUrl);
                  }}
                />
                {org.iban && (
                  <Button
                    title="IBAN Kopyala"
                    variant="ghost"
                    size="small"
                    onPress={() => {
                      // TODO: Clipboard.setStringAsync
                    }}
                    icon={<Ionicons name="copy-outline" size={14} color={Colors.goldAccent} />}
                  />
                )}
              </View>
            </Card>
          ))}
        </View>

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
  // Quote
  quoteCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
    backgroundColor: Colors.warmAmber + '08',
    borderLeftWidth: 4,
    borderLeftColor: Colors.goldAccent,
  },
  quoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  quoteIcon: {
    fontSize: 20,
  },
  quoteTag: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.goldAccent,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  quoteArabic: {
    fontSize: FontSizes.xl,
    color: Colors.inkBlack,
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.cream,
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
  },
  quoteText: {
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    lineHeight: 24,
    fontWeight: '500',
    marginBottom: Spacing.sm,
  },
  quoteSource: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    fontStyle: 'italic',
  },
  // Calculator
  calculatorSection: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
    marginBottom: Spacing.base,
  },
  calcCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    padding: Spacing.base,
    gap: Spacing.md,
    ...Shadows.small,
  },
  calcIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calcTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textPrimary,
    flex: 1,
  },
  calcSubtitle: {
    display: 'none', // Hidden to keep compact
  },
  // Motivation
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  motivationCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
    padding: Spacing.lg,
    backgroundColor: Colors.sageGreen + '10',
    borderRadius: BorderRadius.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.sageGreen + '30',
  },
  ayah: {
    fontSize: FontSizes.lg,
    color: Colors.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: Spacing.sm,
    lineHeight: 26,
    fontWeight: '500',
  },
  source: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
  },
  // Categories
  categoriesContainer: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.base,
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    backgroundColor: Colors.warmWhite,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
  },
  categoryChipActive: {
    backgroundColor: Colors.goldAccent + '15',
    borderColor: Colors.goldAccent,
  },
  categoryLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  categoryLabelActive: {
    color: Colors.goldAccent,
    fontWeight: '700',
  },
  // Orgs
  orgsSection: {
    marginBottom: Spacing.base,
  },
  orgCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.md,
  },
  orgHeader: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  orgAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.softTeal + '25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orgAvatarText: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.softTeal,
  },
  orgInfo: {
    flex: 1,
  },
  orgNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: 4,
  },
  orgName: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  orgCategories: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  orgDescription: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  orgActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.softBeige,
    paddingTop: Spacing.md,
  },
});
