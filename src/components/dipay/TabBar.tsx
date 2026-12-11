import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { bg, sh } from '@/config/theme';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Tap } from '@/components/ui/kit';
import { T } from '@/components/ui/T';
import { DRAW_DEVICE_CHROME } from '@/components/ui/Screen';

export type DipayTab = 'home' | 'activity' | 'inbox' | 'profile';

const items: { key: DipayTab | 'scan'; icon: IconName; label: string; href: string }[] = [
  { key: 'home', icon: 'home', label: 'Home', href: '/dipay' },
  { key: 'activity', icon: 'list', label: 'Activity', href: '/dipay/activity' },
  { key: 'scan', icon: 'qr', label: 'Scan to pay', href: '/dipay/qr-scan' },
  { key: 'inbox', icon: 'mail', label: 'Inbox', href: '/dipay/inbox' },
  { key: 'profile', icon: 'user', label: 'Profile', href: '/dipay/profile' },
];

export const TAB_BAR_H = 86;
/** Figma bar: 50 for the icons and labels, 36 below them for the home indicator. */
const TAB_ROW_H = 50;

/** Tab bar height: 86 as in Figma, taller when the phone's bottom inset (home indicator or Android nav bar) needs more room. */
export function useTabBarH() {
  const insets = useSafeAreaInsets();
  return DRAW_DEVICE_CHROME ? TAB_BAR_H : TAB_ROW_H + Math.max(TAB_BAR_H - TAB_ROW_H, insets.bottom);
}

/** DiPay bottom bar with the raised lime Scan button. */
export function DipayTabBar({ active, dark = false }: { active: DipayTab; dark?: boolean }) {
  const off = '#8CA6A2';
  const on = dark ? '#CBE45D' : '#184E45';
  const height = useTabBarH();
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height,
        paddingTop: 10,
        paddingHorizontal: 18,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-start',
        backgroundColor: dark ? 'rgba(11,35,31,0.92)' : 'rgba(255,255,255,0.94)',
        borderTopWidth: 1,
        borderTopColor: dark ? 'rgba(255,255,255,0.08)' : '#E6ECEB',
        zIndex: 6,
      }}
    >
      {items.map((it) => {
        if (it.key === 'scan') {
          return (
            <View key={it.key} style={{ width: 60, alignItems: 'center', marginTop: -26 }}>
              <Tap
                accessibilityLabel={it.label}
                onPress={() => router.push(it.href as never)}
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 21,
                  backgroundImage: bg.lime,
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: sh('0px 14px 30px -14px rgba(24,78,69,0.7)'),
                }}
              >
                <Icon name="qr" size={26} sw={2} color="#0F302B" />
              </Tap>
            </View>
          );
        }
        const c = it.key === active ? on : off;
        return (
          <Tap
            key={it.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: it.key === active }}
            accessibilityLabel={it.label}
            onPress={() => router.navigate(it.href as never)}
            style={{ width: 60, alignItems: 'center', gap: 4 }}
          >
            <Icon name={it.icon} size={22} color={c} />
            <T s={11} w={600} c={c}>
              {it.label}
            </T>
          </Tap>
        );
      })}
    </View>
  );
}
