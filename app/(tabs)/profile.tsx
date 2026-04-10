import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import { useUserStore, useAuthStore } from '@/store';
import { Store, storage } from '@/lib/storage';
import { useRouter } from 'expo-router';
import * as Application from 'expo-application';

// ============ HELPER COMPONENTS ============

function SectionHeader({ title }: { title: string }) {
  return (
    <Text style={styles.sectionHeader}>
      {title}
    </Text>
  );
}

interface SettingsRowProps {
  label: string;
  value?: string;
  onPress?: () => void;
  showArrow?: boolean;
  labelColor?: 'default' | 'danger';
}

function SettingsRow({
  label, value, onPress, showArrow, labelColor = 'default'
}: SettingsRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.rowLabel,
        labelColor === 'danger' && { color: Colors.dustyRose }
      ]}>
        {label}
      </Text>
      <View style={styles.rowRight}>
        {value && (
          <Text style={styles.rowValue}>{value}</Text>
        )}
        {showArrow && (
          <Ionicons name="chevron-forward" size={16} color={Colors.textTertiary} style={{ marginLeft: 4 }} />
        )}
      </View>
    </TouchableOpacity>
  );
}

interface SettingsToggleProps {
  label: string;
  value: boolean;
  onChange: (val: boolean) => void;
  timeValue?: string;
  onTimeChange?: (t: string) => void;
}

function SettingsToggle({
  label, value, onChange, timeValue, onTimeChange
}: SettingsToggleProps) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleLeft}>
        <Text style={styles.rowLabel}>{label}</Text>
        {value && timeValue && (
          <TouchableOpacity onPress={() => {}} activeOpacity={0.7}>
            <Text style={styles.timeValue}>{timeValue}</Text>
          </TouchableOpacity>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{
          false: Colors.softBeige,
          true: Colors.sageGreen
        }}
        thumbColor={Colors.warmWhite}
        ios_backgroundColor={Colors.softBeige}
      />
    </View>
  );
}

// ============ SETTINGS SCREEN ============

export default function SettingsScreen() {
  const router = useRouter();
  const { name, city, madhab, setOnboarded, setName, setLocation, setMadhab } = useUserStore();
  const [settings, setSettings] = React.useState(Store.getNotificationSettings());

  const updateSetting = (key: keyof typeof settings, val: any) => {
    const newSettings = { ...settings, [key]: val };
    setSettings(newSettings);
    Store.setNotificationSettings(newSettings);
  };

  const getMadhabLabel = (m: string | null | undefined) => {
    switch(m) {
      case 'hanafi': return 'Hanefi';
      case 'shafii': return 'Şafii';
      case 'maliki': return 'Maliki';
      case 'hanbali': return 'Hanbeli';
      default: return 'Genel';
    }
  };

  const getContentLevelLabel = (l: string | undefined) => {
    switch(l) {
      case 'beginner': return 'Başlangıç';
      case 'intermediate': return 'Orta';
      case 'advanced': return 'İleri';
      default: return 'Başlangıç';
    }
  };

  const confirmResetData = () => {
    Alert.alert(
      'Tüm verileri sıfırla',
      'Streak, görevler, rozetler ve tüm kayıtlar silinecek. Bu işlem geri alınamaz.',
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sıfırla',
          style: 'destructive',
          onPress: () => {
            Store.clearAll();
            setOnboarded(false);
            router.replace('/onboarding');
          },
        },
      ]
    );
  };

  const openEditName = () => {
    if (Platform.OS === 'ios') {
      Alert.prompt('İsim Değiştir', 'Yeni isminizi girin:', [
        { text: 'İptal', style: 'cancel' },
        { text: 'Kaydet', onPress: (val) => val && setName(val) }
      ], 'plain-text', name);
    } else {
      // Android placeholder
      Alert.alert('İsim Değiştir', 'Bu özellik yakında eklenecek.');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Ayarlar</Text>

        {/* BÖLÜM 1: Hesap */}
        <SectionHeader title="Hesap" />
        <SettingsRow
          label="İsim"
          value={name}
          onPress={openEditName}
        />
        <SettingsRow
          label="Şehir"
          value={city}
          onPress={() => {}}
        />
        <SettingsRow
          label="Mezhep"
          value={getMadhabLabel(madhab)}
          onPress={() => {}}
        />

        {/* BÖLÜM 2: Bildirimler */}
        <SectionHeader title="Bildirimler" />
        <SettingsToggle
          label="Ezan vakti bildirimleri"
          value={settings.adhan}
          onChange={(val) => updateSetting('adhan', val)}
        />
        <SettingsToggle
          label="Günlük görev hatırlatıcısı"
          value={settings.dailyTask}
          onChange={(val) => updateSetting('dailyTask', val)}
          timeValue={settings.dailyTaskTime}
        />
        <SettingsToggle
          label="Sabah motivasyon mesajı"
          value={settings.morningMotivation}
          onChange={(val) => updateSetting('morningMotivation', val)}
          timeValue={settings.morningMotivationTime}
        />
        <SettingsToggle
          label="Gece yansıma sorusu"
          value={settings.eveningReflection}
          onChange={(val) => updateSetting('eveningReflection', val)}
          timeValue={settings.eveningReflectionTime}
        />

        {/* BÖLÜM 3: Görünüm */}
        <SectionHeader title="Görünüm" />
        <SettingsRow
          label="Tema"
          value="Açık"
          onPress={() => {}}
        />
        <SettingsRow
          label="Yazı boyutu"
          value="Orta"
          onPress={() => {}}
        />

        {/* BÖLÜM 4: Uygulama */}
        <SectionHeader title="Uygulama" />
        <SettingsRow
          label="İçerik zorluğu"
          value={getContentLevelLabel('beginner')}
          onPress={() => {}}
        />
        <SettingsRow
          label="Gizlilik Politikası"
          onPress={() => Linking.openURL('https://sufi.app/privacy')}
          showArrow
        />
        <SettingsRow
          label="Kullanım Koşulları"
          onPress={() => Linking.openURL('https://sufi.app/terms')}
          showArrow
        />
        <SettingsRow
          label="Uygulama Versiyonu"
          value={Application.nativeApplicationVersion ?? '1.0.0'}
        />

        {/* BÖLÜM 5: Veri */}
        <SectionHeader title="Veri" />
        <SettingsRow
          label="Tüm verileri sıfırla"
          labelColor="danger"
          onPress={confirmResetData}
        />

        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing['4xl'],
  },
  pageTitle: {
    fontSize: FontSizes['4xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    paddingHorizontal: 20,
    fontFamily: 'DMSans-Bold',
  },
  sectionHeader: {
    fontSize: 12,
    fontFamily: 'DMSans-Medium',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 32,
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: Colors.warmWhite,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.softBeige,
  },
  rowLabel: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontFamily: 'DMSans',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowValue: {
    fontSize: 16,
    color: Colors.textTertiary,
    fontFamily: 'DMSans',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: Colors.warmWhite,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.softBeige,
  },
  toggleLeft: {
    flex: 1,
  },
  timeValue: {
    fontSize: 14,
    color: Colors.goldAccent,
    marginTop: 4,
    fontFamily: 'DMSans-Medium',
  },
});
