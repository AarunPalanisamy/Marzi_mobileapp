import { useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { useScreenMetrics } from '../utils/screenMetrics';
import { KIOSK_INTERESTS_MEDIA } from '../constants/kioskInterestsMedia';

const TEXT_PRIMARY = '#0A0A0A';
const COLOR_PRIMARY = '#a31c50';
const COLOR_BG_CANCEL = '#f5f5f5';
const COLOR_BG_NEXT = '#0a0a0a';

const INTERESTS = [
  { id: 'gardening', label: 'Gardening', icon: KIOSK_INTERESTS_MEDIA.icons.gardening },
  { id: 'walking', label: 'Walking', icon: KIOSK_INTERESTS_MEDIA.icons.walking },
  { id: 'yoga', label: 'Yoga', icon: KIOSK_INTERESTS_MEDIA.icons.yoga },
  { id: 'music', label: 'Music', icon: KIOSK_INTERESTS_MEDIA.icons.music },
  { id: 'literature', label: 'Literature', icon: KIOSK_INTERESTS_MEDIA.icons.literature },
  { id: 'baking', label: 'Baking', icon: KIOSK_INTERESTS_MEDIA.icons.baking },
  { id: 'chess', label: 'Chess', icon: KIOSK_INTERESTS_MEDIA.icons.chess },
  { id: 'helping', label: 'Helping', icon: KIOSK_INTERESTS_MEDIA.icons.helping },
  { id: 'sports', label: 'Sports', icon: KIOSK_INTERESTS_MEDIA.icons.sports },
];

function ShadowStyle() {
  return Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    },
    android: {
      elevation: 6,
    },
    default: {},
  });
}

function SelectChip({
  interest,
  selected,
  width,
  height,
  onPress,
  labelFontSize,
  labelLineHeight,
  labelLetterSpacing,
  iconHeight,
  rounded,
  iconPadX,
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={interest.label}
      activeOpacity={0.92}
      onPress={onPress}
      style={[
        {
          width,
          height,
          backgroundColor: selected ? COLOR_PRIMARY : '#FFFFFF',
          borderRadius: rounded,
          paddingHorizontal: 8,
          paddingTop: 8,
          paddingBottom: 20,
          alignItems: 'center',
          justifyContent: 'flex-start',
          overflow: 'hidden',
        },
        ShadowStyle(),
      ]}
    >
      <View
        style={{
          width: '100%',
          height: iconHeight,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: iconPadX,
        }}
      >
        <Image
          source={{ uri: interest.icon }}
          style={{ width: '100%', height: '100%', borderRadius: rounded }}
          contentFit="cover"
          transition={0}
        />
      </View>

      <Text
        style={{
          marginTop: 6,
          fontFamily: 'Alexandria_400Regular',
          fontSize: labelFontSize,
          lineHeight: labelLineHeight,
          letterSpacing: labelLetterSpacing,
          color: selected ? '#FFFFFF' : TEXT_PRIMARY,
          textAlign: 'center',
        }}
        numberOfLines={1}
      >
        {interest.label}
      </Text>
    </TouchableOpacity>
  );
}

export default function KioskSelectInterestsScreen({ onBack, onNext }) {
  const m = useScreenMetrics();

  // Figma shows “Walking” highlighted in the example; use it as default selection.
  const [selectedIds, setSelectedIds] = useState(() => new Set(['walking']));

  const selectedCount = selectedIds.size;

  const contentWidth = m.sx(576);
  const left = m.sx(72);
  const gridTop = m.insetTop + m.sy(409);

  const gap = m.sx(20);
  const colW = (contentWidth - gap * 2) / 3;
  const chipIconH = m.sy(120);
  const chipH = m.sy(220); // approx: icon + text + padding

  const titleTop = m.insetTop + m.sy(216);
  const titleFontSize = m.sx(64);
  const titleLineHeight = m.sy(64);
  const titleTracking = m.sx(-2.56);

  const subtitleFontSize = m.sx(28);
  const subtitleLineHeight = m.sy(36);
  const subtitleTracking = m.sx(0.56);

  const chipLabelFontSize = m.sx(28);
  const chipLabelLine = m.sy(36);
  const chipLabelTracking = m.sx(1.12);

  const btnTop = m.insetTop + m.sy(1110);
  const radius = m.sx(24);
  const btnV = m.sy(32);
  const btnPadH = m.sx(24);
  const backBtnW = m.sx(200);
  const toggleInterest = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleNext = () => {
    const interests = Array.from(selectedIds);
    onNext?.({ interests, selectedCount });
  };

  const handleBack = () => {
    onBack?.();
  };

  const selectedArray = Array.from(selectedIds);
  const canGoNext = selectedArray.length > 0;

  const interestsGrid = useMemo(() => {
    // Grid is already in a stable order; layout into 3 columns by row.
    return INTERESTS;
  }, []);

  return (
    <View style={styles.root} data-name="kiosk-select-interests">
      {/* Top overlay */}
      <View
        style={[
          styles.topOverlay,
          {
            height: m.sy(160),
            opacity: 0.6,
          },
        ]}
      >
        <Image
          source={{ uri: KIOSK_INTERESTS_MEDIA.topOverlayImage }}
          style={styles.topOverlayImage}
          contentFit="cover"
          transition={0}
        />
        <View style={styles.topOverlayTint} />
      </View>

      {/* Background group */}
      <View style={styles.bgGroupWrap} pointerEvents="none">
        <Image
          source={{ uri: KIOSK_INTERESTS_MEDIA.backgroundGroupImage }}
          style={styles.bgGroupImage}
          contentFit="cover"
          transition={0}
        />
      </View>

      {/* Headline */}
      <View style={{ position: 'absolute', left, top: titleTop, width: contentWidth }}>
        <Text
          style={{
            fontFamily: 'Alexandria_700Bold',
            fontSize: titleFontSize,
            lineHeight: titleLineHeight,
            letterSpacing: titleTracking,
            color: TEXT_PRIMARY,
          }}
        >
          Select interests
        </Text>
        <Text
          style={{
            marginTop: m.sy(2),
            fontFamily: 'Alexandria_300Light',
            fontSize: subtitleFontSize,
            lineHeight: subtitleLineHeight,
            letterSpacing: subtitleTracking,
            color: TEXT_PRIMARY,
          }}
        >
          Help us find people you can talk to.
        </Text>
      </View>

      {/* Chips grid */}
      <View
        style={{
          position: 'absolute',
          left,
          top: gridTop,
          width: contentWidth,
        }}
      >
        {[0, 1, 2].map((rowIdx) => {
          const row = interestsGrid.slice(rowIdx * 3, rowIdx * 3 + 3);
          return (
            <View
              // eslint-disable-next-line react/no-array-index-key
              key={rowIdx}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: rowIdx === 0 ? 0 : m.sy(20),
              }}
            >
              {row.map((interest) => {
                const selected = selectedIds.has(interest.id);
                return (
                  <View key={interest.id} style={{ width: colW }}>
                    <SelectChip
                      interest={interest}
                      selected={selected}
                      width={colW}
                      height={chipH}
                      onPress={() => toggleInterest(interest.id)}
                      labelFontSize={chipLabelFontSize}
                      labelLineHeight={chipLabelLine}
                      labelLetterSpacing={chipLabelTracking}
                      iconHeight={chipIconH}
                      rounded={radius}
                      iconPadX={m.sx(16)}
                    />
                  </View>
                );
              })}
            </View>
          );
        })}
      </View>

      {/* Bottom actions */}
      <View
        style={{
          position: 'absolute',
          left,
          top: btnTop,
          width: contentWidth,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Back"
          activeOpacity={0.92}
          onPress={handleBack}
          style={[
            {
              width: backBtnW,
              backgroundColor: COLOR_BG_CANCEL,
              borderRadius: radius,
              paddingVertical: btnV,
              paddingHorizontal: m.sx(40),
              alignItems: 'center',
              justifyContent: 'center',
            },
            ShadowStyle(),
          ]}
        >
          <Text
            style={{
              fontFamily: 'Alexandria_500Medium',
              fontSize: m.sx(32),
              lineHeight: m.sy(42),
              color: TEXT_PRIMARY,
            }}
          >
            Back
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Next"
          activeOpacity={0.92}
          onPress={handleNext}
          disabled={!canGoNext}
          hasTVPreferredFocus={Platform.isTV}
          style={[
            {
              flex: 1,
              marginLeft: m.sx(24),
              backgroundColor: COLOR_BG_NEXT,
              borderRadius: radius,
              paddingVertical: btnV,
              paddingHorizontal: btnPadH,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: canGoNext ? 1 : 0.6,
            },
            ShadowStyle(),
          ]}
        >
          <Text
            style={{
              fontFamily: 'Alexandria_500Medium',
              fontSize: m.sx(32),
              lineHeight: m.sy(42),
              color: '#FFFFFF',
            }}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  topOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    overflow: 'hidden',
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
});

