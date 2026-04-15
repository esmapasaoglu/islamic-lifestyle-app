import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { Magnetometer } from 'expo-sensors';
import * as Location from 'expo-location';
import { Stack, useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, Shadows } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function QiblaScreen() {
  const router = useRouter();
  const [heading, setHeading] = useState(0);
  const [qiblaAngle, setQiblaAngle] = useState(0);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorStatus('Konum izni verilmedi. Kıble yönü hesaplanamaz.');
        return;
      }
      getLocationAndQibla();
    })();

    // Web'de expo-sensors manyetometre native modüle bağlı çalışmadığı için
    // addListener çağrısı runtime hatası verebilir.
    if (Platform.OS === 'web') {
      setErrorStatus('Web sürümünde pusula sensörü desteklenmiyor. Mobil cihazda deneyin.');
      return;
    }

    let sub: { remove: () => void } | null = null;
    try {
      sub = Magnetometer.addListener((data) => {
        // Calculate angle from magnetometer data
        let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
        if (angle < 0) angle += 360;
        setHeading(angle);
      });
      Magnetometer.setUpdateInterval(100);
    } catch {
      setErrorStatus('Pusula sensörüne erişilemedi. Lütfen mobil cihazda tekrar deneyin.');
    }

    return () => sub?.remove();
  }, []);

  const getLocationAndQibla = async () => {
    try {
      const { coords } = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced
      });
      
      // Kaaba Coordinates
      const KAABA_LAT = 21.4225;
      const KAABA_LON = 39.8262;

      const lat1 = coords.latitude * (Math.PI / 180);
      const lat2 = KAABA_LAT * (Math.PI / 180);
      const dLon = (KAABA_LON - coords.longitude) * (Math.PI / 180);

      const y = Math.sin(dLon) * Math.cos(lat2);
      const x = Math.cos(lat1) * Math.sin(lat2) -
                Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
      let angle = Math.atan2(y, x) * (180 / Math.PI);
      if (angle < 0) angle += 360;

      setQiblaAngle(angle);
    } catch (err) {
      setErrorStatus('Konum alınırken bir hata oluştu.');
    }
  };

  // Rotation: Qibla angle relative to current phone heading
  // We negate the heading because the phone rotation is clockwise but angle increases counter-clockwise in magnetometer
  const rotation = qiblaAngle - heading;

  const getDirectionLabel = (angle: number): string => {
    const normalized = ((angle % 360) + 360) % 360;
    if (normalized < 22.5 || normalized >= 337.5) return 'Kuzey';
    if (normalized < 67.5) return 'Kuzeydoğu';
    if (normalized < 112.5) return 'Doğu';
    if (normalized < 157.5) return 'Güneydoğu';
    if (normalized < 202.5) return 'Güney';
    if (normalized < 247.5) return 'Güneybatı';
    if (normalized < 292.5) return 'Batı';
    return 'Kuzeybatı';
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: 'Kıble Bulucu',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          )
        }} 
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Kıble Yönü</Text>
        <Text style={styles.subtitle}>Cihazınızı düz tutun ve Kabe ikonuna yönelin</Text>

        {errorStatus ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={48} color={Colors.dustyRose} />
            <Text style={styles.errorText}>{errorStatus}</Text>
          </View>
        ) : (
          <View style={styles.compassWrapper}>
            {/* Compass Base */}
            <View style={styles.compassBase}>
              <View style={styles.cardinalNorth}><Text style={styles.cardinalText}>K</Text></View>
              <View style={styles.cardinalSouth}><Text style={styles.cardinalText}>G</Text></View>
              <View style={styles.cardinalEast}><Text style={styles.cardinalText}>D</Text></View>
              <View style={styles.cardinalWest}><Text style={styles.cardinalText}>B</Text></View>
              
              {/* Rotating Compass Needle/Kaaba */}
              <Animated.View style={[
                styles.compassRing,
                { transform: [{ rotate: `${-heading}deg` }] }
              ]}>
                 {/* This ring shows N,S,E,W rotating with phone */}
              </Animated.View>

              <Animated.View style={[
                styles.needleContainer,
                { transform: [{ rotate: `${rotation}deg` }] }
              ]}>
                <View style={styles.needle}>
                  <View style={styles.kaabaIcon}>
                    <MaterialCommunityIcons name="kaaba" size={48} color={Colors.goldAccent} />
                  </View>
                  <View style={styles.needleArrow} />
                </View>
              </Animated.View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.directionLabel}>{getDirectionLabel(heading)}</Text>
              <Text style={styles.angleLabel}>{Math.round(qiblaAngle)}° (Kıble Açısı)</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.xl,
  },
  title: {
    fontSize: FontSizes['2xl'],
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
    marginTop: Spacing.xl,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: Spacing['3xl'],
  },
  compassWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  compassBase: {
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_WIDTH * 0.8,
    borderRadius: SCREEN_WIDTH * 0.4,
    backgroundColor: Colors.warmWhite,
    borderWidth: 8,
    borderColor: Colors.softBeige,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.medium,
  },
  compassRing: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: SCREEN_WIDTH * 0.4,
  },
  needleContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  needle: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: '100%',
    paddingTop: 20,
  },
  kaabaIcon: {
    backgroundColor: Colors.warmWhite,
    padding: 10,
    borderRadius: 30,
    ...Shadows.small,
  },
  needleArrow: {
    width: 2,
    height: SCREEN_WIDTH * 0.3,
    backgroundColor: Colors.goldAccent,
    position: 'absolute',
    top: 80,
    zIndex: -1,
  },
  cardinalText: {
    fontSize: 18,
    fontWeight: 'Bold',
    color: Colors.textTertiary,
  },
  cardinalNorth: { position: 'absolute', top: 20 },
  cardinalSouth: { position: 'absolute', bottom: 20 },
  cardinalEast: { position: 'absolute', right: 20 },
  cardinalWest: { position: 'absolute', left: 20 },
  infoBox: {
    marginTop: Spacing['3xl'],
    alignItems: 'center',
  },
  directionLabel: {
    fontSize: FontSizes['2xl'],
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
  },
  angleLabel: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.md,
  },
  errorText: {
    color: Colors.dustyRose,
    textAlign: 'center',
    fontSize: FontSizes.md,
  },
});
