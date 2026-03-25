import { Image } from 'expo-image';
import { useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useScreenMetrics } from '../utils/screenMetrics';
import { computePeopleFound } from '../utils/tribeMatchCount';
import { KIOSK_POST_MATCH_EVENT_MEDIA } from '../constants/kioskPostMatchEventMedia';

/**
 * Figma: node 96:13333
 * Shows the event card after the Lottie / match animation.
 *
 * QR displayed here is the static QR image (not a camera scanner).
 */
export default function KioskPostMatchEventScreen({ payload }) {
  const m = useScreenMetrics();

  const iosTextShadow = Platform.OS === 'ios'
    ? {
      textShadowColor: '#FFFFFF',
      textShadowOffset: { width: m.sx(2), height: m.sy(2) },
      textShadowRadius: m.sy(40),
    }
    : {};

  const people = useMemo(
    () =>
      computePeopleFound({
        gender: payload?.gender,
        ageGroup: payload?.ageGroup,
        interests: payload?.interests,
      }),
    [payload],
  );

  const left = m.sx(72);
  const contentWidth = m.sx(576);

  const peopleTop = m.sy(168);
  const peopleFontSize = m.sx(64);
  const peopleLineHeight = m.sy(64);
  const peopleTracking = m.sx(-2.56);

  const cardTop = m.sy(525);
  const cardWidth = m.sx(544);
  const cardPadding = m.sx(48);
  const cardRadius = m.sx(32);

  return (
    <View style={styles.root} data-name="kiosk-post-match-event">
      {/* Top patterned overlay */}
      <View style={[styles.topOverlay, { height: m.sy(1280) * 1 }]} pointerEvents="none">
        <Image
          source={{ uri: KIOSK_POST_MATCH_EVENT_MEDIA.topOverlayImage }}
          style={styles.topOverlayImage}
          contentFit="cover"
          transition={0}
        />
        <View style={styles.topOverlayTint} />
      </View>

      {/* Background group (includes Marzi branding on the canvas). */}
      <View style={styles.bgGroupWrap} pointerEvents="none">
        <Image
          source={{ uri: KIOSK_POST_MATCH_EVENT_MEDIA.backgroundGroupImage }}
          style={styles.bgGroupImage}
          contentFit="cover"
          transition={0}
        />
      </View>

      {/* People count */}
      <View style={{ position: 'absolute', left, top: peopleTop, width: contentWidth, alignItems: 'center' }}>
        <Text
          style={{
            fontFamily: 'Alexandria_700Bold',
            fontSize: peopleFontSize,
            lineHeight: peopleLineHeight,
            letterSpacing: peopleTracking,
            color: '#111',
            textAlign: 'center',
            ...iosTextShadow,
          }}
        >
          {people.count} {people.label}
        </Text>
      </View>

      {/* Subtext + pill */}
      <View style={{ position: 'absolute', left, top: peopleTop + m.sy(92), width: contentWidth, alignItems: 'center' }}>
        <Text
          style={{
            fontFamily: 'Alexandria_400Regular',
            fontSize: m.sx(28),
            lineHeight: m.sy(36),
            letterSpacing: m.sx(0.56),
            color: '#111',
            textAlign: 'center',
          }}
        >
          who share your interests are meeting
        </Text>

        <Text
          style={{
            marginTop: m.sy(10),
            fontFamily: 'Alexandria_500Medium',
            fontSize: m.sx(28),
            lineHeight: m.sy(48),
            letterSpacing: m.sx(0.72),
            color: '#111',
            textAlign: 'center',
            width: contentWidth,
          }}
          numberOfLines={1}
        >
          @ Blue Tokai Cafe, Powai
        </Text>

        <View
          style={{
            marginTop: m.sy(18),
            backgroundColor: 'rgba(255,255,255,0.4)',
            borderRadius: 9999,
            paddingHorizontal: m.sx(20),
            paddingVertical: m.sy(4),
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: m.sx(80),
              height: m.sx(80),
              borderRadius: 9999,
              overflow: 'hidden',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.8,
            }}
          >
            <Image
              source={{ uri: KIOSK_POST_MATCH_EVENT_MEDIA.avatarIconImage }}
              style={{ width: '120%', height: '120%' }}
              contentFit="cover"
              transition={0}
            />
          </View>
          <Text
            style={{
              marginLeft: m.sx(12),
              fontFamily: 'Alexandria_600SemiBold',
              fontSize: m.sx(28),
              lineHeight: m.sy(36),
              letterSpacing: m.sx(0.56),
              color: '#111',
              textAlign: 'center',
              maxWidth: contentWidth - m.sx(90),
            }}
          >
            Only 2.4km away!
          </Text>
        </View>
      </View>

      {/* Event card */}
      <View
        style={[
          styles.card,
          {
            top: cardTop,
            width: cardWidth,
            padding: cardPadding,
            borderRadius: cardRadius,
            left: '50%',
            marginLeft: -(cardWidth / 2),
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
          Your 1st event is on us!
        </Text>

        <View
          style={[
            styles.qrDashedWrap,
            {
              marginTop: m.sy(24),
            },
          ]}
        >
          <Image
            source={{ uri: KIOSK_POST_MATCH_EVENT_MEDIA.qrImage }}
            style={{
              width: m.sx(288),
              height: m.sx(288),
              transform: [{ translateX: m.sx(0) }, { translateY: 0 }],
            }}
            contentFit="contain"
            transition={0}
          />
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
          Download the Marzi app to register for the event for free.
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
    overflow: 'hidden',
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
  },
  bgGroupWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  bgGroupImage: {
    width: '100%',
    height: '100%',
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
  qrDashedWrap: {
    borderWidth: 4,
    borderColor: '#eecdad',
    borderStyle: 'dashed',
    padding: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

