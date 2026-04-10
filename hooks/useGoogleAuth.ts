import { useEffect } from 'react';
import { Platform } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri } from 'expo-auth-session';
import { supabase } from '@/lib/supabase';
import { migrateGuestData } from '@/lib/auth';

WebBrowser.maybeCompleteAuthSession();

export function useGoogleAuth() {
  const redirectUri = makeRedirectUri({ 
    scheme: 'sufiapp',
    path: 'auth/callback'
  });

  // Native cihazlar için expo-auth-session hazırlığı
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || 'mock-ios-client-id',
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || 'mock-android-client-id',
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || 'mock-web-client-id',
    redirectUri,
  });

  useEffect(() => {
    if (Platform.OS === 'web') {
      // Web'de oturum URL'den yakalanır (Supabase detectSessionInUrl)
      // Yakalandığında başarılıysa guest verilerini taşıyıp kullanıcıyı yönlendirmeliyiz.
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          console.log('Web Giriş başarılı:', session.user.email);
          await migrateGuestData(session.user.id);
        }
      });
      return () => subscription.unsubscribe();
    } else {
      // Native'de expo-auth-session (popup) cevabını dinle
      handleNativeGoogleResponse();
    }
  }, [response]);

  const handleNativeGoogleResponse = async () => {
    if (!response || response.type !== 'success') return;
    const { id_token, access_token } = response.params;

    if (id_token) {
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: id_token,
        access_token,
      });

      if (!error && data.user) {
        console.log('Mobil Giriş başarılı:', data.user.email);
        await migrateGuestData(data.user.id);
      }
    }
  };

  const signIn = async () => {
    if (Platform.OS === 'web') {
      // Web platformu için Supabase'in KENDİ OAUTH YÖNLENDİRMESİNİ zorluyoruz. 
      // (Nonce, popup block ve 400 hatalarını tamamen çözer!)
      const webRedirect = typeof window !== 'undefined' 
        ? `${window.location.origin}/auth/callback` 
        : redirectUri;
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: webRedirect,
          queryParams: {
            prompt: 'select_account', // Her seferinde hesap seçici göster
          },
        }
      });
    } else {
      // Native cihazda normal popup akışı
      promptAsync();
    }
  };

  return { 
    signInWithGoogle: signIn,
    isReady: Platform.OS === 'web' ? true : !!request 
  };
}
