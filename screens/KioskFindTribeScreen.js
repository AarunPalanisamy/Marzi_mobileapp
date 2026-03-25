import { useCallback, useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { KIOSK_MEDIA } from '../constants/kioskMedia';
import { useScreenMetrics } from '../utils/screenMetrics';

const TEXT_PRIMARY = '#0A0A0A';
const COLOR_PRIMARY = '#a31c50';
const COLOR_BG_CANCEL = '#f5f5f5';
const COLOR_BG_NEXT = '#0a0a0a';

const GENDER_OPTIONS = ['Male', 'Female'];
const AGE_OPTIONS = ['<18', '18 - 29', '30 - 39', '40 - 49', '50 - 65', '65+'];

function getIsOver50(ageGroup) {
  return ageGroup === '50 - 65' || ageGroup === '65+';
}

function ShadowStyle() {
  return Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    },
    android: {
      elevation: 8,
    },
    default: {},
  });
}

function ChoiceButton({
  label,
  selected,
  onPress,
  width,
  textSize,
  lineHeight,
  letterSpacing,
  paddingV,
  paddingH,
  rounded,
}) {
  const bg = selected ? COLOR_PRIMARY : '#FFFFFF';
  const fg = selected ? '#FFFFFF' : TEXT_PRIMARY;
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={label}
      activeOpacity={0.92}
      onPress={onPress}
      style={[
        {
          width,
          backgroundColor: bg,
          borderRadius: rounded,
          paddingVertical: paddingV,
          paddingHorizontal: paddingH,
          alignItems: 'center',
          justifyContent: 'center',
        },
        ShadowStyle(),
      ]}
    >
      <Text
        style={{
          fontFamily: 'Alexandria_400Regular',
          fontSize: textSize,
          lineHeight,
          letterSpacing,
          color: fg,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

/**
 * Figma: “Find your tribe” (gender + age + Cancel/Next).
 * This is a UI-only screen; wiring the “<50 vs >50 route” can be done via `onNext`.
 */
export default function KioskFindTribeScreen({ onCancel, onNext }) {
  const m = useScreenMetrics();

  const [gender, setGender] = useState('Female');
  const [ageGroup, setAgeGroup] = useState('50 - 65');

  const titleLeft = m.sx(72);
  const titleTop = m.insetTop + m.sy(216);
  const contentWidth = m.sx(576);

  const genderSectionTop = m.insetTop + m.sy(409);
  const ageSectionTop = m.insetTop + m.sy(604);

  const bottomRowTop = m.insetTop + m.sy(1110);
  const optionWidth = m.sx(276);
  const radius = m.sx(24);

  const labelFontSize = m.sx(28);
  const labelLine = m.sy(36);
  const labelTracking = m.sx(1.12);

  const h2FontSize = m.sx(28);
  const h2LineHeight = m.sy(28);

  const titleFontSize = m.sx(64);
  const titleLineHeight = m.sy(64);
  const titleTracking = m.sx(-2.56);

  const subtitleFontSize = m.sx(28);
  const subtitleLineHeight = m.sy(36);
  const subtitleTracking = m.sx(0.56);

  const btnV = m.sy(32);
  const btnHCancel = m.sx(40);
  const btnH = m.sx(24);
  const btnFontSize = m.sx(32);
  const btnLineHeight = m.sy(42);

  const genderPaddingV = m.sy(28);
  const genderPaddingH = m.sx(24);

  const agePaddingV = m.sy(28);
  const agePaddingH = m.sx(24);

  const isOver50 = useMemo(() => getIsOver50(ageGroup), [ageGroup]);

  const handleCancel = useCallback(() => {
    setGender('Female');
    setAgeGroup('50 - 65');
    onCancel?.();
  }, [onCancel]);

  const handleNext = useCallback(() => {
    onNext?.({
      gender,
      ageGroup,
      isOver50,
    });
  }, [gender, ageGroup, isOver50, onNext]);

  return (
    <View style={styles.root} data-name="kiosk-find-tribe">
      {/* Top background overlay */}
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
          source={{ uri: KIOSK_MEDIA.heroTopImage }}
          style={styles.topOverlayImage}
          contentFit="cover"
          transition={0}
        />
        <View style={styles.topOverlayTint} />
      </View>

      {/* Logo */}
      <Image
        source={{ uri: KIOSK_MEDIA.logoImage }}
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

      {/* Title */}
      <View
        style={{
          position: 'absolute',
          left: titleLeft,
          top: titleTop,
          width: contentWidth,
        }}
      >
        <Text
          style={{
            fontFamily: 'Alexandria_700Bold',
            fontSize: titleFontSize,
            lineHeight: titleLineHeight,
            letterSpacing: titleTracking,
            color: TEXT_PRIMARY,
          }}
        >
          Find your tribe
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
          Tell us about yourself.
        </Text>
      </View>

      {/* Gender */}
      <View
        style={{
          position: 'absolute',
          left: m.sx(72),
          top: genderSectionTop,
          width: contentWidth,
        }}
      >
        <Text
          style={{
            fontFamily: 'Alexandria_600SemiBold',
            fontSize: h2FontSize,
            lineHeight: h2LineHeight,
            color: TEXT_PRIMARY,
          }}
        >
          Gender
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: m.sy(16) }}>
          {GENDER_OPTIONS.map((opt) => (
            <ChoiceButton
              key={opt}
              label={opt}
              selected={gender === opt}
              onPress={() => setGender(opt)}
              width={optionWidth}
              textSize={labelFontSize}
              lineHeight={labelLine}
              letterSpacing={labelTracking}
              paddingV={genderPaddingV}
              paddingH={genderPaddingH}
              rounded={radius}
            />
          ))}
        </View>
      </View>

      {/* Age */}
      <View
        style={{
          position: 'absolute',
          left: m.sx(72),
          top: ageSectionTop,
          width: contentWidth,
        }}
      >
        <Text
          style={{
            fontFamily: 'Alexandria_600SemiBold',
            fontSize: h2FontSize,
            lineHeight: h2LineHeight,
            color: TEXT_PRIMARY,
          }}
        >
          Age
        </Text>

        <View style={{ marginTop: m.sy(16) }}>
          {[AGE_OPTIONS.slice(0, 2), AGE_OPTIONS.slice(2, 4), AGE_OPTIONS.slice(4, 6)].map((row, idx) => (
            <View
              // eslint-disable-next-line react/no-array-index-key
              key={idx}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: idx === 0 ? 0 : m.sy(24),
              }}
            >
              {row.map((opt) => (
                <ChoiceButton
                  key={opt}
                  label={opt}
                  selected={ageGroup === opt}
                  onPress={() => setAgeGroup(opt)}
                  width={optionWidth}
                  textSize={labelFontSize}
                  lineHeight={labelLine}
                  letterSpacing={labelTracking}
                  paddingV={agePaddingV}
                  paddingH={agePaddingH}
                  rounded={radius}
                />
              ))}
            </View>
          ))}
        </View>
      </View>

      {/* Bottom actions */}
      <View
        style={{
          position: 'absolute',
          left: m.sx(72),
          top: bottomRowTop,
          width: contentWidth,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Cancel"
          activeOpacity={0.92}
          onPress={handleCancel}
          style={[
            {
              width: optionWidth,
              backgroundColor: COLOR_BG_CANCEL,
              borderRadius: radius,
              paddingVertical: btnV,
              paddingHorizontal: btnHCancel,
              alignItems: 'center',
              justifyContent: 'center',
            },
            ShadowStyle(),
          ]}
        >
          <Text
            style={{
              fontFamily: 'Alexandria_500Medium',
              fontSize: btnFontSize,
              lineHeight: btnLineHeight,
              color: TEXT_PRIMARY,
            }}
          >
            Cancel
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Next"
          activeOpacity={0.92}
          onPress={handleNext}
          hasTVPreferredFocus={Platform.isTV}
          style={[
            {
              width: optionWidth,
              backgroundColor: COLOR_BG_NEXT,
              borderRadius: radius,
              paddingVertical: btnV,
              paddingHorizontal: btnH,
              alignItems: 'center',
              justifyContent: 'center',
            },
            ShadowStyle(),
          ]}
        >
          <Text
            style={{
              fontFamily: 'Alexandria_500Medium',
              fontSize: btnFontSize,
              lineHeight: btnLineHeight,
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
    backgroundColor: '#fce9d6',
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
});

