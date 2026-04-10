import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';

interface InputRowProps {
  label: string;
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
}

function InputRow({ label, value, onChange, placeholder }: InputRowProps) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={Colors.textTertiary}
        keyboardType="numeric"
      />
    </View>
  );
}

export default function ZakatCalc() {
  const router = useRouter();
  const [gold, setGold] = useState('');
  const [silver, setSilver] = useState('');
  const [cash, setCash] = useState('');
  const [debt, setDebt] = useState('');
  const [result, setResult] = useState<number | null>(null);

  // Güncel nisab: 85 gram altın = yaklaşık 280.000 TL (manuel güncellenir)
  const NISAB_TRY = 280000;

  const calculate = () => {
    const total =
      (parseFloat(gold.replace(',', '.') || '0') * 3300) +   // gram altın * TL fiyatı (temsili)
      (parseFloat(silver.replace(',', '.') || '0') * 35) +    // gram gümüş * TL fiyatı (temsili)
      parseFloat(cash.replace(',', '.') || '0') -
      parseFloat(debt.replace(',', '.') || '0');

    if (total >= NISAB_TRY) {
      setResult(total * 0.025); // %2.5 zekat
    } else {
      setResult(0); // Nisaba ulaşmadı
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <Stack.Screen 
        options={{ 
          title: 'Zekat Hesapla',
          headerTitleStyle: { fontFamily: 'DMSans-Bold' },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          )
        }} 
      />
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Zekat Hesaplama</Text>
        <Text style={styles.subtitle}>
          Diyanet Nisab Miktarı: ~₺{NISAB_TRY.toLocaleString('tr-TR')}
        </Text>
        <Text style={styles.infoText}>
          Zekat, nisab miktarı mala sahip olan ve üzerinden bir kameri yıl geçen her Müslümana farzdır.
        </Text>

        <InputRow label="Altın (gram)" value={gold} onChange={setGold} placeholder="0" />
        <InputRow label="Gümüş (gram)" value={silver} onChange={setSilver} placeholder="0" />
        <InputRow label="Nakit & Banka (₺)" value={cash} onChange={setCash} placeholder="0" />
        <InputRow label="Borçlar (₺)" value={debt} onChange={setDebt} placeholder="0" />

        <TouchableOpacity style={styles.button} onPress={calculate} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Hesapla</Text>
        </TouchableOpacity>

        {result !== null && (
          <View style={[styles.resultCard, result > 0 ? styles.resultCardSuccess : styles.resultCardInfo]}>
            {result === 0 ? (
              <View style={styles.resultItem}>
                <Ionicons name="information-circle-outline" size={24} color={Colors.textSecondary} />
                <Text style={styles.resultText}>
                  Mevcut birikiminiz nisab miktarının altında olduğu için zekat farz değildir.
                </Text>
              </View>
            ) : (
              <>
                <Text style={styles.resultLabel}>Ödenmesi Gereken Zekat (1/40)</Text>
                <Text style={styles.resultAmount}>
                  ₺{result.toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </Text>
                <Text style={styles.resultNote}>
                  * Altın gram fiyatı ₺3300, gümüş ₺35 olarak baz alınmıştır. Gerçek değerler için güncel kur bilgisini kontrol ediniz.
                </Text>
              </>
            )}
          </View>
        )}
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  title: {
    fontSize: FontSizes['2xl'],
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: FontSizes.md,
    fontFamily: 'DMSans-Medium',
    color: Colors.goldAccent,
    marginBottom: Spacing.md,
  },
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    fontSize: FontSizes.sm,
    fontFamily: 'DMSans-Medium',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSizes.base,
    color: Colors.textPrimary,
    fontFamily: 'DMSans',
    borderWidth: 1,
    borderColor: Colors.softBeige,
  },
  button: {
    backgroundColor: Colors.inkBlack,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.md,
    ...Shadows.small,
  },
  buttonText: {
    color: Colors.warmWhite,
    fontSize: FontSizes.base,
    fontFamily: 'DMSans-Bold',
  },
  resultCard: {
    marginTop: Spacing['2xl'],
    padding: Spacing.xl,
    borderRadius: BorderRadius.card,
    ...Shadows.medium,
  },
  resultCardSuccess: {
    backgroundColor: Colors.sageGreen + '15',
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  resultCardInfo: {
    backgroundColor: Colors.softBeige + '50',
    borderWidth: 1,
    borderColor: Colors.softBeige,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  resultLabel: {
    fontSize: FontSizes.sm,
    fontFamily: 'DMSans-Medium',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  resultAmount: {
    fontSize: FontSizes['4xl'],
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  resultText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  resultNote: {
    fontSize: 10,
    color: Colors.textTertiary,
    fontStyle: 'italic',
  },
});
