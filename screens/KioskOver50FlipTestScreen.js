import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { KIOSK_FLIP_TEST_MEDIA } from '../constants/kioskFlipTestMedia';
import { useScreenMetrics } from '../utils/screenMetrics';
import { computePeopleFound } from '../utils/tribeMatchCount';

/**
 * Figma (node 96:13313): “5 people found / who share your interests”
 * with the radar animation.
 *
 * Note: The original design is animated; we approximate it via a subtle rotation
 * on the provided radar artwork (no Lottie dependency in this repo).
 */
export default function KioskOver50FlipTestScreen({ onDone, payload }) {
  const m = useScreenMetrics();

  const spin = useRef(new Animated.Value(0)).current;

  const spinDeg = useMemo(
    () =>
      spin.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
      }),
    [spin],
  );

  const people = computePeopleFound({
    gender: payload?.gender,
    ageGroup: payload?.ageGroup,
  });

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 5200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    loop.start();

    // Optional: if caller wants to proceed after animation, wait a bit.
    const t = setTimeout(() => onDone?.(), 9000);
    return () => {
      loop.stop();
      clearTimeout(t);
    };
  }, [onDone, spin]);

  return (
    <View style={styles.root} data-name="kiosk-over50-flip-test">
      <Image
        source={{ uri: KIOSK_FLIP_TEST_MEDIA.logoImage }}
        style={{
          position: 'absolute',
          top: m.insetTop + m.sy(80),
          left: m.sx(72),
          width: m.sx(160),
          height: m.sy(48),
        }}
        contentFit="contain"
        transition={0}
      />

      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          top: m.sy(216),
          width: m.sx(720),
          height: m.sy(720),
          transform: [{ rotate: spinDeg }],
        }}
      >
        <Image
          source={{ uri: KIOSK_FLIP_TEST_MEDIA.radarImage }}
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
          transition={0}
        />
      </Animated.View>

      <View
        style={{
          position: 'absolute',
          left: m.sx(72),
          top: m.insetTop + m.sy(984),
          width: m.sx(576),
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontFamily: 'Alexandria_700Bold',
            fontSize: m.sx(64),
            lineHeight: m.sy(64),
            letterSpacing: m.sx(-2.56),
            color: '#111',
            textAlign: 'center',
          }}
        >
          {people.count} {people.label} found
        </Text>
        <Text
          style={{
            marginTop: m.sy(6),
            fontFamily: 'Alexandria_400Regular',
            fontSize: m.sx(28),
            lineHeight: m.sy(36),
            letterSpacing: m.sx(0.56),
            color: '#111',
            textAlign: 'center',
          }}
        >
          who share your interests
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fce9d6',
    position: 'relative',
  },
});

