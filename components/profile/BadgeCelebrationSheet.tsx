import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import { Badge } from '@/types';

// Haptics için (web'de opsiyonel)
let Haptics: any = null;
try {
  Haptics = require('expo-haptics');
} catch {}

let BottomSheet: any = null;
let BottomSheetBackdrop: any = null;
try {
  const mod = require('@gorhom/bottom-sheet');
  BottomSheet = mod.default;
  BottomSheetBackdrop = mod.BottomSheetBackdrop;
} catch {}

interface BadgeCelebrationSheetProps {
  badge: Badge | null;
  onClose: () => void;
}

export default function BadgeCelebrationSheet({ badge, onClose }: BadgeCelebrationSheetProps) {
  const bottomSheetRef = useRef<any>(null);
  const snapPoints = useMemo(() => ['40%'], []);

  useEffect(() => {
    if (badge && BottomSheet) {
      if (Platform.OS !== 'web' && Haptics) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      
      bottomSheetRef.current?.snapToIndex(0);
      
      const timer = setTimeout(() => {
        bottomSheetRef.current?.close();
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [badge]);

  const handleSheetChanges = useCallback((index: number) => {
    if (index === -1) {
      onClose();
    }
  }, [onClose]);

  const renderBackdrop = useCallback(
    (props: any) =>
      BottomSheetBackdrop ? (
        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.4} />
      ) : null,
    []
  );

  if (!BottomSheet || !badge) return null;

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1} // start hidden
      snapPoints={snapPoints}
      enablePanDownToClose
      onChange={handleSheetChanges}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.sheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Tebrikler! Yeni Rozet 🎉</Text>
        
        <View style={[
            styles.badgeIcon,
            badge.rarity === 'legendary' && styles.badgeLegendary,
            badge.rarity === 'rare' && styles.badgeRare,
          ]}>
            <Text style={styles.badgeEmoji}>{badge.icon}</Text>
        </View>

        <Text style={styles.badgeName}>{badge.name}</Text>
        <Text style={styles.badgeDescription}>{badge.description}</Text>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheetBackground: {
    backgroundColor: Colors.warmWhite,
    borderTopLeftRadius: BorderRadius.modal,
    borderTopRightRadius: BorderRadius.modal,
  },
  handleIndicator: {
    backgroundColor: Colors.softBeige,
    width: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  badgeIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.softBeige,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.medium
  },
  badgeLegendary: {
    backgroundColor: Colors.goldAccent + '25',
    borderWidth: 3,
    borderColor: Colors.goldAccent,
  },
  badgeRare: {
    backgroundColor: Colors.lavender + '25',
    borderWidth: 3,
    borderColor: Colors.lavender,
  },
  badgeEmoji: {
    fontSize: 40,
  },
  badgeName: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  badgeDescription: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
  }
});
