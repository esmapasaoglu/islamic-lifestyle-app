// Sufi App — Tasarım Sistemi Renk Paleti
export const Colors = {
  // Temel renkler
  cream: '#FAF7F2',
  warmWhite: '#FFFFFF',
  softBeige: '#F0EBE1',

  // Pastel vurgular
  sageGreen: '#A8C5A0',
  dustyRose: '#D4A5A5',
  softTeal: '#8FBCB9',
  warmAmber: '#D4A853',
  lavender: '#B8A9C9',
  mutedBlue: '#8BAFC9',

  // Hat sanatı vurgu rengi
  inkBlack: '#1A1A2E',
  goldAccent: '#C9A84C',

  // Metin hiyerarşisi
  textPrimary: '#2C2C3E',
  textSecondary: '#6B6B7D',
  textTertiary: '#9B9BAD',
  textInverse: '#FFFFFF',

  // Durum renkleri
  success: '#A8C5A0',
  warning: '#D4A853',
  error: '#D4A5A5',
  info: '#8FBCB9',

  // Tab bar
  tabBarBackground: '#FFFFFF',
  tabBarActive: '#C9A84C',
  tabBarInactive: '#9B9BAD',

  // Shadows
  shadowColor: '#1A1A2E',

  // === EXPO ROUTER İÇİN ZORUNLU TEMA OBJELERİ ===
  // (Themed.tsx bileşenlerinin çökmesini engeller)
  light: {
    text: '#2C2C3E',
    background: '#FAF7F2',
    tint: '#C9A84C',
    tabIconDefault: '#9B9BAD',
    tabIconSelected: '#C9A84C',
  },
  dark: {
    text: '#FAF7F2',
    background: '#1A1A2E',
    tint: '#C9A84C',
    tabIconDefault: '#6B6B7D',
    tabIconSelected: '#C9A84C',
  },
};

// Ruh hali renkleri
export const MoodColors: Record<string, string> = {
  great: '#A8C5A0',
  good: '#8FBCB9',
  okay: '#D4A853',
  difficult: '#B8A9C9',
  struggling: '#D4A5A5',
};

// Ruh hali emojileri
export const MoodEmojis: Record<string, string> = {
  great: '✨',
  good: '😊',
  okay: '🙂',
  difficult: '😔',
  struggling: '💙',
};

// Ruh hali etiketleri
export const MoodLabels: Record<string, string> = {
  great: 'Harika',
  good: 'İyi',
  okay: 'Fena Değil',
  difficult: 'Zor',
  struggling: 'Desteğe İhtiyacım Var',
};

// Görev kategori renkleri
export const CategoryColors: Record<string, string> = {
  namaz: '#8FBCB9',
  yemek: '#D4A853',
  uyku: '#B8A9C9',
  temizlik: '#8BAFC9',
  sosyal: '#D4A5A5',
  zikir: '#A8C5A0',
  sadaka: '#C9A84C',
  ilim: '#6B6B7D',
};

export default Colors;
