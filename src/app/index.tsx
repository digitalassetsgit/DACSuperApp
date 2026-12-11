import { useEffect } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { bg } from '@/config/theme';
import { DacMark } from '@/components/ui/Brand';
import { Screen } from '@/components/ui/Screen';
import { Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';

/** 01 Splash: DAC logo, then the intro slides. */
export default function Splash() {
  const { hold } = useLocalSearchParams<{ hold?: string }>();
  const next = () => router.replace('/intro');

  useEffect(() => {
    if (hold) return;
    const t = setTimeout(next, 1800);
    return () => clearTimeout(t);
  }, [hold]);

  return (
    <Screen background={bg.dacDark} dark scroll={false} contentStyle={{ paddingTop: 0 }}>
      <Tap accessibilityLabel="Continue" onPress={next} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ alignItems: 'center', gap: 22 }}>
          <DacMark w={96} />
          <View style={{ alignItems: 'center' }}>
            <T s={24} w={700} ls={-0.4} c="#F5F7FA">
              Digital Assets Capital
            </T>
            <T s={11} w={600} ls={2.3} c="#A7B8CC" style={{ marginTop: 8 }}>
              GLOBAL FINANCE. CONNECTED.
            </T>
          </View>
        </View>
      </Tap>
    </Screen>
  );
}
