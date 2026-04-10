// Sufi App — Auth Nudge Bottom Sheet
// Misafir kullanıcılar streak ≥ 7 veya rozet kazandığında gösterilir.
// Kapatma sonrası 7 gün boyunca tekrar gösterilmez.

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import { useAuthStore } from '../../store/authStore';
import { useUserStore } from '../../store/user-store';
import {
  signInWithApple,
  dismissNudge,
  getNudgeDismissedAt,
  shouldShowNudge,
} from '@/lib/auth';
import { useGoogleAuth } from '@/hooks/useGoogleAuth';

// BottomSheet dinamik import — web'de mevcut olmayabilir
let BottomSheet: any = null;
let BottomSheetBackdrop: any = null;
try {
  const mod = require('@gorhom/bottom-sheet');
  BottomSheet = mod.default;
  BottomSheetBackdrop = mod.BottomSheetBackdrop;
} catch {
  // Web ortamında veya bottom-sheet yüklenemezse sessizce devam et
}

interface AuthNudgeSheetProps {
  badgeCount: number;
}

export default function AuthNudgeSheet({ badgeCount }: AuthNudgeSheetProps) {
  const bottomSheetRef = useRef<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { isGuest } = useAuthStore();
  const { streak } = useUserStore();
  const { setAuth, setNudgeDismissed, nudgeDismissedAt } = useAuthStore();
  
  const { signInWithGoogle, isReady: isGoogleReady } = useGoogleAuth();

  const snapPoints = useMemo(() => ['42%'], []);

  // Nudge gösterilmeli mi kontrol et
  useEffect(() => {
    checkNudge();
  }, [isGuest, streak, badgeCount]);

  async function checkNudge() {
    if (!isGuest) return;

    const dismissedAt = nudgeDismissedAt ?? (await getNudgeDismissedAt());
    if (dismissedAt) {
      setNudgeDismissed(dismissedAt);
    }

    const show = shouldShowNudge(isGuest, streak, badgeCount, dismissedAt);
    if (show) {
      // Kısa gecikme — ana ekran tam yüklendikten sonra göster
      setTimeout(() => {
        setIsVisible(true);
        bottomSheetRef.current?.snapToIndex(0);
      }, 1500);
    }
  }

  // Kapatma handler
  const handleDismiss = useCallback(async () => {
    const now = Date.now();
    setNudgeDismissed(now);
    await dismissNudge();
    setIsVisible(false);
    bottomSheetRef.current?.close();
  }, []);

  // Auth handler'lar
  async function handleApple() {
    setIsLoading(true);
    const result = await signInWithApple();
    setIsLoading(false);

    if (result.success && result.userId) {
      setAuth({ userId: result.userId, isGuest: false, provider: 'apple' });
      bottomSheetRef.current?.close();
      setIsVisible(false);
    }
  }

  async function handleGoogle() {
    if (!isGoogleReady) return;
    setIsLoading(true);
    try {
       await signInWithGoogle();
       // Since the hook handles auth logic and state update inside handleGoogleResponse, 
       // we just trigger the prompt and let it do its thing. 
       // Optionally we should close sheet on success, but useGoogleAuth currently updates state asynchronously.
       // Ideally we'd listen to auth state changes to close it. For now, just rely on app refresh or close it immediately.
       bottomSheetRef.current?.close();
       setIsVisible(false);
    } finally {
       setIsLoading(false);
    }
  }

  // Backdrop render
  const renderBackdrop = useCallback(
    (props: any) =>
      BottomSheetBackdrop ? (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.4}
        />
      ) : null,
    []
  );

  // BottomSheet yoksa veya gösterilmeyecekse hiçbir şey render etme
  if (!BottomSheet || !isVisible) return null;

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={() => setIsVisible(false)}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.sheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <View style={styles.content}>
        {/* Emoji & Title */}
        <Text style={styles.emoji}>🌿</Text>
        <Text style={styles.title}>
          {streak} günlük streak'ini kaybetme!
        </Text>
        <Text style={styles.subtitle}>
          Hesap oluşturursan verilerin güvende kalır.{'\n'}
          Streak'in, görevlerin ve rozetlerin kaybolmaz.
        </Text>

        {/* Auth Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.appleButton}
            onPress={handleApple}
            disabled={isLoading}
            activeOpacity={0.7}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.textInverse} size="small" />
            ) : (
              <>
                <Ionicons name="logo-apple" size={18} color={Colors.textInverse} />
                <Text style={styles.appleText}>Apple ile Devam Et</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogle}
            disabled={isLoading}
            activeOpacity={0.7}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.textPrimary} size="small" />
            ) : (
              <>
                <Ionicons name="logo-google" size={18} color={Colors.textPrimary} />
                <Text style={styles.googleText}>Google ile Devam Et</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Dismiss */}
        <TouchableOpacity
          style={styles.dismissButton}
          onPress={handleDismiss}
          activeOpacity={0.7}
        >
          <Text style={styles.dismissText}>Daha sonra</Text>
        </TouchableOpacity>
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
    paddingTop: Spacing.sm,
  },
  emoji: {
    fontSize: 40,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  buttons: {
    width: '100%',
    gap: Spacing.md,
    marginBottom: Spacing.base,
  },
  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.inkBlack,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.card,
  },
  appleText: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textInverse,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.warmWhite,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.card,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
  },
  googleText: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  dismissButton: {
    paddingVertical: Spacing.sm,
  },
  dismissText: {
    fontSize: FontSizes.md,
    color: Colors.textTertiary,
    fontWeight: '500',
  },
});
