import { useMemo, useState } from 'react';
import { Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useScreenMetrics } from '../utils/screenMetrics';
import deviceSetupList from '../constants/deviceSetupList.json';

const TEXT_PRIMARY = '#0A0A0A';
const COLOR_PRIMARY = '#a31c50';

function DeviceIcon() {
  return (
    <View style={styles.deviceIconInner}>
      <View style={styles.deviceIconBase} />
      <View style={styles.deviceIconPerson} />
      <View style={[styles.deviceIconPerson, { left: 10 }]} />
      <View style={[styles.deviceIconPerson, { left: 20 }]} />
    </View>
  );
}

function PinIcon({ color }) {
  return (
    <View style={[styles.pinIcon, { backgroundColor: color }]}>
      <View style={styles.pinDot} />
    </View>
  );
}

function ArrowIcon({ color }) {
  return (
    <View style={[styles.arrowWrap, { borderColor: color }]}>
      <View style={[styles.arrowTriangle, { borderLeftColor: color }]} />
    </View>
  );
}

function ConfirmModal({ visible, title, message, onCancel, onConfirm }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.modalMessage}>{message}</Text>

          <View style={styles.modalActions}>
            <TouchableOpacity onPress={onCancel} style={[styles.modalBtn, styles.modalBtnSecondary]}>
              <Text style={[styles.modalBtnText, { color: TEXT_PRIMARY }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onConfirm} style={[styles.modalBtn, { backgroundColor: COLOR_PRIMARY }]}>
              <Text style={[styles.modalBtnText, { color: '#fff' }]}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default function SetupDeviceScreen({ onSetupComplete }) {
  const m = useScreenMetrics();

  const devices = useMemo(() => deviceSetupList?.devices ?? [], []);

  const [pendingDevice, setPendingDevice] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const cardPadding = m.sx(24);
  const titleFont = m.sx(40);
  const titleLine = m.sy(48);

  const handlePressSetup = (device) => {
    setPendingDevice(device);
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    setConfirmOpen(false);
    onSetupComplete?.(pendingDevice);
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerBand}>
          <Text style={[styles.header, { fontSize: titleFont, lineHeight: titleLine }]}>Setup the Device</Text>
        </View>

        {devices.map((d) => (
          <View key={d.id} style={[styles.card, { padding: cardPadding }]}>
            <View style={styles.cardTopRow}>
              <View style={styles.deviceIconWrap}>
                <DeviceIcon />
                <Text style={styles.deviceIdText}>{d.id}</Text>
              </View>
              <Text style={styles.deviceName}>{d.name}</Text>
            </View>

            <View style={styles.detailBlock}>
              <Text style={styles.sectionLabel}>DEVICE LOCATION</Text>
              <View style={styles.detailRow}>
                <PinIcon color="#6b7280" />
                <Text style={styles.sectionValue}>{d.deviceLocation}</Text>
              </View>
            </View>

            <View style={styles.detailBlock}>
              <Text style={styles.sectionLabel}>EVENT LOCATION</Text>
              <View style={styles.detailRow}>
                <ArrowIcon color="#16a34a" />
                <Text style={[styles.sectionValue, { color: TEXT_PRIMARY }]}>
                  {d.eventLocation} <Text style={styles.distanceText}>({d.eventDistanceKm} KM)</Text>
                </Text>
              </View>
            </View>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={`Setup device ${d.id}`}
              activeOpacity={0.92}
              hasTVPreferredFocus={Platform.isTV && d.id === devices?.[0]?.id}
              style={[styles.setupBtn, { borderRadius: m.sx(10), marginTop: m.sy(16) }]}
              onPress={() => handlePressSetup(d)}
            >
              <Text style={styles.setupBtnText}>SETUP DEVICE</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <ConfirmModal
        visible={confirmOpen}
        title="Confirm setup"
        message={
          pendingDevice
            ? `Set up ${pendingDevice.id} (${pendingDevice.name}) for analytics?`
            : 'Set up this device?'
        }
        onCancel={() => {
          setConfirmOpen(false);
          setPendingDevice(null);
        }}
        onConfirm={handleConfirm}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f2f6fb',
  },
  scrollContent: {
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  headerBand: {
    backgroundColor: '#eaf3fb',
    borderBottomColor: 'rgba(0,0,0,0.06)',
    borderBottomWidth: 1,
    paddingVertical: 18,
    marginBottom: 18,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  header: {
    color: TEXT_PRIMARY,
    fontFamily: 'Alexandria_700Bold',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 18,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
      default: {},
    }),
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  deviceIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  deviceIconInner: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '70%',
    position: 'absolute',
    top: 6,
  },
  deviceIconBase: {
    width: 26,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d1d5db',
    position: 'absolute',
    top: 16,
  },
  deviceIconPerson: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#d1d5db',
    position: 'absolute',
    top: 6,
    left: 9,
  },
  deviceIdText: {
    fontFamily: 'Alexandria_600SemiBold',
    fontSize: 11,
    color: COLOR_PRIMARY,
    textAlign: 'center',
    position: 'absolute',
    bottom: 6,
  },
  deviceName: {
    fontFamily: 'Alexandria_600SemiBold',
    fontSize: 20,
    color: TEXT_PRIMARY,
    flex: 1,
  },
  detailBlock: {
    marginTop: 10,
  },
  sectionLabel: {
    fontFamily: 'Alexandria_600SemiBold',
    fontSize: 12,
    color: '#445',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  sectionValue: {
    fontFamily: 'Alexandria_400Regular',
    fontSize: 14,
    color: TEXT_PRIMARY,
    marginTop: 0,
    flex: 1,
  },
  distanceText: {
    fontFamily: 'Alexandria_400Regular',
    fontSize: 14,
    color: '#111',
  },
  setupBtn: {
    backgroundColor: COLOR_PRIMARY,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setupBtnText: {
    fontFamily: 'Alexandria_600SemiBold',
    color: '#fff',
    fontSize: 14,
  },
  pinIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  pinDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
  arrowWrap: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  arrowTriangle: {
    width: 0,
    height: 0,
    borderTopWidth: 5,
    borderBottomWidth: 5,
    borderLeftWidth: 8,
    borderLeftColor: '#16a34a',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
  },
  modalTitle: {
    fontFamily: 'Alexandria_700Bold',
    fontSize: 18,
    color: TEXT_PRIMARY,
    marginBottom: 8,
  },
  modalMessage: {
    fontFamily: 'Alexandria_400Regular',
    fontSize: 14,
    color: TEXT_PRIMARY,
    marginBottom: 18,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalBtn: {
    flex: 1,
    marginHorizontal: 6,
    backgroundColor: '#f2f2f2',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  modalBtnSecondary: {
    backgroundColor: '#eee',
  },
  modalBtnText: {
    fontFamily: 'Alexandria_600SemiBold',
    fontSize: 14,
  },
});

