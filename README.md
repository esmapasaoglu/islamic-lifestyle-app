# Sufi App — İslami Yaşam Tarzı Uygulaması

Günlük ibadetleri, manevi alışkanlıkları ve ruh halini tek bir yerde takip etmeye yardımcı olan, **React Native + Expo** ile geliştirilmiş mobil uygulama. iOS, Android ve web üzerinde çalışır.

## Özellikler

- **Ana sayfa:** Günün ayeti/içeriği, namaz vakitleri şeridi ve günlük görev kartı
- **Ruh hali takibi (AI destekli):** Kullanıcı ruh halini paylaşır; Supabase Edge Function üzerinden çalışan yapay zekâ, ayet/hadis ve psikolojik destek tekniklerini birleştiren kısa, kişiselleştirilmiş bir rehberlik metni üretir
- **Günlük görevler:** Dinamik olarak değişen manevi görevler, seri (streak) takibi ve rozetler
- **Namaz vakitleri:** Konuma göre [Aladhan API](https://aladhan.com/prayer-times-api) ile vakit hesaplama (Hanefi/Şafii mezhep seçeneği)
- **Kıble pusulası:** Cihaz manyetometresi ve konum ile kıble yönü
- **Kur'an modülü:** Konuya göre ayet, meal, tefsir özeti ve hikmet notu
- **Dua arşivi:** Kategorilere ayrılmış dualar
- **Zekât hesaplayıcı**
- **Bağış** sekmesi
- **Giriş:** Google ve Apple ile oturum açma (Supabase Auth); giriş yapmadan da kullanılabilir
- **Onboarding** akışı ve açık/koyu tema desteği

## Teknolojiler

| Alan | Kullanılan |
| --- | --- |
| Çatı | Expo SDK 54, React Native 0.81, React 19 |
| Yönlendirme | Expo Router (dosya tabanlı, typed routes) |
| Durum yönetimi | Zustand |
| Yerel depolama | react-native-mmkv (web'de localStorage), AsyncStorage |
| Backend | Supabase (Auth, Postgres, Edge Functions) |
| Yapay zekâ | OpenAI API (`gpt-4o-mini`, Edge Function üzerinden) |
| UI | Reanimated, Gesture Handler, Bottom Sheet, react-native-svg, Amiri & DM Sans fontları |
| Dil | TypeScript |

## Proje Yapısı

```
app/
  (tabs)/        Ana Sayfa, Görevler, Vakit, Bağış, Ayarlar sekmeleri
  (modals)/      Kur'an, Dualar, Kıble, Zekât hesaplayıcı
  (onboarding)/  İlk açılış akışı
  auth/          OAuth geri dönüş (callback) ekranı
components/      Ortak UI, ana sayfa, profil ve auth bileşenleri
constants/       Renkler, tema, ayetler, dualar, görev listesi
hooks/           useGoogleAuth, useTasks
lib/             Supabase istemcisi, namaz vakitleri, seri/rozet hesaplama, depolama
store/           Zustand store'ları (auth, kullanıcı, görev, ruh hali)
supabase/
  functions/mood-guidance/   AI ruh hali rehberliği Edge Function'ı
database_setup.sql           Veritabanı şeması
```

## Kurulum

### Gereksinimler

- Node.js 18+
- npm
- Telefonda [Expo Go](https://expo.dev/go) veya bir iOS/Android emülatörü
- (İsteğe bağlı) Bir [Supabase](https://supabase.com) projesi ve OpenAI API anahtarı

### 1. Projeyi klonlayın ve bağımlılıkları yükleyin

```bash
git clone https://github.com/esmapasaoglu/lifestyle-app.git
cd lifestyle-app
npm install
```

### 2. Ortam değişkenlerini ayarlayın

Proje kök dizininde bir `.env` dosyası oluşturun:

```env
EXPO_PUBLIC_SUPABASE_URL=https://<proje-id>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon-key>

EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=<web-client-id>
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=<android-client-id>
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=<ios-client-id>
```

> Supabase ayarlanmadan da uygulama yerel depolama ile çalışır; giriş, rozet senkronizasyonu ve AI rehberlik özellikleri Supabase gerektirir.

### 3. Veritabanını hazırlayın

Supabase panelindeki **SQL Editor**'de `database_setup.sql` dosyasını çalıştırın. Oluşturulan tablolar:
`users`, `task_completions`, `user_badges`, `donation_visits`, `mood_logs`.

### 4. AI Edge Function'ını yayınlayın

```bash
supabase functions deploy mood-guidance
supabase secrets set OPENAI_API_KEY=<openai-anahtarınız>
# İsteğe bağlı: supabase secrets set OPENAI_MODEL=gpt-4o-mini
```

### 5. Uygulamayı çalıştırın

```bash
npm start          # Expo geliştirme sunucusu
npm run android    # Android
npm run ios        # iOS
npm run web        # Web
```

## Not

Ruh hali rehberliği özelliği manevi ve genel psikolojik destek amaçlıdır; profesyonel psikolojik yardımın yerine geçmez.
