import { useCallback } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MarziLogo from '../components/MarziLogo';
import SplashMedia from '../components/SplashMedia';
import { SPLASH_MEDIA } from '../constants/splashMedia';
import { useScreenMetrics } from '../utils/screenMetrics';

const TEXT_PRIMARY = '#0A0A0A';

/**
 * @param {object} [props]
 * @param {() => void} [props.onStartPress]
 * @param {typeof SPLASH_MEDIA} [props.media] — override default from `constants/splashMedia.js`
 */
export default function SplashScreen({ onStartPress, media: mediaOverride }) {
  const m = useScreenMetrics();

  const media = mediaOverride ?? SPLASH_MEDIA;

  const logoTop = m.insetTop + m.sy(80);
  const logoLeft = m.sx(72);

  const btnWidth = m.width - m.sx(72) * 2;
  const bottomGap = m.sy(64) + m.insetBottom;

  const startFont = Math.max(m.isTV ? 32 : 28, Math.round(m.sx(44)));
  const startLine = Math.max(m.isTV ? 40 : 36, Math.round(m.sx(56)));
  const btnRadius = Math.round(m.sx(32));
  const btnPadV = Math.round(m.sx(32));
  const btnPadH = Math.round(m.sx(24));

  const logoW = m.sx(160);
  const logoH = (logoW * 48) / 160;

  const handlePress = useCallback(() => {
    onStartPress?.();
  }, [onStartPress]);

  const minH = Math.max(m.minPrimaryControlSize + btnPadV * 2, startLine + btnPadV * 2);

  return (
    <View style={styles.root}>
      <View style={styles.mediaHost}>
        <SplashMedia
          mediaType={media.mediaType}
          remoteUri={media.remoteUri}
          localAsset={media.localAsset}
          contentFit="cover"
          videoMuted={media.videoMuted !== false}
          loopVideo={media.loopVideo !== false}
        />

        <View style={[styles.logoWrap, { top: logoTop, left: logoLeft }]}>
          <MarziLogo width={logoW} height={logoH} />
        </View>

        <View style={[styles.footer, { paddingBottom: bottomGap }]}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Start"
            activeOpacity={0.92}
            onPress={handlePress}
            hasTVPreferredFocus={Platform.isTV}
            style={[
              styles.startButton,
              {
                width: btnWidth,
                borderRadius: btnRadius,
                paddingVertical: btnPadV,
                paddingHorizontal: btnPadH,
                minHeight: minH,
              },
            ]}
          >
            <Text style={[styles.startLabel, { fontSize: startFont, lineHeight: startLine }]}>
              Start
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  mediaHost: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  logoWrap: {
    position: 'absolute',
    zIndex: 1,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    zIndex: 2,
  },
  startButton: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.32,
        shadowRadius: 14,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  startLabel: {
    fontFamily: 'Alexandria_700Bold',
    color: TEXT_PRIMARY,
  },
});
