import { Alexandria_300Light, Alexandria_400Regular, Alexandria_500Medium, Alexandria_600SemiBold, Alexandria_700Bold, useFonts } from '@expo-google-fonts/alexandria';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import KioskFindTribeScreen from './screens/KioskFindTribeScreen';
import SetupDeviceScreen from './screens/SetupDeviceScreen';
import { getDeviceSetupState, markDeviceAsSetup } from './utils/deviceSetupStore';
import KioskSelectInterestsScreen from './screens/KioskSelectInterestsScreen';
import KioskMatchAnimationScreen from './screens/KioskMatchAnimationScreen';
import KioskUnder50ComingSoonScreen from './screens/KioskUnder50ComingSoonScreen';
import KioskPostMatchEventScreen from './screens/KioskPostMatchEventScreen';

export default function App() {
  const [fontsLoaded] = useFonts({
    Alexandria_300Light,
    Alexandria_400Regular,
    Alexandria_500Medium,
    Alexandria_600SemiBold,
    Alexandria_700Bold,
  });

  const [route, setRoute] = useState('boot');
  const [hasDeviceSetup, setHasDeviceSetup] = useState(null);
  const [deviceContext, setDeviceContext] = useState(null);
  const [lastPayload, setLastPayload] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const state = await getDeviceSetupState();
      if (!alive) return;
      setHasDeviceSetup(state.setupDone);
      setDeviceContext(state.deviceContext);
      setRoute(state.setupDone ? 'splash' : 'setup');
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (!fontsLoaded || hasDeviceSetup === null) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color="#0A0A0A" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {route === 'setup' ? (
        <SetupDeviceScreen
          onSetupComplete={async (device) => {
            setDeviceContext(device ?? null);
            await markDeviceAsSetup({ deviceContext: device ?? null });
            setRoute('splash');
          }}
        />
      ) : route === 'splash' ? (
        <SplashScreen onStartPress={() => setRoute('kiosk')} deviceContext={deviceContext} />
      ) : route === 'kiosk' ? (
        <KioskFindTribeScreen
          onCancel={() => setRoute('splash')}
          onNext={(payload) => {
            setLastPayload(payload ?? null);
            if (payload?.isOver50) setRoute('interests');
            else setRoute('under50');
          }}
        />
      ) : route === 'interests' ? (
        <KioskSelectInterestsScreen
          onBack={() => setRoute('kiosk')}
          onNext={({ interests }) => {
            setLastPayload((prev) => ({ ...(prev ?? {}), interests }));
            setRoute('match');
          }}
        />
      ) : route === 'match' ? (
        <KioskMatchAnimationScreen
          payload={lastPayload}
          onGoToEvent={() => setRoute('event')}
        />
      ) : route === 'event' ? (
        <KioskPostMatchEventScreen payload={lastPayload} />
      ) : (
        <KioskUnder50ComingSoonScreen onBack={() => setRoute('kiosk')} />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});
