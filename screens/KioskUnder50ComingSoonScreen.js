import { Platform, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useScreenMetrics } from '../utils/screenMetrics';
import { KIOSK_UNDER50_MEDIA } from '../constants/kioskUnder50Media';

export default function KioskUnder50ComingSoonScreen({ onBack }) {
  const m = useScreenMetrics();

  const iosTextShadow = Platform.OS === 'ios'
    ? {
      textShadowColor: '#FFFFFF',
      textShadowOffset: { width: m.sx(2), height: m.sy(2) },
      textShadowRadius: m.sy(40),
    }
    : {};

  return (
    <View style={styles.root} data-name="kiosk-under50">
      {/* Top patterned overlay */}
      <View style={[styles.topOverlay, { height: m.sy(1280) }]} pointerEvents="none">
        <Image
          source={{ uri: KIOSK_UNDER50_MEDIA.topOverlayImage }}
          style={styles.topOverlayImage}
          contentFit="cover"
          transition={0}
        />
        <View style={styles.topOverlayTint} />
      </View>

      {/* Pink logo group (from Figma) */}
      <View
        style={{
          position: 'absolute',
          top: m.sy(80),
          left: m.sx(72),
          width: m.sx(160),
          height: m.sy(48),
        }}
        pointerEvents="none"
      >
        <Image
          source={{ uri: KIOSK_UNDER50_MEDIA.logoGroupImage }}
          style={styles.logoGroupImage}
          contentFit="contain"
          transition={0}
        />
      </View>

      {/* Headline */}
      <View style={[styles.headlineWrap, { top: m.sy(200), left: m.sx(72), width: m.sx(576) }]}>
        <Text
          style={{
            fontFamily: 'Alexandria_500Medium',
            fontSize: m.sx(36),
            lineHeight: m.sy(48),
            letterSpacing: m.sx(0.72),
            color: '#111',
            textAlign: 'center',
          }}
        >
          Marzi is made for people
        </Text>
        <Text
          style={{
            marginTop: m.sy(0),
            fontFamily: 'Alexandria_700Bold',
            fontSize: m.sx(64),
            lineHeight: m.sy(64),
            letterSpacing: m.sx(-2.56),
            color: '#d94e83',
            textAlign: 'center',
            ...iosTextShadow,
          }}
        >
          50+ years of age
        </Text>
      </View>

      {/* Invite card */}
      <View
        style={[
          styles.card,
          {
            top: m.sy(409),
            width: m.sx(544),
            padding: m.sx(48),
            borderRadius: m.sx(32),
            left: '50%',
            marginLeft: -(m.sx(544) / 2),
          },
        ]}
      >
        <Text
          style={{
            fontFamily: 'Alexandria_700Bold',
            fontSize: m.sx(32),
            lineHeight: m.sy(32),
            letterSpacing: m.sx(-1.28),
            color: '#d94e83',
            textAlign: 'center',
            ...iosTextShadow,
          }}
        >
          Help your parents find people to connect with.
        </Text>

        <View
          style={[
            styles.qrBorder,
            {
              marginTop: m.sy(24),
              padding: m.sx(24),
              borderRadius: m.sx(0),
              borderWidth: m.sx(4),
            },
          ]}
        >
          <View style={{ width: m.sx(288), height: m.sx(288), alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={{ uri: KIOSK_UNDER50_MEDIA.qrImage }}
              style={{
                width: '120.93%',
                height: '120.93%',
                position: 'absolute',
                left: '-10.47%',
                top: '-10.47%',
              }}
              contentFit="contain"
              transition={0}
            />
          </View>
        </View>

        <Text
          style={{
            marginTop: m.sy(24),
            fontFamily: 'Alexandria_400Regular',
            fontSize: m.sx(28),
            lineHeight: m.sy(28),
            letterSpacing: m.sx(0.56),
            color: '#111',
            textAlign: 'center',
          }}
        >
          Share Marzi with anyone over 50 years of age.
        </Text>
      </View>

      {/* No visible buttons in the original design. */}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fce9d6',
    position: 'relative',
  },
  topOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    overflow: 'hidden',
    opacity: 0.6,
  },
  topOverlayImage: {
    ...StyleSheet.absoluteFillObject,
  },
  topOverlayTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#fce9d6',
    // RN has no mix-blend-hue; this is a close approximation for the Figma blend.
  },
  logoGroupImage: {
    width: '100%',
    height: '100%',
  },
  headlineWrap: {
    position: 'absolute',
    flexDirection: 'column',
    alignItems: 'center',
  },
  card: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.24,
        shadowRadius: 6,
      },
      android: {
        elevation: 6,
      },
      default: {},
    }),
  },
  qrBorder: {
    borderColor: '#eecdad',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

