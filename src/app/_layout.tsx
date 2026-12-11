import '../global.css';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontAssets } from '@/lib/fonts';
import { WebFrame } from '@/components/ui/WebFrame';

SplashScreen.preventAutoHideAsync().catch(() => {});

// Chrome on Windows and Linux rounds each letter of a web font to whole pixels, which sets text up to
// about 1 percent wider than the Figma renders and changes line breaks. Precise text positioning fixes that.
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = 'body{text-rendering:geometricPrecision}';
  document.head.appendChild(style);
}

export default function RootLayout() {
  const [loaded, error] = useFonts(fontAssets);

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <WebFrame>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F5F7FA' } }}>
          <Stack.Screen name="index" options={{ animation: 'fade' }} />
          <Stack.Screen name="intro" options={{ animation: 'fade' }} />
          <Stack.Screen name="platforms" options={{ animation: 'fade' }} />
          <Stack.Screen name="dipay" options={{ animation: 'fade' }} />
        </Stack>
      </WebFrame>
    </SafeAreaProvider>
  );
}
