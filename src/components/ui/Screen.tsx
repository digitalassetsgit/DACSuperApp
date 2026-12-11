import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';
import type { FontKind } from '@/config/theme';
import { FontContext, T } from './T';

/**
 * On web the preview draws the phone status bar and home indicator exactly as
 * the Figma frames do. On iOS and Android the real system bars are used.
 */
export const DRAW_DEVICE_CHROME = Platform.OS === 'web';
export const STATUS_H = 47;

export function useTopInset() {
  const insets = useSafeAreaInsets();
  return DRAW_DEVICE_CHROME ? STATUS_H : Math.max(insets.top, 20);
}

function StatusMock({ dark }: { dark: boolean }) {
  const c = dark ? '#F5F7FA' : '#0F2942';
  return (
    <View pointerEvents="none" style={styles.status}>
      <T s={16} w={600} c={c}>
        9:41
      </T>
      <View style={styles.statusRight}>
        <Svg width={19} height={11} viewBox="0 0 19 11">
          {[4, 6, 8, 10].map((h, i) => (
            <Rect key={i} x={i * 5} y={9 - h} width={3.2} height={h} rx={1} fill={c} />
          ))}
        </Svg>
        <Svg width={16} height={11} viewBox="0 0 16 11" fill="none">
          <Path
            d="M1 4a10 10 0 0 1 14 0M3.5 6.6a6.4 6.4 0 0 1 9 0M6 9.2a2.8 2.8 0 0 1 4 0"
            stroke={c}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </Svg>
        <Svg width={26} height={12} viewBox="0 0 26 12">
          <Rect x={0.5} y={0.5} width={22} height={11} rx={3.2} fill="none" stroke={c} opacity={0.45} />
          <Rect x={2} y={2} width={17} height={8} rx={2} fill={c} />
          <Rect x={23.5} y={4} width={1.6} height={4} rx={0.8} fill={c} opacity={0.5} />
        </Svg>
      </View>
    </View>
  );
}

type Props = {
  children: ReactNode;
  /** CSS background from the design (gradient string) */
  background: string;
  /** light content on a dark background */
  dark?: boolean;
  font?: FontKind;
  /** let content scroll on short screens (default true) */
  scroll?: boolean;
  /** overlays that sit above the scroll area, like a tab bar or bottom sheet */
  overlay?: ReactNode;
  contentStyle?: ViewStyle;
};

export function Screen({ children, background, dark = false, font = 'manrope', scroll = true, overlay, contentStyle }: Props) {
  const top = useTopInset();
  const bgStyle: ViewStyle = background.includes('gradient')
    ? { backgroundImage: background }
    : { backgroundColor: background };
  const body = [{ flexGrow: 1, paddingTop: top }, contentStyle];
  return (
    <FontContext.Provider value={font}>
      <View style={[styles.root, bgStyle]}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={body}
            showsVerticalScrollIndicator={false}
            bounces={false}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, ...body]}>{children}</View>
        )}
        {overlay}
        {DRAW_DEVICE_CHROME ? (
          <>
            <StatusMock dark={dark} />
            <View
              pointerEvents="none"
              style={[styles.homebar, { backgroundColor: dark ? '#F5F7FA' : '#0F2942' }]}
            />
          </>
        ) : null}
      </View>
    </FontContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  flex: { flex: 1 },
  status: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: STATUS_H,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 32,
    paddingRight: 26,
    zIndex: 5,
  },
  statusRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  homebar: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    width: 134,
    height: 5,
    borderRadius: 3,
    opacity: 0.85,
    zIndex: 9,
  },
});
