import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useScreenMetrics } from '../utils/screenMetrics';
import { computePeopleFound } from '../utils/tribeMatchCount';

/**
 * QR Scanner page.
 * For now, we scan and display the QR payload; wiring “what to do next” is left to `App.js`.
 */
export default function KioskQRScannerScreen({ payload }) {
  const m = useScreenMetrics();

  const [scannedValue, setScannedValue] = useState(null);
  const [manualValue, setManualValue] = useState('');

  const people = useMemo(
    () =>
      computePeopleFound({
        gender: payload?.gender,
        ageGroup: payload?.ageGroup,
        interests: payload?.interests,
      }),
    [payload],
  );

  return (
    <View style={styles.root}>
      <View style={[styles.header, { top: m.sy(64), paddingHorizontal: m.sx(24) }]}>
        <Text style={styles.headerTitle}>{people.count} {people.label} found</Text>
        <Text style={styles.headerSubtitle}>Scan to connect</Text>
      </View>

      <View
        style={[
          styles.manualWrap,
          {
            marginTop: m.sy(140),
            marginHorizontal: m.sx(24),
          },
        ]}
      >
        <Text style={styles.manualLabel}>QR payload (type it here in Expo Go)</Text>
        <TextInput
          value={manualValue}
          onChangeText={(t) => {
            setManualValue(t);
            const trimmed = t?.trim?.() ?? '';
            if (trimmed && !scannedValue) setScannedValue({ data: trimmed, type: 'manual' });
          }}
          placeholder="Paste QR content"
          style={styles.manualInput}
          multiline
        />

        {scannedValue ? (
          <Text style={styles.scannedValue} numberOfLines={6}>
            {scannedValue.data}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fce9d6',
  },
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 2,
  },
  headerTitle: {
    fontFamily: 'Alexandria_700Bold',
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: 0,
    color: '#111',
    textAlign: 'center',
  },
  headerSubtitle: {
    marginTop: 8,
    fontFamily: 'Alexandria_400Regular',
    fontSize: 18,
    lineHeight: 22,
    color: '#111',
    textAlign: 'center',
  },
  manualWrap: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  manualLabel: {
    fontFamily: 'Alexandria_600SemiBold',
    fontSize: 14,
    color: '#111',
    marginBottom: 10,
  },
  manualInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 12,
    fontFamily: 'Alexandria_400Regular',
    color: '#111',
    minHeight: 120,
  },
  scannedValue: {
    marginTop: 12,
    fontFamily: 'Alexandria_400Regular',
    fontSize: 14,
    color: '#111',
  },
});

