// In SDK 55+ `expo-file-system` string helpers can throw deprecation errors
// in some runtimes. The legacy entry keeps the older API.
import * as FileSystem from 'expo-file-system/legacy';

const FILE_PATH = `${FileSystem.documentDirectory}marzi_device_setup_v1.json`;

export async function getDeviceSetupState() {
  try {
    const info = await FileSystem.getInfoAsync(FILE_PATH);
    if (!info.exists) {
      return { setupDone: false, deviceContext: null };
    }

    const raw = await FileSystem.readAsStringAsync(FILE_PATH);
    const parsed = safeJsonParse(raw);
    return {
      setupDone: parsed?.setupDone === true,
      deviceContext: parsed?.deviceContext ?? null,
    };
  } catch {
    return { setupDone: false, deviceContext: null };
  }
}

export async function markDeviceAsSetup({ deviceContext }) {
  const payload = {
    setupDone: true,
    deviceContext: deviceContext ?? null,
    updatedAt: Date.now(),
  };

  await FileSystem.writeAsStringAsync(FILE_PATH, JSON.stringify(payload), {
    // expo-file-system in this project doesn't expose EncodingType in runtime,
    // so we omit explicit encoding (defaults to UTF-8).
  });
}

export async function resetDeviceSetupForDev() {
  try {
    await FileSystem.deleteAsync(FILE_PATH, { idempotent: true });
  } catch {
    // ignore
  }
}

function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

