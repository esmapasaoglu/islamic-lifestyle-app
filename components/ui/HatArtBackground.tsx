import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';
import { Colors } from '@/constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/**
 * HatArtBackground - Header için dekoratif bir hat sanatı motifi.
 * Hafif transparan ve arka planda kalarak estetik bir görünüm sağlar.
 */
export default function HatArtBackground() {
  return (
    <View style={styles.container} pointerEvents="none">
      <Svg
        width={SCREEN_WIDTH}
        height={200}
        viewBox="0 0 400 200"
        fill="none"
      >
        <G opacity={0.04}>
          <Path
            d="M50 100C50 100 80 20 200 20C320 20 350 100 350 100M50 100C50 100 80 180 200 180C320 180 350 100 350 100"
            stroke={Colors.textPrimary}
            strokeWidth="0.5"
          />
          <Path
            d="M100 100C100 100 120 40 200 40C280 40 300 100 300 100M100 100C100 100 120 160 200 160C280 160 300 100 300 100"
            stroke={Colors.textPrimary}
            strokeWidth="0.5"
          />
          <Path
            d="M150 100C150 100 160 60 200 60C240 60 250 100 250 100M150 100C150 100 160 140 200 140C240 140 250 100 250 100"
            stroke={Colors.textPrimary}
            strokeWidth="0.5"
          />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
  },
});
