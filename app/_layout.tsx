import { useEffect, useState } from 'react';
import { Slot, useRouter, useRootNavigationState } from 'expo-router';
import { storage } from '@/lib/storage';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Amiri_400Regular, Amiri_700Bold } from '@expo-google-fonts/amiri';
import { DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import { useTasksStore } from '@/store/tasks-store';

// Splash screen'in otomatik kapanmasını önle
SplashScreen.preventAutoHideAsync().catch(() => {});

import { Stack } from 'expo-router';

export default function RootLayout() {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  const { resetDailyIfNeeded, syncWeeklyCounter } = useTasksStore();

  // Fontları yükle
  const [fontsLoaded] = useFonts({
    Amiri: Amiri_400Regular,
    'Amiri-Bold': Amiri_700Bold,
    DMSans: DMSans_400Regular,
    'DMSans-Medium': DMSans_500Medium,
    'DMSans-Bold': DMSans_700Bold,
  });

  // Navigasyon sisteminin hazır olup olmadığını takip et
  useEffect(() => {
    if (rootNavigationState?.key) {
      setIsNavigationReady(true);
    }
  }, [rootNavigationState?.key]);

  useEffect(() => {
    // Navigasyon hazır değilse veya fontlar yüklenmediyse yönlendirme yapma
    if (!isNavigationReady || !fontsLoaded) return;

    // Gün değişimi ve haftalık sayaç penceresi kontrolü
    resetDailyIfNeeded();
    syncWeeklyCounter();

    const onboardingDone = storage.getBoolean('onboarding_done') ?? false;

    // Yönlendirme mantığı
    if (onboardingDone) {
      router.replace('/(tabs)');
    } else {
      router.replace('/onboarding');
    }

    // Yönlendirme tetiklendikten sonra Splash'i kapat
    SplashScreen.hideAsync().catch(() => {});
  }, [isNavigationReady, fontsLoaded, resetDailyIfNeeded, syncWeeklyCounter]);

  // Eğer navigasyon veya fontlar hazır değilse hiçbir şey render etme (Splash devam eder)
  if (!isNavigationReady || !fontsLoaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      <Stack.Screen 
        name="(modals)/zakat-calc" 
        options={{ 
          presentation: 'modal',
          headerShown: true,
          headerTitle: 'Zekat Hesapla'
        }} 
      />
      <Stack.Screen 
        name="(modals)/qibla" 
        options={{ 
          presentation: 'modal',
          headerShown: true,
          headerTitle: 'Kıble Bul'
        }} 
      />
      <Stack.Screen 
        name="(modals)/duas" 
        options={{ 
          presentation: 'modal',
          headerShown: true,
          headerTitle: 'Dua Arşivi'
        }} 
      />
      <Stack.Screen
        name="(modals)/quran"
        options={{
          presentation: 'modal',
          headerShown: true,
          headerTitle: "Kur'an-ı Kerim Modülü",
        }}
      />
    </Stack>
  );
}
